"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  ArrowUp,
  ArrowRight,
  Award,
  Clock,
  MessageCircle,
  Building,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { FOOTER_QUICK_LINKS, FOOTER_PRODUCT_LINKS, FOOTER_RESOURCE_LINKS } from "@/data/navigation";

/* ─── Animated Link ────────────────────────────────────────────────────────── */

function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    <li>
      <Link
        href={href}
        className="group flex items-center gap-2 text-sm text-white/45 hover:text-white transition-colors duration-200"
      >
        <span className="w-0 group-hover:w-3 h-px bg-[#E85D26] transition-all duration-300" />
        {label}
      </Link>
    </li>
  );
}

/* ─── Contact Item ─────────────────────────────────────────────────────────── */

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
  highlight,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
  highlight?: boolean;
}) {
  const content = (
    <div className="group flex items-start gap-3">
      <div className="flex items-center justify-center shrink-0 w-8 h-8 rounded-lg bg-[#E85D26]/10 border border-[#E85D26]/15 group-hover:bg-[#E85D26] transition-colors duration-300">
        <Icon size={13} className="text-[#E85D26] group-hover:text-white transition-colors duration-300" />
      </div>
      <div className="min-w-0">
        <p className="text-[9px] font-bold text-white/25 uppercase tracking-[0.14em] mb-0.5">{label}</p>
        <p className={`text-sm leading-relaxed break-all ${highlight ? "text-white/65 font-medium" : "text-white/45"}`}>
          {value}
        </p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="hover:opacity-80 transition-opacity" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
        {content}
      </a>
    );
  }
  return content;
}

/* ─── Social Icon ──────────────────────────────────────────────────────────── */

function SocialIcon({ href, label, hoverColor, children }: { href: string; label: string; hoverColor?: string; children: React.ReactNode }) {
  return (
    <a
      href={href === "#" ? undefined : href}
      target={href !== "#" ? "_blank" : undefined}
      rel={href !== "#" ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="group/social flex items-center justify-center w-12 h-12 rounded-xl border border-white/[0.08] bg-white/[0.03] hover:scale-110 hover:border-white/[0.15] transition-all duration-300"
      style={{ ["--hover-color" as string]: hoverColor || "#E85D26" }}
    >
      {children}
    </a>
  );
}

/* ─── Main Footer ──────────────────────────────────────────────────────────── */

export default function Footer() {
  const ref = React.useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer ref={ref} className="relative overflow-hidden">
      {/* ── CTA Bar ────────────────────────────────────────────────────────── */}
      <div className="relative bg-gradient-to-r from-[#E85D26] via-[#d4531e] to-[#9B1B1B] overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }} />
        <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-white/[0.04] to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-1.5">
              Ready to Source Premium Metals?
            </h3>
            <p className="text-white/75 text-sm max-w-md">
              Get a free quote within 2 hours. We supply across all 28 states and export worldwide.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white text-[#E85D26] text-sm font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
            <a
              href={`tel:${COMPANY.phoneDomestic.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border-2 border-white/80 text-white text-sm font-bold hover:bg-white/10 transition-all duration-200"
            >
              <Phone size={15} />
              Call Now
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border-2 border-white/40 text-white/90 text-sm font-bold hover:bg-white/10 hover:border-white/60 transition-all duration-200"
            >
              <Mail size={15} />
              Get a Quote
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main Content ───────────────────────────────────────────────────── */}
      <div className="relative bg-[#111] dark:bg-[#080808]">
        {/* Subtle top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#E85D26]/30 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10"
        >
          {/* Top row: Logo + Newsletter-style tagline */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="flex flex-col gap-4">
              <Link href="/" className="flex items-center gap-3.5 select-none group">
                <Image
                  src="/images/branding/smi-logo.png"
                  alt="Swastik Metal Industries"
                  width={300}
                  height={218}
                  className="h-14 w-auto brightness-0 invert group-hover:brightness-100 transition-all duration-500"
                />
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-white uppercase tracking-wide">
                    Swastik Metal
                  </span>
                  <span className="text-[10px] font-bold text-[#E85D26] uppercase tracking-[0.2em]">
                    Industries
                  </span>
                </div>
              </Link>
              <p className="text-sm text-white/40 leading-relaxed max-w-sm">
                A trusted name in metal supply across India and growing worldwide. Premium grades of stainless steel, alloy steel, and non-ferrous metals.
              </p>
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E85D26]/25 bg-[#E85D26]/[0.06]">
                  <Award size={12} className="text-[#E85D26]" />
                  <span className="text-[9px] font-bold tracking-[0.14em] text-[#E85D26] uppercase">ISO 9001:2015</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02]">
                  <Clock size={11} className="text-white/30" />
                  <span className="text-[9px] font-semibold tracking-wider text-white/30 uppercase">{COMPANY.workingHours}</span>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="flex flex-col items-start lg:items-end gap-3">
              <p className="text-[10px] font-bold text-white/25 uppercase tracking-[0.14em]">Follow Us</p>
              <div className="flex items-center gap-2.5">
                {/* Facebook */}
                <SocialIcon href={COMPANY.social.facebook} label="Facebook" hoverColor="#1877F2">
                  <svg width="20" height="20" viewBox="0 0 24 24" className="text-[#1877F2] group-hover/social:brightness-125 transition-all duration-300">
                    <path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </SocialIcon>

                {/* Instagram */}
                <SocialIcon href={COMPANY.social.instagram} label="Instagram" hoverColor="#E4405F">
                  <svg width="20" height="20" viewBox="0 0 24 24" className="group-hover/social:brightness-125 transition-all duration-300">
                    <defs>
                      <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
                        <stop offset="0%" stopColor="#fdf497" />
                        <stop offset="5%" stopColor="#fdf497" />
                        <stop offset="45%" stopColor="#fd5949" />
                        <stop offset="60%" stopColor="#d6249f" />
                        <stop offset="90%" stopColor="#285AEB" />
                      </radialGradient>
                    </defs>
                    <path fill="url(#ig-grad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </SocialIcon>

                {/* LinkedIn */}
                <SocialIcon href={COMPANY.social.linkedin} label="LinkedIn" hoverColor="#0A66C2">
                  <svg width="20" height="20" viewBox="0 0 24 24" className="text-[#0A66C2] group-hover/social:brightness-125 transition-all duration-300">
                    <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </SocialIcon>

                {/* X (Twitter) */}
                <SocialIcon href={COMPANY.social.twitter} label="X (Twitter)" hoverColor="#fff">
                  <svg width="18" height="18" viewBox="0 0 24 24" className="text-white group-hover/social:brightness-125 transition-all duration-300">
                    <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </SocialIcon>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent mb-12" />

          {/* ── Link Columns ───────────────────────────────────────────────── */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8">
            {/* Quick Links */}
            <div>
              <h3 className="text-[10px] font-bold tracking-[0.18em] text-white/25 uppercase mb-5">Quick Links</h3>
              <ul className="flex flex-col gap-2.5">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <FooterLink key={link.label} label={link.label} href={link.href} />
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className="text-[10px] font-bold tracking-[0.18em] text-white/25 uppercase mb-5">Products</h3>
              <ul className="flex flex-col gap-2.5">
                {FOOTER_PRODUCT_LINKS.map((link) => (
                  <FooterLink key={link.label} label={link.label} href={link.href} />
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-[10px] font-bold tracking-[0.18em] text-white/25 uppercase mb-5">Resources</h3>
              <ul className="flex flex-col gap-2.5">
                {FOOTER_RESOURCE_LINKS.map((link) => (
                  <FooterLink key={link.label} label={link.label} href={link.href} />
                ))}
              </ul>
            </div>

            {/* Offices — 2 col span */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-2">
              <h3 className="text-[10px] font-bold tracking-[0.18em] text-white/25 uppercase mb-5">Our Offices</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {/* Head Office */}
                <div className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-[#E85D26]/15 transition-colors duration-300">
                  <div className="flex items-center gap-2 mb-2.5">
                    <div className="w-6 h-6 rounded-md bg-[#E85D26] flex items-center justify-center">
                      <MapPin size={11} className="text-white" />
                    </div>
                    <span className="text-[9px] font-bold text-[#E85D26] uppercase tracking-[0.12em]">Head Office</span>
                  </div>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {COMPANY.addresses.head.line1},<br />{COMPANY.addresses.head.line2}
                  </p>
                </div>

                {/* Branch Office */}
                <div className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1] transition-colors duration-300">
                  <div className="flex items-center gap-2 mb-2.5">
                    <div className="w-6 h-6 rounded-md bg-white/[0.08] flex items-center justify-center">
                      <Building size={11} className="text-white/50" />
                    </div>
                    <span className="text-[9px] font-bold text-white/30 uppercase tracking-[0.12em]">Branch Office</span>
                  </div>
                  <p className="text-sm text-white/40 leading-relaxed">
                    {COMPANY.addresses.branch.line1},<br />{COMPANY.addresses.branch.line2}
                  </p>
                </div>

                {/* Mumbai Branch */}
                <div className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1] transition-colors duration-300">
                  <div className="flex items-center gap-2 mb-2.5">
                    <div className="w-6 h-6 rounded-md bg-white/[0.08] flex items-center justify-center">
                      <Globe size={11} className="text-white/50" />
                    </div>
                    <span className="text-[9px] font-bold text-white/30 uppercase tracking-[0.12em]">Mumbai — RPM Export</span>
                  </div>
                  <p className="text-sm text-white/40 leading-relaxed">
                    {COMPANY.addresses.mumbai.line1},<br />{COMPANY.addresses.mumbai.line2}
                  </p>
                </div>
              </div>

              {/* Contact details row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                <a href={`tel:${COMPANY.phoneDomestic.replace(/\s/g, "")}`} className="group flex items-center gap-2.5 px-4 py-3 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-[#E85D26]/20 transition-colors">
                  <Phone size={13} className="text-[#E85D26] shrink-0" />
                  <div>
                    <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest">Domestic</p>
                    <p className="text-xs text-white/50 group-hover:text-white/70 transition-colors">{COMPANY.phoneDomestic}</p>
                  </div>
                </a>
                <a href={`tel:${COMPANY.phoneExport.replace(/\s/g, "")}`} className="group flex items-center gap-2.5 px-4 py-3 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-[#E85D26]/20 transition-colors">
                  <Phone size={13} className="text-[#E85D26]/60 shrink-0" />
                  <div>
                    <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest">Export</p>
                    <p className="text-xs text-white/50 group-hover:text-white/70 transition-colors">{COMPANY.phoneExport}</p>
                  </div>
                </a>
              </div>

              <div className="mt-3">
                <a href={`mailto:${COMPANY.emailDomestic}`} className="flex items-center gap-2.5 text-xs text-white/40 hover:text-[#E85D26] transition-colors">
                  <Mail size={12} className="text-[#E85D26] shrink-0" />
                  {COMPANY.emailDomestic}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Bottom Bar ───────────────────────────────────────────────────── */}
        <div className="border-t border-white/[0.05]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-white/25">
              &copy; {COMPANY.established} – {new Date().getFullYear()}{" "}
              <span className="text-white/40 font-medium">Swastik Metal Industries.</span> All rights reserved.
            </p>

            <p className="text-[11px] text-white/20">
              An{" "}
              <a
                href="https://wa.me/918755572898"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/35 hover:text-[#E85D26] transition-colors font-medium"
              >
                Earthclique
              </a>{" "}
              Creation{" "}
              <span className="text-[#E85D26]">&#x0950;</span>
            </p>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex items-center gap-2 px-4 py-2 rounded-lg border border-white/[0.06] bg-white/[0.02] text-[11px] font-medium text-white/30 hover:text-white/60 hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-300"
            >
              <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
