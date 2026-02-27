"use client";

import React, { useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, Globe, MapPin, ArrowUp, Linkedin, Facebook, Instagram, Twitter, Award } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const QUICK_LINKS = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "About Us", href: "#about", sectionId: "about" },
  { label: "Products", href: "#products", sectionId: "products" },
  { label: "Industries", href: "#industries", sectionId: "industries" },
  { label: "Why Us", href: "#why-us", sectionId: "why-us" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
];

const PRODUCT_LINKS = [
  { label: "Pipes & Tubes", href: "#products" },
  { label: "Sheets & Plates", href: "#products" },
  { label: "Flanges", href: "#products" },
  { label: "Fittings", href: "#products" },
  { label: "Valves", href: "#products" },
  { label: "Bars & Rods", href: "#products" },
];

const SOCIAL_LINKS = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const columnVariants = {
  hidden: { y: 32, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

function FooterLinkItem({ label, href, sectionId }: { label: string; href: string; sectionId?: string }) {
  const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (sectionId) {
      e.preventDefault();
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  }, [sectionId]);

  return (
    <li>
      <a href={href} onClick={sectionId ? handleClick : undefined} className="group flex items-center gap-2 text-sm text-white/50 hover:text-[#E85D26] transition-colors duration-200">
        <span className="block h-px w-3 bg-white/20 group-hover:w-4 group-hover:bg-[#E85D26] transition-all duration-300" />
        {label}
      </a>
    </li>
  );
}

export default function Footer() {
  const ref = React.useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <footer ref={ref} className="relative bg-[#06080F] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[320px] rounded-full opacity-[0.06]" style={{ background: "radial-gradient(ellipse, #E85D26 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ y: 24, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.7 }} className="pt-16 pb-12 border-b border-white/[0.06] text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#E85D26] uppercase mb-4">Ready to get started?</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight text-white">
            Let&apos;s Build <span className="bg-gradient-to-r from-[#E85D26] via-[#C0392B] to-[#9B1B1B] bg-clip-text text-transparent">Something Together</span>
          </h2>
          <p className="mt-4 text-white/45 text-base max-w-xl mx-auto">Premium metal stockists serving Coimbatore and beyond since 2017.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="tel:+917666005007" className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] text-white text-sm font-semibold hover:shadow-lg hover:shadow-[#E85D26]/25 hover:scale-[1.03] transition-all duration-200"><Phone size={15} />Call Us Now</a>
            <a href="mailto:swastikmetal2018@gmail.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/[0.12] bg-white/[0.04] text-white/70 text-sm font-semibold hover:text-white hover:border-white/20 transition-all duration-200"><Mail size={15} />Send an Email</a>
          </div>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <motion.div variants={columnVariants} className="flex flex-col gap-5">
            <div className="flex flex-col leading-none select-none">
              <span className="text-[2rem] font-black tracking-widest bg-gradient-to-r from-[#9B1B1B] via-[#C0392B] to-[#E85D26] bg-clip-text text-transparent">SMI</span>
              <span className="text-[9px] font-semibold tracking-[0.22em] text-white/40 uppercase mt-[-3px]">Swastik Metal Industries</span>
            </div>
            <p className="text-sm text-white/45 leading-relaxed max-w-[220px]">A trusted name in metal supply across Coimbatore. Premium grades of pipes, sheets, flanges, fittings, and more.</p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E85D26]/30 bg-[#E85D26]/[0.08]">
              <Award size={13} className="text-[#E85D26]" />
              <span className="text-[10px] font-semibold tracking-widest text-[#E85D26] uppercase">ISO 9001:2015</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/[0.09] bg-white/[0.04] text-white/40 hover:text-[#E85D26] hover:border-[#E85D26]/30 transition-all duration-200">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h3 className="text-xs font-bold tracking-[0.18em] text-white/30 uppercase mb-5">Quick Links</h3>
            <ul className="flex flex-col gap-3">{QUICK_LINKS.map((link) => <FooterLinkItem key={link.label} {...link} />)}</ul>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h3 className="text-xs font-bold tracking-[0.18em] text-white/30 uppercase mb-5">Products</h3>
            <ul className="flex flex-col gap-3">{PRODUCT_LINKS.map((link) => <FooterLinkItem key={link.label} label={link.label} href={link.href} sectionId="products" />)}</ul>
          </motion.div>

          <motion.div variants={columnVariants} className="flex flex-col gap-5">
            <h3 className="text-xs font-bold tracking-[0.18em] text-white/30 uppercase mb-5">Contact Us</h3>
            <div className="flex gap-3"><MapPin size={15} className="text-[#E85D26] shrink-0 mt-0.5" /><div><p className="text-[10px] font-semibold tracking-widest text-white/25 uppercase mb-1">Head Office</p><p className="text-sm text-white/55 leading-relaxed">No. 65/7, Patel Road, Ramnagar,<br/>Coimbatore – 641009</p></div></div>
            <div className="flex gap-3"><MapPin size={15} className="text-[#E85D26]/60 shrink-0 mt-0.5" /><div><p className="text-[10px] font-semibold tracking-widest text-white/25 uppercase mb-1">Branch</p><p className="text-sm text-white/45 leading-relaxed">No. 69/70, Nava India Road,<br/>Avarampalayam, Coimbatore – 641006</p></div></div>
            {["+91 76660 05007", "+91 81256 41798"].map((num) => (
              <a key={num} href={`tel:${num.replace(/\s/g, "")}`} className="flex items-center gap-2.5 text-sm text-white/50 hover:text-[#E85D26] transition-colors"><Phone size={13} className="text-[#E85D26]" />{num}</a>
            ))}
            <a href="mailto:swastikmetal2018@gmail.com" className="flex items-center gap-2.5 text-sm text-white/50 hover:text-[#E85D26] transition-colors break-all"><Mail size={13} className="text-[#E85D26]" />swastikmetal2018@gmail.com</a>
            <a href="https://www.swastikmetalindustries.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-white/50 hover:text-[#E85D26] transition-colors"><Globe size={13} className="text-[#E85D26]" />www.swastikmetalindustries.in</a>
          </motion.div>
        </motion.div>

        <Separator className="bg-white/[0.06]" />

        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">&copy; 2017 – 2026 <span className="text-white/45 font-medium">Swastik Metal Industries.</span> All rights reserved.</p>
          <p className="text-xs text-white/25">Designed with <span className="text-[#E85D26]">❤️</span> for SMI</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] text-xs font-medium text-white/35 hover:text-white/70 hover:border-white/15 transition-all duration-200 group">
            <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
