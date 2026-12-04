"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Truck, Ship, Globe, Route, Boxes, Weight, Snowflake } from "lucide-react"

const WA_NUMBER = "962799904095"

type Origin = "turkey" | "europe" | "gulf" | "sea"
type Cargo = "general" | "heavy" | "cold"

const ORIGIN_ICON = { turkey: Truck, europe: Globe, gulf: Route, sea: Ship }
const CARGO_ICON = { general: Boxes, heavy: Weight, cold: Snowflake }

/**
 * Transit days are only shown for the two lanes the company confirmed:
 * Türkiye → Jordan in 7 days, Europe → Jordan in 13. The Gulf lanes run on to
 * Syria, Türkiye or Europe, so their transit depends on the delivery point and
 * the crossings; sea freight varies by port pair. Both are left to the quote.
 */
const TRANSIT: Record<Origin, string | null> = {
  turkey: "7",
  europe: "13",
  gulf: null,
  sea: null,
}

function lane(origin: Origin, cargo: Cargo) {
  if (cargo === "heavy") return { mode: "roadHeavy", inc: ["permits", "tracking", "door"] as const }
  if (cargo === "cold") return { mode: "cold", inc: ["temp", "customs", "tracking"] as const }
  if (origin === "sea") return { mode: "sea", inc: ["port", "customs", "door"] as const }
  if (origin === "gulf") return { mode: "road", inc: ["transit", "customs", "tracking"] as const }
  return { mode: "road", inc: ["customs", "tracking", "door"] as const }
}

function Choice<T extends string>({
  value, current, onPick, label, sub, Icon,
}: {
  value: T
  current: T | null
  onPick: (v: T) => void
  label: string
  sub: string
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
}) {
  const on = current === value
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onPick(value)}
      className={`flex items-start gap-3.5 rounded-2xl border p-4 text-start transition ${
        on
          ? "border-amber bg-amber/10"
          : "border-line bg-white/[.03] hover:border-white/30 hover:bg-white/[.06]"
      }`}
    >
      <Icon className={`mt-0.5 size-6 shrink-0 ${on ? "stroke-amber" : "stroke-glow"}`} strokeWidth={1.7} />
      <span>
        <b className="block font-semibold">{label}</b>
        <span className="text-sm text-mut">{sub}</span>
      </span>
    </button>
  )
}

export default function Planner() {
  const t = useTranslations("planner")
  const [origin, setOrigin] = useState<Origin | null>(null)
  const [cargo, setCargo] = useState<Cargo | null>(null)

  const ready = origin && cargo
  const picked = ready ? lane(origin, cargo) : null
  const days = origin ? TRANSIT[origin] : null

  const waHref = () => {
    if (!ready) return "#"
    const lines = [
      t("wa.line1"),
      `${t("wa.from")}: ${t(`origins.${origin}`)}`,
      `${t("wa.cargo")}: ${t(`cargo.${cargo}`)}`,
      days ? `${t("wa.transit")}: ${days} ${t("days")}` : "",
    ].filter(Boolean)
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`
  }

  return (
    <section id="planner" className="band relative z-[2] bg-night pt-0">
      <div className="wrap rounded-[28px] border border-line bg-[linear-gradient(160deg,rgba(10,58,140,.5),rgba(4,25,63,.5))] p-[clamp(24px,4vw,56px)]">
        <p className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[#ffcf96]">
          <i className="size-2 rounded-full bg-amber shadow-[0_0_0_6px_rgb(241_143_25/.22)]" />
          {t("eyebrow")}
        </p>
        <h2 className="mt-4 text-[clamp(30px,3.6vw,48px)]">
          {t("title")}
          <b className="font-bold">{t("titleBold")}</b>
        </h2>
        <p className="lead">{t("lead")}</p>

        <div className="mt-9 grid gap-7">
          <div>
            <h3 className="mb-3.5 text-base font-semibold text-mut">{t("q1")}</h3>
            <div className="grid grid-cols-4 gap-3 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
              {(["turkey", "europe", "gulf", "sea"] as const).map((k) => (
                <Choice key={k} value={k} current={origin} onPick={setOrigin}
                  label={t(`origins.${k}`)} sub={t(`originsSub.${k}`)} Icon={ORIGIN_ICON[k]} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3.5 text-base font-semibold text-mut">{t("q2")}</h3>
            <div className="grid grid-cols-3 gap-3 max-[700px]:grid-cols-1">
              {(["general", "heavy", "cold"] as const).map((k) => (
                <Choice key={k} value={k} current={cargo} onPick={setCargo}
                  label={t(`cargo.${k}`)} sub={t(`cargoSub.${k}`)} Icon={CARGO_ICON[k]} />
              ))}
            </div>
          </div>
        </div>

        {ready && picked && (
          <div className="mt-9 rounded-3xl border border-amber/40 bg-night/60 p-[clamp(20px,3vw,36px)]">
            <p className="text-sm font-semibold text-[#ffcf96]">{t("resultTitle")}</p>

            <div className="mt-5 flex flex-wrap items-end gap-x-12 gap-y-6">
              {days && (
                <div>
                  <b className="block text-[clamp(44px,6vw,72px)] font-light leading-none tabular-nums">
                    {days}
                    <span className="ms-2 text-[.32em] text-amber">{t("days")}</span>
                  </b>
                  <span className="text-sm text-mut">{t("transit")}</span>
                </div>
              )}
              <div>
                <b className="block text-xl font-semibold">{t(`modes.${picked.mode}`)}</b>
                <span className="text-sm text-mut">{t("mode")}</span>
              </div>
              <div>
                <b className="block text-xl font-semibold">
                  {picked.inc.map((i) => t(`inc.${i}`)).join(" · ")}
                </b>
                <span className="text-sm text-mut">{t("includes")}</span>
              </div>
            </div>

            <p className="mt-6 max-w-[62ch] text-sm text-mut">{t("note")}</p>

            <a className="btn btn-p mt-7" href={waHref()} target="_blank" rel="noopener">
              <span>{t("cta")}</span>
              <span className="arr">→</span>
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
