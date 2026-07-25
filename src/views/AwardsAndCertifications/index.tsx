import { ExternalLink, Trophy } from "lucide-react";
import { awards } from "@/utils";

import AwardCard from "./AwardCard";
import Link from "next/link";
import React from "react";

function AwardAndCertifications() {
  return (
    <div className="paddingX max-w-7xl mx-auto relative z-0">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header Section */}
        <div className="mb-12 opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <p className="sectionSubText mb-0 text-center">
              Recognized for my achievements and expertise
            </p>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="sectionHeadText text-center bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent mb-4">
            Awards & Certifications
          </h2>
          <div className="flex justify-center">
            <div className="h-px w-32 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
        </div>

        {/* Awards Grid */}
        <div className="mt-6 sm:mt-8">
          {/* Mobile: Show 3 awards */}
          <div className="grid grid-cols-1 sm:hidden gap-6">
            {awards.slice(0, 3).map((award, index) => (
              <AwardCard key={award.id} award={award} index={index} />
            ))}
          </div>

          {/* Desktop: Show 6 awards */}
          <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {awards.slice(0, 6).map((award, index) => (
              <AwardCard key={award.id} award={award} index={index} />
            ))}
          </div>
        </div>

        {/* See All Button - Enhanced */}
        <div className="flex items-center justify-center my-12 opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100"
          style={{ animationDelay: "0.3s" }}
        >
          <Link
            href="/awards"
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-700 to-violet-600 text-white font-bold text-sm shadow-xl hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300"
          >
            <Trophy className="w-5 h-5" />
            <span>See All Awards</span>
            <div className="animate-nudge-x motion-reduce:animate-none">
              <ExternalLink className="w-5 h-5" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AwardAndCertifications;
