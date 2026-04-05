"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Tag } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/data/blog";
import { cn } from "@/lib/utils";

export default function BlogPageClient() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? BLOG_POSTS
    : BLOG_POSTS.filter((p) => p.category === activeCategory);

  return (
    <main className="relative overflow-hidden">
      <PageHero
        title="Blog & Knowledge Center"
        subtitle="Technical guides, industry insights, and product knowledge to help you make informed decisions."
        badge="Resources"
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="bg-white dark:bg-[#080808] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  activeCategory === cat
                    ? "bg-[#E85D26] text-white"
                    : "border border-gray-200 dark:border-white/[0.08] text-gray-600 dark:text-white/50 hover:border-[#E85D26]/30"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link href={`/blog/${post.slug}`} className="group block h-full">
                  <div className="relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-white/[0.06] bg-white dark:bg-[#0d0d0d] hover:border-[#E85D26]/30 hover:shadow-lg transition-all duration-300 h-full">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider">
                        {post.category}
                      </span>
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-white/30">
                          <Clock size={11} />
                          {post.readTime}
                        </span>
                        <span className="text-xs text-gray-300 dark:text-white/15">•</span>
                        <span className="text-xs text-gray-400 dark:text-white/30">{post.publishedAt}</span>
                      </div>
                      <h3 className="text-base font-bold text-gray-800 dark:text-white/90 mb-2 group-hover:text-[#E85D26] transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="flex-1 text-sm text-gray-500 dark:text-white/42 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="mt-4 flex items-center gap-1.5 text-[13px] font-semibold text-[#E85D26]/70 group-hover:text-[#E85D26]">
                        Read More
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
