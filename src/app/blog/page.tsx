import { JsonLd } from "@/components/JsonLd";
import { blogPosts } from "@/utils/blogData";
import BlogListingContent from "./BlogListingContent";

const BASE_URL = "https://hammadulhasan.com";

const BLOG_TITLE = "Blog — AI Agents, MCP & Full-Stack Engineering Guides";
const BLOG_DESCRIPTION =
  "Hands-on guides to building AI agents: MCP, Claude Code, multi-agent systems, RAG, Next.js and AWS — by a senior engineer shipping them daily.";

export const metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `${BLOG_TITLE} | Hammad ul Hasan`,
    description: BLOG_DESCRIPTION,
    url: `${BASE_URL}/blog`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BLOG_TITLE} | Hammad ul Hasan`,
    description: BLOG_DESCRIPTION,
  },
};

export default function BlogPage() {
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
        name: "Blog",
        item: `${BASE_URL}/blog`,
      },
    ],
  };

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${BASE_URL}/blog`,
    name: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    url: `${BASE_URL}/blog`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: blogPosts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${BASE_URL}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };

  return (
    <>
      <JsonLd data={blogJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <BlogListingContent />
    </>
  );
}
