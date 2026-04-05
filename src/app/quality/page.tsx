import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import QualityPageClient from "./client";

export const metadata: Metadata = buildPageMetadata({
  title: "Quality Assurance",
  description: "ISO 9001:2015 certified quality management. Learn about our rigorous multi-stage testing and quality assurance process.",
  keywords: ["quality assurance", "ISO 9001:2015", "CE certified", "material testing"],
  path: "/quality",
});

export default function QualityPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Quality", url: "/quality" },
      ])} />
      <QualityPageClient />
    </>
  );
}
