"use client";

import dynamic from "next/dynamic";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "react-hot-toast";

// Lazy load ChatWidget for better initial performance
const ChatWidget = dynamic(() => import("@/components/ChatWidget"), {
  ssr: false,
  loading: () => null,
});

/**
 * ClientComponents - Wrapper for client-side only components
 * This allows us to use ssr: false in Next.js 15 Server Components
 */
export default function ClientComponents() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <ChatWidget />
      <Analytics />
      <SpeedInsights />
    </>
  );
}

