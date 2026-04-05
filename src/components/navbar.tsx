"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import {
  Phone,
  Mail,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { MAIN_NAV, type NavItem, type NavChild } from "@/data/navigation";
import { COMPANY } from "@/data/company";

// ─── Products Mega Menu ──────────────────────────────────────────────────────

function ProductsMegaMenu({ children, onClose }: { children: NavChild[]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute top-full left-0 mt-0 w-[600px] z-50"
      onMouseLeave={onClose}
    >
      <div className="rounded-b-xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#1a1a1a] shadow-2xl overflow-hidden">
        <div className="p-5">
          <div className="grid grid-cols-2 gap-2">
            {children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={onClose}
                className="group flex items-center gap-3.5 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all duration-200 hover:shadow-sm"
              >
                {child.image && (
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-gray-200/80 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03]">
                    <Image
                      src={child.image}
                      alt={child.label}
                      fill
                      className="object-contain p-1 group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold text-gray-800 dark:text-white/85 group-hover:text-[#E85D26] transition-colors duration-200">
                    {child.label}
                  </p>
                  {child.description && (
                    <p className="text-[11px] text-gray-400 dark:text-white/35 line-clamp-1 mt-0.5 leading-relaxed">
                      {child.description}
                    </p>
                  )}
                </div>
                <ArrowRight size={14} className="shrink-0 text-gray-300 dark:text-white/15 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#E85D26] transition-all duration-200" />
              </Link>
            ))}
          </div>

          <div className="mt-3 pt-3 border-t border-gray-100 dark:border-white/[0.06]">
            <Link
              href="/products"
              onClick={onClose}
              className="group flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#9B1B1B] to-[#E85D26] hover:brightness-110 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              View All Product Categories
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Mobile Accordion ────────────────────────────────────────────────────────

function MobileNavItem({
  item,
  isActive,
  onClose,
}: {
  item: NavItem;
  isActive: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div>
      <div className="flex items-center">
        <Link
          href={item.href}
          onClick={() => {
            if (!hasChildren) onClose();
          }}
          className={cn(
            "flex-1 flex items-center justify-between px-4 py-3 rounded-lg text-[0.95rem] font-medium transition-all duration-200",
            isActive
              ? "bg-[#E85D26]/10 text-[#E85D26]"
              : "text-gray-600 dark:text-white/65 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/[0.05]"
          )}
        >
          {item.label}
          {hasChildren ? (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setExpanded(!expanded);
              }}
              className="p-1"
            >
              <ChevronDown
                size={15}
                className={cn(
                  "transition-transform duration-200",
                  expanded && "rotate-180",
                  isActive ? "text-[#E85D26]" : "text-gray-300 dark:text-white/25"
                )}
              />
            </button>
          ) : (
            <ChevronRight
              size={15}
              className={isActive ? "text-[#E85D26]" : "text-gray-300 dark:text-white/25"}
            />
          )}
        </Link>
      </div>

      <AnimatePresence>
        {hasChildren && expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pl-4 pb-2 pt-1 flex flex-col gap-0.5">
              {item.children!.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={onClose}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-gray-500 dark:text-white/50 hover:text-[#E85D26] hover:bg-gray-50 dark:hover:bg-white/[0.03] transition-colors"
                >
                  <span className="h-1 w-1 rounded-full bg-gray-300 dark:bg-white/20" />
                  {child.label}
                </Link>
              ))}
              <Link
                href="/products"
                onClick={onClose}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[#E85D26] hover:bg-[#E85D26]/10 transition-colors"
              >
                <ArrowRight size={13} />
                View All Products
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Navbar ─────────────────────────────────────────────────────────────

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const megaMenuTimeout = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isActive = useCallback(
    (item: NavItem) => {
      if (item.href === "/") return pathname === "/";
      return pathname.startsWith(item.href);
    },
    [pathname]
  );

  const handleMegaMenuEnter = useCallback(() => {
    if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    setMegaMenuOpen(true);
  }, []);

  const handleMegaMenuLeave = useCallback(() => {
    megaMenuTimeout.current = setTimeout(() => setMegaMenuOpen(false), 150);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* ── Top Bar: Logo + Contact Info ── */}
      <div className="bg-white dark:bg-[#0A0F1C] border-b border-gray-200 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[60px] sm:h-[68px]">
            {/* Logo + Company Name */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-4 select-none group"
              aria-label="Swastik Metal Industries"
            >
              <Image
                src="/images/branding/smi-logo.png"
                alt="Swastik Metal Industries"
                width={300}
                height={218}
                className="h-[42px] sm:h-[50px] w-auto transition-transform duration-300 group-hover:scale-105"
                priority
              />
              <div className="flex flex-col leading-none">
                <span className="text-[11px] sm:text-base font-heading font-extrabold tracking-[0.08em] sm:tracking-wide text-gray-800 dark:text-white/90 uppercase">
                  Swastik Metal <span className="text-[#E85D26] sm:text-gray-800 sm:dark:text-white/90">Industries</span>
                </span>
                <span className="hidden sm:block text-[10px] font-heading font-semibold tracking-[0.22em] uppercase text-[#E85D26] mt-1">
                  Premium Metal Stockists & Suppliers
                </span>
              </div>
            </Link>

            {/* Contact Info — Desktop */}
            <div className="hidden lg:flex items-center gap-8">
              <a
                href={`tel:${COMPANY.phones[1].replace(/\s/g, "")}`}
                className="flex items-center gap-3 group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#E85D26]/10 border border-[#E85D26]/20 group-hover:bg-[#E85D26]/20 transition-colors">
                  <Phone size={18} className="text-[#E85D26]" />
                </div>
                <div>
                  <p className="text-base font-bold text-gray-800 dark:text-white/90">{COMPANY.phones[1]}</p>
                  <p className="text-xs text-gray-400 dark:text-white/40">Talk to Us</p>
                </div>
              </a>

              <div className="h-8 w-px bg-gray-200 dark:bg-white/10" />

              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-3 group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#E85D26]/10 border border-[#E85D26]/20 group-hover:bg-[#E85D26]/20 transition-colors">
                  <Mail size={18} className="text-[#E85D26]" />
                </div>
                <div>
                  <p className="text-base font-bold text-gray-800 dark:text-white/90">{COMPANY.email}</p>
                  <p className="text-xs text-gray-400 dark:text-white/40">Email Us</p>
                </div>
              </a>
            </div>

            {/* Mobile hamburger */}
            <div className="lg:hidden">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-gray-700 dark:text-white/80"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {mobileOpen ? (
                        <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                          <X size={22} />
                        </motion.span>
                      ) : (
                        <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
                          <Menu size={22} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[300px] p-0 bg-white dark:bg-[#080D1A] border-l border-gray-200 dark:border-white/[0.07]"
                >
                  <SheetHeader className="flex-row items-center justify-between px-5 pt-5 pb-4 border-b border-gray-200 dark:border-white/[0.07]">
                    <SheetTitle asChild>
                      <div>
                        <Image
                          src="/images/branding/smi-logo.png"
                          alt="SMI"
                          width={300}
                          height={218}
                          className="h-[45px] w-auto"
                        />
                      </div>
                    </SheetTitle>
                    <SheetClose asChild>
                      <Button variant="ghost" size="icon" className="text-gray-500 dark:text-white/50">
                        <X size={18} />
                      </Button>
                    </SheetClose>
                  </SheetHeader>

                  <nav className="flex-1 px-3 py-5 flex flex-col gap-1 overflow-y-auto">
                    {MAIN_NAV.map((item) => (
                      <MobileNavItem
                        key={item.href}
                        item={item}
                        isActive={isActive(item)}
                        onClose={() => setMobileOpen(false)}
                      />
                    ))}
                  </nav>

                  <div className="px-4 py-5 border-t border-gray-200 dark:border-white/[0.07] flex flex-col gap-3">
                    <a
                      href={`tel:${COMPANY.phones[1].replace(/\s/g, "")}`}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.07] text-sm font-medium text-gray-600 dark:text-white/65"
                    >
                      <Phone size={15} className="text-[#E85D26]" />
                      {COMPANY.phones[1]}
                    </a>
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                      <button className="w-full py-3 rounded-lg bg-[#E85D26] text-white text-sm font-bold hover:bg-[#d4531e] transition-colors">
                        Send Your Enquiry
                      </button>
                    </Link>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar: Navigation ── */}
      <nav className="hidden lg:block bg-[#2D1212] dark:bg-[#1a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[50px]">
            {/* Nav Links */}
            <div className="flex items-center gap-0">
              {MAIN_NAV.map((item) => {
                const active = isActive(item);
                const hasChildren = item.children && item.children.length > 0;

                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={hasChildren ? handleMegaMenuEnter : undefined}
                    onMouseLeave={hasChildren ? handleMegaMenuLeave : undefined}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "relative flex items-center gap-1 px-5 py-3 text-sm font-medium transition-colors duration-200",
                        active
                          ? "text-[#E85D26] bg-white/10"
                          : "text-white/80 hover:text-white hover:bg-white/5"
                      )}
                    >
                      {item.label}
                      {hasChildren && (
                        <ChevronDown
                          size={13}
                          className={cn(
                            "transition-transform duration-200",
                            megaMenuOpen && "rotate-180"
                          )}
                        />
                      )}
                    </Link>

                    <AnimatePresence>
                      {hasChildren && megaMenuOpen && (
                        <ProductsMegaMenu
                          onClose={() => setMegaMenuOpen(false)}
                        >
                          {item.children!}
                        </ProductsMegaMenu>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Theme Toggle + CTA Button */}
            <div className="flex items-center gap-3">
              {mounted && (
                <button
                  onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
                  aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
                >
                  {resolvedTheme === "dark" ? (
                    <Sun size={16} className="text-yellow-300" />
                  ) : (
                    <Moon size={16} className="text-white/90" />
                  )}
                </button>
              )}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-2.5 bg-[#E85D26] text-white text-sm font-bold rounded-sm hover:bg-[#d4531e] transition-colors duration-200 tracking-wide"
              >
                Send Your Enquiry
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
