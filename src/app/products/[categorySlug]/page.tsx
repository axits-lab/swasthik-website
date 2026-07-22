import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductListing from "@/components/products/product-listing";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, productSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getAllCategorySlugs,
  getCategoryBySlug,
} from "@/data/products";

interface PageProps {
  params: Promise<{ categorySlug: string }>;
}

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ categorySlug: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) return { title: "Product Not Found" };

  const prefix = category.titlePrefix ?? "Stainless Steel";
  const prefixedName = prefix ? `${prefix} ${category.name}` : category.name;
  const gradesLine =
    category.titlePrefix === undefined
      ? " Available in SS 304, 316, 316L and other grades."
      : "";
  return buildPageMetadata({
    title: `${category.name} | ${prefixedName} Suppliers`,
    description: `${category.description}${gradesLine} ISO 9001:2015 certified. Swastik Metal Industries, Coimbatore.`,
    keywords: [
      category.name,
      prefixedName.toLowerCase(),
      `${category.name.toLowerCase()} manufacturer`,
      `${category.name.toLowerCase()} supplier Coimbatore`,
    ],
    path: `/products/${categorySlug}`,
    image: category.image,
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Products", url: "/products" },
        { name: category.name, url: `/products/${categorySlug}` },
      ])} />
      <JsonLd data={productSchema({
        name: category.name,
        description: category.description,
        image: category.image,
        url: `https://www.swastikmetalindustries.com/products/${categorySlug}`,
        category: "Industrial Metal Products",
      })} />
      <ProductListing categorySlug={categorySlug} />
    </>
  );
}
