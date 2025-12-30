"use client"

import type React from "react"

import { TechSidebar } from "@/components/tech-sidebar"
import { DraggableCard } from "@/components/draggable-card"
import { ProfileCard } from "@/components/profile-card"
import { LinksCard } from "@/components/links-card"
import { ProjectCard } from "@/components/project-card"
import { NarutoCard, SteamCard } from "@/components/media-cards"
import { ProjectShowcase } from "@/components/project-showcase"
import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import SocialsMenu from "@/components/social"

const SCENERIES = [
  {
    bg: "radial-gradient(ellipse at top, #bae6fd 0%, #e0f2fe 35%, #f0f9ff 100%)",
    name: "Blue Skies",
  },
  {
    bg: "radial-gradient(ellipse at top, #dcfce7 0%, #f0fdf4 35%, #fffaf0 100%)",
    name: "Mint Garden",
  },
  {
    bg: "radial-gradient(ellipse at top, #fef3c7 0%, #fffbeb 35%, #fffaf0 100%)",
    name: "Warm Sunset",
  },
  {
    bg: "radial-gradient(ellipse at top, #fae8ff 0%, #fdf4ff 35%, #fffbff 100%)",
    name: "Lavender Mist",
  },
  {
    bg: "radial-gradient(ellipse at top, #fee2e2 0%, #fef2f2 35%, #fffafa 100%)",
    name: "Rose Quartz",
  },
]

export default function Home() {
  const [isProjectShowcaseOpen, setIsProjectShowcaseOpen] = useState(false)
  const [sceneryIndex, setSceneryIndex] = useState(0)
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleBackgroundClick = (e: React.MouseEvent) => {
    // Only change scenery if clicking the main background (not a card)
    if (e.target === e.currentTarget) {
      setSceneryIndex((prev) => (prev + 1) % SCENERIES.length)
    }
  }

  if (!mounted) return null

  const currentBg = resolvedTheme === "dark" ? "#0b0b0b" : SCENERIES[sceneryIndex].bg

  return (
    <main
      onClick={handleBackgroundClick}
      className="min-h-screen p-4 md:p-6 lg:pb-12 transition-[background] duration-1000 ease-in-out cursor-pointer relative overflow-hidden"
      style={{ background: currentBg, backgroundAttachment: "fixed" }}
    >
      {resolvedTheme !== "dark" && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
          <div className="absolute top-[10%] left-[15%] w-64 h-64 bg-white/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-[40%] right-[10%] w-96 h-96 bg-white/20 rounded-full blur-3xl animate-bounce duration-[10s]" />
          <div className="absolute bottom-[20%] left-[30%] w-80 h-80 bg-white/25 rounded-full blur-3xl animate-pulse delay-700" />
        </div>
      )}

      <div className="max-w-[1400px] mx-auto relative pointer-events-none z-10">
        <div className="pointer-events-auto">
          <TechSidebar />
        </div>

        <div className="lg:pl-[320px] pointer-events-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-3 gap-y-3 max-w-[1200px] mx-auto">
            {/* Row 1 */}
            <DraggableCard className="lg:col-span-7 h-fit" isHero>
              <ProfileCard />
            </DraggableCard>

            <DraggableCard className="lg:col-span-5 flex flex-col justify-center" isFeatured>
              <SocialsMenu />
            </DraggableCard>

            <DraggableCard className="lg:col-span-8 p-0" isHero>
              <ProjectCard onOpenShowcase={() => setIsProjectShowcaseOpen(true)} />
            </DraggableCard>

            <DraggableCard className="lg:col-span-4 flex items-center justify-center">
              <NarutoCard />
            </DraggableCard>

            <DraggableCard className="lg:col-span-4 p-0 border-none shadow-none bg-transparent" disableHover>
              <SteamCard />
            </DraggableCard>

            <div className="lg:col-span-8 h-2 md:h-4" />
          </div>

          <footer className="mt-4 mb-3 text-center text-xs opacity-30 font-mono">
            © 2025 Gaurav Singh • Built with Next.js & Framer Motion
          </footer>
        </div>
      </div>

      <ProjectShowcase isOpen={isProjectShowcaseOpen} onClose={() => setIsProjectShowcaseOpen(false)} />
    </main>
  )
}
