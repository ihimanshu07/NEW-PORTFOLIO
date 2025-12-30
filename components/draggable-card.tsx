"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface DraggableCardProps {
  children: ReactNode
  className?: string
  isFeatured?: boolean
  isHero?: boolean
  disableHover?: boolean
}

export function DraggableCard({ children, className, isFeatured, isHero, disableHover }: DraggableCardProps) {
  const baseZ = isHero ? 30 : isFeatured ? 20 : 10
  const [zIndex, setZIndex] = useState(baseZ)
  const [isDragging, setIsDragging] = useState(false)

  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragElastic={0.15}
      dragMomentum={false}
      dragTransition={{
        type: "spring",
        stiffness: 400,
        damping: 30,
        mass: 0.5,
      }}
      onDragStart={() => {
        setIsDragging(true)
        setZIndex(50)
      }}
      onDragEnd={() => {
        setIsDragging(false)
        setTimeout(() => setZIndex(baseZ), 200)
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: isDragging ? 1.03 : 1,
      }}
      whileHover={
        disableHover
          ? undefined
          : {
              scale: 1.015,
              transition: {
                type: "spring",
                stiffness: 400,
                damping: 25,
                mass: 0.5,
              },
            }
      }
      transition={{
        duration: 0.4,
        ease: [0.23, 1, 0.32, 1],
      }}
      className={cn(
        "glass-card relative rounded-2xl p-5 shadow-sm cursor-grab active:cursor-grabbing overflow-hidden",
        "transition-all duration-300 ease-out",
        "hover:shadow-[0_8px_24px_rgba(0,0,0,0.12),0_0_1px_rgba(255,255,255,0.5)_inset] hover:border-foreground/30",
        "dark:hover:shadow-[0_8px_24px_rgba(255,255,255,0.08),0_0_1px_rgba(255,255,255,0.2)_inset] dark:hover:border-foreground/40",
        isDragging && "shadow-[0_16px_40px_rgba(0,0,0,0.15)] dark:shadow-[0_16px_40px_rgba(255,255,255,0.12)]",
        className,
      )}
      style={{ zIndex }}
    >
      {children}
    </motion.div>
  )
}
