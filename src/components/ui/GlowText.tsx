"use client";

/**
 * CRY WITHIN — GlowText Component
 * Reusable text component with customizable red glow, flicker, and gradient effects.
 * Supports any heading or inline element via the 'as' prop.
 */

import { cn } from "@/lib/utils";
import type { GlowTextProps } from "@/types/components";

// =============================================================================
// Glow Style Map
// =============================================================================

const glowStyles: Record<string, string> = {
  none: "",
  sm: "text-shadow-[0_0_10px_rgba(139,0,0,0.6)]",
  md: "[text-shadow:0_0_20px_rgba(139,0,0,0.8),0_0_40px_rgba(139,0,0,0.4)]",
  lg: "[text-shadow:0_0_20px_rgba(139,0,0,1),0_0_40px_rgba(139,0,0,0.6),0_0_80px_rgba(139,0,0,0.3)]",
  xl: "[text-shadow:0_0_30px_rgba(139,0,0,1),0_0_60px_rgba(139,0,0,0.7),0_0_100px_rgba(139,0,0,0.4),0_0_140px_rgba(139,0,0,0.2)]",
};

// =============================================================================
// Component
// =============================================================================

/**
 * GlowText renders any heading/text element with a customizable horror red glow.
 *
 * @example
 * <GlowText as="h1" glow="lg" gradient flicker>
 *   CRY WITHIN
 * </GlowText>
 */
export default function GlowText({
  as: Tag = "span",
  glow = "md",
  flicker = false,
  gradient = false,
  children,
  className,
  ...rest
}: GlowTextProps) {
  return (
    <Tag
      className={cn(
        // Base
        "font-cinzel font-bold tracking-widest",
        "transition-all duration-300",
        // Glow
        glowStyles[glow],
        // Gradient overlay using background-clip trick
        gradient && [
          "bg-gradient-to-r from-[#C0392B] via-[#F5F5F5] to-[#8B0000]",
          "bg-clip-text text-transparent",
          "[text-shadow:none]", // gradient text can't have text-shadow
        ],
        // Flicker animation (only when not gradient, since it affects color)
        !gradient && flicker && "animate-[flicker_4s_ease-in-out_infinite]",
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
