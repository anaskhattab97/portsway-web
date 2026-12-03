"use client"

import { useEffect, useRef, useState } from "react"
import { useTranslations } from "next-intl"

/** Sample figures — replaced once Portsway confirms the real counts. */
const FIGURES = [
  { key: "years", value: 25, prefix: "" },
  { key: "clients", value: 1200, prefix: "+" },
  { key: "shipments", value: 18000, prefix: "+" },
  { key: "projects", value: 350, prefix: "+" },
  { key: "countries", value: 21, prefix: "" },
] as const

function Counter({ to, prefix }: { to: number; prefix: string }) {
  const ref = useRef<HTMLElement>(null)
  const [n, setN] = useState(to)

  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setN(0)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          io.disconnect()
          const t0 = performance.now()
          const tick = (now: number) => {
            const q = Math.min(1, (now - t0) / 1500)
            setN(Math.round(to * (1 - (1 - q) ** 3)))
            if (q < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [to])

  return (
    <b
      ref={ref}
      className="block whitespace-nowrap text-[clamp(38px,4vw,58px)] font-light leading-none tabular-nums"
    >
      {prefix}
      {n.toLocaleString("en-US")}
    </b>
  )
}

export default function Stats() {
  const t = useTranslations("stats")
  return (
    <section className="border-line border-y py-14 px-[max(5vw,16px)]">
      <div className="wrap grid grid-cols-5 gap-6 max-[900px]:grid-cols-3 max-[520px]:grid-cols-2">
        {FIGURES.map((f) => (
          <div key={f.key}>
            <Counter to={f.value} prefix={f.prefix} />
            <span className="text-[15px] text-mut">{t(f.key)}</span>
          </div>
        ))}
      </div>
      <p className="wrap mt-6 text-[13px] text-mut/70">{t("sample")}</p>
    </section>
  )
}
