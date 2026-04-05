import type { Metadata } from "next";
import CategorySidebar from "@/components/products/category-sidebar";
import MobileCategorySelect from "@/components/products/mobile-category-select";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse our complete range of stainless steel, carbon steel, alloy steel, and non-ferrous metal products. Pipes, flanges, fittings, valves, bars, sheets and more.",
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-[#080808] pt-[130px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-white/40 mb-6">
          <a
            href="/"
            className="hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            Home
          </a>
          <span>/</span>
          <span className="text-gray-900 dark:text-white font-medium">
            Products
          </span>
        </nav>

        {/* Mobile category dropdown */}
        <MobileCategorySelect />

        {/* Main layout: sidebar + content */}
        <div className="flex gap-6 lg:gap-8">
          {/* Sticky sidebar - desktop */}
          <aside className="hidden lg:block w-48 xl:w-52 shrink-0">
            <div className="sticky top-[140px] max-h-[calc(100vh-160px)] overflow-y-auto pr-1 pb-8 scrollbar-thin">
              <div className="mb-2">
                <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 dark:text-white/30 px-3 flex items-center gap-2">
                  <span className="w-3 h-px bg-[#E85D26]/40" />
                  Categories
                  <span className="w-3 h-px bg-[#E85D26]/40" />
                </h2>
              </div>
              <CategorySidebar />
            </div>
          </aside>

          {/* Content area */}
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
