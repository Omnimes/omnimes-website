// src/app/[locale]/(marketing)/system-zarzadzania-produkcja/page.tsx
// BO-1568: strona pod frazę „system zarządzania produkcją” — /pl/system-zarzadzania-produkcja,
// /en/production-management-system. Układ wspólny ze stroną „System MES” (PillarPage).
import { productionManagementContent } from "@/data/systemZarzadzaniaProdukcja"
import { setRequestLocale } from "next-intl/server"

import { PillarPage, pillarMetadata } from "../system-mes/PillarPage"

const PATH = "/system-zarzadzania-produkcja"

function content(locale: string) {
  return productionManagementContent[locale === "pl" ? "pl" : "en"]
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return pillarMetadata(locale, content(locale), PATH)
}

export default async function ProductionManagementPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <PillarPage
      locale={locale}
      c={content(locale)}
      path={PATH}
      about={{
        name: "Production management system",
        sameAs: "https://en.wikipedia.org/wiki/Production_management",
      }}
    />
  )
}
