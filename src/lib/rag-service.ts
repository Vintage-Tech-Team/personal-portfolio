import { Cache, generateCacheKey } from "./cache";
import { EmbeddingService } from "./embedding-service";
import { PortfolioDocument } from "./portfolio-data";
import { portfolioDataFromJson } from "./portfolio-data-from-json";
import { qdrantManager } from "./qdrant-client";

export interface SearchResult {
  id: string;
  score: number;
  payload: {
    id: string;
    type: string;
    title: string;
    content: string;
    summary: string;
    tags: string[];
    metadata: any;
    embedding_text: string;
    search_keywords: string[];
  };
}

export interface RAGConfig {
  scoreThreshold: number;
  maxResults: number;
  enableHybridSearch: boolean;
  hybridWeight: number; // 0-1, weight for vector vs keyword (1 = pure vector)
  enableLocalFallback: boolean; // Fall back to local search if Qdrant unavailable
}

const DEFAULT_CONFIG: RAGConfig = {
  scoreThreshold: 0.3, // Minimum similarity score to include
  maxResults: 7,
  enableHybridSearch: true,
  hybridWeight: 0.7, // 70% vector, 30% keyword
  enableLocalFallback: true,
};

// Cache search results for 5 minutes
const searchCache = new Cache<SearchResult[]>(5 * 60 * 1000, 50);

// Query expansion mappings for common portfolio questions
const QUERY_EXPANSIONS: Record<string, string[]> = {
  skills: ["technologies", "expertise", "proficient", "knowledge", "stack"],
  experience: ["work", "job", "career", "employment", "position", "role"],
  projects: ["portfolio", "work", "applications", "websites", "apps"],
  contact: ["email", "phone", "linkedin", "github", "reach", "hire"],
  education: ["degree", "university", "certification", "course", "learning"],
  ai: ["artificial intelligence", "machine learning", "ml", "gpt", "llm", "agent"],
  frontend: ["react", "nextjs", "ui", "interface", "client"],
  backend: ["server", "api", "node", "python", "database"],
  about: ["profile", "background", "who", "introduction", "bio"],
};

export class RAGService {
  private isInitialized = false;
  private initPromise: Promise<void> | null = null;
  private embeddingService: EmbeddingService;
  private config: RAGConfig;
  private useLocalFallback = false;

  constructor(config: Partial<RAGConfig> = {}) {
    this.embeddingService = new EmbeddingService();
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  async initialize(): Promise<void> {
    // Prevent multiple simultaneous initializations
    if (this.initPromise) {
      return this.initPromise;
    }

    if (this.isInitialized) {
      return;
    }

    this.initPromise = this._doInitialize();
    return this.initPromise;
  }

  private async _doInitialize(): Promise<void> {
    try {
      console.log("Initializing RAG Service...");

      // Check Qdrant availability first
      const isQdrantAvailable = await qdrantManager.checkHealth();

      if (!isQdrantAvailable) {
        console.warn("Qdrant unavailable, using local search fallback");
        this.useLocalFallback = true;
        this.isInitialized = true;
        return;
      }

      await qdrantManager.initializeCollection();

      const collectionInfo = await qdrantManager.getCollectionInfo();
      const isEmpty = collectionInfo.pointsCount === 0;

      if (isEmpty) {
        console.log("Collection is empty, populating with portfolio data...");
        await this.populateCollection();
      }

      this.isInitialized = true;
      console.log("RAG Service initialized successfully with Qdrant");
    } catch (error) {
      // If Qdrant fails, fall back to local search
      if (this.config.enableLocalFallback) {
        console.warn("Qdrant initialization failed, using local fallback:", error);
        this.useLocalFallback = true;
        this.isInitialized = true;
        this.initPromise = null;
        return;
      }
      this.initPromise = null;
      console.error("Error initializing RAG Service:", error);
      throw error;
    }
  }

  /**
   * Check if using local fallback mode
   */
  isUsingLocalFallback(): boolean {
    return this.useLocalFallback;
  }

  private async populateCollection(): Promise<void> {
    const documents = portfolioDataFromJson.getDocuments();
    console.log(`Processing ${documents.length} documents...`);

    const embeddings =
      await this.embeddingService.generateDocumentEmbeddings(documents);

    await qdrantManager.upsertDocuments(documents, embeddings);
    console.log("Successfully populated Qdrant collection");
  }

  /**
   * Preprocess and expand query for better matching
   */
  private preprocessQuery(query: string): string {
    const lowerQuery = query.toLowerCase();
    const expansions: string[] = [];

    // Find matching expansions
    for (const [key, synonyms] of Object.entries(QUERY_EXPANSIONS)) {
      if (lowerQuery.includes(key) || synonyms.some((s) => lowerQuery.includes(s))) {
        expansions.push(key, ...synonyms);
      }
    }

    // Remove duplicates and combine
    const uniqueExpansions = [...new Set(expansions)];
    if (uniqueExpansions.length > 0) {
      return `${query} ${uniqueExpansions.slice(0, 5).join(" ")}`;
    }

    return query;
  }

  /**
   * Detect query intent to help with filtering
   */
  private detectQueryIntent(query: string): string | null {
    const lowerQuery = query.toLowerCase();

    const intents: Record<string, string[]> = {
      project: ["project", "portfolio", "built", "developed", "created", "app", "application"],
      experience: ["experience", "work", "job", "company", "role", "position"],
      skill: ["skill", "technology", "tech", "stack", "know", "proficient", "expert"],
      service: ["service", "offer", "provide", "help", "hire"],
      testimonial: ["testimonial", "review", "feedback", "recommendation", "said"],
      award: ["award", "certification", "certificate", "achievement", "recognition"],
      profile: ["who", "about", "background", "introduction", "hammad"],
    };

    for (const [intent, keywords] of Object.entries(intents)) {
      if (keywords.some((k) => lowerQuery.includes(k))) {
        return intent;
      }
    }

    return null;
  }

  /**
   * Local fallback search using simple text matching
   */
  private localSearch(query: string, limit: number): SearchResult[] {
    const documents = portfolioDataFromJson.getDocuments();
    const lowerQuery = query.toLowerCase();
    const queryWords = lowerQuery.split(/\s+/).filter((w) => w.length > 2);

    // Detect intent for filtering
    const intent = this.detectQueryIntent(query);

    const scored = documents
      .filter((doc) => !intent || doc.type === intent)
      .map((doc) => {
        let score = 0;
        const searchText = `${doc.title} ${doc.summary} ${doc.content} ${doc.tags.join(" ")} ${doc.search_keywords.join(" ")}`.toLowerCase();

        // Exact phrase match (highest score)
        if (searchText.includes(lowerQuery)) {
          score += 0.5;
        }

        // Individual word matches
        for (const word of queryWords) {
          if (searchText.includes(word)) {
            score += 0.1;
          }
          // Boost for title matches
          if (doc.title.toLowerCase().includes(word)) {
            score += 0.15;
          }
          // Boost for keyword matches
          if (doc.search_keywords.some((k) => k.includes(word))) {
            score += 0.1;
          }
        }

        // Normalize score (cap at 1.0)
        score = Math.min(score, 1.0);

        return {
          id: doc.id,
          score,
          payload: {
            id: doc.id,
            type: doc.type,
            title: doc.title,
            content: doc.content,
            summary: doc.summary,
            tags: doc.tags,
            metadata: doc.metadata,
            embedding_text: doc.embedding_text,
            search_keywords: doc.search_keywords,
          },
        };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return scored;
  }

  /**
   * Perform hybrid search combining vector similarity and keyword matching
   */
  async search(
    query: string,
    limit?: number,
    filter?: any
  ): Promise<SearchResult[]> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const maxResults = limit ?? this.config.maxResults;
    const cacheKey = generateCacheKey("search", query, maxResults.toString());

    // Check cache
    const cached = searchCache.get(cacheKey);
    if (cached) {
      return cached;
    }

    // Use local fallback if Qdrant is unavailable
    if (this.useLocalFallback) {
      const results = this.localSearch(query, maxResults);
      searchCache.set(cacheKey, results);
      return results;
    }

    try {
      // Preprocess query for better matching
      const expandedQuery = this.preprocessQuery(query);

      // Detect intent for potential filtering
      const intent = this.detectQueryIntent(query);

      // Build filter if intent is detected and no filter provided
      const searchFilter = filter ?? (intent ? {
        should: [{ key: "type", match: { value: intent } }],
      } : undefined);

      let results: SearchResult[] = [];

      if (this.config.enableHybridSearch) {
        // Perform both vector and keyword search
        const [vectorResults, keywordResults] = await Promise.all([
          this.vectorSearch(expandedQuery, maxResults * 2, searchFilter),
          this.keywordSearch(query, maxResults),
        ]);

        // Merge and re-rank results
        results = this.mergeResults(vectorResults, keywordResults, maxResults);
      } else {
        // Pure vector search
        results = await this.vectorSearch(expandedQuery, maxResults, searchFilter);
      }

      // Filter by score threshold
      results = results.filter((r) => r.score >= this.config.scoreThreshold);

      // Cache results
      searchCache.set(cacheKey, results);

      return results;
    } catch (error) {
      // Fall back to local search on error
      console.warn("Vector search failed, using local fallback:", error);
      const results = this.localSearch(query, maxResults);
      searchCache.set(cacheKey, results);
      return results;
    }
  }

  /**
   * Vector similarity search
   */
  private async vectorSearch(
    query: string,
    limit: number,
    filter?: any
  ): Promise<SearchResult[]> {
    const queryEmbedding =
      await this.embeddingService.generateQueryEmbedding(query);

    const results = await qdrantManager.searchSimilar(
      queryEmbedding,
      limit,
      filter
    );

    return results.map((result) => ({
      id: result.id as string,
      score: result.score,
      payload: result.payload as any,
    }));
  }

  /**
   * Keyword-based search
   */
  private async keywordSearch(
    query: string,
    limit: number
  ): Promise<SearchResult[]> {
    const results = await qdrantManager.searchByKeyword(query, limit);

    return results.map((result) => ({
      id: result.id as string,
      score: 0.5, // Base score for keyword matches
      payload: result.payload as any,
    }));
  }

  /**
   * Merge vector and keyword results with weighted scoring
   */
  private mergeResults(
    vectorResults: SearchResult[],
    keywordResults: SearchResult[],
    limit: number
  ): SearchResult[] {
    const resultMap = new Map<string, SearchResult>();

    // Add vector results with weighted score
    for (const result of vectorResults) {
      resultMap.set(result.id, {
        ...result,
        score: result.score * this.config.hybridWeight,
      });
    }

    // Merge keyword results
    for (const result of keywordResults) {
      const existing = resultMap.get(result.id);
      if (existing) {
        // Boost score if found in both searches
        existing.score += result.score * (1 - this.config.hybridWeight);
      } else {
        resultMap.set(result.id, {
          ...result,
          score: result.score * (1 - this.config.hybridWeight),
        });
      }
    }

    // Sort by score and limit
    return Array.from(resultMap.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  async searchByType(
    type: string,
    limit: number = 10
  ): Promise<SearchResult[]> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const results = await qdrantManager.searchByType(type, limit);

    return results.map((result) => ({
      id: result.id as string,
      score: 1.0,
      payload: result.payload as any,
    }));
  }

  async searchByKeyword(
    keyword: string,
    limit: number = 10
  ): Promise<SearchResult[]> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const results = await qdrantManager.searchByKeyword(keyword, limit);

    return results.map((result) => ({
      id: result.id as string,
      score: 1.0,
      payload: result.payload as any,
    }));
  }

  /**
   * Get formatted context for LLM consumption
   */
  async getContextForQuestion(
    query: string,
    limit: number = 5
  ): Promise<string> {
    try {
      const results = await this.search(query, limit);

      if (results.length === 0) {
        return "";
      }

      // Format context with relevance scores for transparency
      return results
        .map(
          (result, idx) =>
            `[${idx + 1}] ${result.payload.type.toUpperCase()}: ${result.payload.title}\n${result.payload.content}`
        )
        .join("\n\n---\n\n");
    } catch (error) {
      console.error("Error getting context for question:", error);
      return "";
    }
  }

  /**
   * Get relevant documents with metadata
   */
  async getRelevantDocuments(
    query: string,
    limit: number = 5
  ): Promise<(PortfolioDocument & { relevanceScore: number })[]> {
    try {
      const results = await this.search(query, limit);

      return results.map((result) => ({
        id: result.payload.id,
        type: result.payload.type as any,
        title: result.payload.title,
        content: result.payload.content,
        summary: result.payload.summary,
        tags: result.payload.tags,
        metadata: result.payload.metadata,
        embedding_text: result.payload.embedding_text,
        search_keywords: result.payload.search_keywords,
        relevanceScore: result.score,
      }));
    } catch (error) {
      console.error("Error getting relevant documents:", error);
      return [];
    }
  }

  async refreshData(): Promise<void> {
    console.log("Refreshing RAG data...");
    searchCache.clear();
    await qdrantManager.deleteCollection();
    this.isInitialized = false;
    this.initPromise = null;
    await this.initialize();
    console.log("RAG data refreshed successfully");
  }

  async getCollectionStats() {
    return await qdrantManager.getCollectionInfo();
  }

  getPortfolioStats() {
    return portfolioDataFromJson.getStats();
  }

  /**
   * Check if RAG service has relevant results for a query
   */
  async hasRelevantResults(query: string, minScore: number = 0.4): Promise<boolean> {
    const results = await this.search(query, 3);
    return results.some((r) => r.score >= minScore);
  }
}

// Export singleton instance for consistent state across requests
let ragServiceInstance: RAGService | null = null;

export function getRAGService(config?: Partial<RAGConfig>): RAGService {
  if (!ragServiceInstance) {
    ragServiceInstance = new RAGService(config);
  }
  return ragServiceInstance;
}
