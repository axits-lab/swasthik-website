import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import BlogPageClient from "./client";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog & Knowledge Center",
  description: "Technical guides, industry insights, and product knowledge articles from Swastik Metal Industries.",
  keywords: ["metal industry blog", "stainless steel guide", "technical articles", "piping knowledge"],
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Blog", url: "/blog" },
      ])} />
      <BlogPageClient />
    </>
  );
}
