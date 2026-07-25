"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

import { experiences } from "@/utils";
import { SectionWrapper } from "@/hoc";
import { useInView } from "@/utils/useInView";

const COLLAPSED_POINTS = 2;
const MAX_VISIBLE_TAGS = 6;

interface ExperienceItem {
  readonly title: string;
  readonly company_name: string;
  readonly icon: any;
  readonly iconBg: string;
  readonly date: string;
  readonly points: readonly string[];
  readonly technologies?: readonly string[];
}

const TagRow = ({ technologies }: { technologies: readonly string[] }) => {
  const visibleTags = technologies.slice(0, MAX_VISIBLE_TAGS);
  const overflowTagCount = technologies.length - visibleTags.length;

  if (visibleTags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {visibleTags.map((tech, techIndex) => (
        <span
          key={`tech-${techIndex}`}
          className="text-xs px-2.5 py-1 rounded-full font-medium bg-white/[0.04] border border-white/10 text-gray-300"
        >
          {tech}
        </span>
      ))}
      {overflowTagCount > 0 && (
        <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-white/[0.04] border border-white/10 text-gray-400">
          +{overflowTagCount} more
        </span>
      )}
    </div>
  );
};

const Bullet = ({ text }: { text: string }) => (
  <li className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 bg-cyan-400" />
    <span>{text}</span>
  </li>
);

/** Featured card for the current role — collapsed by default to keep the section short. */
const CurrentRoleCard = ({ experience }: { experience: ExperienceItem }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [ref, isInView] = useInView();

  const visiblePoints = experience.points.slice(0, COLLAPSED_POINTS);
  const hiddenPoints = experience.points.slice(COLLAPSED_POINTS);

  return (
    <article
      ref={ref}
      className={`glass-card glass-card-hover border-cyan-500/25 overflow-hidden opacity-0 ${isInView ? "animate-fade-in-up" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
    >
      <div className="h-px w-full bg-gradient-to-r from-cyan-400/70 via-cyan-400/20 to-transparent" />

      <div className="p-6 sm:p-8">
        <header className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center p-2 bg-white/[0.04] border border-white/10">
            <Image
              src={experience.icon}
              alt={experience.company_name}
              className="w-full h-full object-contain"
              width={40}
              height={40}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-bold text-white text-lg leading-snug">
              {experience.title}
            </h3>
            <p className="text-gray-400 text-sm">{experience.company_name}</p>
          </div>
          <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
            <time className="font-mono text-xs text-gray-400 whitespace-nowrap">
              {experience.date}
            </time>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-500/10 border border-cyan-500/25 text-cyan-300">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              Current
            </span>
          </div>
        </header>

        <ul className="space-y-2.5">
          {visiblePoints.map((point, i) => (
            <Bullet key={`v-${i}`} text={point} />
          ))}
        </ul>

        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
            isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <ul className="overflow-hidden space-y-2.5 pt-2.5">
            {hiddenPoints.map((point, i) => (
              <Bullet key={`h-${i}`} text={point} />
            ))}
          </ul>
        </div>

        {hiddenPoints.length > 0 && (
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="mt-3 flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>
              {isExpanded ? "Show less" : `Show ${hiddenPoints.length} more`}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
            />
          </button>
        )}

        <div className="mt-4 pt-4 border-t border-white/[0.06]">
          <TagRow technologies={experience.technologies ?? []} />
        </div>
      </div>
    </article>
  );
};

/** Compact expandable row for past roles — resume-style, minimal scroll. */
const PastRoleRow = ({ experience }: { experience: ExperienceItem }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        className="w-full flex items-center gap-4 px-6 py-4 text-left cursor-pointer hover:bg-white/[0.03] transition-colors duration-200"
      >
        <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center p-1.5 bg-white/[0.04] border border-white/10">
          <Image
            src={experience.icon}
            alt={experience.company_name}
            className="w-full h-full object-contain"
            width={32}
            height={32}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-semibold text-white text-base leading-snug truncate">
            {experience.title}
          </h3>
          <p className="text-gray-400 text-sm truncate">
            {experience.company_name}
          </p>
        </div>
        <time className="hidden sm:block font-mono text-xs text-gray-400 whitespace-nowrap">
          {experience.date}
        </time>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-5 pl-20">
            <time className="sm:hidden block font-mono text-xs text-gray-400 mb-3">
              {experience.date}
            </time>
            <ul className="space-y-2.5 mb-4">
              {experience.points.map((point, i) => (
                <Bullet key={`p-${i}`} text={point} />
              ))}
            </ul>
            <TagRow technologies={experience.technologies ?? []} />
          </div>
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  const [headerRef, headerInView] = useInView();
  const [listRef, listInView] = useInView();

  const currentRole = experiences[0];
  const pastRoles = experiences.slice(1);

  return (
    <div className="relative">
      <div className="relative z-10">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`mb-12 opacity-0 ${headerInView ? "animate-reveal-blur" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <p className="sectionSubText mb-0">What I have done so far</p>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="sectionHeadText bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            Work Experience
          </h2>
          <div className="mt-4 h-px w-32 bg-gradient-to-r from-cyan-500/50 to-transparent" />
        </div>

        <div className="w-full">
          {/* Current role — featured */}
          {currentRole && <CurrentRoleCard experience={currentRole} />}

          {/* Past roles — compact expandable rows in one panel */}
          <div
            ref={listRef}
            className={`glass-card mt-6 divide-y divide-white/[0.06] opacity-0 ${listInView ? "animate-fade-in-up" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
            style={{ animationDelay: "0.15s" }}
          >
            {pastRoles.map((experience) => (
              <PastRoleRow
                key={`${experience.company_name}-${experience.date}`}
                experience={experience}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Experience, "experience");
