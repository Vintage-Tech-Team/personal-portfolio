"use client";

import Image from "next/image";
import type { Project } from ".";
import React from "react";
import { cn } from "@/lib/utils";
import { useInView, animateOnView, staggerDelay } from "@/utils/useInView";
import { useCallback } from "react";

const VISIBLE_TECH_COUNT_DEFAULT = 4;
const VISIBLE_TECH_COUNT_WIDE = 6;

const ProjectCard = React.memo(
  ({
    index,
    project,
    handleProjectClick,
    isWide = false,
  }: {
    project: Project;
    index: number;
    handleProjectClick: (input: Project) => void;
    isWide?: boolean;
  }) => {
    const [ref, isInView] = useInView({ threshold: 0.1 });
    const visibleTechCount = isWide
      ? VISIBLE_TECH_COUNT_WIDE
      : VISIBLE_TECH_COUNT_DEFAULT;
    const remainingTech = project.techStack.length - visibleTechCount;

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleProjectClick(project);
        }
      },
      [handleProjectClick, project]
    );

    return (
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        className={`h-full cursor-pointer opacity-0 hover:-translate-y-1 transition-transform duration-300 motion-reduce:opacity-100 motion-reduce:animate-none ${animateOnView(isInView, "animate-fade-in-up")}`}
        style={staggerDelay(index)}
        onClick={() => handleProjectClick(project)}
        onKeyDown={handleKeyDown}
      >
        <div className="glass-card glass-card-hover h-full p-5 flex flex-col group relative">
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* Image container */}
          <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />

            {/* Category badge — solid dark backing so it stays readable over light screenshots */}
            <div className="absolute top-3 left-3 z-10">
              <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-[10px] font-mono uppercase tracking-wider shadow-lg shadow-black/30">
                {project.category[0]}
              </span>
            </div>

            {/* Year badge */}
            <div className="absolute top-3 right-3 z-10">
              <span className="px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/20 text-white text-xs font-mono shadow-lg shadow-black/30">
                {project.year}
              </span>
            </div>

            {/* Hover overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, rgba(34,211,238,0.06), rgba(0,0,0,0.5))",
              }}
            >
              <span className="glass-pill text-white text-sm font-medium">
                View Details
              </span>
            </div>
          </div>

          {/* Title — clamped so rows align regardless of title length */}
          <h3
            className={cn(
              "text-white font-heading font-bold group-hover:text-cyan-300 transition-colors duration-300 mb-2",
              isWide
                ? "text-xl line-clamp-1"
                : "text-lg line-clamp-2 min-h-[3.5rem]"
            )}
          >
            {project.title}
          </h3>

          {/* Description */}
          <p
            className={cn(
              "text-gray-400 text-sm leading-relaxed mb-4 flex-1",
              isWide ? "line-clamp-3" : "line-clamp-2"
            )}
          >
            {project.description}
          </p>

          {/* Tech stack pills — pinned to the card bottom */}
          <div className="flex flex-wrap gap-1.5 mt-auto">
            {project.techStack.slice(0, visibleTechCount).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full text-xs bg-white/[0.04] border border-white/10 text-gray-300 transition-colors duration-300 hover:border-cyan-500/30 hover:text-white"
              >
                {tech}
              </span>
            ))}
            {remainingTech > 0 && (
              <span className="px-2.5 py-1 rounded-full text-xs bg-white/[0.04] border border-white/10 text-gray-400">
                +{remainingTech}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }
);

ProjectCard.displayName = "ProjectCard";

export default ProjectCard;
