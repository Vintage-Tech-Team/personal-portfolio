import { NextRequest, NextResponse } from "next/server";

import { generateText } from "ai";
import { getRAGService } from "@/lib/rag-service";
import { google } from "@ai-sdk/google";

// Use singleton RAG service instance
const ragService = getRAGService({
  scoreThreshold: 0.3,
  maxResults: 7,
  enableHybridSearch: true,
  hybridWeight: 0.7,
});

const CONTACT_INFO = {
  email: "hammad391200@gmail.com",
  phone: "+923049122003",
  linkedin: "https://www.linkedin.com/in/hammad-ul-hasan-8ba346124/",
  github: "https://github.com/hammad3912",
  whatsapp: "https://wa.me/+923049122003",
  location: "Lahore, Pakistan · Remote Worldwide",
};

// Fallback responses for various scenarios
const FALLBACK_RESPONSES: Record<string, string> = {
  greeting: "Hi there! I'm Hammad's AI assistant. I can help you learn about his projects, skills, experience, and how to get in touch. What would you like to know?",
  unknown: "I don't have specific information about that in my knowledge base. I can tell you about Hammad's projects, technical skills, work experience, or help you get in touch with him. What interests you?",
  quota_exceeded: "I'm currently experiencing high demand. In the meantime, here's what I found that might help:",
  service_unavailable: "The AI service is temporarily unavailable. Please try again in a moment, or feel free to reach out directly via email at hammad391200@gmail.com",
};

/**
 * Detect if query is a simple greeting
 */
function isGreeting(query: string): boolean {
  const greetings = ["hi", "hello", "hey", "greetings", "good morning", "good afternoon", "good evening"];
  const lowerQuery = query.toLowerCase().trim();
  return greetings.some((g) => lowerQuery === g || lowerQuery.startsWith(`${g} `));
}

/**
 * Format context documents for the LLM prompt
 */
function formatContext(
  docs: Array<{ type: string; title: string; summary: string; content: string; relevanceScore: number }>
): string {
  if (docs.length === 0) return "";

  return docs
    .map((doc, idx) => {
      const relevance = Math.round(doc.relevanceScore * 100);
      return `[${idx + 1}] ${doc.type.toUpperCase()} (${relevance}% relevant)
Title: ${doc.title}
Summary: ${doc.summary}
Details: ${doc.content.slice(0, 500)}${doc.content.length > 500 ? "..." : ""}`;
    })
    .join("\n\n---\n\n");
}

/**
 * Build optimized system prompt
 */
function buildSystemPrompt(context: string, hasRelevantContext: boolean): string {
  const contextSection = hasRelevantContext
    ? `PORTFOLIO CONTEXT (use this to answer questions):
---
${context}
---`
    : `Note: No highly relevant documents found for this query. Provide a helpful response based on general knowledge about Hammad's profile as a Full Stack JavaScript Engineer.`;

  return `You are Hammad ul Hasan's AI assistant. Hammad is a Full Stack JavaScript Engineer with 8+ years of experience specializing in React, Next.js, NestJS, Node.js, and TypeScript.

${contextSection}

CONTACT INFORMATION:
${JSON.stringify(CONTACT_INFO, null, 2)}

RESPONSE GUIDELINES:
1. Be concise and professional yet friendly
2. Use specific details from the context when available
3. Include relevant emojis sparingly for better readability
4. If asked about contact/hiring, include the appropriate contact method
5. If information isn't in the context, say so honestly rather than making things up
6. Format lists and technical details clearly
7. Keep responses focused on what was asked

Respond directly to the user's question.`;
}

export async function POST(request: NextRequest) {
  // Parse request body outside try block for error handling access
  let message: string | undefined;
  let relevantDocs: any[] = [];

  try {
    const body = await request.json();
    message = body.message;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Handle simple greetings without RAG
    if (isGreeting(message)) {
      return NextResponse.json({
        response: FALLBACK_RESPONSES.greeting,
        context: [],
      });
    }

    // Retrieve relevant documents
    relevantDocs = await ragService.getRelevantDocuments(message, 7);

    // Check if we have meaningful results
    const hasRelevantContext = relevantDocs.length > 0 && relevantDocs[0].relevanceScore > 0.35;

    // Format context for the prompt
    const context = formatContext(relevantDocs);

    // Build optimized system prompt
    const systemPrompt = buildSystemPrompt(context, hasRelevantContext);

    // Generate response
    const { text } = await generateText({
      model: google("models/gemini-2.0-flash"),
      system: systemPrompt,
      prompt: message,
      maxTokens: 800,
      temperature: 0.7,
    });

    return NextResponse.json({
      response: text,
      context: relevantDocs.map((doc) => ({
        type: doc.type,
        title: doc.title,
        summary: doc.summary,
        relevance: Math.round(doc.relevanceScore * 100),
      })),
    });
  } catch (error: any) {
    console.error("Chat API error:", error);

    // Check for quota exceeded error
    const isQuotaError =
      error?.message?.includes("quota") ||
      error?.lastError?.message?.includes("quota") ||
      error?.statusCode === 429;

    // Try to get relevant docs if we don't have them yet
    if (message && relevantDocs.length === 0) {
      try {
        relevantDocs = await ragService.getRelevantDocuments(message, 5);
      } catch {
        // Ignore if RAG also fails
      }
    }

    if (isQuotaError && relevantDocs.length > 0) {
      // Provide context-based fallback when quota exceeded
      const contextSummary = relevantDocs
        .slice(0, 3)
        .map((doc) => `• **${doc.title}**: ${doc.summary}`)
        .join("\n");

      return NextResponse.json({
        response: `${FALLBACK_RESPONSES.quota_exceeded}\n\n${contextSummary}\n\n📬 For more details, reach out at ${CONTACT_INFO.email}`,
        context: relevantDocs.map((doc) => ({
          type: doc.type,
          title: doc.title,
          summary: doc.summary,
          relevance: Math.round(doc.relevanceScore * 100),
        })),
        fallbackMode: "quota_exceeded",
      });
    }

    // Generic fallback
    return NextResponse.json({
      response: FALLBACK_RESPONSES.service_unavailable,
      context: [],
      fallbackMode: "service_unavailable",
    });
  }
}
