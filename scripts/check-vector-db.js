// Script to check the status of Qdrant vector database
require("dotenv").config({ path: ".env.local" });

const { QdrantClient } = require("@qdrant/js-client-rest");

console.log("🔍 Checking Vector Database Status...\n");

async function checkVectorDB() {
  try {
    // Initialize Qdrant client
    const qdrantClient = new QdrantClient({
      url: process.env.QDRANT_URL || "http://localhost:6333",
      apiKey: process.env.QDRANT_API_KEY,
    });

    const collectionName = "portfolio_embeddings";

    console.log("1. Connection Test:");
    try {
      const collections = await qdrantClient.getCollections();
      console.log("   ✅ Successfully connected to Qdrant");
      console.log(
        `   📍 URL: ${process.env.QDRANT_URL || "http://localhost:6333"}`
      );
    } catch (error) {
      console.log("   ❌ Failed to connect to Qdrant");
      console.log(
        "   💡 Make sure Qdrant is running: docker run -p 6333:6333 qdrant/qdrant"
      );
      return;
    }

    console.log("\n2. Collections Overview:");
    const collections = await qdrantClient.getCollections();
    console.log(`   Total collections: ${collections.collections.length}`);

    if (collections.collections.length === 0) {
      console.log("   📝 No collections found");
    } else {
      collections.collections.forEach((col, index) => {
        console.log(`   ${index + 1}. ${col.name}`);
      });
    }

    console.log("\n3. Portfolio Collection Status:");
    const collectionExists = collections.collections.some(
      (col) => col.name === collectionName
    );

    let collectionInfo = null;
    if (!collectionExists) {
      console.log("   ❌ Portfolio collection not found");
      console.log("   💡 Run: node scripts/populate-vector-db.js");
    } else {
      console.log("   ✅ Portfolio collection exists");

      // Get collection details
      collectionInfo = await qdrantClient.getCollection(collectionName);
      console.log(`   📊 Points: ${collectionInfo.points_count || 0}`);
      console.log(
        `   🔢 Vector size: ${
          collectionInfo.config?.params?.vectors?.size || "Unknown"
        }`
      );
      console.log(`   📈 Segments: ${collectionInfo.segments_count || 0}`);

      if (collectionInfo.points_count > 0) {
        console.log("   🎉 Collection is populated and ready!");
      } else {
        console.log("   ⚠️  Collection exists but is empty");
        console.log("   💡 Run: node scripts/populate-vector-db.js");
      }
    }

    console.log("\n4. Environment Variables:");
    const requiredVars = ["GOOGLE_GENERATIVE_AI_API_KEY", "QDRANT_URL"];
    requiredVars.forEach((varName) => {
      if (process.env[varName]) {
        console.log(`   ✅ ${varName}: Set`);
      } else {
        console.log(`   ❌ ${varName}: Not set`);
      }
    });

    console.log("\n📋 Next Steps:");
    if (
      !collectionExists ||
      (collectionInfo && collectionInfo.points_count === 0)
    ) {
      console.log("   1. Set environment variables in .env.local");
      console.log("   2. Run: node scripts/populate-vector-db.js");
      console.log("   3. Start your Next.js server: npm run dev");
    } else {
      console.log("   ✅ Vector database is ready!");
      console.log("   1. Start your Next.js server: npm run dev");
      console.log("   2. Test the chat API");
    }
  } catch (error) {
    console.error("\n❌ Error checking vector database:", error);
    console.error("Error details:", error.message);
  }
}

// Run the check
checkVectorDB();
