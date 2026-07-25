"use client";

import {
  ArrowUpRight,
  BookOpen,
  GitFork,
  Github,
  GraduationCap,
  Star,
  Users,
} from "lucide-react";

import { BorderBeam } from "@/components/border-beam";
import React from "react";
import { TiltSpotlight } from "@/components/TiltSpotlight";
import { SectionWrapper } from "@/hoc";
import { useInView, staggerDelay } from "@/utils/useInView";

const CURRICULUM_TOPICS = [
  "OpenAI Agents SDK",
  "MCP",
  "A2A",
  "Dapr",
  "Kubernetes",
] as const;

const GITHUB_STATS = [
  { icon: Users, value: "584", label: "GitHub Followers" },
  { icon: GitFork, value: "779★", label: "panaverse/learn-nextjs" },
] as const;

const FlagshipRepoCard = () => {
  const [ref, isInView] = useInView<HTMLAnchorElement>();

  return (
    <TiltSpotlight className="sm:col-span-2 sm:row-span-2" maxTilt={4}>
    <a
      ref={ref}
      href="https://github.com/panaversity/learn-agentic-ai"
      target="_blank"
      rel="noopener noreferrer"
      className={`h-full glass-card glass-card-hover p-8 sm:p-10 group relative block cursor-pointer opacity-0 ${isInView ? "animate-tilt-in" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
    >
      <BorderBeam
        size={250}
        duration={15}
        colorFrom="#22d3ee"
        colorTo="#a78bfa"
        className="motion-reduce:hidden"
      />

      {/* Corner glow */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-aurora motion-reduce:animate-none" />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start justify-between mb-6">
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-400 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10">
            Panaversity Contributor
          </span>
          <ArrowUpRight className="w-5 h-5 text-gray-400 transition-all duration-300 group-hover:text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>

        <div className="flex items-center gap-3 mb-4">
          <Github className="w-8 h-8 text-white" />
          <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
            learn-agentic-ai
          </h3>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <Star className="w-5 h-5 text-cyan-400 fill-cyan-400" />
          <span className="font-heading font-black text-3xl brand-gradient-text">
            4.2k stars
          </span>
        </div>

        <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
          The open-source agentic AI curriculum training developers worldwide —
          covering agent architectures, protocols, and cloud-native deployment
          patterns end to end.
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {CURRICULUM_TOPICS.map((topic) => (
            <span
              key={topic}
              className="font-mono text-xs text-cyan-300 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 transition-colors duration-200 group-hover:border-cyan-500/30"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </a>
    </TiltSpotlight>
  );
};

const BookCard = () => {
  const [ref, isInView] = useInView<HTMLAnchorElement>();

  return (
    <a
      ref={ref}
      href="https://agentfactory.panaversity.org"
      target="_blank"
      rel="noopener noreferrer"
      className={`glass-card glass-card-hover p-6 group relative block cursor-pointer opacity-0 ${isInView ? "animate-tilt-in" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
      style={{ animationDelay: "0.15s" }}
    >
      <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <BookOpen className="w-6 h-6 text-cyan-400" />
          </div>
          <ArrowUpRight className="w-4 h-4 text-gray-400 transition-all duration-300 group-hover:text-cyan-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        <h4 className="text-white text-lg font-bold mb-2">
          {'"The AI Agent Factory"'}
        </h4>
        <p className="text-sm text-gray-400 leading-relaxed">
          Co-contributor to the spec-driven, AI-native engineering book — read
          by <span className="text-white font-semibold">22,000+ learners</span>
          .
        </p>
      </div>
    </a>
  );
};

const MentorCard = () => {
  const [ref, isInView] = useInView();

  return (
    <div
      ref={ref}
      className={`glass-card glass-card-hover p-6 group relative opacity-0 ${isInView ? "animate-tilt-in" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
      style={{ animationDelay: "0.25s" }}
    >
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <GraduationCap className="w-6 h-6 text-cyan-400" />
        </div>
        <h4 className="text-white text-lg font-bold mb-2">PIAIC Mentor</h4>
        <p className="text-sm text-gray-400 leading-relaxed">
          Mentoring students in the Cloud Applied Generative AI Engineering
          program — bridging agentic AI theory with hands-on production
          practice.
        </p>
      </div>
    </div>
  );
};

const GithubStatCard = ({
  icon: Icon,
  value,
  label,
  index,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
  index: number;
}) => {
  const [ref, isInView] = useInView<HTMLAnchorElement>();

  return (
    <a
      ref={ref}
      href="https://github.com/hammad3912"
      target="_blank"
      rel="noopener noreferrer"
      className={`glass-card glass-card-hover p-6 flex flex-col items-center justify-center text-center cursor-pointer opacity-0 ${isInView ? "animate-scale-in" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
      style={staggerDelay(index, 0.1)}
    >
      <Icon className="w-5 h-5 text-gray-400 mb-2" />
      <span className="font-heading font-black text-3xl sm:text-4xl bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
        {value}
      </span>
      <span className="font-mono text-[11px] text-gray-400 uppercase tracking-[0.15em] mt-2">
        {label}
      </span>
    </a>
  );
};

const OpenSource = () => {
  const [headerRef, headerInView] = useInView();

  return (
    <div className="relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl animate-aurora motion-reduce:animate-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`mb-12 opacity-0 ${headerInView ? "animate-reveal-blur" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <p className="sectionSubText mb-0">Giving Back</p>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="sectionHeadText bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            Open Source & Community
          </h2>
          <div className="mt-4 h-px w-32 bg-gradient-to-r from-cyan-500/50 to-transparent" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          <FlagshipRepoCard />
          <BookCard />
          <MentorCard />
          {GITHUB_STATS.map((stat, i) => (
            <GithubStatCard
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              index={i}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(OpenSource, "open-source");
