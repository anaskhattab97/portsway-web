import type { Metadata } from "next"
import { Alexandria } from "next/font/google"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"
import { routing, type AppLocale } from "@/i18n/routing"
import { asset } from "@/lib/asset"
import { SOCIAL_LINKS } from "@/lib/social"
import "../globals.css"

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-alexandria",
  display: "swap",
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata(
  props: LayoutProps<"/[locale]">,
): Promise<Metadata> {
  const { locale } = await props.params
  const t = await getTranslations({ locale, namespace: "meta" })
  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL("https://portsway.net"),
    icons: { icon: asset("/icon.png") },
    alternates: {
      canonical: `/${locale}`,
      languages: { ar: "/ar", en: "/en" },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "website",
      locale,
    },
  }
}

export default async function LocaleLayout(props: LayoutProps<"/[locale]">) {
  const { locale } = await props.params

  if (!routing.locales.includes(locale as AppLocale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()
  const dir = locale === "ar" ? "rtl" : "ltr"

  // Ties the company's own profiles to the site for search engines. Only the
  // details the client confirmed: the closing time is still unconfirmed, so no
  // opening hours are claimed here.
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Portsway",
    alternateName: "مؤسسة طريق الموانئ للخدمات اللوجستية",
    url: "https://portsway.net",
    logo: "https://portsway.net/anchor.png",
    email: "info@portsway.net",
    telephone: "+962796719967",
    address: {
      "@type": "PostalAddress",
      streetAddress: "شارع مأدبا، الجويدة",
      addressLocality: "عمّان",
      addressCountry: "JO",
    },
    sameAs: SOCIAL_LINKS,
  }

  return (
    <html lang={locale} dir={dir} className={alexandria.variable} suppressHydrationWarning>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <NextIntlClientProvider messages={messages}>
          {props.children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
