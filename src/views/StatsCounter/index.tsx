"use client";

import { Award, Briefcase, Code2, Users } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useInView } from "@/utils/useInView";

interface StatItem {
  id: number;
  value: number;
  suffix: string;
  label: string;
  icon: React.ElementType;
}

const stats: StatItem[] = [
  {
    id: 1,
    value: 5,
    suffix: "+",
    label: "Years Experience",
    icon: Briefcase,
  },
  {
    id: 2,
    value: 50,
    suffix: "+",
    label: "Projects Completed",
    icon: Code2,
  },
  {
    id: 3,
    value: 30,
    suffix: "+",
    label: "Happy Clients",
    icon: Users,
  },
  {
    id: 4,
    value: 99,
    suffix: "%",
    label: "Client Satisfaction",
    icon: Award,
  },
];

function AnimatedCounter({
  value,
  suffix,
  duration = 2000,
}: {
  value: number;
  suffix: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [inViewRef, isInView] = useInView<HTMLSpanElement>({ once: true, rootMargin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, value, duration]);

  return (
    <span ref={inViewRef}>
      {count}
      {suffix}
    </span>
  );
}

function StatCard({ stat, index }: { stat: StatItem; index: number }) {
  const Icon = stat.icon;

  return (
    <div
      className="group opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100"
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "forwards" }}
    >
      <div className="glass-card glass-card-hover p-6 sm:p-8 h-full">
        {/* Subtle corner glow */}
        <div className="absolute -top-12 -right-12 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Icon */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center mb-4">
            <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-400" />
          </div>

          {/* Number */}
          <div className="text-4xl sm:text-5xl lg:text-6xl font-black mb-2 text-white">
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          </div>

          {/* Label */}
          <p className="text-gray-400 text-sm sm:text-base font-medium group-hover:text-gray-300 transition-colors duration-300">
            {stat.label}
          </p>
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-cyan-400/60 group-hover:w-1/2 transition-all duration-500" />
      </div>
    </div>
  );
}

const StatsCounter = () => {
  return (
    <section className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.id} stat={stat} index={index} />
        ))}
      </div>
    </section>
  );
};

export default React.memo(StatsCounter);
