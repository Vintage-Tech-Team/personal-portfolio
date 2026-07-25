"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExternalLink, Github, Sparkles, X } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import React, { useMemo, useState } from "react";
import { projects } from "@/utils";

import FeaturedProjectCard from "./FeaturedProjectCard";
import Link from "next/link";
import ProjectCard from "./ProjectCard";
import { cn } from "@/lib/utils";
import { useInView } from "@/utils/useInView";

const INITIAL_VISIBLE_COUNT = 5;

// Define project types
export type TechStack = string;
export type Category =
  | "Frontend"
  | "Backend"
  | "AI"
  | "Open Source"
  | "Full Stack"
  | "All";

type Tags = {
  name: string;
  color: string;
};
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: StaticImageData;
  category: Category[];
  techStack: TechStack[];
  year: number;
  githubUrl: string;
  demoUrl: string;
  color: string;
  tags: Tags[];
}

const ALL_CATEGORIES: Category[] = [
  "All",
  "Frontend",
  "Backend",
  "AI",
  "Open Source",
  "Full Stack",
];

const Works = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [headerRef, headerInView] = useInView();
  const [descRef, descInView] = useInView();
  const [ctaRef, ctaInView] = useInView();

  // Filter projects based on category
  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return projects;
    }
    return projects.filter((project) =>
      project.category.includes(selectedCategory)
    );
  }, [selectedCategory]);

  // Split into featured (first) and remaining; the full list lives on /projects
  const featuredProject = filteredProjects[0] ?? null;
  const visibleProjects = filteredProjects
    .slice(1)
    .slice(0, INITIAL_VISIBLE_COUNT);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category);
  };

  return (
    <section className="paddingX max-w-7xl mx-auto relative z-0">
      <span id="work">&nbsp;</span>

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 overflow-hidden">
        {/* Header Section */}
        <div
          ref={headerRef}
          className={`mb-8 opacity-0 ${headerInView ? "animate-reveal-blur" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <p className="sectionSubText mb-0">My work</p>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="sectionHeadText bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            Projects
          </h2>
          <div className="mt-4 h-px w-32 bg-gradient-to-r from-cyan-500/50 to-transparent" />
        </div>

        {/* Description */}
        <p
          ref={descRef}
          className={`mt-3 text-gray-300 text-base sm:text-lg max-w-3xl leading-relaxed mb-12 opacity-0 ${descInView ? "animate-fade-in-up" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
          style={{ animationDelay: "0.1s" }}
        >
          Following projects showcase my skills and experience through
          real-world examples of my work. Each project is briefly described with
          links to code repositories and live demos. They reflect my ability to
          solve complex problems, work with different technologies, and manage
          projects effectively.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-12">
          {ALL_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={cn(
                "glass-pill text-sm text-gray-400 hover:text-white transition-transform duration-200 hover:scale-105 active:scale-95",
                selectedCategory === category && "glass-pill-active"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Layout */}
        {filteredProjects.length > 0 ? (
          <div
            key={selectedCategory}
            className="animate-fade-in motion-reduce:animate-none"
          >
            {/* Featured Project */}
            {featuredProject && (
              <FeaturedProjectCard
                project={featuredProject}
                handleProjectClick={handleProjectClick}
              />
            )}

            {/* Remaining Projects Grid */}
            {visibleProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
                {visibleProjects.map((project, index) => (
                  <div
                    key={project.id}
                    className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}
                  >
                    <ProjectCard
                      index={index}
                      project={project}
                      handleProjectClick={handleProjectClick}
                      isWide={index < 2}
                    />
                  </div>
                ))}
              </div>
            )}

          </div>
        ) : (
          <div
            key="no-results"
            className="text-center py-16 animate-fade-in-up motion-reduce:animate-none"
          >
            <div className="glass-card p-12 max-w-md mx-auto flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500/15 to-violet-500/15 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-400 text-lg font-medium">
                No projects found in this category.
              </p>
              <button
                type="button"
                onClick={() => handleCategoryChange("All")}
                className="mt-2 glass-pill text-sm text-cyan-300 hover:text-white"
              >
                View All Projects
              </button>
            </div>
          </div>
        )}

        {/* See All Button */}
        {filteredProjects.length > 0 && (
          <div
            ref={ctaRef}
            className={`flex items-center justify-center my-12 opacity-0 ${ctaInView ? "animate-fade-in-up" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
          >
            <Link
              href="/projects"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-700 to-violet-600 text-white font-bold text-sm shadow-xl hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300"
            >
              <span>See All Projects</span>
              <ExternalLink className="w-5 h-5 animate-nudge-x motion-reduce:animate-none" />
            </Link>
          </div>
        )}

        {/* Project Detail Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="glass-card text-white border-white/10 max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl p-0">
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
            </div>

            {/* Top decorative line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

            <div className="relative z-10">
              <DialogHeader className="p-8 pb-6 border-b border-white/10">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <DialogTitle className="text-3xl font-bold mb-2 bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
                      {selectedProject?.title}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400 flex items-center gap-2 mt-2">
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      <span>
                        {selectedProject?.category.join(" / ")} &middot;{" "}
                        {selectedProject?.year}
                      </span>
                    </DialogDescription>
                  </div>
                  <DialogClose className="absolute right-4 top-4 z-50 p-2 hover:bg-white/10 rounded-xl transition-colors text-gray-400 hover:text-white">
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close</span>
                  </DialogClose>
                </div>
              </DialogHeader>

              {selectedProject && (
                <div className="p-8 space-y-8">
                  {/* Project Image */}
                  <div className="relative rounded-2xl overflow-hidden border border-white/10">
                    <Image
                      src={selectedProject.thumbnail}
                      alt={selectedProject.title}
                      width={1200}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <div className="w-1 h-6 bg-cyan-400 rounded-full" />
                      Description
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-base">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <div className="w-1 h-6 bg-cyan-400 rounded-full" />
                      Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.techStack.map((tech, index) => (
                        <span
                          key={tech}
                          className="px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-300 text-sm font-medium animate-scale-in motion-reduce:animate-none"
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <div className="w-1 h-6 bg-cyan-400 rounded-full" />
                      Tags
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag.name}
                          className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 font-medium text-gray-300"
                        >
                          #{tag.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    {selectedProject.demoUrl &&
                      selectedProject.demoUrl !== "#" && (
                        <a
                          href={selectedProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-700 to-violet-600 text-white font-semibold shadow-xl hover:shadow-2xl hover:shadow-violet-500/30 hover:scale-105 active:scale-95 transition-all duration-300"
                        >
                          <ExternalLink className="w-5 h-5" />
                          Live Demo
                        </a>
                      )}
                    {selectedProject.githubUrl &&
                      selectedProject.githubUrl !== "#" && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-semibold hover:scale-105 active:scale-95 transition-all duration-300"
                        >
                          <Github className="w-5 h-5" />
                          View Code
                        </a>
                      )}
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Works;
