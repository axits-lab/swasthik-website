"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { Phone, Menu, X, ChevronRight, Zap, Sun, Moon } from "lucide-react";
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

interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Products", href: "#products", sectionId: "products" },
  { label: "Why Us", href: "#why-us", sectionId: "why-us" },
  { label: "Industries", href: "#industries", sectionId: "industries" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
];

const navbarVariants = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const linkContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.075, delayChildren: 0.4 },
  },
};

const linkItemVariants = {
  hidden: { y: -14, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function SMILogo() {
  return (
    <a
      href="#home"
      className="flex flex-col leading-none select-none group"
      aria-label="Swastik Metal Industries"
    >
      <span className="text-[1.6rem] font-black tracking-widest bg-gradient-to-r from-[#9B1B1B] via-[#C0392B] to-[#E85D26] bg-clip-text text-transparent transition-all duration-300 group-hover:from-[#E85D26] group-hover:to-[#9B1B1B]">
        SMI
      </span>
      <span className="text-[9px] font-semibold tracking-[0.2em] text-gray-500 dark:text-white/50 uppercase mt-[-2px]">
        Swastik Metal Industries
      </span>
    </a>
  );
}

function ShimmerButton({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative inline-flex items-center gap-2 px-4 py-2 rounded-md",
        "bg-gradient-to-r from-[#9B1B1B] to-[#E85D26]",
        "text-white text-sm font-semibold tracking-wide overflow-hidden cursor-pointer",
        "transition-all duration-300 hover:shadow-lg hover:shadow-[#E85D26]/25 hover:scale-[1.04] active:scale-[0.97]",
        className
      )}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent [animation:shimmer_2.6s_ease-in-out_infinite]" />
      <span className="relative flex items-center gap-2">{children}</span>
    </button>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a placeholder with same dimensions to avoid layout shift
    return <div className="w-8 h-8" />;
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "relative w-8 h-8 flex items-center justify-center rounded-md",
        "text-gray-600 dark:text-white/65",
        "hover:text-gray-900 dark:hover:text-white",
        "hover:bg-gray-100 dark:hover:bg-white/[0.08]",
        "transition-colors duration-200"
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Sun size={16} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Moon size={16} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const observersRef = useRef<IntersectionObserver[]>([]);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  useEffect(() => {
    observersRef.current.forEach((obs) => obs.disconnect());
    observersRef.current = [];
    NAV_LINKS.forEach(({ sectionId }) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(sectionId);
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observersRef.current.push(obs);
    });
    return () => observersRef.current.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
      e.preventDefault();
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    },
    []
  );

  const handleGetQuote = useCallback(() => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  }, []);

  return (
    <>
      <style>{`@keyframes shimmer { 0% { transform: translateX(-100%); } 55% { transform: translateX(100%); } 100% { transform: translateX(100%); } }`}</style>

      {/* Full-width fixed header — no pill/floating transform on scroll */}
      <motion.header
        variants={navbarVariants}
        initial="hidden"
        animate="visible"
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="relative h-[64px] overflow-hidden">

          {/* Glass background — fades in on scroll, stays full-width */}
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-500",
              scrolled ? "opacity-100" : "opacity-0"
            )}
          >
            {/* Frosted base */}
            <div className="absolute inset-0 bg-white/80 dark:bg-[#0A0F1C]/60 backdrop-blur-xl backdrop-saturate-[1.8]" />
            {/* Iridescent edge glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#9B1B1B]/10 via-transparent to-[#E85D26]/10" />
            {/* Top specular highlight */}
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/30 dark:via-white/20 to-transparent" />
            {/* Bottom refraction line */}
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-white/[0.06] to-transparent" />
          </div>

          {/* Border — fades in on scroll */}
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-500 border-b",
              scrolled
                ? "opacity-100 border-gray-200 dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
                : "opacity-0 border-transparent shadow-none"
            )}
          />

          {/* Inner content */}
          <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <SMILogo />

            <motion.nav
              variants={linkContainerVariants}
              initial="hidden"
              animate="visible"
              className="hidden lg:flex items-center gap-0.5"
            >
              {NAV_LINKS.map(({ label, href, sectionId }) => {
                const isActive = activeSection === sectionId;
                return (
                  <motion.div key={sectionId} variants={linkItemVariants}>
                    <a
                      href={href}
                      onClick={(e) => handleNavClick(e, sectionId)}
                      className={cn(
                        "relative px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors duration-200",
                        isActive
                          ? "text-[#E85D26]"
                          : "text-gray-600 dark:text-white/65 hover:text-gray-900 dark:hover:text-white"
                      )}
                    >
                      {label}
                      <AnimatePresence>
                        {isActive && (
                          <motion.span
                            layoutId="nav-underline"
                            className="absolute bottom-0.5 inset-x-0 mx-auto h-[2px] rounded-full bg-gradient-to-r from-[#9B1B1B] to-[#E85D26]"
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "70%" }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                          />
                        )}
                      </AnimatePresence>
                    </a>
                  </motion.div>
                );
              })}
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.55 }}
              className="hidden lg:flex items-center gap-3"
            >
              <a
                href="tel:+917666005007"
                className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-white/65 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <Phone size={14} className="text-[#E85D26]" />
                +91 76660 05007
              </a>
              <ThemeToggle />
              <ShimmerButton onClick={handleGetQuote}>
                <Zap size={14} />
                Get Quote
              </ShimmerButton>
            </motion.div>

            {/* Mobile: theme toggle + hamburger */}
            <div className="lg:hidden flex items-center gap-1">
              <ThemeToggle />
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-gray-700 dark:text-white/80 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {mobileOpen ? (
                        <motion.span
                          key="close"
                          initial={{ rotate: -90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: 90, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                        >
                          <X size={20} />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="menu"
                          initial={{ rotate: 90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: -90, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                        >
                          <Menu size={20} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[300px] p-0 bg-white/95 dark:bg-[#080D1A]/97 backdrop-blur-2xl border-l border-gray-200 dark:border-white/[0.07]"
                >
                  <SheetHeader className="flex-row items-center justify-between px-5 pt-5 pb-4 border-b border-gray-200 dark:border-white/[0.07]">
                    <SheetTitle asChild>
                      <div>
                        <SMILogo />
                      </div>
                    </SheetTitle>
                    <SheetClose asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-gray-500 dark:text-white/50 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10"
                      >
                        <X size={18} />
                      </Button>
                    </SheetClose>
                  </SheetHeader>

                  <nav className="flex-1 px-3 py-5 flex flex-col gap-1">
                    {NAV_LINKS.map(({ label, href, sectionId }) => {
                      const isActive = activeSection === sectionId;
                      return (
                        <a
                          key={sectionId}
                          href={href}
                          onClick={(e) => handleNavClick(e, sectionId)}
                          className={cn(
                            "flex items-center justify-between px-4 py-3 rounded-xl text-[0.95rem] font-medium transition-all duration-200",
                            isActive
                              ? "bg-gradient-to-r from-[#9B1B1B]/25 to-[#E85D26]/15 text-[#E85D26] border border-[#E85D26]/20"
                              : "text-gray-600 dark:text-white/65 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/[0.05]"
                          )}
                        >
                          {label}
                          <ChevronRight
                            size={15}
                            className={
                              isActive ? "text-[#E85D26]" : "text-gray-300 dark:text-white/25"
                            }
                          />
                        </a>
                      );
                    })}
                  </nav>

                  <div className="px-4 py-5 border-t border-gray-200 dark:border-white/[0.07] flex flex-col gap-3">
                    <a
                      href="tel:+917666005007"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.07] text-sm font-medium text-gray-600 dark:text-white/65"
                    >
                      <Phone size={15} className="text-[#E85D26]" />
                      +91 76660 05007
                    </a>
                    <ShimmerButton onClick={handleGetQuote} className="w-full justify-center py-3">
                      <Zap size={16} />
                      Get a Quote
                    </ShimmerButton>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </motion.header>
    </>
  );
}
