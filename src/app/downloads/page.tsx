import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import DownloadsPageClient from "./client";

export const metadata: Metadata = buildPageMetadata({
  title: "Downloads",
  description: "Download product catalogues, specification sheets, and quality certificates from Swastik Metal Industries.",
  keywords: ["product catalogue", "spec sheets", "downloads", "metal specifications"],
  path: "/downloads",
});

export default function DownloadsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Downloads", url: "/downloads" },
      ])} />
      <DownloadsPageClient />
    </>
  );
}
