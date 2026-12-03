"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"

const WA_NUMBER = "962799904095"
const SERVICE_KEYS = ["turkey", "europe", "heavy", "road", "sea", "air", "customs", "cold"] as const

const FIELDS = [
  { name: "name", required: true, autoComplete: "name" },
  { name: "company", autoComplete: "organization" },
  { name: "phone", required: true, type: "tel", autoComplete: "tel" },
  { name: "service", select: true },
  { name: "from", required: true },
  { name: "to", required: true },
  { name: "cargo" },
  { name: "weight" },
] as const

export default function QuoteForm() {
  const t = useTranslations("quote")
  const [link, setLink] = useState<string | null>(null)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? "").trim()

    const lines = [
      `${t("wa.title")} – ${get("service")}`,
      `${t("wa.name")}: ${get("name")}`,
      `${t("wa.company")}: ${get("company")}`,
      `${t("wa.phone")}: ${get("phone")}`,
      t("wa.route", { from: get("from"), to: get("to") }),
      `${t("wa.cargo")}: ${get("cargo")}`,
      `${t("wa.weight")}: ${get("weight")}`,
      `${t("wa.notes")}: ${get("notes")}`,
    ]
    setLink(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`)
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
      {FIELDS.map((f) => (
        <label key={f.name} className="flex flex-col gap-1.5 text-[15px] text-[#c9d6ea]">
          <span>{t(f.name)}</span>
          {"select" in f && f.select ? (
            <select name={f.name} id={f.name} className="field">
              {SERVICE_KEYS.map((k) => (
                <option key={k} className="text-black">
                  {t(`opts.${k}`)}
                </option>
              ))}
            </select>
          ) : (
            <input
              name={f.name}
              id={f.name}
              className="field"
              required={"required" in f && f.required}
              type={"type" in f ? f.type : "text"}
              autoComplete={"autoComplete" in f ? f.autoComplete : undefined}
            />
          )}
        </label>
      ))}

      <label className="col-span-full flex flex-col gap-1.5 text-[15px] text-[#c9d6ea]">
        <span>{t("notes")}</span>
        <textarea name="notes" id="notes" className="field min-h-28 resize-y" />
      </label>

      <div className="col-span-full">
        <button className="btn btn-p" type="submit">
          <span>{t("submit")}</span>
          <span className="arr">→</span>
        </button>
      </div>

      {link && (
        <div className="col-span-full rounded-2xl bg-white/[.05] p-4.5">
          <p>{t("ready")}</p>
          <p className="mt-3">
            <a className="btn btn-p" href={link} target="_blank" rel="noopener">
              {t("send")}
            </a>
          </p>
        </div>
      )}
    </form>
  )
}
