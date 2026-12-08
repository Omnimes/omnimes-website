"use client"

import { useRef, useState } from "react"
import { useLocale, useTranslations } from "next-intl"

import { DescriptionPrimary } from "./ui/Description"
import { Heading } from "./ui/Heading"
import { VideoPlayIcon } from "./ui/Icons"
import { SubtitleNormal } from "./ui/Subtitle"

// Filmy promocyjne pod banerem: najpierw całość w skrócie, potem szczegóły.
// Domyślnie film OmniMES 5.0 (BO-1403, wersja 4, 1:12; zastąpił film BO-1221/BO-1229); BO-1867 dokłada film
// „Fabryka wież” (Hala 3D na dużym parku, 0:40) z własnymi tekstami w messages ("PromoVideoHall").
// Plik pobiera się dopiero po kliknięciu „odtwórz” (preload="none"); do tego czasu widać plakat z dużym przyciskiem.
type PromoVideoProps = {
  /** przestrzeń tekstów w messages/*.json */
  ns?: "PromoVideo" | "PromoVideoHall"
  /** nazwa pliku w /public/videos bez „-pl/-en” i rozszerzenia */
  file?: string
  /** kotwica sekcji, np. #film */
  id?: string
}

export const PromoVideo = ({ ns = "PromoVideo", file = "omnimes-5-0-v4", id = "film" }: PromoVideoProps) => {
  const t = useTranslations(ns)
  const lang = useLocale() === "pl" ? "pl" : "en"
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  return (
    <section id={id} className="mt-20 scroll-mt-20 sm:mt-24">
      <div className="md:text-center">
        <SubtitleNormal text={t("smallSubtitle")} />
        <Heading text={t("heading")} />
        <DescriptionPrimary text={t("description")} />
      </div>
      <div className="relative mx-auto max-w-5xl">
        {/* eslint-disable-next-line jsx-a11y/media-has-caption -- film bez lektora: cały tekst jest na ekranie, w tle tylko muzyka */}
        <video
          ref={video}
          className="aspect-video w-full rounded-2xl border border-gray-200 bg-[#05060f] shadow-xl dark:border-gray-700"
          controls={started}
          playsInline
          preload="none"
          poster={`/videos/${file}-${lang}.jpg`}
          aria-label={t("aria")}
          onPlay={() => setStarted(true)}
          onEnded={() => {
            // po obejrzeniu wracamy do plakatu (karta tytułowa filmu) z przyciskiem odtwarzania
            setStarted(false)
            video.current?.load()
          }}
        >
          <source src={`/videos/${file}-${lang}.mp4`} type="video/mp4" />
        </video>
        {!started && (
          <button
            type="button"
            onClick={() => {
              setStarted(true)
              video.current?.play().catch(() => {})
            }}
            className="group absolute inset-0 rounded-2xl"
            aria-label={t("play")}
            title={t("play")}
          >
            {/* Przycisk nisko na plakacie (85% wysokości), żeby nie zasłaniał tytułu filmu ani zrzutu */}
            <span className="shadow-primary-600/30 group-hover:shadow-primary-600/40 absolute left-1/2 top-[85%] flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] pl-0.5 text-[10px] shadow-lg transition duration-300 group-hover:scale-105 group-hover:shadow-xl group-hover:brightness-110 sm:size-16 sm:text-xs lg:size-20 lg:pl-1 lg:text-base">
              <VideoPlayIcon />
            </span>
          </button>
        )}
      </div>
    </section>
  )
}
