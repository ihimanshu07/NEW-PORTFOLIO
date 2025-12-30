"use client"

import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const TECH_STACK = {
  frontend: ["React", "Next.js", "Shadcn", "SCSS", "Tailwindcss", "Framer-Motion", "Recoil", "Tanstack Query"],
  backend: ["Nodejs", "Honojs", "Expressjs", "NPM"],
}

export function TechSidebar() {
  const { theme, setTheme } = useTheme()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <div className="w-full lg:w-[300px] lg:absolute lg:left-0 lg:top-0 h-fit overflow-y-auto no-scrollbar z-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-slate-200/60 dark:border-white/10 bg-white/70 dark:bg-card/80 backdrop-blur-2xl p-6 flex flex-col gap-6 shadow-xl shadow-slate-300/40 dark:shadow-none"
      >
        <div className="flex justify-between items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl font-extrabold tracking-tighter leading-[0.9] flex flex-col gap-0.5 text-slate-900 dark:text-white"
          >
            <span className="text-2xl opacity-50 font-mono mb-1">{`{ }`}</span>
            <span>TECH</span>
            <span>STACK</span>
          </motion.div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full w-9 h-9 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-slate-700" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-slate-200" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-5">
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider opacity-50 mb-2.5 text-slate-700 dark:text-slate-300">
              Frontend:
            </h3>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.frontend.map((item) => (
                <motion.span
                  key={item}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.05)" }}
                  className="px-3 py-1.5 rounded-lg text-[11px] font-semibold border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-background/40 hover:bg-slate-100 dark:hover:bg-background text-slate-800 dark:text-white transition-colors cursor-default"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider opacity-50 mb-2.5 text-slate-700 dark:text-slate-300">
              Backend:
            </h3>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.backend.map((item) => (
                <motion.span
                  key={item}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.05)" }}
                  className="px-3 py-1.5 rounded-lg text-[11px] font-semibold border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-background/40 hover:bg-slate-100 dark:hover:bg-background text-slate-800 dark:text-white transition-colors cursor-default"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
