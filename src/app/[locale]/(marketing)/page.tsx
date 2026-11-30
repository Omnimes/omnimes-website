import { getLocalePrimaryDialects } from "@/data/locales"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { OstDocument } from "outstatic"
import { load } from "outstatic/server"

import { DowntimeCost } from "@/components/DowntimeCost"
import { EcosystemFlow } from "@/components/EcosystemFlow"
import { Hero } from "@/components/Hero"
import HomeBelowFold from "@/components/HomeBelowFold"
import { HomeFaq } from "@/components/HomeFaq"
import { McpSpotlight } from "@/components/McpSpotlight"
import { OmniProductsShowcase } from "@/components/OmniProductsShowcase"
import { PromoVideo } from "@/components/PromoVideo"
import { Roi } from "@/components/Roi"
import ScrollTopAndComment from "@/components/ScrollTopAndComment"
import { Timeline } from "@/components/Timeline"
import { TrustedBy } from "@/components/TrustedBy"
import { WhatIsOmnimes } from "@/components/WhatIsOmnimes"
import { genPageMetadata } from "@/app/seo"

async function getData(locale: string) {
  const db = await load()
  const allNews = await db
    .find<OstDocument>({ collection: "news", status: "published", lang: locale }, [
      "title",
      "publishedAt",
      "slug",
      "coverImage",
      "coverPosition",
      "description",
    ])
    .sort({ publishedAt: -1 })
    .limit(3)
    .toArray()

  const allPosts = await db
    .find<OstDocument>({ collection: "posts", status: "published", lang: locale }, [
      "title",
      "publishedAt",
      "slug",
      "coverImage",
      "coverPosition",
      "description",
    ])
    .sort({ publishedAt: -1 })
    .limit(5)
    .toArray()

  return {
    allNews,
    allPosts,
  }
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  const localeShort = getLocalePrimaryDialects(locale)
  return genPageMetadata({
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    localeShort,
    locale,
    path: "/",
  })
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const { allNews, allPosts } = await getData(locale)
  return (
    <>
      <Hero />
      {/* BO-1557: loga klientów i liczby zaraz pod hero (wcześniej przy 88% długości strony) */}
      <div className="pt-12 sm:pt-16">
        <TrustedBy />
      </div>
      {/* BO-1557: px-3 na telefonie — razem z kontenerem 16 px marginesu */}
      <div className="home-section px-3 sm:px-0">
        <PromoVideo />
      </div>
      <div className="home-section">
        <EcosystemFlow />
      </div>
      {/* BO-1439: kolejność pod sprzedaż — co to jest i co daje, ile kosztują straty,
          co nowego, potem technika dla IT, zwrot z inwestycji i pytania.
          BO-1444: każda sekcja w .home-section — jeden, równy odstęp między sekcjami.
          BO-1557: strona krótsza o ok. 30% — zdjęte sekcje z treścią na podstronach: lista modułów
          (Feature → /system-mes), energia szczegółowo (InfoEnergyData → /omnienergy), „Co nowego”
          (WhatsNew → /lista-zmian) i druga sekcja o chmurze (InfoOmniCloud; zostaje „Chmura czy
          własny serwer” z kartą OmniCloud) oraz sekcja dla IT (TechTrust — do przeniesienia na
          /system-mes). Komponenty zostają w repo. */}
      <div className="home-section px-3 sm:px-0">
        <WhatIsOmnimes />
      </div>
      <div className="home-section">
        <OmniProductsShowcase />
      </div>
      <div className="home-section">
        <DowntimeCost />
      </div>
      <div className="home-section">
        <McpSpotlight />
      </div>
      <div className="home-section">
        <Roi />
      </div>
      <div className="home-section">
        <Timeline />
      </div>
      <div className="home-section">
        <HomeFaq />
      </div>
      <ScrollTopAndComment />
      <HomeBelowFold allNews={allNews} allPosts={allPosts} locale={locale} />
    </>
  )
}
