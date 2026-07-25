"use client";

import { Award, Sparkles, Target, Users, Zap } from "lucide-react";
import React, { useEffect, useState } from "react";

import { BorderBeam } from "@/components/border-beam";
import Image from "next/image";
import Tilt from "react-parallax-tilt";
import { useInView } from "@/utils/useInView";

const cardData = [
  {
    id: 2,
    heading: "Smart Work",
    description:
      "Driven by innovation and efficiency. Dedicated to smart work that transforms ideas into exceptional digital experiences.",
    image: "/intro/Focus.svg",
    imageAlt: "image-alt",
    icon: Target,
  },
  {
    id: 3,
    heading: "Collaboration",
    description:
      "Where innovation thrives through synergy. Committed to creating groundbreaking web solutions, together.",
    image: "/intro/Group.svg",
    imageAlt: "image-alt",
    icon: Users,
  },
  {
    id: 4,
    heading: "Technology",
    description:
      "Where cutting-edge technology meets creativity. Committed to driving innovation and crafting tomorrow's web solutions today.",
    image: "/intro/Success.svg",
    imageAlt: "image-alt",
    icon: Zap,
  },
  {
    id: 5,
    heading: "Excellence",
    description:
      "Pursuing perfection in every project. Delivering high-quality solutions that exceed expectations and set new industry standards.",
    image: "/intro/Success.svg",
    imageAlt: "image-alt",
    icon: Award,
  },
];

const Portfolio = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [headerRef, headerInView] = useInView();
  const [mainRef, mainInView] = useInView();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="relative overflow-hidden">
      <span id="service">&nbsp;</span>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <section className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div
          ref={headerRef}
          className={`mb-8 lg:mb-10 opacity-0 ${headerInView ? "animate-reveal-blur" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <p className="sectionSubText mb-0 text-center">Core Values</p>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="sectionHeadText text-center bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            Why Choose Me
          </h2>
          <div className="flex justify-center mt-4">
            <div className="h-px w-32 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Main Feature Card */}
          <div
            ref={mainRef}
            className={`lg:row-span-2 opacity-0 ${mainInView ? "animate-fade-in-right" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
          >
            <Tilt
              className="h-full"
              // tiltEnable={!isMobile}
              // gyroscope={!isMobile}
            >
              <div className="glass-card glass-card-hover p-8 lg:p-12 group h-full">
                {/* Border Beam Effect */}
                <BorderBeam
                  size={250}
                  duration={15}
                  colorFrom="#22d3ee"
                  colorTo="#a78bfa"
                  className="motion-reduce:hidden"
                />

                {/* Subtle corner glow */}
                <div className="absolute -top-32 -right-32 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-center h-full">
                  <div className="mb-6">
                    <div
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/25 backdrop-blur-sm mb-6 animate-float motion-reduce:animate-none"
                    >
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      <span className="text-white text-sm font-semibold">
                        Why Choose Me
                      </span>
                    </div>
                  </div>

                  <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black mb-6 leading-tight text-white">
                    Delivering Unmatched Value and Expertise.
                  </h2>

                  <p className="text-gray-300 text-lg lg:text-xl leading-relaxed mb-8">
                    Crafting digital solutions with passion and precision.
                  </p>

                  {/* Feature highlights */}
                  <div className="space-y-4">
                    {[
                      "Innovation-driven approach",
                      "Proven track record",
                      "Client-focused solutions",
                    ].map((feature, index) => (
                      <div
                        key={index}
                        className={`flex items-center gap-3 opacity-0 ${mainInView ? "animate-fade-in-left" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0" />
                        <span className="text-gray-300 text-base">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt>
          </div>

          {/* Value Cards */}
          {cardData.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={`opacity-0 ${headerInView ? "animate-fade-in-left" : ""} motion-reduce:animate-none motion-reduce:opacity-100`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <Tilt
                  className="h-full"
                  tiltEnable={!isMobile}
                  gyroscope={!isMobile}
                >
                  <div className="glass-card glass-card-hover p-6 lg:p-8 group h-full">
                    {/* Border Beam Effect */}
                    <BorderBeam
                      size={200}
                      duration={15}
                      colorFrom="#22d3ee"
                      colorTo="#a78bfa"
                      delay={index * 0.3}
                      className="motion-reduce:hidden"
                    />

                    {/* Subtle corner glow */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon */}
                      <div className="mb-6">
                        <div className="relative inline-flex">
                          <div className="relative w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center p-4 transition-colors duration-300">
                            <Image
                              src={card.image}
                              alt={card.imageAlt}
                              width={32}
                              height={32}
                              className="w-8 h-8 object-contain"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Heading */}
                      <h3 className="text-white text-xl lg:text-2xl font-bold mb-4 group-hover:text-cyan-300 transition-colors duration-300">
                        {card.heading}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-300 text-sm lg:text-base leading-relaxed">
                        {card.description}
                      </p>

                      {/* Number badge */}
                      <div className="absolute top-6 right-6 text-3xl font-black text-white/5 group-hover:text-white/10 transition-colors">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                    </div>
                  </div>
                </Tilt>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

// Memoize component to prevent unnecessary re-renders
export default React.memo(Portfolio);
