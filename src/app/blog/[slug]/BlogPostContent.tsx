"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Share2,
  Twitter,
  Linkedin,
  Link as LinkIcon,
} from "lucide-react";
import { BlogPost, blogPosts } from "@/utils/blogData";
import { useInView } from "@/utils/useInView";

interface BlogPostContentProps {
  post: BlogPost;
}

interface TocHeading {
  id: string;
  text: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function getNodeText(node: React.ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(getNodeText).join("");
  }
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    return getNodeText(props.children);
  }
  return "";
}

function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split("\n");
  let inCodeFence = false;

  return lines.reduce<TocHeading[]>((headings, line) => {
    if (line.trimStart().startsWith("```")) {
      inCodeFence = !inCodeFence;
      return headings;
    }
    if (inCodeFence || !line.startsWith("## ")) {
      return headings;
    }
    const text = line.slice(3).replace(/[*_`]/g, "").trim();
    if (!text) return headings;
    return [...headings, { id: slugify(text), text }];
  }, []);
}

export default function BlogPostContent({ post }: BlogPostContentProps) {
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);
  const headings = extractHeadings(post.content);

  const [shareRef, shareInView] = useInView();
  const [authorRef, authorInView] = useInView();
  const [relatedRef, relatedInView] = useInView();
  const [shareUrl, setShareUrl] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [activeHeadingId, setActiveHeadingId] = React.useState("");

  React.useEffect(() => {
    setShareUrl(`${window.location.origin}/blog/${post.slug}`);
  }, [post.slug]);

  // Scroll-spy: highlight the TOC entry for the section currently being read.
  // Uses a scroll handler (not IntersectionObserver) so instant jumps and
  // anchor clicks are tracked reliably.
  React.useEffect(() => {
    if (headings.length === 0) return;

    let ticking = false;
    const updateActiveHeading = () => {
      const elements = headings
        .map((heading) => document.getElementById(heading.id))
        .filter((el): el is HTMLElement => el !== null);
      if (elements.length === 0) return;

      const currentSection = elements.reduce<HTMLElement>(
        (current, el) =>
          el.getBoundingClientRect().top <= 160 ? el : current,
        elements[0]
      );
      setActiveHeadingId(currentSection.id);
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveHeading();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateActiveHeading();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post.slug]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const markdownComponents = {
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 id={slugify(getNodeText(children))}>{children}</h2>
    ),
  };

  return (
    <div className="min-h-screen">
      {/* Header Spacer */}
      <div className="h-[80px] lg:h-[96px]" />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 pb-20 scroll-smooth">
        <div className="xl:grid xl:grid-cols-[220px_minmax(0,1fr)_280px] xl:gap-10 xl:items-start">
          {/* Left Column: Table of Contents */}
          <aside className="hidden xl:block sticky top-28">
            {headings.length > 0 && (
              <nav aria-label="Table of contents">
                <p className="font-mono text-xs uppercase tracking-wider text-cyan-400 mb-4">
                  On this page
                </p>
                <ul className="space-y-2.5 border-l border-white/10">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        className={`block pl-4 -ml-px border-l-2 text-sm leading-snug transition-colors duration-200 ${
                          activeHeadingId === heading.id
                            ? "border-cyan-400 text-cyan-300 font-medium"
                            : "border-transparent text-gray-400 hover:text-cyan-300"
                        }`}
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>

          {/* Center Column: Article */}
          <div className="max-w-3xl mx-auto w-full min-w-0">
            {/* Back Button */}
            <div className="mb-8 opacity-0 animate-fade-in-left motion-reduce:opacity-100 motion-reduce:animate-none">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-300 transition-colors duration-200"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
            </div>

            {/* Category Badge */}
            <div
              className="mb-4 opacity-0 animate-fade-in-up motion-reduce:opacity-100 motion-reduce:animate-none"
              style={{ animationDelay: "100ms" }}
            >
              <span className="px-4 py-1.5 text-sm font-semibold bg-cyan-500/10 text-cyan-400 rounded-full border border-cyan-500/25">
                {post.category}
              </span>
            </div>

            {/* Title */}
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-6 opacity-0 animate-fade-in-up motion-reduce:opacity-100 motion-reduce:animate-none"
              style={{ animationDelay: "200ms" }}
            >
              {post.title}
            </h1>

            {/* Meta Info */}
            <div
              className="flex flex-wrap items-center gap-3 sm:gap-6 text-gray-400 text-sm sm:text-base mb-6 opacity-0 animate-fade-in-up motion-reduce:opacity-100 motion-reduce:animate-none"
              style={{ animationDelay: "300ms" }}
            >
              <div className="flex items-center gap-2">
                <Image
                  src="/Hammad_ul_Hasan.jpg"
                  alt={post.author.name}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full border border-white/10 object-cover"
                />
                <span className="font-medium text-white">
                  {post.author.name}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{post.readingTime} min read</span>
              </div>
            </div>

            {/* Tags */}
            <div
              className="flex flex-wrap gap-2 mb-10 opacity-0 animate-fade-in-up motion-reduce:opacity-100 motion-reduce:animate-none"
              style={{ animationDelay: "400ms" }}
            >
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm bg-white/[0.04] text-gray-300 rounded-lg border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Cover Image */}
            {post.coverImage && (
              <div
                className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 mb-10 opacity-0 animate-fade-in-up motion-reduce:opacity-100 motion-reduce:animate-none"
                style={{ animationDelay: "450ms" }}
              >
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
            )}

            {/* Article Body */}
            <article
              className="prose prose-invert prose-sm sm:prose-base lg:prose-lg max-w-none
                prose-headings:text-white prose-headings:font-bold
                prose-h2:mt-8 prose-h2:mb-4 sm:prose-h2:mt-10 prose-h2:scroll-mt-28
                prose-h3:mt-6 prose-h3:mb-3 sm:prose-h3:mt-8
                prose-p:text-gray-300 prose-p:leading-[1.8]
                prose-a:text-cyan-400 prose-a:underline prose-a:decoration-cyan-400/40 hover:prose-a:text-cyan-300 hover:prose-a:decoration-cyan-300
                prose-strong:text-white
                prose-code:text-cyan-300 prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-code:break-words [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-gray-300
                prose-pre:bg-[#0d0b22] prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl prose-pre:overflow-x-auto prose-pre:max-w-[calc(100vw-2rem)] sm:prose-pre:max-w-none
                prose-ul:text-gray-300
                prose-ol:text-gray-300
                prose-li:marker:text-cyan-400
                prose-blockquote:border-cyan-500 prose-blockquote:text-gray-400 prose-blockquote:italic
                prose-table:border-white/10
                prose-th:text-white prose-th:border-white/10
                prose-td:border-white/10
                [&_pre]:!overflow-x-auto [&_table]:block [&_table]:overflow-x-auto
                opacity-0 animate-fade-in-up motion-reduce:opacity-100 motion-reduce:animate-none"
              style={{ animationDelay: "500ms" }}
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
              >
                {post.content}
              </ReactMarkdown>
            </article>

            {/* Share Section */}
            <div
              ref={shareRef}
              className={`glass-card mt-12 p-6 transition-all duration-300 ${
                shareInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-5"
              } motion-reduce:opacity-100 motion-reduce:translate-y-0`}
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Share2 className="w-5 h-5 text-cyan-400" />
                  <span className="text-white font-semibold">
                    Share this article
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Twitter"
                    className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-500/25 hover:bg-cyan-500/10 text-gray-400 hover:text-cyan-300 transition-all duration-200"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on LinkedIn"
                    className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-500/25 hover:bg-cyan-500/10 text-gray-400 hover:text-cyan-300 transition-all duration-200"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <button
                    onClick={handleCopyLink}
                    aria-label="Copy link to clipboard"
                    className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-500/25 hover:bg-cyan-500/10 text-gray-400 hover:text-cyan-300 transition-all duration-200"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-cyan-400" />
                    ) : (
                      <LinkIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Author Section (mobile/tablet only — sidebar covers xl) */}
            <div
              ref={authorRef}
              className={`xl:hidden glass-card mt-8 p-6 transition-all duration-300 ${
                authorInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-5"
              } motion-reduce:opacity-100 motion-reduce:translate-y-0`}
            >
              <div className="flex items-center gap-4">
                <Image
                  src="/Hammad_ul_Hasan.jpg"
                  alt={post.author.name}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-full border border-white/10 object-cover flex-shrink-0"
                />
                <div>
                  <h3 className="text-white font-bold text-lg">
                    {post.author.name}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Senior Full-Stack Engineer · Agentic AI
                  </p>
                </div>
              </div>
              <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                Passionate about building scalable applications and exploring
                the frontiers of AI. Writing about web development, cloud
                architecture, and lessons learned from shipping software.
              </p>
              <div className="mt-4">
                <Link
                  href="/contact"
                  className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold transition-colors duration-200"
                >
                  Get in touch →
                </Link>
              </div>
            </div>

            {/* Related Posts (mobile/tablet only — sidebar covers xl) */}
            {relatedPosts.length > 0 && (
              <div
                ref={relatedRef}
                className={`xl:hidden mt-16 transition-all duration-300 ${
                  relatedInView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                } motion-reduce:opacity-100 motion-reduce:translate-y-0`}
              >
                <h2 className="text-2xl font-bold text-white mb-8">
                  More Articles
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {relatedPosts.slice(0, 2).map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      href={`/blog/${relatedPost.slug}`}
                    >
                      <div className="glass-card p-6 hover:border-cyan-500/25 transition-all duration-300 group h-full">
                        <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                          {relatedPost.category}
                        </span>
                        <h3 className="text-white font-bold mt-2 group-hover:text-cyan-300 transition-colors duration-200 line-clamp-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                          {relatedPost.excerpt}
                        </p>
                        <div className="flex items-center gap-3 mt-4 text-xs text-gray-400 font-mono">
                          <span>{relatedPost.readingTime} min read</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Author + Related */}
          <aside className="hidden xl:flex sticky top-28 flex-col gap-6">
            {/* Author Card */}
            <div className="glass-card p-5">
              <div className="flex items-center gap-3">
                <Image
                  src="/Hammad_ul_Hasan.jpg"
                  alt={post.author.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full border border-white/10 object-cover flex-shrink-0"
                />
                <div>
                  <p className="text-white font-semibold text-sm">
                    {post.author.name}
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5 leading-snug">
                    Senior Full-Stack Engineer · Agentic AI
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-block mt-4 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors duration-200"
              >
                Get in touch →
              </Link>
            </div>

            {/* Related Posts Card */}
            {relatedPosts.length > 0 && (
              <div className="glass-card p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-cyan-400 mb-4">
                  Related posts
                </p>
                <ul className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <li key={relatedPost.id}>
                      <Link
                        href={`/blog/${relatedPost.slug}`}
                        className="group block"
                      >
                        <p className="text-sm text-white group-hover:text-cyan-300 transition-colors duration-200 line-clamp-2 leading-snug">
                          {relatedPost.title}
                        </p>
                        <p className="text-xs text-gray-400 font-mono mt-1">
                          {relatedPost.readingTime} min read
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
