import { NextRequest, NextResponse } from "next/server";
import { getRAGService } from "@/lib/rag-service";

/**
 * Admin endpoint to refresh RAG data
 * This clears the cache and re-populates the vector database
 *
 * POST /api/admin/refresh-rag
 * Headers: x-admin-key: <ADMIN_SECRET_KEY from env>
 */
export async function POST(request: NextRequest) {
  try {
    // Basic auth check - require admin key in header
    const adminKey = request.headers.get("x-admin-key");
    const expectedKey = process.env.ADMIN_SECRET_KEY;

    if (!expectedKey || adminKey !== expectedKey) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const ragService = getRAGService();

    // Check if using local fallback
    const isLocalFallback = ragService.isUsingLocalFallback();

    if (isLocalFallback) {
      // For local fallback, just clear the search cache
      // The data will be reloaded from JSON on next request
      return NextResponse.json({
        success: true,
        message: "RAG service is using local fallback. Restart the server to reload JSON data.",
        mode: "local_fallback"
      });
    }

    // Refresh Qdrant data
    await ragService.refreshData();

    const stats = ragService.getPortfolioStats();
    const collectionStats = await ragService.getCollectionStats();

    return NextResponse.json({
      success: true,
      message: "RAG data refreshed successfully",
      mode: "qdrant",
      portfolioStats: stats,
      collectionStats: {
        name: collectionStats.name,
        pointsCount: collectionStats.pointsCount,
        vectorsCount: collectionStats.vectorsCount
      }
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: "Failed to refresh RAG data",
        details: error.message
      },
      { status: 500 }
    );
  }
}

/**
 * GET endpoint to check RAG service status
 */
export async function GET(request: NextRequest) {
  try {
    const adminKey = request.headers.get("x-admin-key");
    const expectedKey = process.env.ADMIN_SECRET_KEY;

    if (!expectedKey || adminKey !== expectedKey) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const ragService = getRAGService();
    const isLocalFallback = ragService.isUsingLocalFallback();
    const portfolioStats = ragService.getPortfolioStats();

    const response: any = {
      status: "ok",
      mode: isLocalFallback ? "local_fallback" : "qdrant",
      portfolioStats
    };

    if (!isLocalFallback) {
      try {
        const collectionStats = await ragService.getCollectionStats();
        response.collectionStats = {
          name: collectionStats.name,
          pointsCount: collectionStats.pointsCount,
          vectorsCount: collectionStats.vectorsCount
        };
      } catch {
        response.collectionError = "Failed to get Qdrant collection stats";
      }
    }

    return NextResponse.json(response);
  } catch (error: any) {
    return NextResponse.json(
      {
        error: "Failed to get RAG status",
        details: error.message
      },
      { status: 500 }
    );
  }
}
