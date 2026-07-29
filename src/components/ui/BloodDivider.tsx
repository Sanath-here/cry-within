"use client";

/**
 * CRY WITHIN — BloodDivider Component
 * Atmospheric horizontal or vertical divider with animated blood drip effects.
 */

import { cn } from "@/lib/utils";
import type { BloodDividerProps } from "@/types/components";

// =============================================================================
// Intensity Map
// =============================================================================

const intensityMap = {
  subtle: {
    lineOpacity: "opacity-30",
    blurOpacity: "opacity-20",
    dripOpacity: "opacity-40",
    glowSize: "blur-[2px]",
  },
  normal: {
    lineOpacity: "opacity-60",
    blurOpacity: "opacity-40",
    dripOpacity: "opacity-70",
    glowSize: "blur-[4px]",
  },
  intense: {
    lineOpacity: "opacity-90",
    blurOpacity: "opacity-60",
    dripOpacity: "opacity-90",
    glowSize: "blur-[6px]",
  },
} as const;

// =============================================================================
// Drip Sub-component
// =============================================================================

interface DripProps {
  index: number;
  intensity: "subtle" | "normal" | "intense";
}

function BloodDrip({ index, intensity }: DripProps) {
  const { dripOpacity } = intensityMap[intensity];

  // Randomize drip positions & sizes based on index for variety
  const positions = [15, 28, 42, 56, 70, 83];
  const heights = [12, 8, 18, 10, 15, 6];
  const widths = [3, 2, 4, 2, 3, 2];

  const left = positions[index % positions.length];
  const height = heights[index % heights.length];
  const width = widths[index % widths.length];

  return (
    <div
      className={cn(
        "absolute top-0 rounded-b-full",
        "bg-gradient-to-b from-[#8B0000] to-[#4A0000]",
        dripOpacity,
        "animate-[blood-drip_1.5s_ease-out_forwards]"
      )}
      style={{
        left: `${left}%`,
        height: `${height}px`,
        width: `${width}px`,
        animationDelay: `${index * 0.2}s`,
        boxShadow: "0 0 4px rgba(139, 0, 0, 0.6)",
      }}
      aria-hidden="true"
    />
  );
}

// =============================================================================
// BloodDivider Component
// =============================================================================

/**
 * Atmospheric divider with optional blood drip effect.
 *
 * @example
 * <BloodDivider intensity="normal" withDrip dripCount={4} />
 */
export default function BloodDivider({
  className,
  orientation = "horizontal",
  intensity = "normal",
  withDrip = false,
  dripCount = 3,
}: BloodDividerProps) {
  const { lineOpacity, blurOpacity, glowSize } = intensityMap[intensity];

  if (orientation === "vertical") {
    return (
      <div
        className={cn("relative flex-shrink-0 w-px", className)}
        role="separator"
        aria-orientation="vertical"
      >
        {/* Core line */}
        <div
          className={cn(
            "absolute inset-0",
            "bg-gradient-to-b from-transparent via-[#8B0000] to-transparent",
            lineOpacity
          )}
        />
        {/* Glow layer */}
        <div
          className={cn(
            "absolute inset-0 bg-[#8B0000]",
            blurOpacity,
            glowSize
          )}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative w-full",
        withDrip ? "pb-4" : "",
        className
      )}
      role="separator"
      aria-orientation="horizontal"
    >
      {/* Core line */}
      <div
        className={cn(
          "h-px w-full",
          "bg-gradient-to-r from-transparent via-[#8B0000] to-transparent",
          lineOpacity
        )}
      />

      {/* Glow layer (blurred duplicate) */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-px",
          "bg-gradient-to-r from-transparent via-[#8B0000] to-transparent",
          blurOpacity,
          glowSize
        )}
        aria-hidden="true"
      />

      {/* Blood drips */}
      {withDrip && (
        <div className="absolute inset-x-0 top-0 h-[18px] overflow-visible pointer-events-none">
          {Array.from({ length: Math.min(dripCount, 6) }, (_, i) => (
            <BloodDrip key={i} index={i} intensity={intensity} />
          ))}
        </div>
      )}
    </div>
  );
}
