/**
 * CRY WITHIN — Social Links Constants
 * All social media platform configurations
 */

import type { SocialLink } from "@/types";

// =============================================================================
// Social Links
// =============================================================================

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "steam",
    label: "Steam",
    href: "https://store.steampowered.com",
    ariaLabel: "Find CRY WITHIN on Steam",
  },
  {
    platform: "discord",
    label: "Discord",
    href: "https://discord.gg",
    handle: "CRY WITHIN",
    ariaLabel: "Join the CRY WITHIN Discord server",
  },
  {
    platform: "twitter",
    label: "Twitter / X",
    href: "https://twitter.com/crywithin",
    handle: "@crywithin",
    ariaLabel: "Follow CRY WITHIN on Twitter",
  },
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://instagram.com/crywithin",
    handle: "@crywithin",
    ariaLabel: "Follow CRY WITHIN on Instagram",
  },
  {
    platform: "youtube",
    label: "YouTube",
    href: "https://youtube.com/@crywithin",
    handle: "@crywithin",
    ariaLabel: "Subscribe to CRY WITHIN on YouTube",
  },
  {
    platform: "tiktok",
    label: "TikTok",
    href: "https://tiktok.com/@crywithin",
    handle: "@crywithin",
    ariaLabel: "Follow CRY WITHIN on TikTok",
  },
  {
    platform: "reddit",
    label: "Reddit",
    href: "https://reddit.com/r/crywithin",
    handle: "r/crywithin",
    ariaLabel: "Join the CRY WITHIN subreddit",
  },
  {
    platform: "twitch",
    label: "Twitch",
    href: "https://twitch.tv/crywithin",
    handle: "crywithin",
    ariaLabel: "Watch CRY WITHIN on Twitch",
  },
] as const;

// =============================================================================
// Footer Social Links (subset)
// =============================================================================

export const FOOTER_SOCIAL_LINKS = SOCIAL_LINKS.filter((link) =>
  ["steam", "discord", "twitter", "youtube", "instagram", "reddit"].includes(link.platform)
);

// =============================================================================
// Social Color Map
// =============================================================================

export const SOCIAL_COLORS: Record<string, string> = {
  steam: "#1b2838",
  discord: "#5865f2",
  twitter: "#000000",
  instagram: "#e1306c",
  youtube: "#ff0000",
  tiktok: "#010101",
  reddit: "#ff4500",
  twitch: "#9146ff",
} as const;

// =============================================================================
// Social Brand Names
// =============================================================================

export const SOCIAL_LABELS: Record<string, string> = {
  steam: "Steam",
  discord: "Discord",
  twitter: "Twitter",
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
  reddit: "Reddit",
  twitch: "Twitch",
} as const;
