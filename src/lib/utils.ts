/**
 * CRY WITHIN — General Utilities
 * Pure helper functions for class merging, formatting, and common ops
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// =============================================================================
// Class Name Utilities
// =============================================================================

/**
 * Merges Tailwind CSS classes safely, resolving conflicts
 * Uses clsx for conditional logic + tailwind-merge for conflict resolution
 *
 * @example
 * cn("text-red-500 px-4", isActive && "bg-primary", "text-blue-500")
 * // => "px-4 bg-primary text-blue-500" (text-red-500 overridden)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// =============================================================================
// String Utilities
// =============================================================================

/**
 * Truncates a string to a maximum length, appending ellipsis if needed
 */
export function truncate(str: string, maxLength: number, ellipsis = "..."): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - ellipsis.length).trimEnd() + ellipsis;
}

/**
 * Converts a string to title case
 */
export function toTitleCase(str: string): string {
  return str.replace(
    /\w\S*/g,
    (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase()
  );
}

/**
 * Converts a string to a URL-safe slug
 */
export function toSlug(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Capitalizes only the first letter of a string
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// =============================================================================
// Number Utilities
// =============================================================================

/**
 * Clamps a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Linear interpolation between two values
 */
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * clamp(t, 0, 1);
}

/**
 * Maps a value from one range to another
 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin;
}

/**
 * Formats a number with comma separators
 */
export function formatNumber(num: number, decimals = 0): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

/**
 * Formats a number as a compact string (1.2K, 4.5M, etc.)
 */
export function formatCompact(num: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(num);
}

/**
 * Generates a random integer between min and max (inclusive)
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generates a random float between min and max
 */
export function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

// =============================================================================
// Array Utilities
// =============================================================================

/**
 * Returns a random element from an array
 */
export function randomFrom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Shuffles an array (non-mutating)
 */
export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Chunks an array into smaller arrays of a given size
 */
export function chunk<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

/**
 * Returns unique elements from an array
 */
export function unique<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

// =============================================================================
// DOM Utilities
// =============================================================================

/**
 * Safely checks if we're in a browser environment
 */
export const isBrowser = typeof window !== "undefined";

/**
 * Checks if the user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  if (!isBrowser) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Smooth scrolls to a DOM element by ID
 */
export function scrollToId(id: string, offset = 80): void {
  if (!isBrowser) return;
  const element = document.getElementById(id);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

/**
 * Gets a CSS custom property value from the document root
 */
export function getCSSVar(name: string): string {
  if (!isBrowser) return "";
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

// =============================================================================
// Timing Utilities
// =============================================================================

/**
 * Returns a promise that resolves after the given number of milliseconds
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Debounces a function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Throttles a function
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// =============================================================================
// URL Utilities
// =============================================================================

/**
 * Checks if a URL is external (not same origin)
 */
export function isExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url, isBrowser ? window.location.origin : "http://localhost");
    return isBrowser ? parsed.origin !== window.location.origin : url.startsWith("http");
  } catch {
    return false;
  }
}

/**
 * Builds an absolute URL from a relative path
 */
export function buildUrl(path: string, baseUrl?: string): string {
  const base = baseUrl ?? (isBrowser ? window.location.origin : "https://crywithin.com");
  return new URL(path, base).toString();
}

// =============================================================================
// Type Guards
// =============================================================================

export function isString(value: unknown): value is string {
  return typeof value === "string";
}

export function isNumber(value: unknown): value is number {
  return typeof value === "number" && !isNaN(value);
}

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}
