import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { getRecentPosts, BlogPost } from "@/utils/blogData";

function FeaturedPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100">
      <Link href={`/blog/${post.slug}`}>
        <div className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col md:flex-row">
          {/* Cover - left 40% */}
          <div className="relative md:w-[40%] aspect-video md:aspect-auto overflow-hidden bg-white/[0.02]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <div className="absolute bottom-4 left-4">
              <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-[10px] font-mono uppercase tracking-wider shadow-lg shadow-black/30">
                {post.category}
              </span>
            </div>
          </div>

          {/* Content - right 60% */}
          <div className="md:w-[60%] p-6 md:p-8 flex flex-col justify-center">
            {/* Meta */}
            <div className="flex items-center gap-3 text-sm text-gray-400 font-mono mb-3">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readingTime} min read</span>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-heading font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300 mb-3 line-clamp-2">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-gray-400 text-sm leading-relaxed mb-5 line-clamp-3">
              {post.excerpt}
            </p>

            {/* Read More */}
            <div className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
              Read More
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

function SmallPostCard({
  post,
  index,
}: {
  post: BlogPost;
  index: number;
}) {
  return (
    <article
      className="group opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100"
      style={{ animationDelay: `${(index + 1) * 0.15}s`, animationFillMode: "forwards" }}
    >
      <Link href={`/blog/${post.slug}`}>
        <div className="glass-card glass-card-hover rounded-2xl overflow-hidden h-full flex flex-col">
          {/* Cover */}
          <div className="relative h-36 overflow-hidden bg-white/[0.02]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute bottom-3 left-4">
              <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-[10px] font-mono uppercase tracking-wider shadow-lg shadow-black/30">
                {post.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 flex flex-col flex-grow">
            {/* Meta */}
            <div className="flex items-center gap-3 text-xs text-gray-400 font-mono mb-2">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readingTime} min</span>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-lg font-heading font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300 line-clamp-2">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2 flex-grow">
              {post.excerpt}
            </p>

            {/* Read More */}
            <div className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
              Read More
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

const RecentPosts = () => {
  const recentPosts = getRecentPosts(3);
  const featuredPost = recentPosts[0];
  const smallPosts = recentPosts.slice(1);

  return (
    <div className="relative overflow-hidden">
      <section className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="mb-10 lg:mb-12 opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <p className="sectionSubText mb-0">From the blog</p>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="sectionHeadText bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            Recent Posts
          </h2>
          <div className="mt-4 h-px w-32 bg-gradient-to-r from-cyan-500/50 to-transparent" />
        </div>

        {/* Featured Post */}
        {featuredPost && <FeaturedPostCard post={featuredPost} />}

        {/* Smaller Posts Grid */}
        {smallPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {smallPosts.map((post, index) => (
              <SmallPostCard key={post.id} post={post} index={index} />
            ))}
          </div>
        )}

        {/* View All Button */}
        <div
          className="mt-10 text-center opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100"
          style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-700 to-violet-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
          >
            View All Articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default React.memo(RecentPosts);
