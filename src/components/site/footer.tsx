import { useTranslations } from "next-intl"
import { asset } from "@/lib/asset"
import { SOCIAL } from "@/lib/social"

const WA = "https://wa.me/962799904095"

export default function SiteFooter() {
  const t = useTranslations()
  const f = useTranslations("footer")

  return (
    <footer className="border-line relative z-[2] border-t bg-night px-[max(5vw,16px)] pb-7 pt-16 text-[15px] text-[#8ea3c4]">
      <div className="wrap grid grid-cols-[2fr_1fr_1fr_1fr] gap-8 max-[860px]:grid-cols-2 max-[480px]:grid-cols-1">
        <div>
          <a href="#hero" className="flex items-center gap-2.5">
            <img src={asset("/anchor.png")} alt="" width={154} height={200} className="h-11 w-auto" />
            <span className="whitespace-nowrap text-[20px] font-bold text-white" dir="ltr">
              PORTS <b className="text-amber">WAY</b>
            </span>
          </a>
          <p className="mt-3.5 max-w-[40ch]">{f("about")}</p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">{f("services")}</h4>
          <ul className="grid list-none gap-2 p-0">
            <li><a href="#road" className="no-underline hover:text-amber">{t("services.lanes")}</a></li>
            <li><a href="#gulf" className="no-underline hover:text-amber">{t("services.gulf")}</a></li>
            <li><a href="#heavy" className="no-underline hover:text-amber">{t("services.heavy")}</a></li>
            <li><a href="#services" className="no-underline hover:text-amber">{t("services.sea")}</a></li>
            <li><a href="#services" className="no-underline hover:text-amber">{t("services.customs")}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">{f("company")}</h4>
          <ul className="grid list-none gap-2 p-0">
            <li><a href="#work" className="no-underline hover:text-amber">{t("nav.work")}</a></li>
            <li><a href="#quote" className="no-underline hover:text-amber">{t("nav.quote")}</a></li>
            <li><a href={WA} className="no-underline hover:text-amber">{t("nav.whatsapp")}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">{f("follow")}</h4>
          <ul className="grid list-none gap-2 p-0">
            <li><a href={SOCIAL.facebook} className="no-underline hover:text-amber">{f("facebook")}</a></li>
            <li><a href={SOCIAL.instagram} className="no-underline hover:text-amber">{f("instagram")}</a></li>
            <li><a href={SOCIAL.linkedin} className="no-underline hover:text-amber">{f("linkedin")}</a></li>
            <li dir="ltr" className="text-start">info@portsway.net</li>
          </ul>
        </div>
      </div>

      <div className="border-line wrap mt-11 flex flex-wrap justify-between gap-3 border-t pt-5">
        <span>© 2027 Portsway</span>
        <span>{f("member")}</span>
      </div>
    </footer>
  )
}
