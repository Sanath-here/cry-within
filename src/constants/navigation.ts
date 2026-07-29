/**
 * CRY WITHIN — Navigation Constants
 * All nav links, sections, and routing config
 */

import type { NavLink } from "@/types";

// =============================================================================
// Primary Navigation Links
// =============================================================================

export const NAV_LINKS: NavLink[] = [
  {
    label: "Home",
    href: "/",
    ariaLabel: "Go to Home",
  },
  {
    label: "Story",
    href: "/#story",
    ariaLabel: "Read the story",
  },
  {
    label: "Features",
    href: "/#features",
    ariaLabel: "View game features",
  },
  {
    label: "Gallery",
    href: "/#gallery",
    ariaLabel: "Browse gallery",
  },
  {
    label: "Trailer",
    href: "/#trailer",
    ariaLabel: "Watch the trailer",
  },
  {
    label: "Lore",
    href: "/#lore",
    ariaLabel: "Explore the lore",
  },
  {
    label: "Download",
    href: "/#download",
    ariaLabel: "Download the game",
  },
] as const;

// =============================================================================
// CTA Links
// =============================================================================

export const CTA_LINKS = {
  steam: {
    label: "Add to Steam",
    href: "https://store.steampowered.com",
    external: true,
    ariaLabel: "Add CRY WITHIN to your Steam wishlist",
  },
  discord: {
    label: "Join Discord",
    href: "https://discord.gg",
    external: true,
    ariaLabel: "Join the CRY WITHIN Discord community",
  },
} as const;

// =============================================================================
// Footer Navigation Sections
// =============================================================================

export const FOOTER_NAV_SECTIONS = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Story", href: "/#story" },
      { label: "Features", href: "/#features" },
      { label: "Gallery", href: "/#gallery" },
    ],
  },
  {
    title: "Content",
    links: [
      { label: "Trailer", href: "/#trailer" },
      { label: "Lore", href: "/#lore" },
      { label: "Download", href: "/#download" },
      { label: "Press Kit", href: "/press-kit", external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "EULA", href: "/eula" },
    ],
  },
] as const;

// =============================================================================
// Route Definitions
// =============================================================================

export const ROUTES = {
  home: "/",
  story: "/#story",
  features: "/#features",
  gallery: "/#gallery",
  trailer: "/#trailer",
  lore: "/#lore",
  download: "/#download",
  privacy: "/privacy",
  terms: "/terms",
  pressKit: "/press-kit",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
