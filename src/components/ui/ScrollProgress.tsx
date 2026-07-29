"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { gsap } from "gsap";

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!barRef.current) return;

    const unsubscribe = scrollYProgress.on("change", (value) => {
      if (reduceMotion) {
        barRef.current!.style.transform = `scaleX(${value})`;
        return;
      }

      gsap.to(barRef.current, {
        scaleX: value,
        transformOrigin: "left center",
        duration: 0.2,
        ease: "power2.out",
      });
    });

    return () => unsubscribe();
  }, [reduceMotion, scrollYProgress]);

  return (
    <motion.div
      ref={barRef}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#4A0000] via-[#8B0000] to-[#C0392B] shadow-[0_0_20px_rgba(139,0,0,0.45)]"
      initial={{ scaleX: 0 }}
      style={{ transform: "scaleX(0)" }}
    />
  );
}
