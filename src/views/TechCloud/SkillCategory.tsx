"use client";

import { cn } from "@/lib/utils";
import { useInView, staggerDelay } from "@/utils/useInView";
import { type LucideIcon } from "lucide-react";

interface Skill {
  name: string;
  proficiency: number;
}

interface SkillCategoryData {
  title: string;
  color: string;
  skills: Skill[];
  icon: LucideIcon;
}

interface SkillCategoryProps {
  category: SkillCategoryData;
  index: number;
}

interface CategoryStyles {
  pill: string;
  pillBorder: string;
  pillGlow: string;
  iconBg: string;
  iconText: string;
  label: string;
}

const baseVariant: CategoryStyles = {
  pill: "bg-white/[0.04] text-gray-300",
  pillBorder: "border-white/10 hover:border-cyan-500/30",
  pillGlow: "hover:shadow-[0_0_12px_rgba(34,211,238,0.12)]",
  iconBg: "bg-cyan-500/10",
  iconText: "text-cyan-400",
  label: "text-cyan-400",
};

const colorMap: Record<string, CategoryStyles> = {
  violet: { ...baseVariant },
  cyan: { ...baseVariant },
  amber: { ...baseVariant },
  emerald: { ...baseVariant },
  blue: { ...baseVariant },
};

export default function SkillCategory({ category, index }: SkillCategoryProps) {
  const [ref, isInView] = useInView();
  const colors = colorMap[category.color] ?? colorMap.cyan;
  const Icon = category.icon;

  return (
    <div
      ref={ref}
      className={cn(
        "opacity-0",
        isInView ? "animate-fade-in-up" : "",
        "motion-reduce:animate-none motion-reduce:opacity-100"
      )}
      style={staggerDelay(index, 0.1)}
    >
      {/* Category label */}
      <div className="flex items-center gap-2 mb-3">
        <div
          className={cn(
            "w-6 h-6 rounded-md flex items-center justify-center",
            colors.iconBg
          )}
        >
          <Icon className={cn("w-3.5 h-3.5", colors.iconText)} />
        </div>
        <span className={cn("text-xs font-semibold uppercase tracking-wider", colors.label)}>
          {category.title}
        </span>
      </div>

      {/* Skill pills */}
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill.name}
            className={cn(
              "inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border backdrop-blur-sm transition-all duration-200",
              colors.pill,
              colors.pillBorder,
              colors.pillGlow
            )}
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}
