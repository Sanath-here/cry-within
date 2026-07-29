"use client";

/**
 * CRY WITHIN — Gallery Section
 * Premium masonry screenshot gallery with fullscreen lightbox,
 * hover effects, and keyboard navigation.
 */

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import GlowText from "@/components/ui/GlowText";
import { fadeUpVariants, staggerContainerVariants, motionSafeVariants } from "@/lib/animations";

// =============================================================================
// Gallery Data
// =============================================================================

const GALLERY_IMAGES = [
  {
    id: 1,
    src: "/images/gallery/1.jpg",
    title: "The Abandoned Chapel",
    alt: "Eerie abandoned chapel covered in overgrowth.",
  },
  {
    id: 2,
    src: "/images/gallery/2.jpg",
    title: "Descent Into Madness",
    alt: "A dark, endless creepy tunnel.",
  },
  {
    id: 3,
    src: "/images/gallery/3.jpg",
    title: "Echoes in the Hallway",
    alt: "Pitch black hallway illuminated by moonlight.",
  },
  {
    id: 4,
    src: "/images/gallery/4.jpg",
    title: "The Old Manor",
    alt: "A spooky dilapidated building.",
  },
  {
    id: 5,
    src: "/images/gallery/5.jpg",
    title: "Lost Woods",
    alt: "Thick fog rolling through dead trees.",
  },
  {
    id: 6,
    src: "/images/gallery/6.jpg",
    title: "Blood Moon Ritual",
    alt: "A terrifying crimson-lit environment.",
  },
];

// =============================================================================
// Main Gallery Component
// =============================================================================

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Keyboard navigation for lightbox
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (lightboxIndex === null) return;
    
    if (e.key === "Escape") {
      setLightboxIndex(null);
    } else if (e.key === "ArrowLeft") {
      setLightboxIndex((prev) => (prev === null || prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
    } else if (e.key === "ArrowRight") {
      setLightboxIndex((prev) => (prev === null || prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
    }
  }, [lightboxIndex]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);

    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden"; // Lock scroll
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      media.removeEventListener("change", update);
    };
  }, [lightboxIndex, handleKeyDown]);

  return (
    <section
      id="gallery"
      className="relative w-full section-padding bg-[#080808] min-h-screen"
      aria-labelledby="gallery-heading"
    >
      <div className="container-max">
        
        {/* Section Header */}
        <motion.div
          variants={motionSafeVariants(staggerContainerVariants)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="flex flex-col items-center text-center mb-16 lg:mb-24"
        >
          <motion.div variants={fadeUpVariants} className="flex items-center gap-4 mb-4">
            <div className="h- w-12 bg-[#8B0000]" />
            <span className="font-cinzel text-sm tracking-[0.5em] uppercase text-[#8B0000] font-bold">
              Captured Nightmares
            </span>
            <div className="h-px w-12 bg-[#8B0000]" />
          </motion.div>

          <motion.div variants={fadeUpVariants}>
            <GlowText as="h2" glow="sm" className="text-4xl md:text-5xl lg:text-6xl text-[#F5F5F5]">
              Gallery
            </GlowText>
          </motion.div>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          variants={motionSafeVariants(staggerContainerVariants)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-10 space-y-10"
        >
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div 
              key={img.id} 
              variants={fadeUpVariants}
              className="break-inside-avoid mb-10 relative overflow-hidden rounded-[1.35rem] border border-white/[0.06] bg-[#111111] shadow-[0_16px_38px_rgba(0,0,0,0.54)] transition-[transform,box-shadow,border-color] duration-500 group cursor-pointer hover:-translate-y-1 hover:border-[#8B0000]/35 hover:shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
              onClick={() => setLightboxIndex(index)}
              role="button"
              tabIndex={0}
              aria-label={`View ${img.title} fullscreen`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightboxIndex(index);
                }
              }}
            >
              {/* Force aspects to create masonry stagger naturally with placeholder images */}
              <div 
                className={cn(
                  "relative w-full",
                  index % 2 === 0 ? "aspect-[4/3]" : "aspect-[3/4]"
                )}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Dark Overlay & Hover Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex flex-col justify-end p-6">
                <Maximize2 className="absolute top-6 right-6 text-white/50 w-6 h-6 transform scale-50 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100" />
                <h3 className="font-cinzel text-xl text-white font-bold tracking-wide transform translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {img.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Lightbox Overlay ── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Image gallery lightbox"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-50 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              aria-label="Close gallery"
            >
              <X size={32} />
            </button>

            {/* Navigation Controls */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(lightboxIndex === 0 ? GALLERY_IMAGES.length - 1 : lightboxIndex - 1);
              }}
              className="absolute left-4 lg:left-12 z-50 p-4 text-white/50 hover:text-white hover:scale-110 transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft size={48} strokeWidth={1} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(lightboxIndex === GALLERY_IMAGES.length - 1 ? 0 : lightboxIndex + 1);
              }}
              className="absolute right-4 lg:right-12 z-50 p-4 text-white/50 hover:text-white hover:scale-110 transition-all"
              aria-label="Next image"
            >
              <ChevronRight size={48} strokeWidth={1} />
            </button>

            {/* Main Image Viewer */}
            <div 
              className="relative w-full h-full flex flex-col items-center justify-center p-4 lg:p-20"
              onClick={() => setLightboxIndex(null)} // Click outside to close
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full max-w-6xl max-h-[85vh] aspect-video sm:aspect-auto sm:h-full rounded-lg overflow-hidden shadow-2xl"
                  onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image
                >
                  <Image
                    src={GALLERY_IMAGES[lightboxIndex].src}
                    alt={GALLERY_IMAGES[lightboxIndex].alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority
                  />
                  
                  {/* Lightbox Caption */}
                  <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/90 to-transparent pointer-events-none">
                    <p className="font-cinzel text-2xl text-white text-center tracking-widest drop-shadow-md">
                      {GALLERY_IMAGES[lightboxIndex].title}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
              
              {/* Image Counter */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 font-inter text-sm tracking-widest">
                {lightboxIndex + 1} / {GALLERY_IMAGES.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
