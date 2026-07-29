"use client";

/**
 * CRY WITHIN — Button Component
 * Reusable button with multiple variants, sizes, and loading states.
 * Supports rendering as a button or anchor element.
 */

import { forwardRef, useEffect, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonPressVariants } from "@/lib/animations";
import type { ButtonProps } from "@/types/components";

// =============================================================================
// Variant Styles
// =============================================================================

const variantStyles: Record<string, string> = {
  primary: [
    "bg-[#8B0000] text-[#F5F5F5]",
    "border border-[rgba(139,0,0,0.5)]",
    "hover:bg-[#A11C24] hover:border-[#A11C24]",
    "hover:shadow-[0_0_20px_rgba(139,0,0,0.5)]",
    "active:bg-[#6B0000]",
    "focus-visible:ring-2 focus-visible:ring-[#8B0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]",
  ].join(" "),

  secondary: [
    "bg-[#181818] text-[#F5F5F5]",
    "border border-[rgba(255,255,255,0.08)]",
    "hover:bg-[#1F1F1F] hover:border-[rgba(139,0,0,0.3)]",
    "hover:shadow-[0_0_15px_rgba(139,0,0,0.2)]",
    "active:bg-[#111111]",
    "focus-visible:ring-2 focus-visible:ring-[#8B0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]",
  ].join(" "),

  ghost: [
    "bg-transparent text-[#F5F5F5]",
    "border border-transparent",
    "hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.08)]",
    "active:bg-[rgba(255,255,255,0.08)]",
    "focus-visible:ring-2 focus-visible:ring-[#8B0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]",
  ].join(" "),

  outline: [
    "bg-transparent text-[#F5F5F5]",
    "border border-[rgba(139,0,0,0.5)]",
    "hover:bg-[rgba(139,0,0,0.1)] hover:border-[#8B0000]",
    "hover:shadow-[0_0_15px_rgba(139,0,0,0.3)]",
    "active:bg-[rgba(139,0,0,0.15)]",
    "focus-visible:ring-2 focus-visible:ring-[#8B0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]",
  ].join(" "),

  danger: [
    "bg-red-900 text-[#F5F5F5]",
    "border border-red-800",
    "hover:bg-red-800 hover:border-red-700",
    "hover:shadow-[0_0_15px_rgba(185,28,28,0.4)]",
    "active:bg-red-950",
    "focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]",
  ].join(" "),

  steam: [
    "bg-[#1b2838] text-[#F5F5F5]",
    "border border-[rgba(27,40,56,0.8)]",
    "hover:bg-[#2a3f5c] hover:border-[#2a475e]",
    "hover:shadow-[0_0_15px_rgba(27,40,56,0.5)]",
    "active:bg-[#1b2838]",
    "focus-visible:ring-2 focus-visible:ring-[#1b2838] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]",
  ].join(" "),

  discord: [
    "bg-[#5865f2] text-white",
    "border border-[#5865f2]",
    "hover:bg-[#4752c4] hover:border-[#4752c4]",
    "hover:shadow-[0_0_15px_rgba(88,101,242,0.4)]",
    "active:bg-[#3c45a5]",
    "focus-visible:ring-2 focus-visible:ring-[#5865f2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]",
  ].join(" "),
};

const sizeStyles: Record<string, string> = {
  xs: "h-7 px-3 text-xs gap-1.5 rounded-md",
  sm: "h-9 px-4 text-sm gap-2 rounded-lg",
  md: "h-11 px-6 text-sm gap-2.5 rounded-xl",
  lg: "h-13 px-8 text-base gap-3 rounded-xl",
  xl: "h-15 px-10 text-lg gap-3 rounded-2xl",
};

// =============================================================================
// Component
// =============================================================================

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      loadingText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      glowing = false,
      href,
      external = false,
      className,
      children,
      disabled,
      type = "button",
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;
    const [reduceMotion, setReduceMotion] = useState(false);

    useEffect(() => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      const update = () => setReduceMotion(media.matches);
      update();
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }, []);

    const baseStyles = cn(
      // Base
      "relative inline-flex items-center justify-center",
      "font-inter font-medium tracking-wide",
      "cursor-pointer select-none",
      "transition-all duration-250 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]",
      "outline-none",
      "shadow-[0_10px_24px_rgba(0,0,0,0.28)]",
      "will-change-transform",
      "hover:-translate-y-0.5",
      // Disabled state
      isDisabled && "opacity-50 cursor-not-allowed pointer-events-none",
      // Full width
      fullWidth && "w-full",
      // Glow effect
      glowing && "animate-pulse-glow",
      // Variant
      variantStyles[variant],
      // Size
      sizeStyles[size],
      className
    );

    const content = (
      <>
        {/* Loading spinner */}
        {isLoading && (
          <Loader2 className="absolute animate-spin" size={size === "xs" ? 12 : size === "sm" ? 14 : 16} aria-hidden="true" />
        )}

        {/* Content (hidden when loading) */}
        <span
          className={cn(
            "inline-flex items-center gap-inherit transition-opacity duration-200",
            isLoading && "opacity-0"
          )}
          style={{ gap: "inherit" }}
        >
          {leftIcon && (
            <span className="flex-shrink-0" aria-hidden="true">
              {leftIcon}
            </span>
          )}
          {isLoading && loadingText ? loadingText : children}
          {rightIcon && (
            <span className="flex-shrink-0" aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </span>
      </>
    );

    // Render as Link if href provided
    if (href) {
      const { onClick, onKeyDown, ...linkRest } = rest as Record<string, unknown>;

      return (
        <motion.div
          variants={buttonPressVariants}
          initial="rest"
          whileHover={reduceMotion ? undefined : "hover"}
          whileTap={reduceMotion ? undefined : "tap"}
          className={cn("inline-flex", fullWidth && "w-full")}
        >
          <Link
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={baseStyles}
            aria-disabled={isDisabled}
            tabIndex={isDisabled ? -1 : undefined}
            {...linkRest}
          >
            {content}
          </Link>
        </motion.div>
      );
    }

    return (
      <motion.button
        ref={ref}
        variants={buttonPressVariants}
        initial="rest"
        whileHover={!isDisabled && !reduceMotion ? "hover" : undefined}
        whileTap={!isDisabled && !reduceMotion ? "tap" : undefined}
        className={baseStyles}
        disabled={isDisabled}
        type={type}
        aria-busy={isLoading}
        aria-disabled={isDisabled}
        {...(rest as object)}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export default Button;
