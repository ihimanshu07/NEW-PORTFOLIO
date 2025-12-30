"use client"

import { Github, Linkedin, Mail, Hash } from "lucide-react"
import { motion } from "framer-motion"

const LINKS = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/ihimanshu07",
    ariaLabel: "Visit GitHub profile",
  },
  {
    icon: Mail,
    label: "Gmail",
    href: "mailto:himanshu8115832782@gmail.com",
    ariaLabel: "Send email",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gauravsingh31",
    ariaLabel: "Visit LinkedIn profile",
  },
  {
    icon: Hash,
    label: "Threads",
    href: "https://www.threads.com/@himanshusingx",
    ariaLabel: "Visit Threads profile",
  },
]

export function LinksCard() {
  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="text-3xl font-bold tracking-tighter leading-none mb-0.5">
        LIN
        <br />
        KS.
      </h3>
      <div className="grid grid-cols-2 gap-1.5">
        {LINKS.map((link) => {
          const Icon = link.icon
          return (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 500, damping: 25, duration: 0.15 }}
              className="flex items-center justify-center aspect-square p-1.5 rounded-md border border-border/60 dark:border-border/40 bg-white/95 dark:bg-card/95 hover:bg-white dark:hover:bg-card/100 hover:border-border dark:hover:border-border/60 hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_2px_8px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.05)] transition-all duration-150 group text-foreground/80 dark:text-foreground/70 hover:text-foreground dark:hover:text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 dark:focus:ring-foreground/30 focus:ring-offset-2 dark:focus:ring-offset-background"
            >
              <Icon className="w-[18px] h-[18px] transition-all duration-150" strokeWidth={1.5} />
            </motion.a>
          )
        })}
      </div>
    </div>
  )
}
