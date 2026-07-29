/**
 * CRY WITHIN — Component Prop Types
 * Shared component prop interfaces for reusable UI components
 */

import type { ReactNode, HTMLAttributes, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

// =============================================================================
// Base Component Props
// =============================================================================

/** Base props extended by all components */
export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
  id?: string;
  "data-testid"?: string;
}

// =============================================================================
// Button Component Props
// =============================================================================

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "outline"
  | "danger"
  | "steam"
  | "discord";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  glowing?: boolean;
  href?: string;
  external?: boolean;
}

// =============================================================================
// Typography Component Props
// =============================================================================

export type TextAs = "p" | "span" | "div" | "label" | "figcaption";
export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface GlowTextProps extends HTMLAttributes<HTMLElement> {
  as?: HeadingLevel | TextAs;
  glow?: "sm" | "md" | "lg" | "xl" | "none";
  flicker?: boolean;
  gradient?: boolean;
  children: ReactNode;
  className?: string;
}

// =============================================================================
// Divider Props
// =============================================================================

export interface BloodDividerProps {
  className?: string;
  orientation?: "horizontal" | "vertical";
  intensity?: "subtle" | "normal" | "intense";
  withDrip?: boolean;
  dripCount?: number;
}

// =============================================================================
// Counter Props
// =============================================================================

export interface AnimatedCounterProps {
  from?: number;
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  triggerOnView?: boolean;
  decimals?: number;
}

// =============================================================================
// Loading Screen Props
// =============================================================================

export interface LoadingScreenProps {
  onComplete?: () => void;
  minDuration?: number;
  className?: string;
}

// =============================================================================
// Navbar Props
// =============================================================================

export interface NavbarProps {
  className?: string;
  transparent?: boolean;
}

// =============================================================================
// Footer Props
// =============================================================================

export interface FooterProps {
  className?: string;
}

// =============================================================================
// Section Props
// =============================================================================

export interface SectionProps extends BaseComponentProps {
  as?: "section" | "article" | "aside" | "div" | "main";
  fullWidth?: boolean;
  noPadding?: boolean;
  id?: string;
}

// =============================================================================
// Icon Props
// =============================================================================

export interface IconProps {
  size?: number;
  className?: string;
  "aria-hidden"?: boolean;
  "aria-label"?: string;
}

// =============================================================================
// Card Props
// =============================================================================

export interface CardProps extends BaseComponentProps {
  href?: string;
  external?: boolean;
  glass?: boolean;
  hoverable?: boolean;
  padding?: "sm" | "md" | "lg" | "xl" | "none";
}

// =============================================================================
// Badge Props
// =============================================================================

export type BadgeVariant = "default" | "primary" | "success" | "warning" | "danger" | "outline";

export interface BadgeProps extends BaseComponentProps {
  variant?: BadgeVariant;
  size?: "sm" | "md" | "lg";
  dot?: boolean;
  pulse?: boolean;
}

// =============================================================================
// Tooltip Props
// =============================================================================

export type TooltipPosition = "top" | "bottom" | "left" | "right";

export interface TooltipProps extends BaseComponentProps {
  content: ReactNode;
  position?: TooltipPosition;
  delay?: number;
  disabled?: boolean;
}

// =============================================================================
// Modal Props
// =============================================================================

export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

// =============================================================================
// Link Props (Anchor)
// =============================================================================

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  external?: boolean;
  children: ReactNode;
  className?: string;
}
