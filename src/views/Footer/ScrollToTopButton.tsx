"use client";

import { ArrowUp } from "lucide-react";

export default function ScrollToTopButton() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="glass-pill flex items-center gap-2 text-gray-400 hover:text-white text-sm cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" />
      Back to top
    </button>
  );
}
