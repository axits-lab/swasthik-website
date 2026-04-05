import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import IndustriesPageClient from "./client";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries We Serve",
  description: "Swastik Metal Industries serves 16+ industries including food processing, petrochemical, power, pharmaceuticals, construction, and more.",
  keywords: ["industries served", "industrial metal supply", "petrochemical piping", "food grade steel"],
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Industries", url: "/industries" },
      ])} />
      <IndustriesPageClient />
    </>
  );
}
