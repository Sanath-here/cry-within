/**
 * CRY WITHIN — Core Type Definitions
 * Shared types used across the application
 */

// =============================================================================
// Navigation Types
// =============================================================================

export interface NavLink {
  /** Display label */
  label: string;
  /** Route href */
  href: string;
  /** Whether this link is external */
  external?: boolean;
  /** Optional aria label for accessibility */
  ariaLabel?: string;
}

export interface NavSection {
  title: string;
  links: NavLink[];
}

// =============================================================================
// Social Types
// =============================================================================

export type SocialPlatform =
  | "steam"
  | "discord"
  | "twitter"
  | "instagram"
  | "youtube"
  | "tiktok"
  | "reddit"
  | "twitch";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
  handle?: string;
  ariaLabel: string;
}

// =============================================================================
// Media Types
// =============================================================================

export interface GameImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  category?: "screenshot" | "artwork" | "concept" | "logo";
}

export interface VideoContent {
  id: string;
  src: string;
  poster?: string;
  title: string;
  duration?: string;
  type?: "trailer" | "gameplay" | "cinematic";
}

// =============================================================================
// Feature Types
// =============================================================================

export interface GameFeature {
  id: string;
  icon: string;
  title: string;
  description: string;
  detail?: string;
}

// =============================================================================
// Lore Types
// =============================================================================

export interface LoreEntry {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: "history" | "character" | "location" | "artifact" | "event";
  unlocked: boolean;
  image?: GameImage;
}

// =============================================================================
// System Requirements
// =============================================================================

export type SpecLevel = "minimum" | "recommended" | "ultra";

export interface SystemSpec {
  os: string;
  cpu: string;
  ram: string;
  gpu: string;
  vram?: string;
  storage: string;
  directX?: string;
  notes?: string;
}

export interface SystemRequirements {
  minimum: SystemSpec;
  recommended: SystemSpec;
  ultra?: SystemSpec;
}

// =============================================================================
// Utility Types
// =============================================================================

/** Generic key-value record */
export type KV<T = string> = Record<string, T>;

/** Make specific fields optional */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/** Make specific fields required */
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/** Extract the resolved type of a Promise */
export type Awaited<T> = T extends PromiseLike<infer U> ? U : T;

/** Non-nullable type utility */
export type NonNullable<T> = T extends null | undefined ? never : T;

// =============================================================================
// API Types
// =============================================================================

export interface ApiResponse<T = unknown> {
  data: T | null;
  error: string | null;
  status: number;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// =============================================================================
// SEO Types
// =============================================================================

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "article" | "game";
  twitterCard?: "summary" | "summary_large_image" | "app" | "player";
  canonical?: string;
  noIndex?: boolean;
}

// =============================================================================
// Theme Types
// =============================================================================

export type ColorToken =
  | "background"
  | "surface"
  | "card"
  | "primary"
  | "primary-hover"
  | "text"
  | "text-secondary"
  | "text-muted";

export type SpacingToken = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";

export type RadiusToken = "sm" | "md" | "lg" | "xl" | "full";

export type ShadowToken = "sm" | "md" | "lg" | "xl" | "glow";
