import { useTranslations } from "next-intl"
import QuoteForm from "./quote-form"

const PHONES = [
  ["sales", "+962 79 990 4095"],
  ["ops", "+962 79 990 4094"],
  ["mgmt", "+962 79 671 9967"],
] as const

export default function Contact() {
  const t = useTranslations()
  const c = useTranslations("contact")

  return (
    <section id="quote" className="band relative z-[2] bg-night">
      <div className="wrap grid grid-cols-[7fr_5fr] items-start gap-[clamp(28px,4vw,56px)] max-[900px]:grid-cols-1">
        <div>
          <h2 className="text-[clamp(32px,4.2vw,56px)]">
            {t("quote.title")}
            <b className="font-bold">{t("quote.titleBold")}</b>
          </h2>
          <p className="lead">{t("quote.lead")}</p>
          <QuoteForm />
        </div>

        <aside className="grid gap-5 rounded-3xl bg-[linear-gradient(160deg,#0a3a8c,#041a44)] p-8">
          {PHONES.map(([key, value]) => (
            <div key={key}>
              <b className="block text-sm font-medium text-[#ffcf96]">{c(key)}</b>
              <a href={`tel:${value.replace(/\s/g, "")}`} className="block whitespace-nowrap text-[19px] font-medium" dir="ltr">
                {value}
              </a>
            </div>
          ))}
          <div>
            <b className="block text-sm font-medium text-[#ffcf96]">{c("email")}</b>
            <a href="mailto:sales@portsway.net" className="block" dir="ltr">sales@portsway.net</a>
          </div>
          <div>
            <b className="block text-sm font-medium text-[#ffcf96]">{c("address")}</b>
            <p className="text-[#e4ecf8]">{c("addressValue")}</p>
          </div>
          <div>
            <b className="block text-sm font-medium text-[#ffcf96]">{c("hours")}</b>
            <p className="text-[#e4ecf8]">{c("hoursValue")}</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
