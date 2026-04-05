"use client";

import React, { useState, useMemo } from "react";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/data/products";
import SearchBar from "./search-bar";
import ProductRow from "./product-row";
import ProductCard from "./product-card";
import RelatedProducts from "./related-products";
import { Package } from "lucide-react";

interface ProductListingProps {
  categorySlug?: string;
}

export default function ProductListing({ categorySlug }: ProductListingProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const baseProducts: ProductCategory[] = useMemo(() => {
    if (categorySlug) {
      return PRODUCT_CATEGORIES.filter((p) => p.slug === categorySlug);
    }
    return PRODUCT_CATEGORIES;
  }, [categorySlug]);

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return baseProducts;

    const q = searchQuery.toLowerCase();
    return baseProducts.filter((product) => {
      const nameMatch = product.name.toLowerCase().includes(q);
      const descMatch = product.description.toLowerCase().includes(q);
      const specMatch = product.specifications.some(
        (spec) =>
          spec.label.toLowerCase().includes(q) ||
          spec.value.toLowerCase().includes(q)
      );
      const subMatch = product.subProducts?.some(
        (sub) => sub.name.toLowerCase().includes(q)
      );
      const tableMatch = product.specTables?.some(
        (table) => table.title.toLowerCase().includes(q)
      );
      return nameMatch || descMatch || specMatch || subMatch || tableMatch;
    });
  }, [baseProducts, searchQuery]);

  const isGridView = !categorySlug;

  const pageTitle = categorySlug
    ? baseProducts[0]?.name || "Products"
    : "All Products";

  const pageDescription = categorySlug
    ? baseProducts[0]?.description || ""
    : `Complete catalog of ${PRODUCT_CATEGORIES.length} product categories — SS, CS, Alloy Steel, Non-Ferrous metals & more.`;

  return (
    <div className="flex-1 min-w-0">
      {/* Page header */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
            {pageTitle}
          </h1>
          {isGridView && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#E85D26]/10 text-[#E85D26]">
              {filteredProducts.length} categories
            </span>
          )}
        </div>
        <p className="text-base text-gray-500 dark:text-white/45 mt-2 max-w-3xl leading-relaxed">
          {pageDescription}
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          resultCount={filteredProducts.length}
        />
      </div>

      {/* Product listing */}
      {filteredProducts.length > 0 ? (
        isGridView ? (
          /* Grid view for all products */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        ) : (
          /* Row view for single category */
          <div>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-white/[0.08] to-transparent" />
            {filteredProducts.map((product, idx) => (
              <ProductRow key={product.id} product={product} index={idx} />
            ))}
          </div>
        )
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center mb-4">
            <Package
              size={28}
              className="text-gray-300 dark:text-white/20"
            />
          </div>
          <p className="text-gray-500 dark:text-white/45 font-medium">
            No products found
          </p>
          <p className="text-sm text-gray-400 dark:text-white/30 mt-1">
            Try adjusting your search terms
          </p>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="mt-4 text-sm font-medium text-[#E85D26] hover:text-[#8B1A1A] transition-colors"
            >
              Clear search
            </button>
          )}
        </div>
      )}

      {/* Related products — shown only on single category pages */}
      {categorySlug && <RelatedProducts currentSlug={categorySlug} />}
    </div>
  );
}
