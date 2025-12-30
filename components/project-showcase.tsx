"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react"
import { useRef } from "react"
import { Button } from "./ui/button"

const PROJECTS = [
  {
    id: 1,
    title: "KAKA SHOP MANAGER",
    tech: ["Next.js", "Prisma ORM", "PostgreSQL", "OAuth", "JWT", "Tailwind CSS"],
    description:
      "A full-stack shop management system with secure OAuth authentication, JWT-based sessions, and scalable inventory APIs.",
    isHighlight: true,
    gradient: "from-purple-600 to-pink-600",
    link: "https://kaka-shop.vercel.app/",
  },
  {
    id: 2,
    title: "Movie Finder",
    tech: ["React.js", "Next.js", "TMDB API"],
    description:
      "Movie discovery platform with search, filters, favourites, debounced search, lazy loading, and mobile-first design.",
    isHighlight: false,
    gradient: "from-blue-600 to-cyan-600",
    link: "https://movie-finder-two-kappa.vercel.app/",
  },
  {
    id: 3,
    title: "Task Manager",
    tech: ["Zoho Catalyst", "React.js"],
    description: "Serverless task management system with authentication, REST APIs, filters, and real-time updates.",
    isHighlight: false,
    gradient: "from-orange-600 to-red-600",
    link: "https://zohoassignement-60051334413.catalystserverless.in/app/index.html",
  },
]

interface ProjectShowcaseProps {
  isOpen: boolean
  onClose: () => void
}

export function ProjectShowcase({ isOpen, onClose }: ProjectShowcaseProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return
    const scrollAmount = 400
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl"
          >
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 text-white hover:bg-white/10 rounded-full z-10"
            >
              <X className="w-6 h-6" />
            </Button>

            <div className="relative">
              <Button
                onClick={() => scroll("left")}
                variant="ghost"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 text-white hover:bg-white/10 rounded-full hidden md:flex"
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>

              <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide py-4 px-2"
                style={{ scrollSnapType: "x mandatory" }}
              >
                {PROJECTS.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex-shrink-0 w-full md:w-[380px] snap-center"
                  >
                    <div
                      className={`relative h-full bg-gradient-to-br ${project.gradient} rounded-2xl p-6 text-white shadow-2xl overflow-hidden`}
                    >
                      {project.isHighlight && (
                        <div className="absolute top-3 right-3 bg-yellow-400 text-black text-xs font-bold px-2.5 py-1 rounded-full">
                          HIGHLIGHT
                        </div>
                      )}

                      <div className="absolute inset-0 grain-noise opacity-10 pointer-events-none mix-blend-overlay" />

                      <div className="relative z-10 flex flex-col h-full gap-3">
                        <div className="flex items-start justify-between">
                          <div className="w-10 h-10 rounded-full border-2 border-white/50 flex items-center justify-center bg-white/10 backdrop-blur-sm">
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-white stroke-2">
                              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                            </svg>
                          </div>
                        </div>

                        <h3 className="text-2xl font-black tracking-tight">{project.title}</h3>

                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <p className="text-sm text-white/90 leading-relaxed flex-grow">{project.description}</p>

                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all w-fit"
                        >
                          View Project <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button
                onClick={() => scroll("right")}
                variant="ghost"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 text-white hover:bg-white/10 rounded-full hidden md:flex"
              >
                <ChevronRight className="w-8 h-8" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
