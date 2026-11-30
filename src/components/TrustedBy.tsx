import Image from "next/image"
import { useTranslations } from "next-intl"
import { FaArrowRight } from "react-icons/fa"

import Link from "@/components/LocaleLink"

// BO-1439: „Zaufali nam” zamiast „Nie wiesz od czego zacząć?”. Loga przesuwają się w pętli
// (CSS, bez JS); przy najechaniu pętla staje, przy prefers-reduced-motion loga stoją.
const LOGOS = [
  { src: "/images/clients/jasne/chp-group.webp", alt: "CHP Group", w: 302, h: 120 },
  { src: "/images/clients/jasne/relpol.webp", alt: "Relpol", w: 280, h: 120 },
  { src: "/images/clients/jasne/eldrew.webp", alt: "Eldrew", w: 161, h: 160 },
]

// BO-1444: każde logo raz na „taśmę”, a miejsce na logo (.trusted-slot) jest tak szerokie, że
// taśma jest dłuższa niż widoczny pasek — to samo logo nigdy nie pojawia się dwa razy naraz.
// Druga taśma to kopia pierwszej, dzięki czemu przesunięcie o -50% daje płynną pętlę.
const STRIP = LOGOS

export const TrustedBy = () => {
  const t = useTranslations("TrustedBy")

  return (
    <section aria-labelledby="trusted-heading">
      <h2
        id="trusted-heading"
        className="mb-8 text-center font-sans text-2xl font-bold tracking-tight sm:text-4xl"
      >
        {t("heading")}
      </h2>
      <div className="trusted-mask relative overflow-hidden">
        <ul className="trusted-track flex w-max" aria-label={t("aria")}>
          {[...STRIP, ...STRIP].map((l, i) => (
            <li
              key={i}
              aria-hidden={i >= LOGOS.length ? true : undefined}
              className="trusted-slot flex shrink-0 justify-center"
            >
              <div className="flex h-28 w-72 items-center justify-center rounded-2xl border border-gray-200 bg-white px-8 shadow-sm dark:border-white/10">
                <Image
                  src={l.src}
                  alt={i < LOGOS.length ? l.alt : ""}
                  width={l.w}
                  height={l.h}
                  sizes="180px"
                  className="max-h-16 w-auto object-contain"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
      {/* BO-1557: liczby pod logami, zaraz pod hero */}
      <dl className="mx-auto mt-8 grid max-w-3xl gap-4 px-4 sm:grid-cols-2">
        {(["stat1", "stat2"] as const).map((k) => (
          <div key={k} className="flex items-baseline gap-3">
            <dt className="bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] bg-clip-text text-3xl font-bold text-transparent">
              {t(`${k}Value`)}
            </dt>
            <dd className="text-sm text-gray-700 dark:text-gray-300">{t(`${k}Label`)}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 text-center">
        <Link
          href="/implementation"
          className="text-primary-500 hover:text-primary-600 inline-flex items-center gap-2 text-base font-semibold"
        >
          {t("cta")}
          <FaArrowRight className="text-sm" />
        </Link>
      </div>
    </section>
  )
}
