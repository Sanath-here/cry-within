"use client";

/**
 * CRY WITHIN — Features Section
 * Premium feature cards showcasing game mechanics.
 * Features luxurious hover states, animated borders, and 
 * staggered scroll reveals using Framer Motion.
 */

import { motion } from "framer-motion";
import { 
  BrainCircuit, 
  Flame, 
  BookOpen, 
  GitBranch, 
  Headphones, 
  MonitorPlay 
} from "lucide-react";
import { cn } from "@/lib/utils";
import GlowText from "@/components/ui/GlowText";
import { fadeUpVariants, staggerContainerVariants, motionSafeVariants } from "@/lib/animations";

// =============================================================================
// Feature Data
// =============================================================================

const FEATURES_DATA = [
  {
    id: "ai-ghost",
    title: "Intelligent AI Ghost",
    description: "The entity learns your habits, adapts to your strategies, and never hunts the same way twice.",
    icon: BrainCircuit,
  },
  {
    id: "dynamic-events",
    title: "Dynamic Horror Events",
    description: "The dread shifts with your behavior, turning every playthrough into a fresh and intimate nightmare.",
    icon: Flame,
  },
  {
    id: "storytelling",
    title: "Environmental Storytelling",
    description: "The village reveals its secrets through echoes, ruins, and fragments of memory scattered in shadow.",
    icon: BookOpen,
  },
  {
    id: "endings",
    title: "Multiple Endings",
    description: "Every decision leaves a scar. Survival is not guaranteed, and each ending feels earned.",
    icon: GitBranch,
  },
  {
    id: "audio",
    title: "Immersive 3D Audio",
    description: "Whispers, footsteps, and distant cracks are sculpted in space so the house feels alive around you.",
    icon: Headphones,
  },
  {
    id: "visuals",
    title: "Unreal Engine 5 Visuals",
    description: "Volumetric fog, cinematic lighting, and hyper-real textures turn every corridor into a living horror.",
    icon: MonitorPlay,
  },
];

// =============================================================================
// Components
// =============================================================================

export default function Features() {
  return (
    <section
      id="features"
      className="relative w-full section-padding bg-[#080808] overflow-hidden"
      aria-labelledby="features-heading"
    >
      {/* Background ambient glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] h-[500px] pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(ellipse at center, rgba(139,0,0,0.5) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      <div className="container-max relative z-10">
        
        {/* Section Header */}
        <motion.div
          variants={motionSafeVariants(staggerContainerVariants)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="flex flex-col items-center text-center mb-16 lg:mb-24"
        >
          <motion.div variants={fadeUpVariants} className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#8B0000]" />
            <span className="font-cinzel text-sm tracking-[0.3em] uppercase text-[#8B0000] font-bold">
              Survive The Night
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#8B0000]" />
          </motion.div>

          <motion.div variants={fadeUpVariants}>
            <GlowText as="h2" glow="sm" className="text-4xl md:text-5xl lg:text-6xl text-[#F5F5F5]">
              Key Features
            </GlowText>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={motionSafeVariants(staggerContainerVariants)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {FEATURES_DATA.map((feature, index) => (
            <motion.div key={feature.id} variants={fadeUpVariants}>
              <FeatureCard feature={feature} index={index} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

// =============================================================================
// Premium Feature Card
// =============================================================================

function FeatureCard({ feature, index }: { feature: (typeof FEATURES_DATA)[0]; index: number }) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -10, scale: 1.01, boxShadow: "0 28px 80px rgba(0, 0, 0, 0.8), 0 0 36px rgba(139, 0, 0, 0.2)" }}
      className="group relative h-full will-change-transform"
    >
      <motion.div
        animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.98, 1.01, 0.98] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[1.75rem] border border-[#8B0000]/25"
      />

      <div className="absolute inset-[1px] rounded-[1.65rem] bg-gradient-to-br from-white/[0.03] via-transparent to-[#8B0000]/10" />

      <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-white/[0.07] bg-[#0f0f0f]/92 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.68)] backdrop-blur-xl sm:p-10 transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:border-[#8B0000]/35 group-hover:bg-[#131313] group-hover:shadow-[0_28px_80px_rgba(0,0,0,0.8),0_0_32px_rgba(139,0,0,0.15)]">
        <div className="absolute left-8 top-8 h-16 w-16 rounded-full bg-[#8B0000]/20 blur-3xl transition-all duration-500 group-hover:scale-125 group-hover:bg-[#8B0000]/35" />

        <div className="relative mb-6 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <Icon size={22} strokeWidth={1.6} className="text-[#C7C7C7] transition-colors duration-500 group-hover:text-[#8B0000]" />
          </div>
          <span className="font-cinzel text-[11px] uppercase tracking-[0.35em] text-[#8B0000]/80">
            0{index + 1}
          </span>
        </div>

        <h3 className="mb-4 font-cinzel text-xl font-bold tracking-[0.08em] text-[#F5F5F5] sm:text-2xl">
          {feature.title}
        </h3>

        <p className="max-w-none font-inter text-[15px] leading-relaxed text-[#9A9A9A] sm:text-[16px]">
          {feature.description}
        </p>

        <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-[#8B0000]/70 to-transparent opacity-70" />
      </div>
    </motion.div>
  );
}
