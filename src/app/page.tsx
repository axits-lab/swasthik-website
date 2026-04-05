"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/sections/hero";
import TrustBar from "@/components/sections/trust-bar";

// Lazy load below-fold sections — reduces initial JS bundle significantly
const ProductCategories = dynamic(() => import("@/components/sections/product-categories"), { ssr: false });
const WhyUs = dynamic(() => import("@/components/sections/why-us"), { ssr: false });
const Industries = dynamic(() => import("@/components/sections/industries"), { ssr: false });
const ManufacturingProcess = dynamic(() => import("@/components/sections/manufacturing-process"), { ssr: false });
const ClientLogos = dynamic(() => import("@/components/sections/client-logos"), { ssr: false });
const CertificationsSection = dynamic(() => import("@/components/sections/certifications-section"), { ssr: false });
const Contact = dynamic(() => import("@/components/sections/contact"), { ssr: false });

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Hero />
      <TrustBar />
      <ProductCategories />
      <WhyUs />
      <Industries />
      <ManufacturingProcess />
      <ClientLogos />
      <CertificationsSection />
      <Contact />
    </main>
  );
}
