// Test script for RAG system using generated JSON data
require("dotenv").config({ path: ".env.local" });

const fs = require("fs");
const path = require("path");

// Load the JSON data directly
const jsonPath = path.join(
  __dirname,
  "../output/portfolio-embeddings-full.json"
);
const portfolioData = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

console.log("🧪 Testing RAG System with Generated JSON Data...\n");

// Display JSON data statistics
console.log("1. JSON Data Statistics:");
console.log(`   Total Documents: ${portfolioData.length}`);

const typeStats = {};
portfolioData.forEach((doc) => {
  typeStats[doc.type] = (typeStats[doc.type] || 0) + 1;
});

console.log("   Documents by Type:");
Object.entries(typeStats).forEach(([type, count]) => {
  console.log(`     ${type}: ${count}`);
});

// Show sample documents
console.log("\n2. Sample Documents:");
portfolioData.slice(0, 3).forEach((doc, index) => {
  console.log(`   ${index + 1}. ${doc.title} (${doc.type})`);
  console.log(`      Summary: ${doc.summary.substring(0, 100)}...`);
  console.log(`      Tags: ${doc.tags.slice(0, 5).join(", ")}...`);
  console.log("");
});

// Test search keywords
console.log("3. Search Keywords Sample:");
const sampleDoc = portfolioData[0];
console.log(`   Document: ${sampleDoc.title}`);
console.log(
  `   Keywords: ${sampleDoc.search_keywords.slice(0, 10).join(", ")}...`
);

// Test embedding text
console.log("\n4. Embedding Text Sample:");
console.log(`   Length: ${sampleDoc.embedding_text.length} characters`);
console.log(`   Preview: ${sampleDoc.embedding_text.substring(0, 200)}...`);

console.log("\n🎉 JSON Data is ready for RAG system!");
console.log("\nNext steps:");
console.log("1. Set up environment variables (GOOGLE_AI_API_KEY, QDRANT_URL)");
console.log("2. Start Qdrant database: docker run -p 6333:6333 qdrant/qdrant");
console.log("3. Run the RAG setup script to populate the database");
console.log("4. Test the chat API endpoint");
