import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import CertificationsPageClient from "./client";

export const metadata: Metadata = buildPageMetadata({
  title: "Certifications",
  description: "View our certifications — ISO 9001:2015, CE, IBR Approved, and MSME registered. Download certificates.",
  keywords: ["ISO 9001:2015", "CE certification", "IBR approved", "quality certificates"],
  path: "/certifications",
});

export default function CertificationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Certifications", url: "/certifications" },
      ])} />
      <CertificationsPageClient />
    </>
  );
}
