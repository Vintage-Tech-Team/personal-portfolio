import { PortfolioDocument } from "./portfolio-data";
import { QdrantClient } from "@qdrant/js-client-rest";

export interface DocumentEmbedding {
  id: string;
  embedding: number[];
}

export class QdrantManager {
  private client: QdrantClient;
  private collectionName = "portfolio_embeddings";
  private vectorSize = 768; // Google text-embedding-004 dimension
  private isAvailable = true;
  private lastHealthCheck = 0;
  private healthCheckInterval = 60000; // 1 minute

  constructor() {
    this.client = new QdrantClient({
      url: process.env.QDRANT_URL || "http://localhost:6333",
      apiKey: process.env.QDRANT_API_KEY,
      timeout: 10000, // 10 second timeout
    });
  }

  /**
   * Check if Qdrant service is available
   */
  async checkHealth(): Promise<boolean> {
    const now = Date.now();
    if (now - this.lastHealthCheck < this.healthCheckInterval) {
      return this.isAvailable;
    }

    try {
      await this.client.getCollections();
      this.isAvailable = true;
      this.lastHealthCheck = now;
      return true;
    } catch {
      this.isAvailable = false;
      this.lastHealthCheck = now;
      return false;
    }
  }

  /**
   * Check if Qdrant is currently available (cached check)
   */
  getIsAvailable(): boolean {
    return this.isAvailable;
  }

  async initializeCollection() {
    try {
      // Check if collection exists
      const collections = await this.client.getCollections();
      const collectionExists = collections.collections.some(
        (col) => col.name === this.collectionName
      );

      if (!collectionExists) {
        // Create collection
        await this.client.createCollection(this.collectionName, {
          vectors: {
            size: this.vectorSize,
            distance: "Cosine",
          },
        });

        // Create payload indexes for better search performance
        await this.client.createPayloadIndex(this.collectionName, {
          field_name: "type",
          field_schema: "keyword",
        });

        await this.client.createPayloadIndex(this.collectionName, {
          field_name: "tags",
          field_schema: "keyword",
        });

        await this.client.createPayloadIndex(this.collectionName, {
          field_name: "title",
          field_schema: "text",
        });

        console.log(`Collection ${this.collectionName} created successfully`);
      } else {
        console.log(`Collection ${this.collectionName} already exists`);
      }
    } catch (error) {
      console.error("Error initializing Qdrant collection:", error);
      throw error;
    }
  }

  async upsertDocuments(
    documents: PortfolioDocument[],
    embeddings: DocumentEmbedding[]
  ) {
    try {
      const points = documents.map((doc) => {
        const embedding = embeddings.find((e) => e.id === doc.id);
        if (!embedding) {
          throw new Error(`No embedding found for document ${doc.id}`);
        }

        return {
          id: doc.id,
          vector: embedding.embedding,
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
      });

      await this.client.upsert(this.collectionName, {
        points: points,
      });

      console.log(`Upserted ${points.length} documents to Qdrant`);
    } catch (error) {
      console.error("Error upserting documents to Qdrant:", error);
      throw error;
    }
  }

  async searchSimilar(
    queryEmbedding: number[],
    limit: number = 5,
    filter?: any
  ) {
    try {
      const searchParams: any = {
        vector: queryEmbedding,
        limit: limit,
        with_payload: true,
        with_vector: false,
      };

      if (filter) {
        searchParams.filter = filter;
      }

      const result = await this.client.search(
        this.collectionName,
        searchParams
      );
      return result;
    } catch (error) {
      console.error("Error searching Qdrant:", error);
      throw error;
    }
  }

  async searchByType(type: string, limit: number = 10) {
    try {
      const result = await this.client.scroll(this.collectionName, {
        filter: {
          must: [
            {
              key: "type",
              match: { value: type },
            },
          ],
        },
        limit: limit,
        with_payload: true,
      });

      return result.points;
    } catch (error) {
      console.error("Error searching by type:", error);
      throw error;
    }
  }

  async searchByKeyword(keyword: string, limit: number = 10) {
    try {
      const result = await this.client.scroll(this.collectionName, {
        filter: {
          should: [
            {
              key: "title",
              match: { text: keyword },
            },
            {
              key: "content",
              match: { text: keyword },
            },
            {
              key: "tags",
              match: { value: keyword },
            },
          ],
        },
        limit: limit,
        with_payload: true,
      });

      return result.points;
    } catch (error) {
      console.error("Error searching by keyword:", error);
      throw error;
    }
  }

  async deleteCollection() {
    try {
      await this.client.deleteCollection(this.collectionName);
      console.log(`Collection ${this.collectionName} deleted successfully`);
    } catch (error) {
      console.error("Error deleting collection:", error);
      throw error;
    }
  }

  async getCollectionInfo() {
    try {
      const info = await this.client.getCollection(this.collectionName);
      return {
        name: this.collectionName,
        pointsCount: info.points_count || 0,
        vectorsCount: info.vectors_count || 0,
        segmentsCount: info.segments_count || 0,
        config: info.config,
      };
    } catch (error) {
      console.error("Error getting collection info:", error);
      throw error;
    }
  }
}

// Export singleton instance
export const qdrantManager = new QdrantManager();
