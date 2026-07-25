// Script to populate Qdrant vector database with embeddings from JSON data
require("dotenv").config({ path: ".env.local" });

const fs = require("fs");
const path = require("path");

// Load the JSON data
const jsonPath = path.join(
  __dirname,
  "../output/portfolio-embeddings-full.json"
);
const portfolioData = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

console.log("🚀 Populating Vector Database with Portfolio Embeddings...\n");

// Check environment variables
console.log("1. Environment Check:");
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

console.log("\n2. Data Overview:");
console.log(`   Total Documents: ${portfolioData.length}`);
console.log(
  `   Document Types: ${[...new Set(portfolioData.map((d) => d.type))].join(
    ", "
  )}`
);

// Import required modules
let { QdrantClient } = require("@qdrant/js-client-rest");
let { embed, embedMany } = require("ai");
let { google } = require("@ai-sdk/google");

async function populateVectorDB() {
  try {
    console.log("\n3. Initializing Services...");

    // Initialize Qdrant client
    const qdrantClient = new QdrantClient({
      url: process.env.QDRANT_URL || "http://localhost:6333",
      apiKey: process.env.QDRANT_API_KEY,
    });

    // Initialize Google AI embedding model
    const embeddingModel = google.embedding("text-embedding-004");
    const collectionName = "portfolio_embeddings";
    const vectorSize = 768; // Google text-embedding-004 dimension

    console.log("   ✅ Qdrant client initialized");
    console.log("   ✅ Google AI embedding model initialized");

    // Check if collection exists, create if not
    console.log("\n4. Setting up Qdrant Collection...");
    const collections = await qdrantClient.getCollections();
    const collectionExists = collections.collections.some(
      (col) => col.name === collectionName
    );

    if (!collectionExists) {
      console.log("   Creating new collection...");
      await qdrantClient.createCollection(collectionName, {
        vectors: {
          size: vectorSize,
          distance: "Cosine",
        },
      });

      // Create payload indexes for better search performance
      await qdrantClient.createPayloadIndex(collectionName, {
        field_name: "type",
        field_schema: "keyword",
      });

      await qdrantClient.createPayloadIndex(collectionName, {
        field_name: "tags",
        field_schema: "keyword",
      });

      await qdrantClient.createPayloadIndex(collectionName, {
        field_name: "title",
        field_schema: "text",
      });

      console.log("   ✅ Collection created with indexes");
    } else {
      console.log("   ✅ Collection already exists");
    }

    // Check if collection is empty
    const collectionInfo = await qdrantClient.getCollection(collectionName);
    const isEmpty = collectionInfo.points_count === 0;

    if (!isEmpty) {
      console.log("\n⚠️  Collection already has data!");
      console.log(`   Current points: ${collectionInfo.points_count}`);
      console.log(
        "   To refresh data, delete the collection first or use the refresh option."
      );

      const readline = require("readline");
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
      });

      const answer = await new Promise((resolve) => {
        rl.question(
          "   Do you want to delete existing data and repopulate? (y/N): ",
          resolve
        );
      });
      rl.close();

      if (answer.toLowerCase() === "y" || answer.toLowerCase() === "yes") {
        console.log("   Deleting existing collection...");
        await qdrantClient.deleteCollection(collectionName);

        // Recreate collection
        await qdrantClient.createCollection(collectionName, {
          vectors: {
            size: vectorSize,
            distance: "Cosine",
          },
        });

        // Recreate indexes
        await qdrantClient.createPayloadIndex(collectionName, {
          field_name: "type",
          field_schema: "keyword",
        });

        await qdrantClient.createPayloadIndex(collectionName, {
          field_name: "tags",
          field_schema: "keyword",
        });

        await qdrantClient.createPayloadIndex(collectionName, {
          field_name: "title",
          field_schema: "text",
        });

        console.log("   ✅ Collection recreated");
      } else {
        console.log("   Skipping population. Exiting...");
        return;
      }
    }

    // Generate embeddings
    console.log("\n5. Generating Embeddings...");
    console.log(`   Processing ${portfolioData.length} documents...`);

    const texts = portfolioData.map((doc) => doc.embedding_text);
    console.log("   Generating embeddings with Google AI SDK...");

    const { embeddings } = await embedMany({
      model: embeddingModel,
      values: texts,
    });

    console.log(`   ✅ Generated ${embeddings.length} embeddings`);

    // Prepare points for Qdrant
    console.log("\n6. Preparing Data for Qdrant...");
    const points = portfolioData.map((doc, index) => ({
      id: index, // Use integer ID for Qdrant
      vector: embeddings[index],
      payload: {
        id: doc.id, // Keep original string ID in payload
        type: doc.type,
        title: doc.title,
        content: doc.content,
        summary: doc.summary,
        tags: doc.tags,
        metadata: doc.metadata,
        embedding_text: doc.embedding_text,
        search_keywords: doc.search_keywords,
      },
    }));

    console.log(`   ✅ Prepared ${points.length} points`);

    // Upload to Qdrant
    console.log("\n7. Uploading to Qdrant...");
    console.log("   Uploading documents and embeddings...");

    await qdrantClient.upsert(collectionName, {
      points: points,
    });

    console.log(
      `   ✅ Successfully uploaded ${points.length} documents to Qdrant`
    );

    // Verify upload
    console.log("\n8. Verifying Upload...");
    const finalCollectionInfo = await qdrantClient.getCollection(
      collectionName
    );
    console.log(`   ✅ Collection points: ${finalCollectionInfo.points_count}`);
    console.log(
      `   ✅ Vector size: ${finalCollectionInfo.config.params.vectors.size}`
    );

    // Test search
    console.log("\n9. Testing Search...");
    const testQuery = "React projects";
    console.log(`   Testing search for: "${testQuery}"`);

    const { embedding: testEmbedding } = await embed({
      model: embeddingModel,
      value: testQuery,
    });

    const searchResult = await qdrantClient.search(collectionName, {
      vector: testEmbedding,
      limit: 3,
      with_payload: true,
      with_vector: false,
    });

    console.log("   Search results:");
    searchResult.forEach((result, index) => {
      console.log(
        `     ${index + 1}. ${result.payload.title} (${
          result.payload.type
        }) - Score: ${result.score.toFixed(3)}`
      );
    });

    console.log("\n🎉 Vector Database Population Complete!");
    console.log("\n📊 Summary:");
    console.log(`   - Documents processed: ${portfolioData.length}`);
    console.log(`   - Embeddings generated: ${embeddings.length}`);
    console.log(`   - Vectors stored: ${finalCollectionInfo.points_count}`);
    console.log(`   - Vector dimensions: ${vectorSize}`);
    console.log(`   - Search indexes: type, tags, title`);

    console.log("\n🚀 Your RAG system is now ready!");
    console.log("   Start your Next.js server: npm run dev");
    console.log("   Test the chat API with your queries");
  } catch (error) {
    console.error("\n❌ Error populating vector database:", error);
    console.error("Error details:", error.message);
    process.exit(1);
  }
}

// Run the population
populateVectorDB();
