"use client";

import React, { useEffect } from "react";

import { Calendar } from "lucide-react";

interface CalendlyButtonProps {
  className?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
  children?: React.ReactNode;
}

// Update this URL with your actual Calendly link
const CALENDLY_URL = "https://calendly.com/hammad391200/new-meeting";

export default function CalendlyButton({
  className = "",
  variant = "primary",
  size = "md",
  showIcon = true,
  children,
}: CalendlyButtonProps) {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector(
        'script[src="https://assets.calendly.com/assets/external/widget.js"]'
      );
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  const openCalendly = () => {
    // @ts-expect-error Calendly is loaded via external script
    if (window.Calendly) {
      // @ts-expect-error Calendly is loaded via external script
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    } else {
      // Fallback: open in new tab if script hasn't loaded
      window.open(CALENDLY_URL, "_blank");
    }
  };

  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/50";

  const variants = {
    primary:
      "bg-gradient-to-r from-cyan-700 to-violet-600 text-white shadow-lg hover:shadow-cyan-500/25",
    secondary:
      "bg-gradient-to-r from-cyan-700 to-violet-600 text-white shadow-lg hover:shadow-cyan-500/25",
    outline:
      "bg-transparent border-2 border-cyan-500/50 hover:border-cyan-400 text-white hover:bg-cyan-500/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <>
      {/* Calendly CSS */}
      <link
        href="https://assets.calendly.com/assets/external/widget.css"
        rel="stylesheet"
      />

      <button
        onClick={openCalendly}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200`}
      >
        {showIcon && <Calendar className="w-4 h-4" />}
        {children || "Book a Call"}
      </button>
    </>
  );
}
