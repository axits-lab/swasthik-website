"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Tag, ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CTASection } from "@/components/shared/cta-section";
import type { BlogPost } from "@/data/blog";
import { BLOG_POSTS } from "@/data/blog";
import { PRODUCT_CATEGORIES } from "@/data/products";

function MarkdownContent({ content }: { content: string }) {
  // Simple markdown-to-HTML for the blog content
  const html = content
    .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-4">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="text-xl font-bold text-gray-800 dark:text-white/90 mt-8 mb-3">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-gray-800 dark:text-white/85">$1</strong>')
    .replace(/^\- (.+)$/gm, '<li class="text-gray-600 dark:text-white/55 ml-4">$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li class="text-gray-600 dark:text-white/55 ml-4">$2</li>')
    .replace(/\n\n/g, '</p><p class="text-gray-600 dark:text-white/55 leading-relaxed mb-4">')
    .replace(/\|(.+)\|/g, (match) => {
      // Simple table rendering
      return `<div class="overflow-x-auto my-4"><table class="w-full text-sm border border-gray-200 dark:border-white/[0.08]"><tr>${match.split('|').filter(Boolean).map(cell => `<td class="px-3 py-2 border border-gray-200 dark:border-white/[0.08] text-gray-600 dark:text-white/55">${cell.trim()}</td>`).join('')}</tr></table></div>`;
    });

  return (
    <div
      className="prose-custom"
      dangerouslySetInnerHTML={{ __html: `<p class="text-gray-600 dark:text-white/55 leading-relaxed mb-4">${html}</p>` }}
    />
  );
}

export default function BlogDetailClient({ post }: { post: BlogPost }) {
  const relatedProducts = PRODUCT_CATEGORIES.filter((p) =>
    post.relatedProductSlugs.includes(p.slug)
  );

  const otherPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <main className="relative overflow-hidden">
      <PageHero
        title={post.title}
        subtitle={post.excerpt}
        badge={post.category}
        breadcrumbs={[
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <section className="bg-white dark:bg-[#080808] py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-4 mb-10 pb-6 border-b border-gray-200 dark:border-white/[0.06]">
            <span className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-white/40">
              <Clock size={14} />
              {post.readTime}
            </span>
            <span className="text-gray-300 dark:text-white/15">•</span>
            <span className="text-sm text-gray-500 dark:text-white/40">{post.publishedAt}</span>
            <span className="text-gray-300 dark:text-white/15">•</span>
            <span className="text-sm text-gray-500 dark:text-white/40">{post.author}</span>
          </div>

          {/* Featured Image */}
          <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-10 border border-gray-200 dark:border-white/[0.06]">
            <Image src={post.image} alt={post.title} fill className="object-cover" />
          </div>

          {/* Content */}
          <MarkdownContent content={post.content} />

          {/* Tags */}
          <div className="mt-12 pt-6 border-t border-gray-200 dark:border-white/[0.06]">
            <div className="flex flex-wrap items-center gap-2">
              <Tag size={14} className="text-gray-400" />
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium border border-gray-200 dark:border-white/[0.08] text-gray-500 dark:text-white/40">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-12 p-6 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-[#0e0e0e]">
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Related Products</h3>
              <div className="flex flex-wrap gap-2">
                {relatedProducts.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    className="px-4 py-2 rounded-lg border border-gray-200 dark:border-white/[0.08] text-sm font-medium text-gray-600 dark:text-white/55 hover:border-[#E85D26]/30 hover:text-[#E85D26] transition-colors"
                  >
                    {p.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Back link */}
          <div className="mt-10">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#E85D26] hover:underline">
              <ArrowLeft size={14} />
              Back to Blog
            </Link>
          </div>
        </div>
      </section>

      {/* More Articles */}
      {otherPosts.length > 0 && (
        <section className="bg-gray-50 dark:bg-[#070707] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8">More Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherPosts.map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="group block p-5 rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-[#0e0e0e] hover:border-[#E85D26]/25 transition-colors">
                  <h4 className="text-sm font-bold text-gray-800 dark:text-white/85 group-hover:text-[#E85D26] transition-colors line-clamp-2 mb-2">{p.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-white/40 line-clamp-2">{p.excerpt}</p>
                  <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#E85D26]/70 group-hover:text-[#E85D26]">
                    Read <ArrowRight size={12} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </main>
  );
}
