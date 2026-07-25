"use client";

import { Category, Project } from "@/views/Works";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExternalLink, Github, Search, X } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import Masonry from "react-masonry-css";
import ProjectCard from "@/views/Works/ProjectCard";
import { projects } from "@/utils";

// Define breakpoints for the masonry layout
const breakpointColumnsObj = {
  default: 5, // Large screens (4K and big desktops)
  1600: 4, // Large desktops
  1200: 3, // Standard desktops
  992: 2, // Tablets (Landscape)
  768: 2, // Tablets (Portrait)
  576: 1, // Large mobile screens
  400: 1, // Small mobile screens
};

const ProjectsListingContent = () => {
  // State for filtering and search
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter projects based on category and search query
  useEffect(() => {
    let result = projects;

    // Filter by category
    if (selectedCategory !== "All") {
      result = result.filter((project) =>
        project.category.includes(selectedCategory)
      );
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (project) =>
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.techStack.some((tech) => tech.toLowerCase().includes(query))
      );
    }

    setFilteredProjects(result);
  }, [selectedCategory, searchQuery]);

  // Handle project click
  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  // Get unique tech stacks for filtering
  const allCategories = [
    "All",
    "Frontend",
    "Backend",
    "AI",
    "Open Source",
    "Full Stack",
  ];

  return (
    <div className="relative px-5 md:px-10 py-20 lg:py-[120px] overflow-hidden">
      <p className={`sectionSubText mb-2`}>My work</p>
      <h1 className={`sectionHeadText bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent`}>Full-Stack Projects</h1>
      <div className="w-full flex">
        <p className="mt-3 text-secondary text-[17px]  leading-[30px]">
          Following projects showcase my skills and experience through
          real-world examples of my work. Each project is briefly described with
          links to code repositories and live demos in it. It reflects my
          ability to solve complex problems, work with different technologies,
          and manage projects effectively.
        </p>
      </div>
      <div className="py-8 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="w-full md:w-auto overflow-x-auto">
          <Tabs
            defaultValue="All"
            className="w-full"
            onValueChange={(value) => setSelectedCategory(value as Category)}
          >
            <TabsList className="bg-tertiary flex w-max min-w-full">
              {allCategories.map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="px-4 py-2 whitespace-nowrap data-[state=active]:bg-[#5651e5] data-[state=active]:text-white"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="relative w-full md:w-64 mt-4 md:mt-0">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary h-4 w-4" />
          <Input
            type="text"
            placeholder="Search projects..."
            className="pl-10 bg-tertiary border-gray-700 text-white w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      {filteredProjects.length > 0 ? (
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="flex w-auto -ml-4"
          columnClassName="pl-4 bg-clip-padding"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              index={index}
              project={project}
              handleProjectClick={handleProjectClick}
            />
          ))}
        </Masonry>
      ) : (
        <div className="text-center py-12">
          <p className="text-secondary">
            No projects found matching your criteria.
          </p>
          <Button
            variant="outline"
            className="mt-4 text-black"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
          >
            Reset Filters
          </Button>
        </div>
      )}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-tertiary text-white border-gray-800 max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {selectedProject?.title}
            </DialogTitle>
            <DialogDescription className="text-secondary">
              {selectedProject?.category.join(" • ")} • {selectedProject?.year}
            </DialogDescription>
          </DialogHeader>
          <DialogClose className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground text-white hover:text-white">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>

          {selectedProject && (
            <div className="mt-4">
              <Image
                src={selectedProject.thumbnail || "/placeholder.svg"}
                alt={selectedProject.title}
                width={800}
                height={500}
                className="w-full h-auto rounded-lg mb-6 object-cover"
              />

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-secondary">
                  {selectedProject.longDescription}
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, index) => (
                    <p
                      key={index}
                      className={`text-[14px] ${selectedProject.color}`}
                    >
                      #{tech}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <Button
                  asChild
                  className="flex items-center gap-2 bg-gradient-to-r from-[#5651e5] to-[#709dff] hover:opacity-90"
                >
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="flex items-center gap-2 black-gradient text-white border-none"
                >
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" />
                    View Code
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
export default ProjectsListingContent;
