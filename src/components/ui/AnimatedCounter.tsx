"use client";

/**
 * CRY WITHIN — AnimatedCounter Component
 * Counts up from a start value to a target value using Framer Motion.
 * Supports viewport trigger, prefix/suffix, and decimal precision.
 */

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/utils";
import type { AnimatedCounterProps } from "@/types/components";

// =============================================================================
// Component
// =============================================================================

/**
 * AnimatedCounter smoothly counts a number up when it enters the viewport.
 *
 * @example
 * <AnimatedCounter to={10000} prefix="+" suffix="K" />
 */
export default function AnimatedCounter({
  from = 0,
  to,
  duration = 2,
  suffix = "",
  prefix = "",
  className,
  triggerOnView = true,
  decimals = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(from);
  const motionValue = useMotionValue(from);
  const reducedMotion = prefersReducedMotion();

  // Spring config for smooth counting
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
    restDelta: 0.001,
  });

  useEffect(() => {
    // If reduced motion, skip directly to target
    if (reducedMotion) {
      setDisplayValue(to);
      return;
    }

    if (!triggerOnView || isInView) {
      const controls = animate(motionValue, to, {
        duration,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          setDisplayValue(parseFloat(latest.toFixed(decimals)));
        },
      });

      return () => controls.stop();
    }
  }, [isInView, triggerOnView, to, from, duration, decimals, reducedMotion, motionValue]);

  // Format the number with optional decimal places
  const formatted = displayValue.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span
      ref={ref}
      className={cn("tabular-nums", className)}
      aria-label={`${prefix}${to.toLocaleString()}${suffix}`}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
