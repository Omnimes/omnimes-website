"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"

import Link from "@/components/LocaleLink"

import { HeroFactory } from "./HeroFactory"

export const Hero = () => {
  const t = useTranslations("HeroSection")

  // Lista funkcji
  const features = ["heroFeature1", "heroFeature2", "heroFeature3"]

  // BO-1557: „Umów prezentację” główny; BO-1994: „Uruchom w chmurze” i „Zobacz demo” tej samej wielkości
  const cta = (dir: string) => (
    <div className={`mt-8 flex flex-wrap gap-3 ${dir}`}>
      <Link
        href="/contact"
        className="shadow-primary-600/30 hover:shadow-primary-600/40 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] px-5 py-3 text-base font-semibold text-white shadow-lg transition duration-300 hover:shadow-xl hover:brightness-110 sm:w-auto"
        aria-label={t("bookDemoAria")}
      >
        {t("bookDemo")}
      </Link>
      <Link
        href="https://cloud.omnimes.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-base font-semibold text-white backdrop-blur transition duration-300 hover:border-white/50 hover:bg-white/10 sm:w-auto"
        aria-label={t("contactSalesAria")}
        title={t("contactSales")}
      >
        {t("contactSales")}
        <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </Link>
      <Link
        href="/demo"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-base font-semibold text-white backdrop-blur transition duration-300 hover:border-white/50 hover:bg-white/10 sm:w-auto"
        aria-label={t("tryDemoAria")}
      >
        {t("tryDemo")}
      </Link>
    </div>
  )

  return (
    <section className="relative left-1/2 isolate w-screen -translate-x-1/2 overflow-hidden text-white">
      {/* Rozmyte tło z siecią: pas w proporcjach banera przy dolnej krawędzi, wygaszony ku górze
          i przy samym dole, więc nie jest rozciągnięty i nie ma twardych krawędzi */}
      <div aria-hidden="true" className="absolute inset-0 -z-30 bg-[#05060f]" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-20 aspect-[4/1] min-h-[60%] [mask-image:linear-gradient(to_top,transparent,black_14%,black_50%,transparent)]"
      >
        <Image
          src="/images/hero/hero-background.jpg"
          alt=""
          fill
          sizes="100vw"
          priority
          className="scale-105 object-cover object-bottom blur-[3px]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_50%_at_28%_25%,rgba(47,155,255,0.10),transparent_70%)]"
      />
      {/* Na telefonie fale leżą pod tekstem, więc lekko je przygaszamy */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#05060f]/40 sm:hidden" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-8 sm:grid-cols-3 sm:gap-12 sm:px-8 sm:py-12">
        {/* LEWA STRONA – DUŻE LOGO I ANIMACJA */}
        <div className="flex flex-col gap-6 sm:col-span-2 sm:gap-8">
          <Image
            src="/images/hero/omnimes-wordmark.svg"
            alt="OmniMES"
            width={2595}
            height={510}
            unoptimized
            className="h-auto w-full drop-shadow-[0_0_28px_rgba(47,155,255,0.55)]"
          />
          <HeroFactory />
          <div className="hidden text-center sm:block">{cta("flex-row justify-center")}</div>
        </div>

        {/* PRAWA STRONA – TEKST. BO-1557: na telefonie tekst i przyciski przed animacją */}
        <div className="order-first text-left sm:order-none">
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
            {/* BO-1563 (decyzja Martina 2.12): H1 strony głównej pod markę — monitoring maszyn, OEE, energia.
                Na frazę „system MES” celuje tylko /system-mes; tu jest do niej link w podtytule. */}
            <span className="mb-3 block text-sm font-semibold uppercase tracking-widest text-[#c4a7ff] md:text-base">
              {t("heroKicker")}
            </span>{" "}
            {t("heroTitle")}&nbsp;
            <span className="inline bg-gradient-to-b from-[#FF1CF7] to-[#b249f8] bg-clip-text text-transparent">
              {t("heroTitleHighlight")}
            </span>
          </h1>

          <p className="mt-6 text-xl leading-8 text-gray-200">
            {t.rich("heroSubtitle", {
              mes: (chunks) => (
                <Link
                  href="/system-mes"
                  className="font-semibold text-white underline decoration-[#c4a7ff] underline-offset-4 hover:text-[#c4a7ff]"
                >
                  {chunks}
                </Link>
              ),
            })}
          </p>

          {/* BO-1557: na telefonie przyciski pod tekstem (pierwszy ekran), na komputerze pod grafiką */}
          <div className="sm:hidden">{cta("flex-col")}</div>

          {/* Features List */}
          <div className="mt-8 space-y-3">
            {features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <svg
                  className="mt-1 size-5 shrink-0 text-[#FF1CF7]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-base text-gray-100">{t(feature)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
