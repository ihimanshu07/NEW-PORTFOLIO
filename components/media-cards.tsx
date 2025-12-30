import Image from "next/image"

export function NarutoCard() {
  return (
    <div className="flex flex-col gap-3 w-full">
      <p className="text-sm font-semibold tracking-tight px-1">&ldquo;I&apos;m gonna be Hokage one day.&rdquo;</p>
      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-sm border border-black/5 dark:border-white/5">
        <Image src="/naruto-smile-gif.jpg" alt="Naruto smiling" fill className="object-cover" />
      </div>
    </div>
  )
}

// Added Steam Profile Card component
export function SteamCard() {
  return (
    <a
      href="https://steamcommunity.com/profiles/76561199835325162/"
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center justify-center h-full gap-4 bg-[#1b2838] hover:bg-[#2a475e] transition-all duration-300 rounded-xl p-8 group hover:shadow-[0_0_30px_rgba(102,192,244,0.3)] hover:-translate-y-1"
    >
      <div className="w-16 h-16 rounded-lg bg-[#171a21] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor">
          <path
            d="M11.98 0C5.35 0 0 5.35 0 11.98c0 5.36 3.53 9.91 8.44 11.49l2.93-4.3c-1.53-.28-2.72-1.53-2.72-3.12 0-.63.19-1.21.51-1.7l4.68 1.93c.63 2.25 2.65 3.9 5.09 3.9 2.93 0 5.32-2.39 5.32-5.32 0-2.93-2.39-5.32-5.32-5.32-.12 0-.23 0-.35.01L15.5 5.49c-.09-.04-.19-.06-.28-.09V5.4c0-2.26-1.84-4.1-4.1-4.1s-4.1 1.84-4.1 4.1c0 .51.09 1 .26 1.44l-4.23 1.75C1.63 7.21 0 9.42 0 11.98c0 1.98.65 3.81 1.74 5.29l4.34-1.8c.49 1.74 2.05 3.02 3.92 3.02 2.26 0 4.1-1.84 4.1-4.1 0-.07 0-.14-.01-.21l4.03-2.88c.16-.12.27-.3.3-.51.03-.21-.02-.42-.14-.58-.12-.16-.3-.27-.51-.3-.21-.03-.42.02-.58.14l-3.84 2.74c-.65-.95-1.74-1.58-2.98-1.58-1.98 0-3.59 1.61-3.59 3.59 0 .28.03.56.09.83L3.21 15.7c-.42-.95-.65-2-.65-3.11 0-4.3 3.5-7.8 7.8-7.8 4.3 0 7.8 3.5 7.8 7.8 0 4.3-3.5 7.8-7.8 7.8-.28 0-.56-.02-.83-.05l-1.79 2.62c.86.09 1.74.14 2.62.14C18.63 23.96 24 18.63 24 11.98 24 5.35 18.65 0 11.98 0z"
            className="text-[#66c0f4]"
          />
        </svg>
      </div>
      <div className="text-center">
        <p className="text-lg font-bold text-white mb-1">Gaming Profile</p>
        <p className="text-sm text-[#66c0f4] font-semibold">Steam</p>
      </div>
    </a>
  )
}
