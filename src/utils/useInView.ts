"use client";

import { useCallback, useEffect, useState } from "react";

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

/**
 * Lightweight Intersection Observer hook to trigger CSS animations.
 * Replaces framer-motion's whileInView behavior.
 *
 * Returns a callback ref (compatible with any JSX `ref` prop) and a boolean.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
): [(node: T | null) => void, boolean] {
  const { threshold = 0.1, rootMargin = "0px", once = true } = options;
  const [node, setNode] = useState<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  const setRef = useCallback((el: T | null) => {
    setNode(el);
  }, []);

  useEffect(() => {
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) {
            observer.unobserve(node);
          }
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [node, threshold, rootMargin, once]);

  return [setRef, isInView];
}

/**
 * CSS class helper: returns animation classes when element is in view.
 * Use with opacity-0 base class to create reveal-on-scroll effects.
 *
 * Example: className={`opacity-0 ${animateOnView(isInView, "animate-fade-in-up")}`}
 */
export function animateOnView(isInView: boolean, animationClass: string): string {
  return isInView ? animationClass : "";
}

/**
 * Generate stagger delay style for children in a list.
 * Returns inline style with animation-delay based on index.
 *
 * Example: style={staggerDelay(index, 0.1)}
 */
export function staggerDelay(
  index: number,
  delayPerItem: number = 0.1
): React.CSSProperties {
  return {
    animationDelay: `${index * delayPerItem}s`,
  };
}
