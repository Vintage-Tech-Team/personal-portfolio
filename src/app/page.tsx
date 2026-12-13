import { JsonLd } from "@/components/JsonLd";
import HomeContent from "./HomeContent";

const BASE_URL = "https://hammadulhasan.com";

export const metadata = {
  title: "Hammad ul Hasan — Full Stack JavaScript Engineer",
  description:
    "Full-stack engineer with 8+ years of experience building modern web apps with React, Next.js, NestJS, and TypeScript. Available for remote roles.",
  alternates: {
    canonical: "/",
  },
};

const person = {
  "@type": "Person",
  "@id": `${BASE_URL}/#person`,
  name: "Hammad ul Hasan",
  url: BASE_URL,
  jobTitle: "Full Stack JavaScript Engineer",
  email: "mailto:hammad391200@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  hasOccupation: {
    "@type": "Occupation",
    name: "Full Stack JavaScript Engineer",
    description:
      "Builds modern web applications and scalable SaaS platforms",
    skills:
      "React, Next.js, NestJS, Node.js, TypeScript, PostgreSQL, MongoDB, AWS, GraphQL",
  },
  description:
    "Full Stack JavaScript Engineer with 8+ years of experience building modern web applications using JavaScript, TypeScript, React, Node, NestJS, and Express.",
  image: `${BASE_URL}/Hammad_ul_Hasan.jpg`,
  worksFor: {
    "@type": "Organization",
    name: "Mavric",
  },
  knowsAbout: [
    "Full-stack Development",
    "React",
    "Next.js",
    "NestJS",
    "Node.js",
    "TypeScript",
    "JavaScript",
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "GraphQL",
    "AWS",
    "Firebase",
    "Tailwind CSS",
  ],
  sameAs: [
    "https://github.com/hammad3912",
    "https://www.linkedin.com/in/hammad-ul-hasan-8ba346124/",
  ],
};

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateModified: "2026-07-24",
  mainEntity: person,
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  name: "Hammad ul Hasan Portfolio",
  url: BASE_URL,
  description:
    "Portfolio of Hammad ul Hasan - Full Stack JavaScript Engineer",
  author: {
    "@type": "Person",
    name: "Hammad ul Hasan",
  },
  publisher: {
    "@id": `${BASE_URL}/#person`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What services do you offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "I offer full-stack web development, custom software solutions, and technical consulting. This includes building responsive apps with React/Next.js, developing REST and GraphQL APIs with NestJS/Node.js, and cloud deployments.",
      },
    },
    {
      "@type": "Question",
      name: "What is your typical project timeline?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Project timelines vary based on complexity. A simple landing page takes 1-2 weeks, while a full-featured web application typically takes 4-8 weeks. I provide detailed timelines after understanding your specific requirements.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work with startups and small businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely! I love working with startups and small businesses. I understand budget constraints and can offer flexible engagement models - from MVP development to full-scale applications.",
      },
    },
    {
      "@type": "Question",
      name: "What is your pricing structure?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "I offer both hourly and project-based pricing depending on the scope. Every engagement starts with a free consultation to understand your needs and provide an accurate estimate.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide ongoing support and maintenance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, I offer ongoing support and maintenance packages including bug fixes, security updates, performance optimization, and feature enhancements.",
      },
    },
    {
      "@type": "Question",
      name: "What technologies do you specialize in?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "My core stack includes React, Next.js, TypeScript, Node.js, NestJS, PostgreSQL, MongoDB, and AWS. I also work with GraphQL, Tailwind CSS, Material UI, and modern DevOps practices.",
      },
    },
  ],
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
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={profilePageJsonLd} />
      <JsonLd data={webSiteJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <HomeContent />
    </>
  );
}
