// Simple test script for Google AI SDK RAG system
const { RAGService } = require("../src/lib/rag-service");

async function testGoogleRAG() {
  try {
    console.log("🧪 Testing RAG System with Google AI SDK...\n");

    const ragService = new RAGService();

    // Initialize the system
    console.log("1. Initializing RAG Service...");
    await ragService.initialize();
    console.log("✅ RAG Service initialized\n");

    // Test a simple search
    console.log("2. Testing Semantic Search...");
    const results = await ragService.getRelevantDocuments("React projects", 3);
    console.log(`   Found ${results.length} relevant documents`);
    results.forEach((doc, index) => {
      console.log(`   ${index + 1}. ${doc.title} (${doc.type})`);
    });

    // Get collection stats
    console.log("\n3. Collection Statistics:");
    const stats = await ragService.getCollectionStats();
    console.log(`   Total Documents: ${stats.pointsCount}`);
    console.log(
      `   Vector Size: ${stats.config?.params?.vectors?.size || "Unknown"}`
    );

    console.log("\n🎉 Google AI SDK RAG System test completed successfully!");
  } catch (error) {
    console.error("❌ Test failed:", error);
    console.error("Error details:", error.message);
    process.exit(1);
  }
}

testGoogleRAG();
