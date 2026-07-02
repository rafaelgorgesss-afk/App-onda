"use client"

import { useEffect, useState } from "react"
import { Logo } from "./logo"

export function Splash() {
  const [visible, setVisible] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("pw-splash")) {
      setVisible(false)
      return
    }
    const fade = setTimeout(() => setFadeOut(true), 2200)
    const hide = setTimeout(() => {
      setVisible(false)
      sessionStorage.setItem("pw-splash", "1")
    }, 2900)
    return () => {
      clearTimeout(fade)
      clearTimeout(hide)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white transition-opacity duration-700 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="animate-[pwfade_1.2s_ease-out]">
        <Logo size="lg" />
      </div>
      <p className="mt-8 text-[0.7rem] uppercase tracking-[0.4em] text-white/60 animate-[pwfade_1.6s_ease-out]">
        Ride The Wave. Live The Culture.
      </p>
      <style>{`
        @keyframes pwfade {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
