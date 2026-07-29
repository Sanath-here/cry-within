"use client";

/**
 * CRY WITHIN — Hero Section
 * Full viewport cinematic hero section.
 * Features: Background zooming, fog overlay, moving particles,
 * mouse parallax, and Framer Motion staggered reveals.
 */

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Play, Download } from "lucide-react";
import Button from "@/components/ui/Button";
import {
  fadeUpVariants,
  staggerContainerSlowVariants,
  floatVariants,
  pulseGlowVariants,
  motionSafeVariants,
} from "@/lib/animations";
import { CTA_LINKS } from "@/constants/navigation";

// =============================================================================
// Sub-components
// =============================================================================

function ParticleField() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-screen opacity-60">
      {/* Ash/Embers particles using CSS animation */}
      {Array.from({ length: 40 }).map((_, i) => {
        // Randomize properties for each particle
        const size = Math.random() * 3 + 1;
        const left = Math.random() * 100;
        const animDuration = Math.random() * 15 + 10;
        const animDelay = Math.random() * -20;
        
        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#8B0000]"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              bottom: "-10%",
              filter: "blur(1px)",
              boxShadow: "0 0 4px rgba(139, 0, 0, 0.8)",
            }}
            animate={{
              y: ["0vh", "-120vh"],
              x: ["0px", `${Math.random() * 100 - 50}px`],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: animDuration,
              delay: animDelay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}

// =============================================================================
// Main Hero Component
// =============================================================================

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  
  // Parallax background on scroll
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 250]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  
  // Smooth mouse parallax
  const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReduceMotion = () => setReduceMotion(media.matches);
    updateReduceMotion();
    media.addEventListener("change", updateReduceMotion);

    const handleMouseMove = (e: MouseEvent) => {
      if (reduceMotion) return;
      // Normalize mouse coordinates from -1 to 1
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx * 15); // max 15px shift
      mouseY.set(ny * 15);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      media.removeEventListener("change", updateReduceMotion);
    };
  }, [mouseX, mouseY, reduceMotion]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#080808]"
      aria-label="Welcome to CRY WITHIN"
    >
      {/* ── Background Layer ── */}
      <motion.div 
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
        style={{ y, opacity, x: reduceMotion ? 0 : mouseX }}
      >
        <Image
          src="/images/hero_bg.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        
        {/* Very slow zoom in using scale */}
        <motion.div
          className="absolute inset-0 bg-[#080808]/10"
          animate={{ scale: [1, 1.05] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        />
      </motion.div>

      {/* ── Ambient Overlays ── */}
      {/* Vignette */}
      <div className="absolute inset-0 bg-vignette pointer-events-none z-10" />
      
      {/* Fog overlay gradients */}
      <div className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-b from-[#080808]/80 via-transparent to-[#080808] opacity-90" />
      <div className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-t from-[#080808] via-transparent to-transparent h-1/2 bottom-0" />
      
      {/* Red atmospheric moonlight glow */}
      <motion.div 
        className="absolute inset-0 pointer-events-none z-10 opacity-30 mix-blend-overlay"
        style={{ background: "radial-gradient(circle at 50% 30%, rgba(139,0,0,0.4) 0%, transparent 60%)" }}
        animate={reduceMotion ? { opacity: 0.25 } : { opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
      />

      {/* Moving Particles */}
      <div className="absolute inset-0 z-20">
        <ParticleField />
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-30 container-max flex flex-col items-center justify-center text-center mt-12 px-6 sm:px-8">
        
        <motion.div
          variants={motionSafeVariants(staggerContainerSlowVariants)}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Logo */}
          <motion.div variants={fadeUpVariants} className="mb-4">
            <h1
              className="font-cinzel font-black text-[clamp(4rem,12vw,9rem)] leading-[0.9] tracking-[0.1em] select-none"
              style={{
                color: "#F5F5F5",
                textShadow: "0 0 40px rgba(139,0,0,0.8), 0 10px 60px rgba(0,0,0,0.9)",
              }}
            >
              CRY
              <motion.span 
                className="block text-[clamp(2.5rem,8vw,5.5rem)] tracking-[0.3em] mt-2" 
                style={{ color: "#8B0000" }}
                variants={pulseGlowVariants}
                initial="initial"
                animate="animate"
              >
                WITHIN
              </motion.span>
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.div variants={fadeUpVariants} className="mb-8">
            <h2 className="font-cormorant italic text-[clamp(1.45rem,3.4vw,2.25rem)] text-[#F5F5F5] font-medium tracking-[0.08em] shadow-black drop-shadow-lg">
              Every shadow remembers.
            </h2>
          </motion.div>

          {/* Description */}
          <motion.div variants={fadeUpVariants} className="mx-auto mb-12 max-w-3xl">
            <p className="font-inter text-[clamp(1rem,1.5vw,1.125rem)] text-[#9A9A9A] leading-relaxed drop-shadow-md">
              Enter a forgotten village where every sound matters.
              <br className="hidden sm:block" /> The ghost adapts to your behavior and no two encounters are ever the same.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            variants={fadeUpVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Button
              size="lg"
              variant="primary"
              leftIcon={<Play size={18} fill="currentColor" />}
              href="/#trailer"
              className="w-full sm:w-auto min-w-[200px]"
              glowing
            >
              Watch Trailer
            </Button>
            <Button
              size="lg"
              variant="steam"
              leftIcon={<Download size={18} />}
              href={CTA_LINKS.steam.href}
              external
              className="w-full sm:w-auto min-w-[200px]"
            >
              Wishlist on Steam
            </Button>
            <Button
              size="lg"
              variant="ghost"
              href={CTA_LINKS.discord.href}
              external
              className="w-full sm:w-auto"
            >
              Join Discord
            </Button>
          </motion.div>

        </motion.div>
      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        variants={floatVariants}
        initial="initial"
        animate="animate"
      >
        <span className="font-cinzel text-[10px] tracking-[0.3em] uppercase text-[#9A9A9A]">
          Descend
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#8B0000] to-transparent overflow-hidden relative">
          <motion.div
            className="w-full h-1/2 bg-[#F5F5F5]"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
