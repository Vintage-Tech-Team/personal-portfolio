"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";

interface VelocityScrollProps {
  text: string;
  text2: string;
  default_velocity?: number;
  className?: string;
}

interface MarqueeRowProps {
  children: string;
  direction?: "left" | "right";
  speed?: number;
  className?: string;
}

function MarqueeRow({
  children,
  direction = "left",
  speed = 30,
  className,
}: MarqueeRowProps) {
  const [repetitions, setRepetitions] = useState(4);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const calculateRepetitions = () => {
      if (containerRef.current && textRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const textWidth = textRef.current.offsetWidth;
        const newRepetitions = Math.ceil(containerWidth / textWidth) + 2;
        setRepetitions(newRepetitions);
      }
    };

    calculateRepetitions();
    window.addEventListener("resize", calculateRepetitions);
    return () => window.removeEventListener("resize", calculateRepetitions);
  }, [children]);

  const animationDirection = direction === "left" ? "normal" : "reverse";

  return (
    <div
      className="w-full overflow-hidden whitespace-nowrap"
      ref={containerRef}
    >
      <div
        className={cn("inline-block motion-reduce:animate-none", className)}
        style={{
          animation: `marquee ${speed}s linear infinite`,
          animationDirection,
        }}
      >
        {Array.from({ length: repetitions }).map((_, i) => (
          <span key={i} ref={i === 0 ? textRef : null}>
            {children}{" "}
          </span>
        ))}
      </div>
    </div>
  );
}

export function VelocityScroll({
  text,
  text2,
  default_velocity = 5,
  className,
}: VelocityScrollProps) {
  const speed = Math.max(10, 50 / default_velocity);

  return (
    <section className="relative w-full">
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <MarqueeRow direction="left" speed={speed} className={className}>
        {text}
      </MarqueeRow>
      <MarqueeRow direction="right" speed={speed} className={className}>
        {text2}
      </MarqueeRow>
    </section>
  );
}
