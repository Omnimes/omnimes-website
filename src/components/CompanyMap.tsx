"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { LuMapPin } from "react-icons/lu"

import { COMPANY, mapEmbed, mapLink } from "@/data/company"

// BO-1558: mapa Google ładuje się dopiero po kliknięciu — bez ciasteczek Google przed zgodą.
export const CompanyMap = () => {
  const t = useTranslations("About")
  const [show, setShow] = useState(false)

  if (show) {
    return (
      <iframe
        title={t("mapTitle")}
        src={mapEmbed}
        className="h-72 w-full rounded-2xl border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }

  return (
    <div className="flex h-72 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center dark:border-gray-700 dark:bg-gray-900/40">
      <LuMapPin className="size-8 text-[#b249f8]" aria-hidden />
      <p className="font-semibold text-gray-900 dark:text-white">
        {COMPANY.street}, {COMPANY.city}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => setShow(true)}
          className="rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900"
        >
          {t("mapShow")}
        </button>
        <a
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-900 hover:border-gray-500 dark:border-gray-600 dark:text-white"
        >
          {t("mapOpen")}
        </a>
      </div>
      <p className="max-w-sm text-xs text-gray-500 dark:text-gray-400">{t("mapNote")}</p>
    </div>
  )
}
