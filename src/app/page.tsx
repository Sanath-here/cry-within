/**
 * CRY WITHIN — Home Page
 * Main landing page assembling all sections.
 */

import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Features from "@/components/sections/Features";
import Gallery from "@/components/sections/Gallery";
import LoreArchive from "@/components/sections/LoreArchive";
import Download from "@/components/sections/Download";

// =============================================================================
// Page-specific Metadata
// =============================================================================

export const metadata: Metadata = {
  title: "CRY WITHIN — Survive the Darkness",
  description:
    "CRY WITHIN is a next-generation psychological horror game. Face your deepest fears. The darkness breathes, the walls remember, and something hunts you in the dark.",
  openGraph: {
    title: "CRY WITHIN — Survive the Darkness",
    description:
      "A next-generation psychological horror game. The darkness breathes. Are you ready?",
    url: "https://crywithin.com",
    type: "website",
  },
};

// =============================================================================
// Home Page
// =============================================================================

export default function HomePage() {
  return (
    <>
      {/* ── HERO SECTION ── */}
      <Hero />

      {/* ── STORY SECTION ── */}
      <Story />

      {/* ── FEATURES SECTION ── */}
      <Features />

      {/* ── GALLERY SECTION ── */}
      <Gallery />

      {/* ── TRAILER SECTION ── */}
      <section
        id="trailer"
        className="relative min-h-[70vh] w-full overflow-hidden bg-[#080808]"
        aria-labelledby="trailer-heading"
      >
        <div className="container-max grid items-center gap-10 py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl space-y-6">
            <p className="font-cinzel text-sm tracking-[0.35em] uppercase text-[#8B0000]">
              Reveal Trailer
            </p>
            <h2
              id="trailer-heading"
              className="font-cinzel text-4xl sm:text-5xl lg:text-6xl text-[#F5F5F5] leading-tight"
            >
              The silence before the scream.
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-[#9A9A9A]">
              A first look at the village, the ritual, and the thing that learns your footsteps. Watch the atmosphere unfold before you step into the darkness.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#download"
                className="rounded-full border border-[#8B0000]/40 bg-[#8B0000]/10 px-6 py-3 font-cinzel text-sm uppercase tracking-[0.25em] text-[#F5F5F5] transition-colors hover:bg-[#8B0000]/20"
              >
                Join the waitlist
              </a>
              <a
                href="#lore"
                className="rounded-full border border-white/10 px-6 py-3 font-cinzel text-sm uppercase tracking-[0.25em] text-[#9A9A9A] transition-colors hover:text-[#F5F5F5]"
              >
                Explore the lore
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#111111] to-[#080808] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
            <div className="relative aspect-video overflow-hidden rounded-[1.5rem] border border-[#8B0000]/20 bg-[#0c0c0c]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(139,0,0,0.28),transparent_60%)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-full border border-[#8B0000]/40 bg-black/40 px-6 py-4 text-center">
                  <p className="font-cinzel text-sm uppercase tracking-[0.35em] text-[#8B0000]">
                    Trailer Coming Soon
                  </p>
                  <p className="mt-2 text-sm text-[#9A9A9A]">
                    A cinematic first look is being prepared.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LORE ARCHIVE SECTION ── */}
      <LoreArchive />

      {/* ── DOWNLOAD SECTION ── */}
      <Download />
    </>
  );
}
