"use client";

import { ExternalLink, Github } from "lucide-react";

import Image from "next/image";
import type { Project } from ".";
import { cn } from "@/lib/utils";
import { useInView, animateOnView } from "@/utils/useInView";
import { useCallback } from "react";

interface FeaturedProjectCardProps {
  project: Project;
  handleProjectClick: (project: Project) => void;
}

const FeaturedProjectCard = ({
  project,
  handleProjectClick,
}: FeaturedProjectCardProps) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });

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
      className={`mb-10 opacity-0 ${animateOnView(isInView, "animate-fade-in-up")} motion-reduce:opacity-100 motion-reduce:animate-none`}
    >
      <div
        role="button"
        tabIndex={0}
        className="glass-card glass-card-hover group cursor-pointer grid grid-cols-1 lg:grid-cols-2 relative overflow-hidden"
        onClick={() => handleProjectClick(project)}
        onKeyDown={handleKeyDown}
      >
        {/* Top accent gradient bar */}
        <div className="absolute top-0 left-0 right-0 h-px z-10 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

        {/* Left: Image */}
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          {/* Featured badge — solid dark backing so it stays readable over light screenshots */}
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-[10px] font-mono uppercase tracking-wider shadow-lg shadow-black/30">
              Featured Project
            </span>
          </div>

          {/* Year badge */}
          <div className="absolute bottom-4 left-4 z-10">
            <span className="px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/20 text-white text-xs font-mono shadow-lg shadow-black/30">
              {project.year}
            </span>
          </div>

          {/* Glassmorphic overlay on hover */}
          <div
            className="absolute inset-0 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(34,211,238,0.06), rgba(0,0,0,0.3))",
            }}
          >
            <span className="glass-pill text-white text-sm font-medium">
              View Details
            </span>
          </div>
        </div>

        {/* Right: Content */}
        <div className="p-8 lg:p-10 flex flex-col justify-center">
          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.category.map((cat) => (
              <span
                key={cat}
                className="glass-pill text-xs py-1.5 bg-cyan-500/10 border-cyan-500/25 text-cyan-300"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-2xl lg:text-3xl font-heading font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-gray-300 text-base leading-relaxed line-clamp-3 mb-6">
            {project.description}
          </p>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 text-gray-300 transition-colors duration-300 hover:border-cyan-500/30 hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleProjectClick(project);
              }}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg bg-gradient-to-r from-cyan-700 to-violet-600 text-white"
            >
              View Details
            </button>

            {project.githubUrl && project.githubUrl !== "#" && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="w-10 h-10 rounded-full glass-pill flex items-center justify-center p-0 hover:border-white/20 hover:bg-white/10"
              >
                <Github className="w-4 h-4 text-gray-300" />
              </a>
            )}

            {project.demoUrl && project.demoUrl !== "#" && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="w-10 h-10 rounded-full glass-pill flex items-center justify-center p-0 hover:border-white/20 hover:bg-white/10"
              >
                <ExternalLink className="w-4 h-4 text-gray-300" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProjectCard;
