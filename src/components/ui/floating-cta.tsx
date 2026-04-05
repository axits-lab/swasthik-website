"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";

export default function FloatingCTA() {
  const [showScroll, setShowScroll] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let ticking = false;
    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          setShowScroll(window.scrollY > 400);
          ticking = false;
        });
        ticking = true;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={cn(
          "flex items-center justify-center w-11 h-11 rounded-full bg-gray-800/90 dark:bg-white/10 text-white shadow-lg backdrop-blur-sm",
          "hover:bg-gray-700 dark:hover:bg-white/20 transition-all duration-300",
          showScroll ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <ArrowUp size={18} />
      </button>

      {/* Phone */}
      <a
        href={`tel:${COMPANY.phones[0].replace(/\s/g, "")}`}
        aria-label="Call us"
        className={cn(
          "flex items-center justify-center w-12 h-12 rounded-full bg-[#E85D26] text-white shadow-lg shadow-[#E85D26]/25",
          "hover:bg-[#D4531E] hover:shadow-xl hover:shadow-[#E85D26]/30 transition-all duration-300",
          "hover:scale-105"
        )}
      >
        <Phone size={20} />
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${COMPANY.whatsapp.replace(/[^0-9]/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={cn(
          "flex items-center gap-2 h-12 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/25",
          "hover:bg-[#20BD5C] hover:shadow-xl hover:shadow-[#25D366]/30 transition-all duration-300",
          "hover:scale-105",
          expanded ? "px-5" : "w-12 justify-center"
        )}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
      >
        <MessageCircle size={22} />
        {expanded && (
          <span className="text-sm font-semibold whitespace-nowrap">Chat with us</span>
        )}
      </a>
    </div>
  );
}
