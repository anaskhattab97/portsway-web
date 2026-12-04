import { useTranslations } from "next-intl"
import { asset } from "@/lib/asset"
import { SOCIAL } from "@/lib/social"

const FACEBOOK = SOCIAL.facebook
const SHOTS = Array.from({ length: 18 }, (_, i) =>
  asset(`/g/${String(i + 1).padStart(2, "0")}.webp`),
)

export default function Gallery() {
  const t = useTranslations("work")
  return (
    <section id="work" className="band relative z-[2] bg-night">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-[clamp(32px,4.2vw,56px)]">
              {t("title")}
              <b className="font-bold">{t("titleBold")}</b>
            </h2>
            <p className="lead">{t("lead")}</p>
          </div>
          <a className="btn btn-s" href={FACEBOOK}>
            {t("cta")}
          </a>
        </div>

        <div className="mt-10 grid grid-cols-6 gap-2.5 max-[860px]:grid-cols-4 max-[520px]:grid-cols-3">
          {SHOTS.map((src, i) => (
            <figure
              key={src}
              className={`m-0 aspect-square overflow-hidden rounded-2xl bg-deep ${
                i === 0 || i === 8 ? "col-span-2 row-span-2 max-[520px]:col-span-1 max-[520px]:row-span-1" : ""
              }`}
            >
              <img
                src={src}
                alt=""
                width={360}
                height={360}
                loading={i < 4 ? "eager" : "lazy"}
                className="size-full object-cover saturate-[.9] transition duration-500 hover:scale-105 hover:saturate-100"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
