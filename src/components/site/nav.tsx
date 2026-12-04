"use client"

import { useEffect, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { usePathname, useRouter } from "@/i18n/navigation"
import { asset } from "@/lib/asset"

export default function SiteNav() {
  const t = useTranslations("nav")
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [solid, setSolid] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setSolid(scrollY > 40)
      setProgress(max > 0 ? (scrollY / max) * 100 : 0)
    }
    addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => removeEventListener("scroll", onScroll)
  }, [])

  const links = [
    ["#gulf", t("lanes")],
    ["#heavy", t("heavy")],
    ["#planner", t("plan")],
    ["#work", t("work")],
    ["#services", t("services")],
    ["#quote", t("contact")],
  ] as const

  return (
    <>
      <div
        className="fixed top-0 z-[31] h-0.5 bg-amber ltr:left-0 rtl:right-0"
        style={{ width: `${progress}%` }}
      />
      <header
        className={`fixed inset-x-0 top-0 z-30 transition ${
          solid ? "bg-night/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : ""
        }`}
      >
        <div className="mx-auto flex min-h-[76px] max-w-[calc(1240px+10vw)] items-center gap-6 px-[max(5vw,16px)]">
          <a href="#hero" className="flex items-center gap-2.5" aria-label="Portsway">
            <img src={asset("/anchor.png")} alt="" width={154} height={200} className="h-[42px] w-auto" />
            <span className="whitespace-nowrap text-[20px] font-bold tracking-[.02em]" dir="ltr">
              PORTS <b className="text-amber">WAY</b>
            </span>
          </a>

          <nav className="flex gap-7 ms-auto max-[960px]:hidden">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="text-[15px] text-[#c9d6ea] hover:text-white">
                {label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: locale === "ar" ? "en" : "ar" })}
            className="min-h-[42px] min-w-[54px] rounded-full border border-white/30 text-sm font-semibold max-[960px]:ms-auto"
          >
            {t("switch")}
          </button>

          <a className="btn btn-p min-h-11 max-[960px]:hidden" href="#quote">
            {t("quote")}
          </a>
        </div>
      </header>
    </>
  )
}
