import { JsonLd } from "@/components/JsonLd";
import ProjectsListingContent from "./ProjectsListingContent";
import { projects } from "@/utils";

const BASE_URL = "https://hammadulhasan.com";

const PROJECTS_TITLE = "Full-Stack Projects — Hammad ul Hasan";
const PROJECTS_DESCRIPTION =
  "SaaS platforms and full-stack products built with React, Next.js, NestJS, and TypeScript. See Stay, EchoDrop, Touchtight, Tablecloth, and more.";

export const metadata = {
  title: PROJECTS_TITLE,
  description: PROJECTS_DESCRIPTION,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    url: `${BASE_URL}/projects`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
  },
};

export default function ProjectsPage() {
  const projectListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Full-Stack Projects by Hammad ul Hasan",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.description,
        url:
          project.demoUrl && project.demoUrl !== "#"
            ? project.demoUrl
            : `${BASE_URL}/projects`,
        codeRepository:
          project.githubUrl && project.githubUrl !== "#"
            ? project.githubUrl
            : undefined,
        programmingLanguage: project.techStack.slice(0, 3).join(", "),
        author: { "@id": `${BASE_URL}/#person` },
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
        name: "Projects",
        item: `${BASE_URL}/projects`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={projectListJsonLd} />
      <ProjectsListingContent />
    </>
  );
}
