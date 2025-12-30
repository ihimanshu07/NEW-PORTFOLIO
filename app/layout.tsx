import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { GrainOverlay } from "@/components/grain-overlay"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "Shawn | Portfolio",
  description: "Full-stack developer based in Goa, India.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans antialiased bg-background text-foreground selection:bg-primary/30 overflow-x-hidden`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          <GrainOverlay />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
