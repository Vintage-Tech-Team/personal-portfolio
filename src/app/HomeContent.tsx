"use client";

import Hero from "@/views/Hero";
import LazySection from "@/components/LazySection";
import dynamic from "next/dynamic";

// SEO-critical sections: ssr: true ensures text content is in initial HTML
const About = dynamic(() => import("@/views/About"), {
  ssr: true,
});

const Experience = dynamic(() => import("@/views/Experience"), {
  ssr: true,
});

const Works = dynamic(() => import("@/views/Works"), {
  ssr: true,
});

const FAQ = dynamic(() => import("@/views/FAQ"), {
  ssr: true,
});

// Non-SEO sections: ssr: false for performance (3D graphics, interactive forms)
const TechCloudView = dynamic(() => import("@/views/TechCloud"), {
  loading: () => (
    <div className="h-[600px] flex items-center justify-center">
      <div className="text-gray-400">Loading...</div>
    </div>
  ),
  ssr: false,
});

const Contact = dynamic(() => import("@/views/ContactUs"), {
  ssr: false,
});

export default function HomeContent() {
  return (
    <div className="space-y-0">
      {/* Spacer to account for fixed header */}
      <div
        className="h-[80px] lg:h-[96px] flex-shrink-0"
        aria-hidden="true"
      />

      <div className="py-6 lg:py-8">
        <Hero />
      </div>
      <div className="py-6 lg:py-8">
        <About />
      </div>
      <div className="py-6 lg:py-8">
        <Experience />
      </div>

      <LazySection
        fallback={<div className="py-6 lg:py-8 h-[600px]" />}
      >
        <div className="py-6 lg:py-8">
          <TechCloudView />
        </div>
      </LazySection>

      <div className="py-6 lg:py-8">
        <Works />
      </div>
      <div className="py-6 lg:py-8">
        <FAQ />
      </div>

      <LazySection
        fallback={<div className="py-6 lg:py-8 h-[400px]" />}
      >
        <div className="py-6 lg:py-8">
          <Contact />
        </div>
      </LazySection>
    </div>
  );
}
