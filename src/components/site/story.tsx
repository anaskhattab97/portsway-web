"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { useTranslations } from "next-intl"

const Particles = dynamic(() => import("./particles"), { ssr: false })
const Backdrop = dynamic(() => import("./backdrop"), { ssr: false })

const WA = "https://wa.me/962799904095"

type Fact = { value: string; label: string }

function Step({
  id,
  kicker,
  title,
  bold,
  lead,
  facts,
  cta,
  hero,
  children,
}: {
  id: string
  kicker: string
  title?: string
  bold?: string
  lead: string
  facts?: Fact[]
  cta?: { href: string; label: string }
  hero?: boolean
  children?: React.ReactNode
}) {
  return (
    <section
      id={id}
      data-step
      className="flex min-h-svh items-center px-[max(5vw,16px)] pt-28 pb-14 max-[820px]:items-end max-[820px]:pb-12"
    >
      <div className="relative z-[2] w-[min(560px,100%)] ltr:mr-auto rtl:ml-auto max-[820px]:-mx-4 max-[820px]:w-auto max-[820px]:bg-[linear-gradient(180deg,transparent,rgb(2_13_34/.92)_22%)] max-[820px]:px-4 max-[820px]:pt-10">
        <p className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[#ffcf96]">
          <i className="size-2 rounded-full bg-amber shadow-[0_0_0_6px_rgb(241_143_25/.22)]" />
          {kicker}
        </p>
        {hero ? (
          <h1 className="mt-4 text-[clamp(40px,5.8vw,86px)] leading-[1.26] ltr:leading-[1.05]">
            {title}
            <b className="block font-bold text-amber">{bold}</b>
          </h1>
        ) : (
          <h2 className="mt-4 text-[clamp(32px,4.2vw,56px)]">
            {title}
            <b className="font-bold">{bold}</b>
          </h2>
        )}
        <p className="lead">{lead}</p>
        {facts && (
          <div className="mt-7 flex flex-wrap gap-7">
            {facts.map((f) => (
              <div key={f.label} className="border-line ps-4 border-s">
                <b className="block whitespace-nowrap text-[26px] font-bold leading-[1.1]">
                  {f.value}
                </b>
                <span className="text-sm text-mut">{f.label}</span>
              </div>
            ))}
          </div>
        )}
        {cta && (
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-p" href={cta.href}>
              <span>{cta.label}</span>
              <span className="arr">→</span>
            </a>
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

export default function Story() {
  const t = useTranslations()
  const [step, setStep] = useState(0)
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const nodes = Array.from(
      host.current?.querySelectorAll<HTMLElement>("[data-step]") ?? [],
    )
    const onScroll = () => {
      let active = 0
      nodes.forEach((n, i) => {
        if (n.getBoundingClientRect().top < innerHeight * 0.5) active = i
      })
      setStep(active)
    }
    addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => removeEventListener("scroll", onScroll)
  }, [])

  // Named rather than numbered: the nav and the footer link straight to these,
  // so a step inserted in the middle no longer shifts every anchor.
  const steps = [
    { id: "hero" },
    { id: "anchor" },
    { id: "gulf" },
    { id: "road" },
    { id: "sea" },
    { id: "air" },
    { id: "heavy" },
    { id: "tons" },
    { id: "network" },
  ]

  return (
    <>
      <Backdrop step={step} />
      <Particles step={step} />
      <nav
        aria-label="story"
        className="fixed top-1/2 z-[5] grid -translate-y-1/2 gap-2.5 ltr:right-[max(2vw,12px)] rtl:left-[max(2vw,12px)] max-[820px]:hidden"
      >
        {steps.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={`${i + 1}`}
            className={`block size-2.5 rounded-full transition ${
              i === step ? "scale-[1.4] bg-amber" : "bg-white/25"
            }`}
          />
        ))}
      </nav>

      <div ref={host} className="relative z-[2]">
        <Step
          id="hero"
          hero
          kicker={t("hero.kicker")}
          title={t("hero.titleTop")}
          bold={t("hero.titleBottom")}
          lead={t("hero.lead")}
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-p" href="#quote">
              <span>{t("nav.quote")}</span>
              <span className="arr">→</span>
            </a>
            <a className="btn btn-s" href={WA}>
              {t("nav.whatsapp")}
            </a>
          </div>
          <p className="mt-14 text-[13px] text-mut max-[820px]:hidden">
            {t("hero.scroll")}
          </p>
        </Step>

        <Step
          id="anchor"
          kicker={t("story.anchorKicker")}
          title={t("story.anchorTitle")}
          bold={t("story.anchorTitleBold")}
          lead={t("story.anchorLead")}
        />
        <Step
          id="gulf"
          kicker={t("story.gulfKicker")}
          title={t("story.gulfTitle")}
          bold={t("story.gulfTitleBold")}
          lead={t("story.gulfLead")}
          cta={{ href: "#planner", label: t("story.gulfCta") }}
        />
        <Step
          id="road"
          kicker={t("story.roadKicker")}
          title={t("story.roadTitle")}
          bold={t("story.roadTitleBold")}
          lead={t("story.roadLead")}
          facts={[
            { value: "7", label: t("story.roadFact1") },
            { value: "13", label: t("story.roadFact2") },
            { value: "+10", label: t("story.roadFact3") },
          ]}
        />
        <Step
          id="sea"
          kicker={t("story.seaKicker")}
          title={t("story.seaTitle")}
          bold={t("story.seaTitleBold")}
          lead={t("story.seaLead")}
        />
        <Step
          id="air"
          kicker={t("story.airKicker")}
          title={t("story.airTitle")}
          bold={t("story.airTitleBold")}
          lead={t("story.airLead")}
        />
        <Step
          id="heavy"
          kicker={t("story.heavyKicker")}
          title={t("story.heavyTitle")}
          bold={t("story.heavyTitleBold")}
          lead={t("story.heavyLead")}
          facts={[
            { value: "20×5×4", label: t("story.heavyFact1") },
            { value: "SPMT", label: t("story.heavyFact2") },
          ]}
        />
        <Step
          id="tons"
          kicker={t("story.tonKicker")}
          bold={t("story.tonTitle")}
          lead={t("story.tonLead")}
          cta={{ href: "#quote", label: t("story.tonCta") }}
        />
        <Step
          id="network"
          kicker={t("story.netKicker")}
          title={t("story.netTitle")}
          bold={t("story.netTitleBold")}
          lead={t("story.netLead")}
          facts={[
            { value: "11", label: t("story.netFact1") },
            { value: "3", label: t("story.netFact2") },
            { value: "FIATA", label: t("story.netFact3") },
          ]}
        />
      </div>
    </>
  )
}
