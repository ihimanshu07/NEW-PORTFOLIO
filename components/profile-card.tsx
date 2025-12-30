"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function ProfileCard() {
  const [time, setTime] = useState("")
  const [isFrontend, setIsFrontend] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      setTime(
        now.toLocaleString("en-US", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }),
      )
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative flex flex-col h-full gap-3 max-w-[460px] mx-auto overflow-hidden group">
      {/* Enhanced radial gradient with vignette effect */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.08)_0%,transparent_60%)] dark:bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.03)_0%,transparent_60%)]" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.02)_100%)] dark:bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.3)_100%)]" />

      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="flex flex-col gap-1 relative z-10">
        <h2 className="text-3xl font-black tracking-tighter leading-none">Gaurav Singh.</h2>
        <p className="text-sm opacity-50 font-mono tracking-tighter">@ihimanshu07</p>
      </div>

      <div className="mt-4 relative z-10">
        <h3 className="text-xl font-bold tracking-tight mb-2 leading-tight">
          I build{" "}
          <button onClick={() => setIsFrontend(!isFrontend)} className="inline-block relative cursor-pointer group">
            <AnimatePresence mode="wait">
              <motion.span
                key={isFrontend ? "frontend" : "webapp"}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="underline decoration-2 underline-offset-4 group-hover:text-primary transition-colors inline-block"
              >
                {isFrontend ? "Frontend" : "Web App"}
              </motion.span>
            </AnimatePresence>
          </button>
          .
        </h3>
        <p className="text-muted-foreground/90 text-sm leading-relaxed max-w-[400px]">
          Hello, I&apos;m Gaurav — a Computer Science undergraduate (2026) passionate about full-stack development,
          scalable systems, and clean UI/UX.
        </p>
      </div>

      <div className="mt-auto flex justify-between items-end pt-4 font-mono relative z-10">
        <div className="flex flex-col gap-1">
          <p className="text-[10px] opacity-40 uppercase tracking-widest leading-none mb-1">
            &quot;How do i center a div again??&quot;
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-bold opacity-70 tracking-tight">Available for work</span>
          </div>
        </div>
        <div className="text-[10px] opacity-30 tabular-nums">{time}</div>
      </div>
    </div>
  )
}
