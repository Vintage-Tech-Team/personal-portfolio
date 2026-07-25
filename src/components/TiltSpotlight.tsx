"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface TiltSpotlightProps {
  children: React.ReactNode;
  className?: string;
  /** Max tilt angle in degrees */
  maxTilt?: number;
}

/**
 * Wraps content in a 3D tilt-on-hover card with a cursor-following spotlight.
 * Pure CSS-variable updates on mousemove — no re-renders, no animation libs.
 * Disabled automatically for touch devices and prefers-reduced-motion.
 */
export function TiltSpotlight({
  children,
  className = "",
  maxTilt = 7,
}: TiltSpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [disabled, setDisabled] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    setDisabled(reducedMotion || coarsePointer);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el || disabled) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      el.style.transform = `perspective(900px) rotateX(${-py * maxTilt}deg) rotateY(${px * maxTilt}deg)`;
    },
    [disabled, maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-host relative transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
      <div className="spotlight-layer rounded-2xl" />
    </div>
  );
}

export default TiltSpotlight;
