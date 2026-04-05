import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { INDUSTRIES } from "@/data/industries";
import IndustryDetailClient from "./client";

export function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({ slug: ind.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) return {};

  return buildPageMetadata({
    title: `${industry.name} Industry Solutions`,
    description: industry.description,
    keywords: [industry.name, "industrial piping", "metal supply", industry.slug],
    path: `/industries/${slug}`,
  });
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) notFound();

  // Serialize industry data without the icon function for client component
  const serialized = {
    id: industry.id,
    slug: industry.slug,
    name: industry.name,
    shortName: industry.shortName,
    description: industry.description,
    challenges: industry.challenges,
    solutions: industry.solutions,
    relevantProductSlugs: industry.relevantProductSlugs,
    image: industry.image,
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Industries", url: "/industries" },
        { name: industry.name, url: `/industries/${slug}` },
      ])} />
      <IndustryDetailClient industry={serialized} />
    </>
  );
}
