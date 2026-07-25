"use client";
import React from "react";
import Image from "next/image";
import Tilt from "react-parallax-tilt";
import { BorderBeam } from "@/components/border-beam";
import Link from "next/link";
import { ExternalLink, Award } from "lucide-react";
import { staggerDelay } from "@/utils/useInView";

const AwardCard = ({
  award,
  index,
}: {
  award: {
    id: number;
    name: string;
    image: string;
    providerImage: string;
    providerName: string;
    link: string;
  };
  index: number;
}) => {
  return (
    <div
      className="h-full opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100"
      style={staggerDelay(index, 0.1)}
    >
      <Link
        href={award.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
        <Tilt className="w-full h-full" style={{ height: "100%" }}>
          <div className="glass-card glass-card-hover p-6 group cursor-pointer h-full flex flex-col">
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

            {/* Award Image Container */}
            <div className="relative w-full rounded-2xl overflow-hidden mb-5 group/image">
              <div className="relative aspect-video overflow-hidden rounded-xl bg-white/5">
                <Image
                  src={award.image}
                  alt={award.name}
                  width={500}
                  height={300}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Award badge icon */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/25 backdrop-blur-sm flex items-center justify-center">
                  <Award className="w-6 h-6 text-cyan-400" />
                </div>
              </div>

              {/* External link indicator */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-10 h-10 rounded-full bg-cyan-600 flex items-center justify-center shadow-lg">
                  <ExternalLink className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            {/* Content — flex column so the CTA pins to the card bottom */}
            <div className="relative z-10 flex flex-col flex-1">
              {/* Provider Info */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 p-1.5 flex items-center justify-center group-hover:border-cyan-400/50 transition-all duration-300">
                  <Image
                    src={award.providerImage}
                    alt={award.providerName}
                    className="w-full h-full object-contain rounded-full"
                    width={32}
                    height={32}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-400 text-xs font-medium truncate">
                    {award.providerName}
                  </p>
                </div>
              </div>

              {/* Award Name — reserved two-line height so rows align */}
              <h3 className="text-white font-bold text-lg group-hover:text-cyan-300 transition-colors duration-300 line-clamp-2 min-h-[3.5rem]">
                {award.name}
              </h3>

              {/* View Certificate CTA — pinned to bottom */}
              <div className="flex items-center gap-2 text-cyan-400 text-sm font-semibold mt-auto pt-4 group-hover:text-cyan-300 transition-colors">
                <span>View Certificate</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>

          </div>
        </Tilt>
      </Link>
    </div>
  );
};

export default AwardCard;
