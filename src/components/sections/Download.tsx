"use client";

/**
 * CRY WITHIN — Download Section
 * Final CTA with atmospheric fog, slow particles, and premium CTA layout.
 */

import { motion } from "framer-motion";
import { Download as DownloadIcon, MessageCircleMore, Gamepad2 } from "lucide-react";
import GlowText from "@/components/ui/GlowText";
import Button from "@/components/ui/Button";
import { CTA_LINKS } from "@/constants/navigation";
import { motionSafeVariants } from "@/lib/animations";

export default function DownloadSection() {
  return (
    <section
      id="download"
      className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden bg-[#080808] px-4 py-24 sm:px-6 lg:px-8"
      aria-labelledby="download-heading"
    >
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'1\'/%3E%3C/svg%3E")' }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,0,0,0.16),transparent_60%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080808]/20 to-[#080808]" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 160, 0], y: [0, -80, 0], opacity: [0.15, 0.28, 0.15] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[-4%] top-[10%] h-64 w-[20rem] rotate-[-18deg] rounded-full bg-[#8B0000]/20 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -140, 0], y: [0, 70, 0], opacity: [0.12, 0.24, 0.12] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[8%] right-[-3%] h-72 w-[20rem] rotate-[18deg] rounded-full bg-white/10 blur-[120px]"
        />
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-[1px] w-[120px] rounded-full bg-gradient-to-r from-transparent via-[#8B0000]/50 to-transparent"
            style={{
              left: `${(i % 8) * 12}%`,
              top: `${8 + i * 3}%`,
              transform: `rotate(${i % 2 === 0 ? -18 : 18}deg)`,
              opacity: 0.18 + (i % 4) * 0.04,
            }}
            animate={{ opacity: [0.15, 0.35, 0.15], scaleX: [0.8, 1.2, 0.8] }}
            transition={{ duration: 7 + (i % 5), repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <motion.div
        variants={motionSafeVariants({ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } })}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center"
      >
        <div className="mb-4 flex items-center gap-4">
          <div className="h-px w-10 bg-[#8B0000]" />
          <span className="font-cinzel text-xs uppercase tracking-[0.35em] text-[#8B0000] font-bold">
            Final Call
          </span>
          <div className="h-px w-10 bg-[#8B0000]" />
        </div>

        <GlowText as="h2" glow="md" className="text-4xl sm:text-5xl lg:text-6xl text-[#F5F5F5] leading-[0.95]">
          Can You Escape?
        </GlowText>

        <p className="mt-6 max-w-2xl font-inter text-base leading-relaxed text-[#9A9A9A] sm:text-lg">
          Wishlist CRY WITHIN today and be among the first to experience the nightmare.
        </p>

        <div className="mt-10 flex flex-col flex-wrap items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" variant="primary" leftIcon={<Gamepad2 size={18} />} href={CTA_LINKS.steam.href} external className="min-w-[220px] justify-center">
            Wishlist on Steam
          </Button>
          <Button size="lg" variant="outline" leftIcon={<DownloadIcon size={18} />} href="/" className="min-w-[220px] justify-center">
            Download Demo
          </Button>
          <Button size="lg" variant="steam" leftIcon={<MessageCircleMore size={18} />} href={CTA_LINKS.discord.href} external className="min-w-[220px] justify-center">
            Join Discord
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
