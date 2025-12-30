"use client"

import { motion } from "framer-motion"

interface ProjectCardProps {
  onOpenShowcase: () => void
}

export function ProjectCard({ onOpenShowcase }: ProjectCardProps) {
  return (
    <motion.button
      onTap={onOpenShowcase}
      whileHover={{
        rotate: -1.5,
        scale: 1.01,
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 20,
        },
      }}
      className="relative h-full w-full min-h-[240px] rounded-2xl bg-gradient-to-br from-[#9333ea] via-[#c026d3] to-[#db2777] flex flex-col justify-center p-8 group overflow-hidden cursor-pointer"
    >
      <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/50 rounded-full group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/40 rounded-full group-hover:scale-105 transition-transform duration-700 delay-75" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-white/30 rounded-full group-hover:scale-105 transition-transform duration-700 delay-150" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] border border-white/20 rounded-full group-hover:scale-105 transition-transform duration-700 delay-200" />
      </div>

      <motion.div
        className="absolute inset-0 rounded-2xl border-2 border-white/30 pointer-events-none"
        initial={{ scale: 1, opacity: 0 }}
        whileHover={{ scale: 1.05, opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      <div className="absolute inset-0 grain-noise opacity-20 pointer-events-none mix-blend-overlay" />

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15)_0%,transparent_70%)]" />

      <div className="relative z-10 flex flex-col gap-1 transition-transform duration-500">
        <div className="w-14 h-14 rounded-full border-2 border-white/50 flex items-center justify-center mb-3 bg-white/10 backdrop-blur-sm shadow-lg">
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-white stroke-2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <h2 className="text-5xl font-black tracking-tighter italic leading-none text-white drop-shadow-lg">PROJECTS</h2>
        <p className="text-sm text-white/70 mt-1 font-medium">Click to explore</p>
      </div>

      <div
        className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col text-base font-bold opacity-40 gap-2 text-white"
        style={{ writingMode: "vertical-rl" }}
      >
        <span>工</span>
        <span>芸</span>
      </div>
    </motion.button>
  )
}
