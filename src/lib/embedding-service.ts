import { embed, embedMany } from "ai";

import { Cache, generateCacheKey } from "./cache";
import { google } from "@ai-sdk/google";

export interface PortfolioDocument {
  id: string;
  type: string;
  title: string;
  content: string;
  summary: string;
  tags: string[];
  metadata: Record<string, any>;
  embedding_text: string;
  search_keywords: string[];
}

// Cache embeddings for 30 minutes (queries are often repeated)
const embeddingCache = new Cache<number[]>(30 * 60 * 1000, 200);

export class EmbeddingService {
  private model: any;

  constructor() {
    // Use Google's text-embedding-004 model via AI SDK
    this.model = google.textEmbeddingModel("text-embedding-004");
  }

  /**
   * Generate embeddings for a single text with caching
   */
  async generateEmbedding(text: string): Promise<number[]> {
    const cacheKey = generateCacheKey("emb", text);
    const cached = embeddingCache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const { embedding } = await embed({
        model: this.model,
        value: text,
      });
      embeddingCache.set(cacheKey, embedding);
      return embedding;
    } catch (error) {
      console.error("Error generating embedding:", error);
      throw new Error(`Failed to generate embedding: ${error}`);
    }
  }

  /**
   * Generate embeddings for multiple texts
   */
  async generateEmbeddings(texts: string[]): Promise<number[][]> {
    try {
      const { embeddings } = await embedMany({
        model: this.model,
        values: texts,
      });
      return embeddings;
    } catch (error) {
      console.error("Error generating embeddings:", error);
      throw new Error(`Failed to generate embeddings: ${error}`);
    }
  }

  /**
   * Generate embeddings for portfolio documents
   */
  async generateDocumentEmbeddings(
    documents: PortfolioDocument[]
  ): Promise<Array<{ id: string; embedding: number[] }>> {
    try {
      const texts = documents.map((doc) => doc.embedding_text);
      const embeddings = await this.generateEmbeddings(texts);

      return documents.map((doc, index) => ({
        id: doc.id,
        embedding: embeddings[index],
      }));
    } catch (error) {
      console.error("Error generating document embeddings:", error);
      throw new Error(`Failed to generate document embeddings: ${error}`);
    }
  }

  /**
   * Generate embedding for a query text
   */
  async generateQueryEmbedding(query: string): Promise<number[]> {
    return this.generateEmbedding(query);
  }
}
