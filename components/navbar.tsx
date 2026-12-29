"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

interface NavItem {
  id: string;
  label: string;
  isRoute?: boolean;
  href?: string;
}

export function Navbar(): React.ReactElement | null {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("");
  const [mounted, setMounted] = useState<boolean>(false);

  // Desktop items — Marketing removed completely
  const desktopNavItems: NavItem[] = [
    { id: "work", label: "Work" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "innovent", label: "Honors" },
    { id: "contact", label: "Contact" },
    { id: "resume", label: "Resume", isRoute: true, href: "/resume" },
  ];

  // Mobile items: compact 4 items
  const mobileNavItems = [
    { id: "home", label: "SAI", sectionId: "" },
    { id: "work", label: "Work", sectionId: "work" },
    { id: "skills", label: "Skills", sectionId: "skills" },
    { id: "contact", label: "Contact", sectionId: "contact" },
  ];

  useEffect(() => {
    setMounted(true);

    if (!isHome) {
      if (pathname === "/resume") {
        setActiveSection("resume");
      } else if (pathname?.startsWith("/projects")) {
        setActiveSection("work");
      } else {
        setActiveSection("");
      }
      return;
    }

    const handleScroll = () => {
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;

      if (isAtBottom) {
        setActiveSection("contact");
        return;
      }

      const sectionIds = ["work", "skills", "experience", "innovent", "contact"];
      let currentSection = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - 160;
          const height = el.offsetHeight;
          if (window.scrollY >= top && window.scrollY < top + height) {
            currentSection = id;
            break;
          }
        }
      }

      if (window.scrollY < 220) {
        currentSection = "";
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, pathname]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    setActiveSection("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-dock-safe z-50 flex justify-center px-3 pointer-events-none select-none">
      <motion.nav
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Floating Navigation Bar"
        className="pointer-events-auto w-full max-w-[360px] md:w-auto md:max-w-[calc(100vw-2rem)]"
      >
        {/* MOBILE FLOATING DOCK (< 768px) */}
        <div className="flex md:hidden items-center justify-between w-full h-[50px] px-1 py-1 rounded-full bg-[#0A0A0A]/90 backdrop-blur-2xl border border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
          <div className="grid grid-cols-4 w-full h-full items-center gap-1">
            {mobileNavItems.map((item) => {
              const isItemActive =
                item.id === "home"
                  ? activeSection === ""
                  : activeSection === item.sectionId;

              const className = `relative flex items-center justify-center h-full min-h-[40px] px-1.5 rounded-full text-[11px] font-mono tracking-wider uppercase transition-colors ${
                isItemActive
                  ? "text-[#060606] font-semibold"
                  : "text-[#8F8F8A] hover:text-[#F4F4F2]"
              }`;

              const pill = isItemActive && (
                <motion.div
                  layoutId="activeSectionPillMobile"
                  className="absolute inset-0 bg-[#F4F4F2] rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              );

              if (!isHome) {
                const href = item.id === "home" ? "/" : `/#${item.sectionId}`;
                return (
                  <Link key={item.id} href={href} className={className}>
                    {pill}
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={
                    item.id === "home"
                      ? scrollToTop
                      : () => scrollToSection(item.sectionId)
                  }
                  className={className}
                  aria-label={`Navigate to ${item.label}`}
                >
                  {pill}
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP FLOATING DOCK (>= 768px) */}
        <div className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#0A0A0A]/85 backdrop-blur-2xl border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
          {/* Brand: SAI */}
          {!isHome ? (
            <Link
              href="/"
              className="relative px-3.5 py-1.5 font-display text-xs font-bold tracking-[0.14em] uppercase rounded-full text-[#F4F4F2] hover:text-white transition-colors"
              aria-label="Back to home"
            >
              <span>SAI</span>
            </Link>
          ) : (
            <button
              onClick={scrollToTop}
              className={`relative px-3.5 py-1.5 font-display text-xs font-bold tracking-[0.14em] uppercase rounded-full transition-colors ${
                activeSection === ""
                  ? "text-[#060606]"
                  : "text-[#F4F4F2] hover:text-white"
              }`}
              aria-label="Scroll to top"
            >
              {activeSection === "" && (
                <motion.div
                  layoutId="activeSectionPillDesktop"
                  className="absolute inset-0 bg-[#F4F4F2] rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span>SAI</span>
            </button>
          )}

          {/* Hairline Divider */}
          <div className="w-px h-3.5 bg-white/15 mx-1" />

          {/* Nav Links */}
          <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar">
            {desktopNavItems.map((item) => {
              const isActive = activeSection === item.id;

              const className = `relative px-3.5 py-1.5 text-[11px] font-mono tracking-[0.08em] uppercase rounded-full transition-colors whitespace-nowrap ${
                isActive
                  ? "text-[#060606] font-semibold"
                  : "text-[#8F8F8A] hover:text-[#F4F4F2]"
              }`;

              const pill = isActive && (
                <motion.div
                  layoutId="activeSectionPillDesktop"
                  className="absolute inset-0 bg-[#F4F4F2] rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              );

              if (item.isRoute) {
                return (
                  <Link
                    key={item.id}
                    href={item.href || "/resume"}
                    className={className}
                  >
                    {pill}
                    <span>{item.label}</span>
                  </Link>
                );
              }

              if (!isHome) {
                return (
                  <Link
                    key={item.id}
                    href={`/#${item.id}`}
                    className="relative px-3.5 py-1.5 text-[11px] font-mono tracking-[0.08em] uppercase rounded-full text-[#8F8F8A] hover:text-[#F4F4F2] transition-colors whitespace-nowrap"
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={className}
                >
                  {pill}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.nav>
    </div>
  );
}

export default Navbar;