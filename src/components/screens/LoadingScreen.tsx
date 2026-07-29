"use client";

/**
 * CRY WITHIN — LoadingScreen Component
 * Cinematic horror loading screen with animated title, loading bar,
 * rotating horror tips, and a dramatic exit transition.
 */

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { HORROR_TIPS, getRandomHorrorTip } from "@/constants/horror-tips";
import type { LoadingScreenProps } from "@/types/components";

// =============================================================================
// Constants
// =============================================================================

const TIP_INTERVAL_MS = 3500;
const PROGRESS_INTERVAL_MS = 40;

// =============================================================================
// Sub-components
// =============================================================================

/** Animated particle/blood speck */
function BloodParticle({ index }: { index: number }) {
  const left = [8, 20, 35, 50, 65, 78, 90][index % 7];
  const delay = [0, 0.4, 0.8, 1.2, 1.6, 0.6, 1.0][index % 7];
  const duration = [6, 8, 5, 7, 9, 6, 8][index % 7];
  const size = [2, 3, 2, 4, 2, 3, 2][index % 7];

  return (
    <motion.div
      className="absolute rounded-full bg-[#8B0000] pointer-events-none"
      style={{
        left: `${left}%`,
        bottom: "-10px",
        width: size,
        height: size,
        opacity: 0.4,
        boxShadow: "0 0 6px rgba(139, 0, 0, 0.8)",
      }}
      animate={{
        y: [0, -600, -1200],
        x: [0, (index % 3 - 1) * 40],
        opacity: [0, 0.6, 0],
        scale: [1, 1.5, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    />
  );
}

/** Corner decorative element */
function CornerDecor({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const corners: Record<string, string> = {
    tl: "top-6 left-6 border-t border-l",
    tr: "top-6 right-6 border-t border-r",
    bl: "bottom-6 left-6 border-b border-l",
    br: "bottom-6 right-6 border-b border-r",
  };

  return (
    <div
      className={cn(
        "absolute w-8 h-8 border-[#8B0000]",
        corners[position]
      )}
      style={{ opacity: 0.5 }}
      aria-hidden="true"
    />
  );
}

/** Scan line effect */
function ScanLines() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-10"
      aria-hidden="true"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 4px)",
        backgroundSize: "100% 4px",
      }}
    />
  );
}

// =============================================================================
// Main LoadingScreen Component
// =============================================================================

/**
 * Full-screen cinematic loading screen.
 * Displays animated title, a self-advancing progress bar,
 * rotating horror tips, and fades out on completion.
 *
 * @example
 * <LoadingScreen onComplete={() => setLoaded(true)} minDuration={3000} />
 */
export default function LoadingScreen({
  onComplete,
  minDuration = 3500,
  className,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentTip, setCurrentTip] = useState(() => getRandomHorrorTip());
  const [tipVisible, setTipVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const startTime = useRef(Date.now());
  const tipIndexRef = useRef(0);

  // Rotate through horror tips
  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out
      setTipVisible(false);

      setTimeout(() => {
        // Advance to next tip
        tipIndexRef.current = (tipIndexRef.current + 1) % HORROR_TIPS.length;
        setCurrentTip(HORROR_TIPS[tipIndexRef.current]);
        setTipVisible(true);
      }, 400);
    }, TIP_INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  // Progress bar advancement
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        // Slow approach to 100 — accelerates near the end
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const elapsed = Date.now() - startTime.current;
        const fraction = elapsed / minDuration;
        // Ease: start fast, slow in the middle, fast again at end
        const target = Math.min(fraction * 100, 100);
        // Lerp toward target
        const next = prev + (target - prev) * 0.08;
        return Math.min(next, 100);
      });
    }, PROGRESS_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [minDuration]);

  // Trigger exit when progress reaches 100 and minDuration has passed
  const handleComplete = useCallback(() => {
    if (isExiting || isDone) return;
    setIsExiting(true);
    setTimeout(() => {
      setIsDone(true);
      onComplete?.();
    }, 800); // exit animation duration
  }, [isExiting, isDone, onComplete]);

  useEffect(() => {
    if (progress >= 99.5) {
      const elapsed = Date.now() - startTime.current;
      const remaining = Math.max(0, minDuration - elapsed);
      const timer = setTimeout(handleComplete, remaining);
      return () => clearTimeout(timer);
    }
  }, [progress, minDuration, handleComplete]);

  if (isDone) return null;

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.7, 0, 0.84, 0] }}
          className={cn(
            "fixed inset-0 z-[100] flex flex-col items-center justify-center",
            "bg-[#080808] overflow-hidden",
            className
          )}
          role="status"
          aria-label="Loading CRY WITHIN"
          aria-live="polite"
        >
          {/* Ambient scan lines */}
          <ScanLines />

          {/* Background radial gradient pulse */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              background: [
                "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(139,0,0,0.06) 0%, transparent 70%)",
                "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(139,0,0,0.12) 0%, transparent 70%)",
                "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(139,0,0,0.06) 0%, transparent 70%)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          />

          {/* Floating blood particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <BloodParticle key={i} index={i} />
            ))}
          </div>

          {/* Corner decorations */}
          <CornerDecor position="tl" />
          <CornerDecor position="tr" />
          <CornerDecor position="bl" />
          <CornerDecor position="br" />

          {/* Main content container */}
          <div className="relative z-20 flex flex-col items-center gap-12 px-8 w-full max-w-xl">

            {/* ── Title Block ── */}
            <div className="flex flex-col items-center gap-3">
              {/* Top decorative line */}
              <motion.div
                className="h-px bg-gradient-to-r from-transparent via-[#8B0000] to-transparent"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "160px", opacity: 0.7 }}
                transition={{ duration: 1, delay: 0.3 }}
                aria-hidden="true"
              />

              {/* Main game title */}
              <motion.h1
                className="font-cinzel font-black text-center select-none"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* "CRY" */}
                <motion.span
                  className="block text-[clamp(3.5rem,12vw,6rem)] leading-none tracking-[0.25em]"
                  style={{
                    color: "#F5F5F5",
                    textShadow:
                      "0 0 20px rgba(139,0,0,0.6), 0 0 40px rgba(139,0,0,0.3)",
                  }}
                  animate={{
                    textShadow: [
                      "0 0 20px rgba(139,0,0,0.6), 0 0 40px rgba(139,0,0,0.3)",
                      "0 0 30px rgba(139,0,0,0.9), 0 0 60px rgba(139,0,0,0.5)",
                      "0 0 20px rgba(139,0,0,0.6), 0 0 40px rgba(139,0,0,0.3)",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  CRY
                </motion.span>

                {/* "WITHIN" — in red */}
                <motion.span
                  className="block text-[clamp(2rem,7vw,3.5rem)] leading-none tracking-[0.4em]"
                  style={{
                    color: "#8B0000",
                    textShadow:
                      "0 0 20px rgba(139,0,0,0.8), 0 0 40px rgba(139,0,0,0.5)",
                  }}
                  initial={{ opacity: 0, letterSpacing: "0.8em" }}
                  animate={{ opacity: 1, letterSpacing: "0.4em" }}
                  transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  WITHIN
                </motion.span>
              </motion.h1>

              {/* Bottom decorative line */}
              <motion.div
                className="h-px bg-gradient-to-r from-transparent via-[#8B0000] to-transparent"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "160px", opacity: 0.7 }}
                transition={{ duration: 1, delay: 0.5 }}
                aria-hidden="true"
              />
            </div>

            {/* ── Loading Bar Block ── */}
            <motion.div
              className="w-full flex flex-col gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              {/* Label row */}
              <div className="flex items-center justify-between">
                <span
                  className="font-inter text-xs tracking-widest uppercase"
                  style={{ color: "#9A9A9A" }}
                >
                  Loading...
                </span>
                <span
                  className="font-inter text-xs tabular-nums"
                  style={{ color: "#8B0000" }}
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {Math.round(progress)}%
                </span>
              </div>

              {/* Track */}
              <div
                className="relative h-[2px] w-full rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.05)" }}
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Loading progress"
              >
                {/* Fill */}
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #4A0000 0%, #8B0000 60%, #C0392B 100%)",
                    boxShadow: "0 0 12px #8B0000, 0 0 24px rgba(139,0,0,0.4)",
                    width: `${progress}%`,
                  }}
                  transition={{ duration: 0.1 }}
                >
                  {/* Shimmer highlight */}
                  <div
                    className="absolute inset-y-0 right-0 w-8 rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.4))",
                    }}
                    aria-hidden="true"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* ── Horror Tip ── */}
            <motion.div
              className="text-center min-h-[3rem] flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <AnimatePresence mode="wait">
                {tipVisible && (
                  <motion.p
                    key={currentTip}
                    className="font-cormorant italic text-[clamp(0.9rem,2.5vw,1.1rem)] leading-relaxed max-w-sm text-center"
                    style={{ color: "#9A9A9A" }}
                    initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    aria-live="polite"
                  >
                    &ldquo;{currentTip}&rdquo;
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

          </div>

          {/* Bottom studio branding */}
          <motion.div
            className="absolute bottom-8 left-0 right-0 flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <p className="font-cinzel text-[10px] tracking-[0.3em] uppercase text-[#9A9A9A]">
              Darkwood Studios
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
