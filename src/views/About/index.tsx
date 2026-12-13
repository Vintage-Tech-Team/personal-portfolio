/* eslint-disable react/no-unescaped-entities */
"use client";

import { Brain } from "lucide-react";
import { services } from "@/utils";

import { BorderBeam } from "@/components/border-beam";
import React from "react";
import { TiltSpotlight } from "@/components/TiltSpotlight";
import { SectionWrapper } from "@/hoc";
import { StaticImageData } from "next/image";
import { useInView, staggerDelay } from "@/utils/useInView";

interface ServiceItem {
  title: string;
  icon: StaticImageData;
  LucideIcon: React.ComponentType<{ className?: string }>;
  description: string;
}

const STATS = [
  { value: "15+", label: "Projects" },
  { value: "8+", label: "Years" },
] as const;

const AI_TERMINAL_LINES = [
  { text: "$ nest start --watch", color: "text-gray-300" },
  { text: "Loading: React · Next.js · NestJS", color: "text-amber-300" },
  { text: "PostgreSQL connected ✓", color: "text-cyan-400" },
  { text: "CI/CD pipeline green ✓", color: "text-cyan-400" },
  { text: "Shipping: Stay · EchoDrop · Touchtight", color: "text-cyan-400" },
] as const;

const StatCard = ({
  value,
  label,
  index,
}: {
  value: string;
  label: string;
  index: number;
}) => {
  const [ref, isInView] = useInView();

  return (
    <div
      ref={ref}
      className={`glass-card glass-card-hover p-6 flex flex-col items-center justify-center text-center opacity-0 ${isInView ? "animate-fade-in-up" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
      style={staggerDelay(index, 0.1)}
    >
      <span className="font-heading font-black text-4xl sm:text-5xl bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
        {value}
      </span>
      <span className="font-mono text-[11px] text-gray-400 uppercase tracking-[0.2em] mt-2">
        {label}
      </span>
    </div>
  );
};

const ServiceCard = ({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) => {
  const [ref, isInView] = useInView();
  const IconComponent = service.LucideIcon;

  return (
    <div
      ref={ref}
      className={`glass-card glass-card-hover p-6 group relative opacity-0 ${isInView ? "animate-fade-in-up" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
      style={staggerDelay(index, 0.1)}
    >
      <BorderBeam
        size={150}
        duration={15}
        colorFrom="#22d3ee"
        colorTo="#a78bfa"
        delay={index * 0.4}
        className="motion-reduce:hidden"
      />

      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <IconComponent className="w-6 h-6 text-cyan-400" />
        </div>
        <h4 className="text-white text-lg font-bold mb-2">{service.title}</h4>
        <p className="text-sm text-gray-400 leading-relaxed">
          {service.description}
        </p>
      </div>
    </div>
  );
};

const AITerminalCard = () => {
  const [ref, isInView] = useInView();

  return (
    <div
      ref={ref}
      className={`glass-card p-5 opacity-0 ${isInView ? "animate-fade-in-up" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
      style={{ animationDelay: "0.3s" }}
    >
      {/* Terminal dots */}
      <div className="flex items-center gap-1.5 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
      </div>

      <div className="space-y-2 font-mono text-xs sm:text-sm">
        {AI_TERMINAL_LINES.map((line, i) => (
          <p key={i} className={line.color}>
            {line.text}
          </p>
        ))}
      </div>
    </div>
  );
};

const About = () => {
  const [headerRef, headerInView] = useInView();
  const [mainCardRef, mainCardInView] = useInView();
  const [agenticRef, agenticInView] = useInView();
  const displayedServices = services.slice(0, 3) as ServiceItem[];
  const agenticService = services[3] as ServiceItem | undefined;

  return (
    <div className="relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`mb-12 opacity-0 ${headerInView ? "animate-reveal-blur" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <p className="sectionSubText mb-0">Introduction</p>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="sectionHeadText bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="mt-4 h-px w-32 bg-gradient-to-r from-cyan-500/50 to-transparent" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {/* Large Card: About Summary (col-span-2, row-span-2) */}
          <TiltSpotlight className="sm:col-span-2 sm:row-span-2" maxTilt={4}>
          <div
            ref={mainCardRef}
            className={`h-full glass-card glass-card-hover p-8 sm:p-10 group relative opacity-0 ${mainCardInView ? "animate-fade-in-right" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
          >
            <BorderBeam
              size={250}
              duration={15}
              colorFrom="#22d3ee"
              colorTo="#a78bfa"
              className="motion-reduce:hidden"
            />

            {/* Corner glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Badge */}
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-400 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-6">
                Who I Am
              </span>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 leading-tight">
                Building modern apps that{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  deliver real results
                </span>
              </h3>

              {/* Paragraphs */}
              <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I&apos;m a full-stack engineer based in Lahore, Pakistan, with{" "}
                  <span className="font-semibold text-white">
                    8+ years of experience
                  </span>{" "}
                  building modern web applications using JavaScript, TypeScript,
                  React, Node, NestJS, and Express.
                </p>
                <p>
                  I love tackling tough problems, optimizing systems, and writing
                  code that ships. At Mavric I&apos;ve led a team of 4 engineers
                  delivering high-performance products with{" "}
                  <span className="font-semibold text-white">
                    React, Next.js, and NestJS
                  </span>
                  — from coaching platforms and SaaS dashboards to live
                  marketplaces like Stay.
                </p>
                <p>
                  I care about clean architecture, mentorship, and client
                  outcomes. Open to remote roles and collaborations where strong
                  full-stack ownership makes a difference.
                </p>
              </div>
            </div>
          </div>
          </TiltSpotlight>

          {/* Medium Card: Agentic AI (featured service) */}
          {agenticService && (
            <div
              ref={agenticRef}
              className={`glass-card glass-card-hover p-6 group relative opacity-0 ${agenticInView ? "animate-fade-in-up" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
              style={{ animationDelay: "0.2s" }}
            >
              <BorderBeam
                size={150}
                duration={15}
                colorFrom="#22d3ee"
                colorTo="#f59e0b"
                className="motion-reduce:hidden"
              />

              {/* Violet corner glow */}
              <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Brain className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-white text-lg font-bold mb-2">
                  {agenticService.title}
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {agenticService.description}
                </p>
              </div>
            </div>
          )}

          {/* Two Small Stat Cards */}
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} index={i} />
          ))}

          {/* Three Medium Service Cards (first 3 from constants) */}
          {displayedServices.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}

          {/* AI Terminal Card */}
          <AITerminalCard />
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(About, "about");
