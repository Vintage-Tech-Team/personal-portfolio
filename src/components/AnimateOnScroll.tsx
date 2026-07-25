"use client";

import { useInView, animateOnView, staggerDelay } from "@/utils/useInView";

type AnimationName =
  | "fade-in"
  | "fade-in-up"
  | "fade-in-down"
  | "fade-in-left"
  | "fade-in-right"
  | "scale-in"
  | "slide-up"
  | "slide-down";

interface AnimateOnScrollProps {
  readonly children: React.ReactNode;
  readonly animation?: AnimationName;
  readonly delay?: number;
  readonly className?: string;
  readonly threshold?: number;
  readonly rootMargin?: string;
}

/**
 * Lightweight client component that triggers CSS animations on scroll.
 * Replaces framer-motion's whileInView pattern with Intersection Observer + Tailwind animations.
 *
 * Usage:
 *   <AnimateOnScroll animation="fade-in-up" delay={0.2}>
 *     <div>Content appears with animation</div>
 *   </AnimateOnScroll>
 */
export default function AnimateOnScroll({
  children,
  animation = "fade-in-up",
  delay = 0,
  className = "",
  threshold = 0.1,
  rootMargin = "0px",
}: AnimateOnScrollProps) {
  const [ref, isInView] = useInView<HTMLDivElement>({
    threshold,
    rootMargin,
    once: true,
  });

  const delayStyle = delay > 0 ? staggerDelay(0, delay) : undefined;

  return (
    <div
      ref={ref}
      className={`opacity-0 ${animateOnView(isInView, `animate-${animation}`)} ${className} motion-reduce:animate-none motion-reduce:opacity-100`}
      style={delayStyle}
    >
      {children}
    </div>
  );
}
