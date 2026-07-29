"use client";

/**
 * CRY WITHIN — Footer Component
 * Premium horror-themed footer with social icons, navigation sections,
 * copyright, legal links, and atmospheric decorative elements.
 */

import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { FOOTER_NAV_SECTIONS } from "@/constants/navigation";
import { FOOTER_SOCIAL_LINKS } from "@/constants/socials";
import BloodDivider from "@/components/ui/BloodDivider";
import { staggerContainerVariants, fadeUpVariants } from "@/lib/animations";
import type { FooterProps } from "@/types/components";

// =============================================================================
// Social Platform Icons (SVG)
// =============================================================================

function SteamIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.187.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.606 0 11.979 0z" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function RedditIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
    </svg>
  );
}

// =============================================================================
// Platform → Icon mapping
// =============================================================================

const SOCIAL_ICONS: Record<string, React.FC> = {
  steam: SteamIcon,
  discord: DiscordIcon,
  twitter: TwitterIcon,
  instagram: InstagramIcon,
  youtube: YouTubeIcon,
  reddit: RedditIcon,
};

// =============================================================================
// Social Icon Button
// =============================================================================

interface SocialButtonProps {
  platform: string;
  href: string;
  ariaLabel: string;
  label: string;
}

function SocialButton({ platform, href, ariaLabel, label }: SocialButtonProps) {
  const Icon = SOCIAL_ICONS[platform];

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      title={label}
      className={cn(
        "group relative flex items-center justify-center",
        "w-10 h-10 rounded-xl",
        "bg-[#181818] border border-[rgba(255,255,255,0.06)]",
        "text-[#9A9A9A]",
        "transition-all duration-300",
        "hover:text-[#F5F5F5] hover:border-[rgba(139,0,0,0.4)]",
        "hover:bg-[rgba(139,0,0,0.1)]",
        "hover:shadow-[0_0_15px_rgba(139,0,0,0.3)]",
        "outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
      )}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      {Icon && <Icon />}
    </motion.a>
  );
}

// =============================================================================
// Footer Nav Column
// =============================================================================

interface FooterNavColumnProps {
  title: string;
  links: ReadonlyArray<{ label: string; href: string; external?: boolean }>;
}

function FooterNavColumn({ title, links }: FooterNavColumnProps) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-cinzel text-xs tracking-[0.2em] uppercase text-[#8B0000]">
        {title}
      </h3>
      <ul className="flex flex-col gap-2.5" role="list">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={cn(
                "font-inter text-sm text-[#9A9A9A]",
                "hover:text-[#F5F5F5]",
                "transition-colors duration-200",
                "outline-none focus-visible:underline focus-visible:decoration-[#8B0000]"
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// =============================================================================
// Main Footer
// =============================================================================

/**
 * Premium horror-themed footer with:
 * - Brand block with logo + tagline
 * - Three navigation columns
 * - Social icon row
 * - Blood divider
 * - Copyright + legal bottom bar
 */
export default function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "relative overflow-hidden",
        "bg-[#080808] border-t border-[rgba(139,0,0,0.15)]",
        className
      )}
      aria-label="Site footer"
    >
      {/* Ambient red glow at the top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(139,0,0,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative container-max">

        {/* ── Upper Footer ── */}
        <motion.div
          className="grid grid-cols-1 gap-10 py-16 md:grid-cols-2 md:gap-12 lg:grid-cols-5 lg:gap-12 xl:gap-14"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Brand Column (spans 2 on lg) */}
          <motion.div
            className="flex flex-col gap-6 lg:col-span-2 lg:pr-8"
            variants={fadeUpVariants}
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 w-fit group outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded"
              aria-label="CRY WITHIN — Home"
            >
              <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-[#8B0000]/10 border border-[#8B0000]/20 group-hover:bg-[#8B0000]/20 transition-colors">
                <Flame size={18} className="text-[#8B0000]" aria-hidden="true" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-cinzel font-black text-[14px] tracking-[0.2em] text-[#F5F5F5]">
                  CRY
                </span>
                <span className="font-cinzel font-black text-[11px] tracking-[0.35em] text-[#8B0000]">
                  WITHIN
                </span>
              </div>
            </Link>

            {/* Tagline */}
            <p className="max-w-[280px] font-cormorant text-[15px] leading-relaxed text-[#9A9A9A]">
              &ldquo;The darkness does not end when you close your eyes.
              It only grows louder.&rdquo;
            </p>

            {/* Social icons */}
            <div
              className="flex flex-wrap items-center gap-2.5"
              role="list"
              aria-label="Social media links"
            >
              {FOOTER_SOCIAL_LINKS.map((social) => (
                <div key={social.platform} role="listitem">
                  <SocialButton
                    platform={social.platform}
                    href={social.href}
                    ariaLabel={social.ariaLabel}
                    label={social.label}
                  />
                </div>
              ))}
            </div>

            {/* Newsletter / Contact */}
            <a
              href="mailto:contact@crywithin.com"
              className={cn(
                "flex items-center gap-2 w-fit",
                "font-inter text-sm text-[#9A9A9A]",
                "hover:text-[#8B0000] transition-colors duration-200",
                "outline-none focus-visible:underline focus-visible:decoration-[#8B0000]"
              )}
              aria-label="Email CRY WITHIN team"
            >
              <Mail size={14} aria-hidden="true" />
              contact@crywithin.com
            </a>
          </motion.div>

          {/* Nav Columns */}
          {FOOTER_NAV_SECTIONS.map((section) => (
            <motion.div key={section.title} variants={fadeUpVariants}>
              <FooterNavColumn
                title={section.title}
                links={section.links}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* ── Divider ── */}
        <BloodDivider intensity="subtle" />

        {/* ── Bottom Bar ── */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="font-inter text-xs text-[#6A6A6A] text-center sm:text-left">
            &copy; {currentYear}{" "}
            <span className="text-[#9A9A9A]">Darkwood Studios</span>. All rights reserved.
            <br className="sm:hidden" />
            {" "}CRY WITHIN&trade; is a registered trademark.
          </p>

          {/* Legal Links */}
          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-1 justify-center"
            aria-label="Legal navigation"
          >
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Cookie Policy", href: "/cookies" },
              { label: "EULA", href: "/eula" },
            ].map((link, index, arr) => (
              <span key={link.href} className="flex items-center gap-5">
                <Link
                  href={link.href}
                  className={cn(
                    "font-inter text-xs text-[#6A6A6A]",
                    "hover:text-[#9A9A9A] transition-colors duration-200",
                    "outline-none focus-visible:underline focus-visible:decoration-[#8B0000]"
                  )}
                >
                  {link.label}
                </Link>
                {index < arr.length - 1 && (
                  <span className="text-[#6A6A6A] text-xs" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </nav>
        </div>

        {/* ── Studio Badge ── */}
        <div className="pb-6 flex justify-center">
          <p
            className="font-cinzel text-[9px] tracking-[0.4em] uppercase text-[rgba(255,255,255,0.08)]"
            aria-hidden="true"
          >
            Crafted with darkness by Darkwood Studios
          </p>
        </div>

      </div>
    </footer>
  );
}
