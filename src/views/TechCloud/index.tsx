"use client";

import IconCloud from "@/components/icon-cloud";
import { SectionWrapper } from "@/hoc";
import { useInView } from "@/utils/useInView";

const slugs = [
  "typescript",
  "javascript",
  "react",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "amazonwebservices",
  "postgresql",
  "firebase",
  "vercel",
  "testinglibrary",
  "jest",
  "cypress",
  "docker",
  "git",
  "jira",
  "github",
  "gitlab",
  "visualstudiocode",
  "figma",
  "antdesign",
  "tailwindcss",
  "bootstrap",
  "mui",
  "python",
  "openai",
  "googlegemini",
  "anthropic",
  "langchain",
  "huggingface",
  "pytorch",
  "supabase",
  "neondatabase",
  "typeorm",
  "chakraui",
  "nestjs",
  "auth0",
];

function TechCloud() {
  const [headerRef, headerInView] = useInView();
  const [cloudRef, cloudInView] = useInView();

  return (
    <div className="relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 paddingX max-w-7xl mx-auto">
        {/* Header Section */}
        <div
          ref={headerRef}
          className={`mb-12 opacity-0 ${headerInView ? "animate-reveal-blur" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <p className="sectionSubText mb-0 text-center">What I excel at</p>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="sectionHeadText text-center bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            Skills
          </h2>
        </div>

        {/* Icon Cloud Container */}
        <div
          ref={cloudRef}
          className={`opacity-0 ${cloudInView ? "animate-scale-in" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
        >
          <div className="glass-card max-w-[40rem] mx-auto">
            <div className="relative w-full h-[500px] sm:h-[600px] flex items-center justify-center">
              <div className="w-full h-full">
                <IconCloud iconSlugs={slugs} />
              </div>
            </div>

            {/* Info text */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
              <div
                className={`px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm opacity-0 ${cloudInView ? "animate-fade-in-up" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
                style={{ animationDelay: "0.5s" }}
              >
                <p className="text-gray-400 text-xs font-medium text-center">
                  Hover or click to interact
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default SectionWrapper(TechCloud, "");
