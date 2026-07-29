/**
 * CRY WITHIN — Animation Utilities
 * Shared Framer Motion variants, GSAP helpers, and animation configs
 */

import type { Variants, Transition } from "framer-motion";
import { prefersReducedMotion } from "@/lib/utils";

// =============================================================================
// Framer Motion — Transition Presets
// =============================================================================

export const transitions = {
  /** Default smooth transition */
  smooth: {
    type: "tween",
    ease: [0.25, 0.46, 0.45, 0.94],
    duration: 0.4,
  } satisfies Transition,

  /** Snappy quick transition */
  fast: {
    type: "tween",
    ease: [0.25, 0.46, 0.45, 0.94],
    duration: 0.2,
  } satisfies Transition,

  /** Slow cinematic transition */
  slow: {
    type: "tween",
    ease: [0.25, 0.46, 0.45, 0.94],
    duration: 0.8,
  } satisfies Transition,

  /** Spring bounce for interactive elements */
  spring: {
    type: "spring",
    stiffness: 300,
    damping: 25,
    mass: 0.8,
  } satisfies Transition,

  /** Heavy spring for dramatic reveals */
  springHeavy: {
    type: "spring",
    stiffness: 120,
    damping: 20,
    mass: 1.2,
  } satisfies Transition,

  /** Horror-specific easing */
  horror: {
    type: "tween",
    ease: [0.7, 0, 0.84, 0],
    duration: 0.6,
  } satisfies Transition,

  /** Staggered children base config */
  stagger: (delay = 0.1): Transition => ({
    type: "tween",
    ease: [0.25, 0.46, 0.45, 0.94],
    duration: 0.5,
    delay,
  }),
} as const;

// =============================================================================
// Framer Motion — Reusable Variants
// =============================================================================

/**
 * Fade in from below — Most common reveal animation
 */
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.smooth,
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: transitions.fast,
  },
};

/**
 * Fade in from above
 */
export const fadeDownVariants: Variants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.smooth,
  },
};

/**
 * Fade in from left
 */
export const fadeLeftVariants: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transitions.smooth,
  },
};

/**
 * Fade in from right
 */
export const fadeRightVariants: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transitions.smooth,
  },
};

/**
 * Scale in from smaller size
 */
export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transitions.spring,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: transitions.fast,
  },
};

/**
 * Horror flicker / glitch reveal
 */
export const flickerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: [0, 1, 0.7, 1, 0.9, 1],
    transition: {
      duration: 0.8,
      times: [0, 0.2, 0.4, 0.6, 0.8, 1],
      ease: "easeInOut",
    },
  },
};

/**
 * Stagger container — parent variant for staggered children
 */
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

/**
 * Stagger container with more delay
 */
export const staggerContainerSlowVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

/**
 * Modal / overlay backdrop
 */
export const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

/**
 * Modal panel slide up
 */
export const modalVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: transitions.springHeavy,
  },
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.98,
    transition: transitions.fast,
  },
};

/**
 * Loading screen reveal
 */
export const loadingRevealVariants: Variants = {
  initial: { scaleX: 0, originX: 0 },
  animate: {
    scaleX: 1,
    transition: {
      duration: 2.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * Text letter-by-letter reveal
 */
export const letterVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15,
    },
  },
};

/**
 * Navbar link hover underline
 */
export const navLinkVariants: Variants = {
  rest: { scaleX: 0, originX: 0 },
  hover: {
    scaleX: 1,
    originX: 0,
    transition: {
      duration: 0.25,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

/**
 * Button press micro-interaction
 */
export const buttonPressVariants: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.02 },
  tap: { scale: 0.97 },
};

/**
 * Floating / breathing animation for ambient elements
 */
export const floatVariants: Variants = {
  initial: { y: 0 },
  animate: {
    y: [-8, 0, -8],
    transition: {
      duration: 4,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
};

/**
 * Pulse glow animation
 */
export const pulseGlowVariants: Variants = {
  initial: { boxShadow: "0 0 10px rgba(139, 0, 0, 0.4)" },
  animate: {
    boxShadow: [
      "0 0 10px rgba(139, 0, 0, 0.4)",
      "0 0 30px rgba(139, 0, 0, 0.8)",
      "0 0 10px rgba(139, 0, 0, 0.4)",
    ],
    transition: {
      duration: 2,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
};

// =============================================================================
// GSAP — Helper Factories
// =============================================================================

/**
 * Default GSAP ease strings used across the site
 */
export const gsapEases = {
  horror: "power3.inOut",
  smooth: "power2.out",
  snap: "power4.out",
  elastic: "elastic.out(1, 0.5)",
  bounce: "bounce.out",
  none: "none",
} as const;

/**
 * Returns a GSAP fromTo config for a standard reveal
 */
export function makeGsapFadeUp(delay = 0) {
  return {
    from: { opacity: 0, y: 40 },
    to: {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: gsapEases.smooth,
      delay,
    },
  };
}

/**
 * Returns GSAP ScrollTrigger default config
 */
export function makeScrollTrigger(trigger: string | Element, options?: object) {
  return {
    scrollTrigger: {
      trigger,
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse",
      ...options,
    },
  };
}

/**
 * Returns a GSAP timeline stagger config for batch reveals
 */
export function makeGsapStagger(targets: string, stagger = 0.12, delay = 0) {
  return {
    targets,
    from: { opacity: 0, y: 30 },
    to: {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: gsapEases.smooth,
      stagger,
      delay,
    },
  };
}

// =============================================================================
// Motion-Safe Helpers
// =============================================================================

/**
 * Returns variants that respect prefers-reduced-motion.
 * If reduced motion is preferred, returns instant variants with no movement.
 */
export function motionSafeVariants(variants: Variants): Variants {
  if (prefersReducedMotion()) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.01 } },
      exit: { opacity: 0, transition: { duration: 0.01 } },
    };
  }
  return variants;
}

/**
 * Wraps a transition to respect reduced motion preferences
 */
export function motionSafeTransition(transition: Transition): Transition {
  if (prefersReducedMotion()) {
    return { duration: 0.01 };
  }
  return transition;
}
