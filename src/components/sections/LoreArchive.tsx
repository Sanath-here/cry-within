"use client";

/**
 * CRY WITHIN — Lore Archive Section
 * An old archive room of recovered evidence, rendered as tactile paper cards.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpenText, FileText, Stethoscope, ScrollText, Search, Camera, Sparkles } from "lucide-react";
import GlowText from "@/components/ui/GlowText";
import { fadeUpVariants, staggerContainerVariants, motionSafeVariants } from "@/lib/animations";

const ARCHIVE_ITEMS = [
  {
    id: 1,
    title: "Journal",
    type: "Recovered Diary",
    summary: "A fragment from the last keeper of the parish. The handwriting trembles near the final page.",
    note: "They said the bell would stop only after the house had fed."
  },
  {
    id: 2,
    title: "Police Report",
    type: "Incident Record",
    summary: "Witnesses described a figure that was never seen in full, only in reflections.",
    note: "No footprints were found between the third and fourth stair.",
  },
  {
    id: 3,
    title: "Medical File",
    type: "Forensic Notes",
    summary: "The physician documented a patient who spoke in the voices of the deceased.",
    note: "The body was cold, yet the room carried a pulse.",
  },
  {
    id: 4,
    title: "Ritual Notes",
    type: "Ceremonial Script",
    summary: "A sequence of invocations, each one more intimate than the last.",
    note: "The final offering is not blood, but memory.",
  },
  {
    id: 5,
    title: "Missing Person",
    type: "Case File",
    summary: "The subject vanished after entering the chapel during the storm of the seventh month.",
    note: "The last image was of a woman standing inside the altar, smiling.",
  },
  {
    id: 6,
    title: "Old Photograph",
    type: "Found Image",
    summary: "A photograph with a fogged frame and a figure standing where no one should be.",
    note: "The face was never visible, only the outline of an answer.",
  },
];

const ICONS = [BookOpenText, FileText, Stethoscope, ScrollText, Search, Camera];

export default function LoreArchive() {
  const [activeItem, setActiveItem] = useState<(typeof ARCHIVE_ITEMS)[number] | null>(null);

  return (
    <section
      id="lore"
      className="relative w-full section-padding overflow-hidden bg-[#080808]"
      aria-labelledby="lore-heading"
    >
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'1\'/%3E%3C/svg%3E")' }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,0,0,0.14),transparent_60%)]" />

      <div className="container-max relative z-10">
        <motion.div
          variants={motionSafeVariants(staggerContainerVariants)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="mx-auto flex max-w-6xl flex-col gap-12"
        >
          <motion.div variants={fadeUpVariants} className="flex flex-col items-center text-center">
            <div className="mb-4 flex items-center gap-4">
              <div className="h-px w-10 bg-[#8B0000]" />
              <span className="font-cinzel text-xs uppercase tracking-[0.35em] text-[#8B0000] font-bold">
                Lore Archive
              </span>
              <div className="h-px w-10 bg-[#8B0000]" />
            </div>
            <GlowText as="h2" glow="md" className="text-4xl sm:text-5xl lg:text-6xl text-[#F5F5F5]">
              The Archive Room
            </GlowText>
            <p className="mt-5 max-w-2xl font-inter text-base leading-relaxed text-[#9A9A9A] sm:text-lg">
              Each document is a fragment of the village’s buried history. Handle with care.
            </p>
          </motion.div>

          <motion.div
            variants={motionSafeVariants(staggerContainerVariants)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-5%" }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {ARCHIVE_ITEMS.map((item, index) => {
              const Icon = ICONS[index];
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  variants={fadeUpVariants}
                  whileHover={{ y: -8, rotate: -0.5, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveItem(item)}
                  className="group relative overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-[#121212] p-6 text-left shadow-[0_18px_42px_rgba(0,0,0,0.58)] transition-all duration-500 hover:-translate-y-1 hover:border-[#8B0000]/35 hover:shadow-[0_28px_70px_rgba(0,0,0,0.7)]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_55%)]" />
                  <div className="absolute inset-0 rounded-[1.5rem] border border-[#8B0000]/10" />
                  <div className="absolute left-0 top-0 h-full w-full bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.025)_45%,transparent_100%)] opacity-70" />

                  <div className="relative z-10 flex h-full flex-col gap-5">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.08] bg-[#1a1a1a] text-[#C4C4C4]">
                        <Icon size={20} />
                      </div>
                      <span className="font-cinzel text-[10px] uppercase tracking-[0.35em] text-[#8B0000]">
                        {item.type}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-cinzel text-2xl text-[#F5F5F5]">{item.title}</h3>
                      <p className="mt-3 font-inter text-sm leading-relaxed text-[#9A9A9A]">{item.summary}</p>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4 text-sm text-[#8B0000]">
                      <span className="font-cinzel uppercase tracking-[0.25em]">Reveal Note</span>
                      <Sparkles size={16} />
                    </div>
                  </div>

                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,transparent_40%,rgba(139,0,0,0.06)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03),inset_0_0_40px_rgba(0,0,0,0.35)]" />
                </motion.button>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 px-4 py-8 backdrop-blur-md"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ y: 20, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 10, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-[#8B0000]/30 bg-[#161616] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.8)]"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-[#C4C4C4] transition-colors hover:text-white"
                aria-label="Close archive entry"
              >
                <X size={20} />
              </button>

              <div className="relative overflow-hidden rounded-[1.25rem] border border-white/[0.08] bg-[#0f0f0f] p-8 sm:p-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,0,0,0.16),transparent_50%)]" />
                <div className="relative z-10">
                  <p className="font-cinzel text-[10px] uppercase tracking-[0.35em] text-[#8B0000]">
                    {activeItem.type}
                  </p>
                  <h3 className="mt-3 font-cinzel text-3xl text-[#F5F5F5] sm:text-4xl">{activeItem.title}</h3>
                  <p className="mt-5 font-inter text-base leading-relaxed text-[#9A9A9A]">{activeItem.summary}</p>
                  <div className="mt-8 rounded-[1rem] border border-[#8B0000]/20 bg-[#111111] p-6 text-[#E6D7C4] shadow-[inset_0_0_30px_rgba(0,0,0,0.4)]">
                    <p className="font-cormorant text-2xl italic leading-relaxed">“{activeItem.note}”</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
