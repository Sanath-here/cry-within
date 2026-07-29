"use client";

/**
 * CRY WITHIN — Story Section
 * Split layout showcasing cinematic artwork with parallax effects and
 * the core narrative, designed like an AAA game reveal page.
 */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import GlowText from "@/components/ui/GlowText";
import { cn } from "@/lib/utils";
import { fadeUpVariants, staggerContainerVariants, motionSafeVariants } from "@/lib/animations";

export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Parallax for the image based on scrolling past the section
  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Moves the image slightly up/down for a parallax effect
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className={cn(
        "relative w-full section-padding",
        "bg-[#080808] overflow-hidden"
      )}
      aria-labelledby="story-heading"
    >
      {/* Background ambient texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'1\'/%3E%3C/svg%3E")'
        }}
        aria-hidden="true"
      />

      <div className="container-max relative z-10">
        
        {/* Split Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* ── Left: Cinematic Artwork ── */}
          <motion.div
            ref={imageContainerRef}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0f0f0f]/80 shadow-[0_24px_70px_rgba(0,0,0,0.64)] group"
          >
            {/* Parallax Image */}
            <motion.div 
              className="absolute inset-0 w-full h-[120%] -top-[10%]"
              style={{ y: reduceMotion ? "0%" : y }}
            >
              <Image
                src="/images/story_artwork.png"
                alt="Cinematic concept art of an abandoned village ritual in CRY WITHIN"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[20s] ease-linear group-hover:scale-110"
              />
            </motion.div>

            {/* Inner shadows / Vignette to blend edges */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" aria-hidden="true" />
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(8,8,8,0.8)]" aria-hidden="true" />
            
            {/* Subtle red glow over image */}
            <div className="absolute inset-0 bg-[#8B0000]/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-1000" aria-hidden="true" />
          </motion.div>


          {/* ── Right: Story Content ── */}
          <motion.div
            variants={motionSafeVariants(staggerContainerVariants)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            className={cn(
              "flex flex-col justify-center",
              "p-8 sm:p-12 lg:p-16 rounded-3xl",
              "bg-gradient-to-b from-[#111111] to-[#080808]",
              "border border-[rgba(255,255,255,0.03)]",
              "shadow-[0_20px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05)]"
            )}
          >
            {/* Section Label */}
            <motion.div variants={fadeUpVariants} className="mb-4">
              <div className="flex items-center gap-4">
                <div className="h-px w-8 bg-[#8B0000]" />
                <span className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#8B0000] font-bold">
                  The Story
                </span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.div variants={fadeUpVariants} className="mb-8">
              <GlowText as="h2" glow="md" className="text-4xl sm:text-5xl lg:text-6xl text-[#F5F5F5] leading-tight">
                An Echo In The Dark
              </GlowText>
            </motion.div>

            {/* Body Text */}
            <motion.div 
              variants={fadeUpVariants} 
              className="flex flex-col gap-5 mb-10 text-[17px] sm:text-lg font-inter leading-relaxed text-[#9A9A9A]"
            >
              <p>
                Deep inside an abandoned village, forgotten rituals continue to echo through the darkness.
              </p>
              <p className="font-cormorant italic text-2xl text-[#F5F5F5]">
                You are not alone.
              </p>
              <p>
                Something watches every move.<br />
                It remembers every decision.<br />
                And it learns.
              </p>
            </motion.div>

            {/* Action */}
            <motion.div variants={fadeUpVariants}>
              <Button
                variant="outline"
                size="lg"
                rightIcon={<ArrowRight size={18} />}
                className="group w-full sm:w-auto"
              >
                Read More
              </Button>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
