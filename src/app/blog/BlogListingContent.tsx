"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Search,
  Tag,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { blogPosts, blogCategories, BlogPost } from "@/utils/blogData";

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <article
      className="group opacity-0 animate-fade-in-up motion-reduce:opacity-100 motion-reduce:animate-none"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <Link href={`/blog/${post.slug}`}>
        <div className="glass-card glass-card-hover h-full flex flex-col overflow-hidden">
          {/* Cover Image */}
          <div className="relative h-48 sm:h-56 overflow-hidden">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-[10px] font-mono uppercase tracking-wider shadow-lg shadow-black/30">
                {post.category}
              </span>
            </div>
            {/* Featured Badge */}
            {post.featured && (
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono uppercase tracking-wider shadow-lg shadow-black/30">
                  Featured
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col flex-grow">
            {/* Meta */}
            <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{post.readingTime} min read</span>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300 line-clamp-2">
              {post.title}
            </h2>

            {/* Excerpt */}
            <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">
              {post.excerpt}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs bg-white/5 text-gray-400 rounded-md border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Read More */}
            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
              Read Article
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function BlogListingContent() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen ">
      {/* Header Spacer */}
      <div className="h-[80px] lg:h-[96px]" />

      <div className="container mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12 animate-fade-in-down motion-reduce:animate-none">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <p className="text-cyan-400 font-semibold uppercase tracking-wider text-sm">
                Blog
              </p>
            </div>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent mb-4">
            Insights & Articles
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Thoughts on web development, AI, cloud architecture, and building
            great software products.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-10 opacity-0 animate-fade-in-up motion-reduce:opacity-100 motion-reduce:animate-none" style={{ animationDelay: "200ms" }}>
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search articles"
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/40 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
            {blogCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-cyan-700 to-violet-600 text-white shadow-lg shadow-violet-500/20"
                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <p
          className="text-gray-400 text-sm mb-8 opacity-0 animate-fade-in motion-reduce:opacity-100 motion-reduce:animate-none"
          style={{ animationDelay: "300ms" }}
          aria-live="polite"
        >
          Showing {filteredPosts.length}{" "}
          {filteredPosts.length === 1 ? "article" : "articles"}
          {selectedCategory !== "All" && ` in ${selectedCategory}`}
          {searchQuery && ` matching "${searchQuery}"`}
        </p>

        {/* Blog Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 animate-fade-in motion-reduce:animate-none">
            <Tag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              No articles found
            </h3>
            <p className="text-gray-400">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}

        {/* Newsletter CTA */}
        <div className="mt-16 text-center opacity-0 animate-fade-in-up motion-reduce:opacity-100 motion-reduce:animate-none" style={{ animationDelay: "500ms" }}>
          <div className="inline-block p-8 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-2">
              Stay Updated
            </h3>
            <p className="text-gray-400 mb-6">
              Get notified when I publish new articles.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-700 to-violet-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-violet-500/25"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
