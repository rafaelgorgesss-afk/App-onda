"use client"

import { useRef, useState } from "react"
import Image from "next/image"

const slides = [
  {
    image: "/lookbook/beach.png",
    title: "Praia",
    caption: "Onde tudo começa. Areia, sal e liberdade.",
  },
  {
    image: "/lookbook/urban.png",
    title: "Urbano",
    caption: "A cultura do surf encontra a cidade.",
  },
  {
    image: "/lookbook/rocks.png",
    title: "Costão",
    caption: "Entre pedras e ondas, a essência da marca.",
  },
]

export function LookbookView() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  function onScroll() {
    if (!ref.current) return
    const idx = Math.round(ref.current.scrollLeft / ref.current.clientWidth)
    setActive(idx)
  }

  return (
    <div className="relative h-[calc(100vh-116px)] bg-black">
      <div
        ref={ref}
        onScroll={onScroll}
        className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide) => (
          <div
            key={slide.title}
            className="relative h-full w-full shrink-0 snap-center"
          >
            <Image
              src={slide.image || "/placeholder.svg"}
              alt={slide.title}
              fill
              sizes="480px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            <div className="absolute inset-x-0 bottom-16 px-6 text-white">
              <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/70">
                Lookbook Verão 25
              </p>
              <h2 className="mt-2 font-heading text-4xl">{slide.title}</h2>
              <p className="mt-2 max-w-xs text-sm text-white/80">
                {slide.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((s, i) => (
          <span
            key={s.title}
            className={`h-1 rounded-full transition-all ${
              active === i ? "w-8 bg-white" : "w-4 bg-white/40"
            }`}
          />
        ))}
      </div>

      <p className="pointer-events-none absolute right-5 top-5 text-[0.6rem] uppercase tracking-[0.3em] text-white/60">
        Deslize →
      </p>
    </div>
  )
}
