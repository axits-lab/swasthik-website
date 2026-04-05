// ─── SEO Metadata Helper ────────────────────────────────────────────────────────

import type { Metadata } from "next";

const SITE_URL = "https://www.swastikmetalindustries.com";
const SITE_NAME = "Swastik Metal Industries";
const DEFAULT_DESCRIPTION =
  "Leading stockists and suppliers of stainless steel, carbon steel, alloy steel, and non-ferrous metals. ISO 9001:2015 certified. Serving industries across India since 2017.";

interface PageMetadataOptions {
  title: string;
  description?: string;
  keywords?: string[];
  path?: string;
  image?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords = [],
  path = "",
  image,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const url = `${SITE_URL}${path}`;
  const defaultKeywords = [
    "Swastik Metal Industries",
    "metal stockist India",
    "stainless steel supplier Coimbatore",
    "SS pipes manufacturer",
    "industrial metal supplier",
  ];

  return {
    title,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      title,
      description,
      url,
      ...(image && {
        images: [{ url: image, width: 1200, height: 630, alt: title }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    ...(noIndex && {
      robots: { index: false, follow: false },
    }),
  };
}

export { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION };
