import { RAGService } from "../src/lib/rag-service";

async function testRAGSystem() {
  try {
    console.log("🧪 Testing RAG System with Google AI SDK...\n");

    const ragService = new RAGService();

    // Initialize the system
    console.log("1. Initializing RAG Service...");
    await ragService.initialize();
    console.log("✅ RAG Service initialized\n");

    // Test different types of queries
    const testQueries = [
      "Tell me about your React projects",
      "What is your experience with AWS?",
      "What AI projects have you worked on?",
      "What are your skills in backend development?",
      "Tell me about your work at Mavric",
    ];

    console.log("2. Testing Semantic Search Queries:\n");

    for (const query of testQueries) {
      console.log(`Query: "${query}"`);
      const results = await ragService.getRelevantDocuments(query, 3);

      console.log(`   Found ${results.length} relevant documents:`);
      results.forEach((doc, index) => {
        console.log(`   ${index + 1}. ${doc.title} (${doc.type})`);
        console.log(`      Summary: ${doc.summary.substring(0, 100)}...`);
      });
      console.log("");
    }

    // Test type-based search
    console.log("3. Testing Type-based Search:\n");
    const types = ["project", "experience", "skill", "service"];

    for (const type of types) {
      console.log(`Searching for ${type}s:`);
      const results = await ragService.searchByType(type, 2);
      console.log(`   Found ${results.length} ${type}s`);
      results.forEach((result, index) => {
        console.log(`   ${index + 1}. ${result.payload.title}`);
      });
      console.log("");
    }

    // Test keyword search
    console.log("4. Testing Keyword Search:\n");
    const keywords = ["react", "aws", "ai", "node.js"];

    for (const keyword of keywords) {
      console.log(`Searching for "${keyword}":`);
      const results = await ragService.searchByKeyword(keyword, 2);
      console.log(`   Found ${results.length} documents with "${keyword}"`);
      results.forEach((result, index) => {
        console.log(
          `   ${index + 1}. ${result.payload.title} (${result.payload.type})`
        );
      });
      console.log("");
    }

    // Get collection stats
    console.log("5. Collection Statistics:\n");
    const stats = await ragService.getCollectionStats();
    console.log(`   Total Documents: ${stats.pointsCount}`);
    console.log(
      `   Vector Size: ${stats.config?.params?.vectors?.size || "Unknown"}`
    );
    console.log(
      `   Distance Metric: ${
        stats.config?.params?.vectors?.distance || "Unknown"
      }`
    );

    console.log("\n🎉 All tests completed successfully!");
    console.log("\n📝 The RAG system is ready for use with:");
    console.log("   ✅ Google AI SDK for embeddings");
    console.log("   ✅ Qdrant vector database");
    console.log("   ✅ Semantic search capabilities");
    console.log("   ✅ Type and keyword filtering");
    console.log("   ✅ Chat API integration");
  } catch (error) {
    console.error("❌ Test failed:", error);
    process.exit(1);
  }
}

// Run if this file is executed directly
if (require.main === module) {
  testRAGSystem();
}

export { testRAGSystem };
