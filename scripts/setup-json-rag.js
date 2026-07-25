// Setup script for RAG system using generated JSON data
require("dotenv").config({ path: ".env.local" });

const fs = require("fs");
const path = require("path");

// Load the JSON data
const jsonPath = path.join(
  __dirname,
  "../output/portfolio-embeddings-full.json"
);
const portfolioData = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

console.log("🚀 Setting up RAG System with Generated JSON Data...\n");

// Display what we're about to process
console.log("1. Data Overview:");
console.log(`   Total Documents: ${portfolioData.length}`);
console.log(
  `   Document Types: ${[...new Set(portfolioData.map((d) => d.type))].join(
    ", "
  )}`
);

// Check environment variables
console.log("\n2. Environment Check:");
const requiredEnvVars = ["GOOGLE_GENERATIVE_AI_API_KEY", "QDRANT_URL"];
const missingVars = [];

requiredEnvVars.forEach((varName) => {
  if (!process.env[varName]) {
    missingVars.push(varName);
    console.log(`   ❌ ${varName}: Not set`);
  } else {
    console.log(`   ✅ ${varName}: Set`);
  }
});

if (missingVars.length > 0) {
  console.log("\n❌ Missing required environment variables:");
  missingVars.forEach((varName) => {
    console.log(`   - ${varName}`);
  });
  console.log("\nPlease set these in your .env.local file:");
  console.log("GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_api_key_here");
  console.log("QDRANT_URL=http://localhost:6333");
  process.exit(1);
}

// Show sample of what will be processed
console.log("\n3. Sample Documents to Process:");
portfolioData.slice(0, 3).forEach((doc, index) => {
  console.log(`   ${index + 1}. ${doc.title} (${doc.type})`);
  console.log(`      Tags: ${doc.tags.slice(0, 5).join(", ")}...`);
});

console.log(`   ... and ${portfolioData.length - 3} more documents`);

// Show embedding text sample
console.log("\n4. Embedding Text Format:");
const sampleDoc = portfolioData[0];
console.log(`   Document: ${sampleDoc.title}`);
console.log(
  `   Embedding Text Length: ${sampleDoc.embedding_text.length} characters`
);
console.log(`   Search Keywords: ${sampleDoc.search_keywords.length} keywords`);

// Show what the system will do
console.log("\n5. What This Setup Will Do:");
console.log("   ✅ Load 49 portfolio documents from JSON");
console.log("   ✅ Generate Google AI embeddings for each document");
console.log("   ✅ Store documents and embeddings in Qdrant database");
console.log("   ✅ Create search indexes for fast retrieval");
console.log("   ✅ Enable semantic search, type filtering, and keyword search");

console.log("\n🎯 Ready to proceed with RAG system setup!");
console.log("\nTo complete the setup:");
console.log(
  "1. Make sure Qdrant is running: docker run -p 6333:6333 qdrant/qdrant"
);
console.log("2. Start your Next.js server: npm run dev");
console.log(
  "3. The RAG system will automatically initialize when first accessed"
);
console.log(
  '4. Test with: curl -X POST http://localhost:3000/api/chat -H "Content-Type: application/json" -d \'{"message": "Tell me about your React projects"}\''
);

console.log("\n📊 Expected Results:");
console.log("   - 49 documents processed");
console.log("   - 49 embeddings generated (768 dimensions each)");
console.log("   - Qdrant collection created with proper indexes");
console.log("   - Ready for semantic search and AI chat");
