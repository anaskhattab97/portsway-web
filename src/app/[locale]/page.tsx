import { setRequestLocale } from "next-intl/server"
import SiteNav from "@/components/site/nav"
import Story from "@/components/site/story"
import Stats from "@/components/site/stats"
import Planner from "@/components/site/planner"
import Gallery from "@/components/site/gallery"
import Services from "@/components/site/services"
import Process from "@/components/site/process"
import Clients from "@/components/site/clients"
import Contact from "@/components/site/contact"
import SiteFooter from "@/components/site/footer"

export default async function HomePage(props: PageProps<"/[locale]">) {
  const { locale } = await props.params
  setRequestLocale(locale)

  return (
    <>
      <SiteNav />
      <main>
        <Story />
        <div className="relative z-[2] bg-night">
          <Stats />
          <Planner />
          <Gallery />
          <Services />
          <Process />
          <Clients />
          <Contact />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
