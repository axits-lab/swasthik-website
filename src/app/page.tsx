"use client";

import { useEffect } from "react";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Products from "@/components/sections/products";
import WhyUs from "@/components/sections/why-us";
import Industries from "@/components/sections/industries";
import Stats from "@/components/sections/stats";
import Contact from "@/components/sections/contact";

export default function Home() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        e.preventDefault();
        const id = anchor.getAttribute("href")?.slice(1);
        if (id) {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <main className="relative overflow-hidden">
      <Hero />
      <About />
      <Products />
      <WhyUs />
      <Industries />
      <Stats />
      <Contact />
    </main>
  );
}
