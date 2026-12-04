import { useTranslations } from "next-intl"
import { Truck, Ship, Plane, FileCheck, Snowflake, Zap, Route } from "lucide-react"

const ICONS = { heavy: Truck, gulf: Route, sea: Ship, air: Plane, customs: FileCheck, cold: Snowflake, express: Zap }
type Key = keyof typeof ICONS

export default function Services() {
  const t = useTranslations("services")
  const cards: { key: Key; wide?: boolean }[] = [
    { key: "heavy", wide: true },
    { key: "gulf" },
    { key: "sea" },
    { key: "air" },
    { key: "customs" },
    { key: "cold" },
    { key: "express" },
  ]

  return (
    <section id="services" className="band relative z-[2] bg-night">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-[clamp(32px,4.2vw,56px)]">
              {t("title")}
              <b className="font-bold">{t("titleBold")}</b>
            </h2>
            <p className="lead">{t("lead")}</p>
          </div>
        </div>

        <div className="mt-11 grid auto-rows-[minmax(190px,auto)] grid-cols-4 gap-3.5 max-[960px]:grid-cols-2 max-[560px]:grid-cols-1">
          <article className="col-span-2 row-span-2 flex flex-col justify-end gap-2.5 rounded-[22px] bg-[linear-gradient(150deg,#0a3a8c,#041a44)] p-7 max-[560px]:col-span-1 max-[560px]:row-span-1 max-[560px]:min-h-80">
            <span className="mb-auto self-start rounded-full bg-amber px-3 py-1 text-[13px] font-semibold text-[#04122e]">
              {t("leadTag")}
            </span>
            <h3 className="text-[clamp(28px,2.8vw,38px)] font-light leading-[1.2]">{t("lanes")}</h3>
            <p className="text-[#c4d4ee]">{t("lanesBody")}</p>
          </article>

          {cards.map(({ key, wide }) => {
            const Icon = ICONS[key]
            return (
              <article
                key={key}
                className={`border-line flex flex-col gap-2.5 rounded-[22px] border bg-white/[.04] p-6 transition hover:border-amber/60 hover:bg-white/[.06] ${
                  wide ? "col-span-2 max-[560px]:col-span-1" : ""
                }`}
              >
                <Icon className="mb-auto size-9 stroke-glow" strokeWidth={1.6} />
                <h3 className="text-xl font-semibold">{t(key)}</h3>
                <p className="text-mut">{t(`${key}Body`)}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
