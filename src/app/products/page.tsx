import type { Metadata } from "next";
import ProductListing from "@/components/products/product-listing";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Products",
  description:
    "Browse 28 categories of premium metal products — pipes, sheets, flanges, fittings, valves, bars, and more. SS, CS, alloy steel, and non-ferrous metals.",
  keywords: [
    "stainless steel products",
    "industrial pipes",
    "flanges supplier",
    "metal fittings",
    "SS valves",
    "product catalogue",
  ],
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
        ])}
      />
      <ProductListing />
    </>
  );
}
