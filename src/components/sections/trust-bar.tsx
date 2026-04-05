"use client";

import Image from "next/image";

const BADGES = [
  { src: "/images/badges/jas-anz.png", alt: "JAS-ANZ Accredited", w: 124, h: 160 },
  { src: "/images/badges/iaf.png", alt: "IAF - International Accreditation Forum", w: 230, h: 162 },
  { src: "/images/badges/iso-9001.png", alt: "ISO 14001 Certified", w: 178, h: 166 },
  { src: "/images/badges/make-in-india.png", alt: "Make in India", w: 230, h: 134 },
  { src: "/images/badges/swachh-bharat.png", alt: "Swachh Bharat", w: 278, h: 150 },
  { src: "/images/badges/msme.png", alt: "MSME Registered", w: 262, h: 158 },
  { src: "/images/badges/smi.png", alt: "Swastik Metal Industries", w: 222, h: 162 },
];

export default function TrustBar() {
  return (
    <section className="relative bg-white dark:bg-zinc-950 border-b border-gray-100 dark:border-white/[0.04] overflow-hidden py-4 sm:py-5">
      {/* Label — desktop only */}
      <div className="hidden lg:flex absolute left-0 top-0 bottom-0 z-10 items-center pl-6 pr-3 bg-gradient-to-r from-white via-white to-white/0 dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950/0">
        <span className="text-[10px] font-bold text-gray-400 dark:text-white/25 uppercase tracking-[0.18em] whitespace-nowrap">
          Trusted & Certified
        </span>
        <div className="w-px h-6 bg-gray-200 dark:bg-white/10 ml-5" />
      </div>

      {/* Marquee */}
      <div className="flex animate-marquee-badges">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex-shrink-0 flex items-center">
            {BADGES.map((badge) => (
              <div key={`${badge.alt}-${copy}`} className="flex-shrink-0 mx-5 sm:mx-7 md:mx-9 flex items-center justify-center">
                <Image
                  src={badge.src}
                  alt={badge.alt}
                  width={badge.w}
                  height={badge.h}
                  className="h-9 sm:h-11 md:h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Edge fades */}
      <div className="absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-white dark:from-zinc-950 to-transparent z-[5] pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-white dark:from-zinc-950 to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
