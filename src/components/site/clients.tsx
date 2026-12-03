import { useTranslations } from "next-intl"

const CLIENTS = [
  "Manaseer Group", "Petrojet", "Durra", "JEPCO", "Jordan Bromine",
  "NOSCO", "Maersk", "COSCO Shipping", "CMA CGM", "Orient Heavy Haulage",
]

export default function Clients() {
  const t = useTranslations("clients")
  return (
    <section className="border-line relative z-[2] overflow-hidden border-y bg-night py-8">
      <p className="mb-4 text-center text-sm text-mut">{t("title")}</p>
      <div className="group flex w-max gap-[72px] motion-safe:animate-[marquee_42s_linear_infinite] hover:[animation-play-state:paused]" dir="ltr">
        {[...CLIENTS, ...CLIENTS].map((name, i) => (
          <span key={`${name}-${i}`} className="whitespace-nowrap text-[22px] font-semibold text-[#7f93b4]">
            {name}
          </span>
        ))}
      </div>
    </section>
  )
}
