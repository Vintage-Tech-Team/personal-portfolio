import { PortfolioDocument } from "./portfolio-data";

// Load the generated JSON data
const portfolioDataJson = require("../../output/portfolio-embeddings-full.json");

export class PortfolioDataFromJson {
  private documents: PortfolioDocument[] = [];

  constructor() {
    this.loadDocuments();
  }

  private loadDocuments() {
    try {
      // Convert JSON data to PortfolioDocument format
      this.documents = portfolioDataJson.map((doc: any) => ({
        id: doc.id,
        type: doc.type as any,
        title: doc.title,
        content: doc.content,
        summary: doc.summary,
        tags: doc.tags,
        metadata: doc.metadata,
        embedding_text: doc.embedding_text,
        search_keywords: doc.search_keywords,
      }));

      console.log(`Loaded ${this.documents.length} documents from JSON`);
    } catch (error) {
      console.error("Error loading portfolio data from JSON:", error);
      throw error;
    }
  }

  getDocuments(): PortfolioDocument[] {
    return this.documents;
  }

  getDocumentsByType(type: string): PortfolioDocument[] {
    return this.documents.filter((doc) => doc.type === type);
  }

  getDocumentById(id: string): PortfolioDocument | undefined {
    return this.documents.find((doc) => doc.id === id);
  }

  getStats() {
    const stats = {
      total: this.documents.length,
      byType: {} as Record<string, number>,
    };

    this.documents.forEach((doc) => {
      stats.byType[doc.type] = (stats.byType[doc.type] || 0) + 1;
    });

    return stats;
  }
}

// Export singleton instance
export const portfolioDataFromJson = new PortfolioDataFromJson();
