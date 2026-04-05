// ─── JSON-LD Schema Generators ──────────────────────────────────────────────────

import { COMPANY } from "@/data/company";

const SITE_URL = "https://www.swastikmetalindustries.com";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: COMPANY.description,
    foundingDate: `${COMPANY.established}`,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY.phones[0],
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "hi", "ta"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.addresses.head.line1,
      addressLocality: COMPANY.addresses.head.city,
      addressRegion: COMPANY.addresses.head.state,
      postalCode: COMPANY.addresses.head.pincode,
      addressCountry: "IN",
    },
    sameAs: Object.values(COMPANY.social).filter((url) => url !== "#"),
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.name,
    image: `${SITE_URL}/images/products/pipe-tubes.jpg`,
    url: SITE_URL,
    telephone: COMPANY.phones[0],
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.addresses.head.line1,
      addressLocality: COMPANY.addresses.head.city,
      addressRegion: COMPANY.addresses.head.state,
      postalCode: COMPANY.addresses.head.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.0168,
      longitude: 76.9558,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
    priceRange: "$$",
  };
}

export function productSchema({
  name,
  description,
  image,
  url,
  category,
}: {
  name: string;
  description: string;
  image: string;
  url: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
    url,
    brand: {
      "@type": "Brand",
      name: COMPANY.name,
    },
    manufacturer: {
      "@type": "Organization",
      name: COMPANY.name,
    },
    category,
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function faqSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
