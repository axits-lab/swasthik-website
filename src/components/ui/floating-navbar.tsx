"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  link: string;
  icon?: React.ReactNode;
}

interface FloatingNavProps {
  navItems: NavItem[];
  className?: string;
  logo?: React.ReactNode;
  cta?: React.ReactNode;
}

export function FloatingNav({
  navItems,
  className,
  logo,
  cta,
}: FloatingNavProps) {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;
      setAtTop(currentScrollY < 20);

      if (currentScrollY < lastScrollY || currentScrollY < 20) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false);
      }

      setLastScrollY(currentScrollY);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <AnimatePresence mode="wait">
      <motion.nav
        initial={{ opacity: 1, y: 0 }}
        animate={{
          y: visible ? 0 : -120,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed inset-x-0 top-4 z-[5000] mx-auto flex max-w-fit items-center justify-center",
          className
        )}
      >
        <div
          className={cn(
            "flex items-center gap-2 rounded-2xl border px-6 py-3 shadow-lg transition-all duration-300",
            atTop
              ? "border-transparent bg-transparent backdrop-blur-none shadow-none"
              : "border-orange-900/30 bg-slate-950/80 backdrop-blur-md shadow-orange-900/10"
          )}
        >
          {logo && <div className="mr-4">{logo}</div>}

          <div className="flex items-center gap-1">
            {navItems.map((item, idx) => (
              <Link
                key={`nav-${idx}`}
                href={item.link}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200",
                  "text-slate-300 hover:text-orange-400 hover:bg-orange-500/10"
                )}
              >
                {item.icon && (
                  <span className="text-slate-400">{item.icon}</span>
                )}
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          {cta && <div className="ml-4">{cta}</div>}
        </div>
      </motion.nav>
    </AnimatePresence>
  );
}

interface MobileNavProps {
  navItems: NavItem[];
  logo?: React.ReactNode;
  cta?: React.ReactNode;
  className?: string;
}

export function MobileNav({ navItems, logo, cta, className }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={cn("relative", className)}>
      <div className="flex items-center justify-between px-4 py-3">
        {logo}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 transition-colors"
          aria-label="Toggle menu"
        >
          <motion.div
            animate={isOpen ? "open" : "closed"}
            className="flex h-5 w-5 flex-col justify-between"
          >
            <motion.span
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: 45, y: 8 },
              }}
              className="block h-0.5 w-5 bg-current origin-center transition-all"
            />
            <motion.span
              variants={{
                closed: { opacity: 1 },
                open: { opacity: 0 },
              }}
              className="block h-0.5 w-5 bg-current"
            />
            <motion.span
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: -45, y: -8 },
              }}
              className="block h-0.5 w-5 bg-current origin-center transition-all"
            />
          </motion.div>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-slate-800 bg-slate-950"
          >
            <div className="flex flex-col gap-1 p-4">
              {navItems.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-3 text-slate-300 hover:text-orange-400 hover:bg-orange-500/10 transition-colors"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
              {cta && <div className="mt-2">{cta}</div>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
