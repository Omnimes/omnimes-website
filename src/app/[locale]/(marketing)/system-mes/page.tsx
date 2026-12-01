// src/app/[locale]/(marketing)/system-mes/page.tsx
// BO-1553: strona filarowa „System MES” — /pl/system-mes, /en/mes-system.
// Układ: PillarPage.tsx. BO-1568: fraza „system zarządzania produkcją” to sekcja tej strony.
import { systemMesContent } from "@/data/systemMes"
import { setRequestLocale } from "next-intl/server"

import { pillarMetadata, PillarPage } from "./PillarPage"

const PATH = "/system-mes"

function content(locale: string) {
  return systemMesContent[locale === "pl" ? "pl" : "en"]
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return pillarMetadata(locale, content(locale), PATH)
}

export default async function SystemMesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <PillarPage
      locale={locale}
      c={content(locale)}
      path={PATH}
      about={{
        name: "Manufacturing Execution System (MES)",
        sameAs: "https://en.wikipedia.org/wiki/Manufacturing_execution_system",
      }}
    />
  )
}
