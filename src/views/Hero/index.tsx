"use client";

import { ArrowRight, Download, Terminal } from "lucide-react";

import React from "react";
import TextSwiper from "./TextSwiper";
import { TiltSpotlight } from "@/components/TiltSpotlight";

const codeLines = [
  { lineNum: 1, content: [{ text: "const ", color: "text-amber-400" }, { text: "developer", color: "text-cyan-400" }, { text: " = {", color: "text-white" }] },
  { lineNum: 2, content: [{ text: '  name', color: "text-cyan-400" }, { text: ': ', color: "text-white" }, { text: '"Hammad ul Hasan"', color: "text-amber-300" }, { text: ",", color: "text-white" }] },
  { lineNum: 3, content: [{ text: '  role', color: "text-cyan-400" }, { text: ': ', color: "text-white" }, { text: '"Full Stack JavaScript Engineer"', color: "text-amber-300" }, { text: ",", color: "text-white" }] },
  { lineNum: 4, content: [{ text: '  stack', color: "text-cyan-400" }, { text: ': [', color: "text-white" }, { text: '"React"', color: "text-amber-300" }, { text: ", ", color: "text-white" }, { text: '"Next.js"', color: "text-amber-300" }, { text: ", ", color: "text-white" }, { text: '"NestJS"', color: "text-amber-300" }, { text: "],", color: "text-white" }] },
  { lineNum: 5, content: [{ text: '  backend', color: "text-cyan-400" }, { text: ': [', color: "text-white" }, { text: '"Node.js"', color: "text-amber-300" }, { text: ", ", color: "text-white" }, { text: '"Express"', color: "text-amber-300" }, { text: ", ", color: "text-white" }, { text: '"GraphQL"', color: "text-amber-300" }, { text: "],", color: "text-white" }] },
  { lineNum: 6, content: [{ text: '  data', color: "text-cyan-400" }, { text: ': [', color: "text-white" }, { text: '"PostgreSQL"', color: "text-amber-300" }, { text: ", ", color: "text-white" }, { text: '"MongoDB"', color: "text-amber-300" }, { text: ", ", color: "text-white" }, { text: '"MySQL"', color: "text-amber-300" }, { text: "],", color: "text-white" }] },
  { lineNum: 7, content: [{ text: '  cloud', color: "text-cyan-400" }, { text: ': [', color: "text-white" }, { text: '"AWS"', color: "text-amber-300" }, { text: ", ", color: "text-white" }, { text: '"Firebase"', color: "text-amber-300" }, { text: ", ", color: "text-white" }, { text: '"Heroku"', color: "text-amber-300" }, { text: "],", color: "text-white" }] },
  { lineNum: 8, content: [{ text: '  passion', color: "text-cyan-400" }, { text: ': ', color: "text-white" }, { text: '"code that delivers real results"', color: "text-amber-300" }, { text: ",", color: "text-white" }] },
  { lineNum: 9, content: [{ text: '  available', color: "text-cyan-400" }, { text: ': ', color: "text-white" }, { text: "true", color: "text-amber-400" }, { text: ",", color: "text-white" }] },
  { lineNum: 10, content: [{ text: "}", color: "text-white" }] },
];

const stats = [
  { value: "7+", label: "Years Experience" },
  { value: "15+", label: "Products Shipped" },
  { value: "4", label: "Engineers Mentored" },
];

const Hero = () => {
  return (
    <div className="relative z-0 overflow-hidden flex items-center">
      {/* Background atmosphere: constellation grid + drifting nebula blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] animate-aurora motion-reduce:animate-none" />
        <div className="absolute bottom-1/3 right-0 w-[450px] h-[450px] bg-violet-500/10 rounded-full blur-[110px] animate-aurora motion-reduce:animate-none [animation-delay:-7s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-violet-500/5 rounded-full blur-[90px]" />
      </div>

      <div className="overflow-hidden relative w-full">
        <section className="relative w-full mx-auto">
          <div className="paddingX overflow-hidden inset-0 mx-auto">
            {/* Main split layout */}
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-16 mt-10 px-4 md:mt-20 relative z-10">
              {/* Left content - 3/5 on lg */}
              <div className="w-full lg:w-3/5 flex flex-col items-start">
                {/* Available for work badge */}
                <div
                  className="opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm mb-6"
                  style={{ animationDelay: "0.1s" }}
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                  </span>
                  <span className="font-mono text-xs text-cyan-500 tracking-wide uppercase">
                    Available for Work
                  </span>
                </div>

                {/* Name heading */}
                <h1
                  className="opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100 font-heading font-black text-white lg:text-[72px] md:text-[56px] sm:text-[48px] text-[36px] leading-[1.1] tracking-tight mb-4"
                  style={{ animationDelay: "0.2s" }}
                >
                  {"Hi, I'm "}
                  <span className="brand-gradient-text">Hammad</span>
                  <span className="sr-only">
                    {" ul Hasan — Full Stack JavaScript Engineer"}
                  </span>
                </h1>

                {/* TextSwiper */}
                <div
                  className="opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100 relative mb-6 w-full"
                  style={{ animationDelay: "0.3s" }}
                >
                  <TextSwiper />
                </div>

                {/* Value proposition */}
                <p
                  className="opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100 text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mb-8"
                  style={{ animationDelay: "0.4s" }}
                >
                  {"I build "}
                  <span className="text-white font-semibold">modern web applications</span>
                  {" with "}
                  <span className="text-white font-semibold">JavaScript, TypeScript, React, and NestJS</span>
                  {" — tackling tough problems, optimizing systems, and shipping code that delivers real results."}
                </p>

                {/* CTA Buttons */}
                <div
                  className="opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100 flex flex-col sm:flex-row items-stretch sm:items-start gap-3 sm:gap-4 w-full sm:w-auto"
                  style={{ animationDelay: "0.5s" }}
                >
                  <a
                    href="#work"
                    className="group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-700 to-violet-600 text-white font-bold text-sm shadow-lg shadow-violet-500/20 transition-all duration-300 overflow-hidden active:scale-95"
                  >
                    <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                    <span className="relative z-10">View My Work</span>
                  </a>

                  <a
                    href="/Hammad_ul_Hasan.docx"
                    download
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-bold text-sm backdrop-blur-sm transition-all duration-300 active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>

              {/* Right terminal card - hidden on mobile, shown md+ */}
              <div
                className="opacity-0 animate-fade-in-left motion-reduce:animate-none motion-reduce:opacity-100 hidden md:flex w-full lg:w-2/5 justify-center lg:justify-end"
                style={{ animationDelay: "0.4s" }}
              >
                <TiltSpotlight className="w-full max-w-md" maxTilt={6}>
                  <div className="relative glass-card overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-violet-500/10">
                    {/* Terminal header */}
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                      </div>
                      <div className="flex-1 flex items-center justify-center gap-2">
                        <Terminal className="w-3.5 h-3.5 text-gray-500" />
                        <span className="font-mono text-[11px] text-gray-500">
                          ~/hammad/profile.ts
                        </span>
                      </div>
                    </div>

                    {/* Code content */}
                    <div className="p-4 sm:p-5 font-mono text-[12px] sm:text-[13px] leading-relaxed overflow-x-auto">
                      {codeLines.map((line) => (
                        <div key={line.lineNum} className="flex gap-3 sm:gap-4">
                          <span className="text-gray-600 select-none w-4 text-right shrink-0">
                            {line.lineNum}
                          </span>
                          <span>
                            {line.content.map((token, i) => (
                              <span key={i} className={token.color}>
                                {token.text}
                              </span>
                            ))}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Stats footer */}
                    <div className="grid grid-cols-3 border-t border-white/10 divide-x divide-white/10">
                      {stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="px-3 py-3 text-center"
                        >
                          <p className="font-heading font-bold text-white text-sm sm:text-base">
                            {stat.value}
                          </p>
                          <p className="font-mono text-[9px] sm:text-[10px] text-gray-500 uppercase tracking-wider mt-0.5">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltSpotlight>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Hero;
