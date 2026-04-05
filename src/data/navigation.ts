// ─── Navigation Configuration ───────────────────────────────────────────────────
// Centralized nav config used by Navbar, Footer, and Sitemap

export interface NavItem {
  label: string;
  href: string;
  sectionId?: string; // For homepage scroll targets
  children?: NavChild[];
}

export interface NavChild {
  label: string;
  href: string;
  description?: string;
  image?: string;
}

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/", sectionId: "home" },
  { label: "About", href: "/about", sectionId: "about" },
  {
    label: "Products",
    href: "/products",
    sectionId: "products",
    children: [
      {
        label: "Pipes & Tubes",
        href: "/products/pipe-tubes",
        description: "Seamless & welded pipes in SS, CS, and alloy",
        image: "/images/products/pipe-tubes.jpg",
      },
      {
        label: "Sheets & Plates",
        href: "/products/sheet-plate",
        description: "SS coils, sheets & plates in all grades",
        image: "/images/products/sheet-plate.jpg",
      },
      {
        label: "Flanges",
        href: "/products/flanges",
        description: "Weldneck, Slip-on, Blind, Socket Weld",
        image: "/images/products/flanges.jpg",
      },
      {
        label: "Fittings",
        href: "/products/buttweld-fittings",
        description: "Buttweld, Screwed & Ferrule fittings",
        image: "/images/products/buttweld-fittings.jpg",
      },
      {
        label: "Valves",
        href: "/products/valves",
        description: "Ball, Gate, Globe, Check & Butterfly valves",
        image: "/images/products/valves.jpg",
      },
      {
        label: "Bars & Rods",
        href: "/products/bars",
        description: "Round, Square, Hex bars. 3mm-75mm dia",
        image: "/images/products/bars.jpg",
      },
    ],
  },
  { label: "Industries", href: "/industries", sectionId: "industries" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact", sectionId: "contact" },
];

export const FOOTER_QUICK_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_PRODUCT_LINKS: { label: string; href: string }[] = [
  { label: "Pipes & Tubes", href: "/products/pipe-tubes" },
  { label: "Sheets & Plates", href: "/products/sheet-plate" },
  { label: "Flanges", href: "/products/flanges" },
  { label: "Fittings", href: "/products/buttweld-fittings" },
  { label: "Valves", href: "/products/valves" },
  { label: "Bars & Rods", href: "/products/bars" },
];

export const FOOTER_RESOURCE_LINKS: { label: string; href: string }[] = [
  { label: "Downloads", href: "/downloads" },
  { label: "Certifications", href: "/certifications" },
  { label: "Manufacturing", href: "/manufacturing" },
];
