"use client"

import { useEffect, useState } from "react"
import { asset } from "@/lib/asset"

/**
 * Cinematic backdrop behind the particle story. Each clip is atmosphere, not
 * a claim about Portsway's own fleet — the real equipment photos live in the
 * gallery section.
 */
const CLIPS = [
  { src: asset("/v/hero.mp4"), poster: asset("/v/hero.jpg"), steps: [0, 1, 2, 3] },
  { src: asset("/v/port.mp4"), poster: asset("/v/port.jpg"), steps: [4] },
  { src: asset("/v/air.mp4"), poster: asset("/v/air.jpg"), steps: [5] },
  { src: asset("/v/heavy.mp4"), poster: asset("/v/heavy.jpg"), steps: [6, 7] },
]

export default function Backdrop({ step }: { step: number }) {
  const [still, setStill] = useState(false)

  useEffect(() => {
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ background: "radial-gradient(90% 70% at 30% 45%, #08275f 0%, #020d22 65%)" }}
    >
      {CLIPS.map((clip) => {
        const on = clip.steps.includes(step)
        return still ? (
          <img
            key={clip.src}
            src={clip.poster}
            alt=""
            className="absolute inset-0 size-full object-cover transition-opacity duration-1000"
            style={{ opacity: on ? 0.4 : 0 }}
          />
        ) : (
          <video
            key={clip.src}
            src={clip.src}
            poster={clip.poster}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            className="absolute inset-0 size-full object-cover transition-opacity duration-1000"
            style={{ opacity: on ? 0.42 : 0 }}
          />
        )
      })}

      {/* Keeps the copy legible over any frame of the footage. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,13,34,.92)_0%,rgba(2,13,34,.55)_45%,rgba(2,13,34,.25)_100%)] ltr:bg-[linear-gradient(90deg,rgba(2,13,34,.92)_0%,rgba(2,13,34,.55)_45%,rgba(2,13,34,.25)_100%)] rtl:bg-[linear-gradient(270deg,rgba(2,13,34,.92)_0%,rgba(2,13,34,.55)_45%,rgba(2,13,34,.25)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(transparent,#020d22)]" />
    </div>
  )
}
