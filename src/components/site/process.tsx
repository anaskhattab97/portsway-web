import { useTranslations } from "next-intl"

export default function Process() {
  const t = useTranslations("process")
  const steps = ["s1", "s2", "s3", "s4"] as const

  return (
    <section className="band relative z-[2] bg-night pt-0">
      <div className="wrap">
        <h2 className="text-[clamp(32px,4.2vw,56px)]">
          {t("title")}
          <b className="font-bold">{t("titleBold")}</b>
        </h2>
        <ol className="relative mt-12 grid list-none grid-cols-4 gap-6 p-0 max-[860px]:grid-cols-2 max-[480px]:grid-cols-1">
          <span
            aria-hidden
            className="absolute inset-x-7 top-7 h-px bg-[repeating-linear-gradient(90deg,var(--color-amber)_0_8px,transparent_8px_16px)] max-[860px]:hidden"
          />
          {steps.map((s, i) => (
            <li key={s} className="relative">
              <span className="relative grid size-14 place-items-center rounded-full border border-amber bg-deep text-xl font-semibold">
                {i + 1}
              </span>
              <h3 className="mt-4.5 text-xl font-semibold">{t(s)}</h3>
              <p className="mt-1.5 text-mut">{t(`${s}body`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
