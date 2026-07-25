import { awards } from "@/utils";
import AwardCard from "@/views/AwardsAndCertifications/AwardCard";
import { JsonLd } from "@/components/JsonLd";
import React from "react";

const BASE_URL = "https://hammadulhasan.com";

const AWARDS_TITLE = "Awards & Certifications — Hammad ul Hasan";
const AWARDS_DESCRIPTION =
  "Certifications and awards in agentic AI, cloud-native development, and generative AI engineering — verified credentials of Hammad ul Hasan.";

export const metadata = {
  title: AWARDS_TITLE,
  description: AWARDS_DESCRIPTION,
  alternates: {
    canonical: "/awards",
  },
  openGraph: {
    title: AWARDS_TITLE,
    description: AWARDS_DESCRIPTION,
    url: `${BASE_URL}/awards`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image" as const,
    title: AWARDS_TITLE,
    description: AWARDS_DESCRIPTION,
  },
};

function Awards() {
  const credentialListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Certifications of Hammad ul Hasan",
    itemListElement: awards.map((award, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "EducationalOccupationalCredential",
        name: award.name,
        credentialCategory: "certificate",
        recognizedBy: {
          "@type": "Organization",
          name: award.providerName,
        },
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Awards & Certifications",
        item: `${BASE_URL}/awards`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={credentialListJsonLd} />
      <div className="min-h-screen">
        {/* Header Spacer */}
        <div className="h-[80px] lg:h-[96px]" />

        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          {/* Page Header */}
          <div className="text-center mb-12 animate-fade-in-down motion-reduce:animate-none">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
              <p className="text-cyan-400 font-semibold uppercase tracking-wider text-sm">
                Recognition
              </p>
              <div className="h-px w-16 bg-gradient-to-r from-cyan-500/50 to-transparent" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent mb-4">
              Awards & Certifications
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Professional certifications and recognitions earned through continuous
              learning in full-stack development, AI engineering, and cloud architecture.
            </p>
          </div>

          {/* Awards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, index) => (
              <AwardCard key={award.id} award={award} index={index} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Awards;
