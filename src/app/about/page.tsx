import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import AboutPageClient from "./client";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description: "Learn about Swastik Metal Industries — established in 2017, ISO 9001:2015 certified metal stockists serving industries across India from Coimbatore.",
  keywords: ["about SMI", "metal stockist Coimbatore", "company history", "ISO certified"],
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "About Us", url: "/about" },
      ])} />
      <AboutPageClient />
    </>
  );
}
