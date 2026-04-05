import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import ManufacturingPageClient from "./client";

export const metadata: Metadata = buildPageMetadata({
  title: "Manufacturing & Capabilities",
  description: "Explore Swastik Metal Industries' manufacturing capabilities, warehousing facilities, and supply chain infrastructure in Coimbatore.",
  keywords: ["manufacturing", "capabilities", "metal warehouse", "supply chain"],
  path: "/manufacturing",
});

export default function ManufacturingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Manufacturing", url: "/manufacturing" },
      ])} />
      <ManufacturingPageClient />
    </>
  );
}
