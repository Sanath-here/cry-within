"use client";

/**
 * CRY WITHIN — Navbar Component
 * Sticky glassmorphism navbar with scroll-aware transparency,
 * animated active links, mobile menu, Steam & Discord CTAs.
 */

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Flame } from "lucide-react";
import { cn, throttle } from "@/lib/utils";
import { NAV_LINKS, CTA_LINKS } from "@/constants/navigation";
import Button from "@/components/ui/Button";
import type { NavbarProps } from "@/types/components";

// =============================================================================
// Steam SVG Icon
// =============================================================================

function SteamIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.187.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.606 0 11.979 0z" />
    </svg>
  );
}

// =============================================================================
// Discord SVG Icon
// =============================================================================

function DiscordIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
    </svg>
  );
}

// =============================================================================
// Nav Link Item
// =============================================================================

interface NavLinkItemProps {
  href: string;
  label: string;
  isActive: boolean;
  onClick?: () => void;
  mobile?: boolean;
  ariaLabel?: string;
}

function NavLinkItem({ href, label, isActive, onClick, mobile, ariaLabel }: NavLinkItemProps) {
  if (mobile) {
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "block w-full px-4 py-3 font-cinzel text-sm tracking-widest uppercase",
          "border-b border-[rgba(255,255,255,0.04)]",
          "transition-all duration-200",
          isActive
            ? "text-[#8B0000] bg-[rgba(139,0,0,0.08)]"
            : "text-[#9A9A9A] hover:text-[#F5F5F5] hover:bg-[rgba(255,255,255,0.03)]"
        )}
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative group flex items-center",
        "font-cinzel text-[11px] tracking-widest uppercase",
        "transition-colors duration-200",
        "outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded",
        isActive ? "text-[#8B0000]" : "text-[#9A9A9A] hover:text-[#F5F5F5]"
      )}
    >
      {label}

      {/* Hover underline */}
      <motion.span
        className="absolute -bottom-1 left-0 h-px bg-[#8B0000] rounded-full"
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: isActive ? 1 : 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ width: "100%" }}
        aria-hidden="true"
      />
    </Link>
  );
}

// =============================================================================
// Mobile Menu
// =============================================================================

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
}

function MobileMenu({ isOpen, onClose, currentPath }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="mobile-backdrop"
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <motion.nav
            key="mobile-menu"
            className={cn(
              "fixed top-0 right-0 bottom-0 z-50",
              "w-[280px] max-w-[85vw]",
              "bg-[#0d0d0d] border-l border-[rgba(139,0,0,0.2)]",
              "flex flex-col overflow-y-auto",
              "shadow-[-20px_0_60px_rgba(0,0,0,0.8)]"
            )}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            aria-label="Mobile navigation"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-5 border-b border-[rgba(255,255,255,0.06)]">
              <span className="font-cinzel text-sm tracking-widest text-[#8B0000] uppercase">
                Navigate
              </span>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-[#9A9A9A] hover:text-[#F5F5F5] hover:bg-[rgba(255,255,255,0.05)] transition-colors"
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 py-4">
              {NAV_LINKS.map((link) => (
                <NavLinkItem
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  ariaLabel={link.ariaLabel}
                  isActive={currentPath === link.href}
                  onClick={onClose}
                  mobile
                />
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="p-5 border-t border-[rgba(255,255,255,0.06)] flex flex-col gap-3">
              <Button
                href={CTA_LINKS.steam.href}
                external
                variant="steam"
                size="sm"
                fullWidth
                leftIcon={<SteamIcon />}
                aria-label={CTA_LINKS.steam.ariaLabel}
              >
                {CTA_LINKS.steam.label}
              </Button>
              <Button
                href={CTA_LINKS.discord.href}
                external
                variant="discord"
                size="sm"
                fullWidth
                leftIcon={<DiscordIcon />}
                aria-label={CTA_LINKS.discord.ariaLabel}
              >
                {CTA_LINKS.discord.label}
              </Button>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}

// =============================================================================
// Main Navbar Component
// =============================================================================

/**
 * Sticky glassmorphism navbar that becomes more opaque on scroll.
 * Contains logo, primary nav links, Steam/Discord CTAs, and mobile menu.
 *
 * @example
 * <Navbar />
 */
export default function Navbar({ className }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const pathname = usePathname();

  // Scroll detection with throttle for performance
  const handleScroll = useCallback(
    throttle(() => {
      setIsScrolled(window.scrollY > 20);
    }, 100),
    []
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      media.removeEventListener("change", update);
    };
  }, [handleScroll]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = NAV_LINKS
      .map((link) => link.href.split("#")[1])
      .filter((id): id is string => Boolean(id));

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        } else if (window.scrollY < 220) {
          setActiveSection("hero");
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.15, 0.3, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));

    if (window.scrollY < 220) {
      setActiveSection("hero");
    }

    return () => observer.disconnect();
  }, [pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]",
          className
        )}
        initial={{ y: reduceMotion ? 0 : -100, opacity: reduceMotion ? 1 : 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        role="banner"
      >
        {/* Glass background layer — more opaque on scroll */}
        <div
          className={cn(
            "absolute inset-0 transition-all duration-500",
            isScrolled
              ? "bg-[rgba(8,8,8,0.85)] backdrop-blur-[20px] border-b border-[rgba(139,0,0,0.15)] shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
              : "bg-[rgba(8,8,8,0.2)] backdrop-blur-[8px] border-b border-transparent"
          )}
          aria-hidden="true"
        />

        {/* Top accent line */}
        <div
          className={cn(
            "absolute top-0 left-0 right-0 h-px transition-opacity duration-500",
            "bg-gradient-to-r from-transparent via-[#8B0000] to-transparent",
            isScrolled ? "opacity-60" : "opacity-0"
          )}
          aria-hidden="true"
        />

        <div className="relative container-max flex h-20 items-center justify-between gap-8">

          {/* ── Logo ── */}
          <Link
            href="/"
            className="flex items-center gap-2.5 flex-shrink-0 group outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded"
            aria-label="CRY WITHIN — Return to home"
          >
            {/* Flame icon as logo mark */}
            <motion.div
              className="relative w-8 h-8 flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className="absolute inset-0 rounded-lg bg-[#8B0000] opacity-20 group-hover:opacity-30 transition-opacity"
                aria-hidden="true"
              />
              <Flame
                size={18}
                className="text-[#8B0000] group-hover:text-[#A11C24] transition-colors relative z-10"
                aria-hidden="true"
              />
            </motion.div>

            {/* Wordmark */}
            <div className="flex flex-col leading-none">
              <span
                className="font-cinzel font-black text-[13px] tracking-[0.2em] text-[#F5F5F5] group-hover:text-[#F5F5F5] transition-colors"
                style={{
                  textShadow: isScrolled
                    ? "0 0 20px rgba(139,0,0,0.4)"
                    : "none",
                }}
              >
                CRY
              </span>
              <span className="font-cinzel font-black text-[10px] tracking-[0.35em] text-[#8B0000]">
                WITHIN
              </span>
            </div>
          </Link>

          {/* ── Desktop Nav Links ── */}
          <nav
            className="hidden lg:flex items-center gap-7 flex-1"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.split("#")[1];
              const isActive =
                pathname !== "/"
                  ? pathname === link.href
                  : link.href === "/"
                    ? activeSection === "hero"
                    : activeSection === sectionId;

              return (
                <NavLinkItem
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  ariaLabel={link.ariaLabel}
                  isActive={isActive}
                />
              );
            })}
          </nav>

          {/* ── Desktop CTAs ── */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <Button
              href={CTA_LINKS.steam.href}
              external
              variant="steam"
              size="sm"
              leftIcon={<SteamIcon />}
              aria-label={CTA_LINKS.steam.ariaLabel}
            >
              Steam
            </Button>
            <Button
              href={CTA_LINKS.discord.href}
              external
              variant="discord"
              size="sm"
              leftIcon={<DiscordIcon />}
              aria-label={CTA_LINKS.discord.ariaLabel}
            >
              Discord
            </Button>
          </div>

          {/* ── Mobile Menu Button ── */}
          <div className="flex lg:hidden ml-auto">
            <button
              onClick={() => setIsMobileOpen(true)}
              className={cn(
                "p-2 rounded-lg",
                "text-[#9A9A9A] hover:text-[#F5F5F5]",
                "hover:bg-[rgba(255,255,255,0.05)]",
                "transition-colors duration-200",
                "outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
              )}
              aria-label="Open navigation menu"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={22} />
            </button>
          </div>

        </div>
      </motion.header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        currentPath={pathname}
      />
    </>
  );
}
