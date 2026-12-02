// src/app/[locale]/(marketing)/system-mes/PillarPage.tsx
// BO-1553: szablon strony filarowej SEO „System MES” (/pl/system-mes, /en/mes-system).
// Treść w src/data/systemMes.ts (MesContent). BO-1568: fraza „system zarządzania produkcją”
// jest sekcją tej strony (osobna strona scalona 1.12, 301 w next.config.mjs).
// Server component: cała treść jest w HTML z serwera.
// 30.11: układ jak strona OmniEnergy (wyśrodkowane sekcje na przemian z tłem, duże karty,
// zrzuty z powiększaniem, pasek CTA) w kolorach OmniMES; treść i frazy SEO bez zmian.
import { ReactNode } from "react"
import Image from "next/image"
import { getLocalePrimaryDialects } from "@/data/locales"
import { siteMetadata } from "@/data/siteMetadata"
import { MesBlock, MesContent, MesIcon, MesSection } from "@/data/systemMes"
import { IconType } from "react-icons/lib"
import {
  LuBadgeCheck,
  LuBellRing,
  LuBlocks,
  LuBot,
  LuBuilding2,
  LuCable,
  LuCalendarClock,
  LuClipboardCheck,
  LuCog,
  LuCpu,
  LuDatabase,
  LuFactory,
  LuGauge,
  LuGitBranch,
  LuLeaf,
  LuMonitor,
  LuPackageCheck,
  LuShieldCheck,
  LuSparkles,
  LuTablet,
  LuTrendingUp,
  LuWrench,
  LuZap,
} from "react-icons/lu"

import { localizeHref } from "@/lib/localizeHref"
import Link from "@/components/LocaleLink"
import { TechTrust } from "@/components/TechTrust"
import { genPageMetadata } from "@/app/seo"

import ZoomableImage from "../omnienergy/ZoomableImage"

// BO-1554: ikony kart, poziomów ISA-95 i korzyści (nazwy w src/data/systemMes.ts).
const ICONS: Record<MesIcon, IconType> = {
  gauge: LuGauge,
  calendar: LuCalendarClock,
  tablet: LuTablet,
  cable: LuCable,
  wrench: LuWrench,
  badge: LuBadgeCheck,
  branch: LuGitBranch,
  zap: LuZap,
  sparkles: LuSparkles,
  blocks: LuBlocks,
  shield: LuShieldCheck,
  bot: LuBot,
  trending: LuTrendingUp,
  bell: LuBellRing,
  database: LuDatabase,
  package: LuPackageCheck,
  leaf: LuLeaf,
  clipboard: LuClipboardCheck,
  building: LuBuilding2,
  factory: LuFactory,
  monitor: LuMonitor,
  cpu: LuCpu,
  cog: LuCog,
}

// Kolory OmniMES (odpowiednik zieleni na stronie OmniEnergy).
const ACCENT_TEXT = "text-[#1769e8] dark:text-[#7cb8ff]"
// Tło pasa bez odstępu pionowego — dla sekcji, które mają własny (TechTrust).
const BAND_BG =
  "mx-4 my-8 rounded-3xl bg-gradient-to-br from-blue-50/70 to-indigo-50/60 dark:from-blue-950/30 dark:to-indigo-950/20"
const BAND = `${BAND_BG} py-20`
const SOFT_CARD =
  "rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 dark:border-blue-800/60 dark:from-blue-950/40 dark:to-indigo-950/30"
const WHITE_CARD =
  "rounded-2xl border border-blue-100 bg-white dark:border-blue-800/50 dark:bg-neutral-900/70"

function IconBadge({ icon, size = "md" }: { icon: MesIcon; size?: "md" | "lg" }) {
  const Icon = ICONS[icon]
  const box = size === "lg" ? "size-14 rounded-2xl" : "size-12 rounded-2xl"
  return (
    <span
      aria-hidden="true"
      className={`${box} flex shrink-0 items-center justify-center bg-blue-100 text-[#1769e8] dark:bg-blue-900/60 dark:text-[#7cb8ff]`}
    >
      <Icon className={size === "lg" ? "size-7" : "size-6"} />
    </span>
  )
}

function ui(locale: string) {
  return locale === "pl"
    ? { zoom: "Powiększ zrzut ekranu", close: "Zamknij" }
    : { zoom: "Enlarge screenshot", close: "Close" }
}

export function pillarMetadata(locale: string, c: MesContent, path: string) {
  return genPageMetadata({
    title: c.meta.title,
    description: c.meta.description,
    keywords: c.meta.keywords,
    localeShort: getLocalePrimaryDialects(locale),
    locale,
    path,
  })
}

/** Tekst z linkami w formacie [etykieta](/sciezka) → węzły React z lokalizowanymi linkami. */
function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = []
  // BO-1568: także **pogrubienie** (pytania w listach strony „System zarządzania produkcją”).
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    if (m[3] !== undefined) {
      parts.push(
        <strong key={m.index} className="font-semibold text-gray-900 dark:text-neutral-100">
          {m[3]}
        </strong>
      )
      last = m.index + m[0].length
      continue
    }
    parts.push(
      <Link
        key={m.index}
        href={m[2]}
        className="font-medium text-[#1769e8] underline decoration-[#1769e8]/40 underline-offset-2 hover:decoration-[#1769e8] dark:text-[#7cb8ff]"
      >
        {m[1]}
      </Link>
    )
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

function CheckIcon({ className = "mt-0.5 size-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`${className} shrink-0 text-[#2b7bff]`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 8l4 4m0 0l-4 4m4-4H3"
      />
    </svg>
  )
}

/** Nagłówek sekcji jak na stronie OmniEnergy: wyśrodkowany H2 i szary opis. */
function SectionHead({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl dark:text-neutral-50">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-gray-600 md:text-xl dark:text-neutral-400">
          <RichText text={description} />
        </p>
      )}
    </div>
  )
}

function Block({ block, locale }: { block: MesBlock; locale: string }) {
  switch (block.type) {
    case "p":
      return (
        <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-700 dark:text-neutral-300">
          <RichText text={block.text} />
        </p>
      )
    case "list":
      return (
        <ul className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          {block.items.map((item) => (
            <li key={item} className={`flex items-start gap-3 p-5 ${WHITE_CARD}`}>
              <CheckIcon />
              <span className="text-gray-700 dark:text-neutral-300">
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      )
    case "callout":
      return (
        // 30.11: bez własnej ramki — sekcja ma już tło, ramka w ramce wyglądała źle.
        <div className="mx-auto max-w-4xl text-center">
          <p className={`mb-4 text-sm font-semibold uppercase tracking-wider ${ACCENT_TEXT}`}>
            {block.title}
          </p>
          <p className="text-xl font-semibold leading-relaxed text-gray-900 md:text-3xl md:leading-snug dark:text-neutral-50">
            {block.text}
          </p>
        </div>
      )
    case "table": {
      // Wyróżniony jest MES: kolumna z nagłówkiem „MES” (/system-mes) albo wiersz „MES” (BO-1568).
      const mesCol = block.head.indexOf("MES")
      return (
        <div className="mx-auto max-w-6xl overflow-x-auto rounded-3xl border border-gray-200 bg-white dark:border-neutral-800 dark:bg-neutral-900/60">
          <table className="w-full min-w-[640px] text-left text-sm md:text-base">
            <thead className="bg-gray-50 dark:bg-neutral-900">
              <tr>
                {block.head.map((h, i) => (
                  <th
                    key={i}
                    scope="col"
                    className={`px-5 py-4 font-semibold text-gray-900 dark:text-neutral-100 ${
                      h === "MES" ? "bg-blue-100 dark:bg-blue-950/50" : ""
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr
                  key={row[0]}
                  className={`border-t border-gray-200 dark:border-neutral-800 ${
                    row[0] === "MES" ? "bg-blue-50 font-medium dark:bg-blue-950/30" : ""
                  }`}
                >
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th
                        key={i}
                        scope="row"
                        className="px-5 py-4 font-semibold text-gray-900 dark:text-neutral-100"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td
                        key={i}
                        className={`px-5 py-4 text-gray-700 dark:text-neutral-300 ${
                          i === mesCol ? "bg-blue-50 font-medium dark:bg-blue-950/30" : ""
                        }`}
                      >
                        {cell}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
    case "cards":
      return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {block.items.map((card) => (
            <article
              key={card.title}
              className="flex flex-col rounded-3xl border border-gray-200 bg-white p-7 transition-shadow hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-900/60"
            >
              {card.icon && (
                <div className="mb-5">
                  <IconBadge icon={card.icon} size="lg" />
                </div>
              )}
              <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-neutral-100">
                {card.title}
              </h3>
              <p className="mb-4 text-gray-600 dark:text-neutral-400">{card.body}</p>
              {card.href && (
                <Link
                  href={card.href}
                  className={`mt-auto inline-flex items-center gap-1 font-semibold hover:underline ${ACCENT_TEXT}`}
                >
                  {card.linkLabel} →
                </Link>
              )}
            </article>
          ))}
        </div>
      )
    case "steps":
      return (
        <ol className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {block.items.map((step, i) => (
            <li key={step.title} className={`p-6 ${WHITE_CARD}`}>
              <div className="mb-3 flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1a8cff] to-[#7b3fff] font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-neutral-100">
                  {step.title}
                </h3>
              </div>
              <p className="text-gray-600 dark:text-neutral-400">{step.body}</p>
            </li>
          ))}
        </ol>
      )
    case "isa95":
      // Piramida ISA-95: poziom 4 (ERP) na górze, najwęższy; MES wyróżniony.
      return (
        <figure className="mx-auto max-w-4xl space-y-3">
          {block.levels.map((lv, i) => {
            const mes = lv.level === "3"
            const width = ["md:w-[64%]", "md:w-[73%]", "md:w-[82%]", "md:w-[91%]", "md:w-full"][i]
            const Icon = ICONS[lv.icon]
            return (
              <div
                key={lv.level}
                className={`mx-auto flex w-full items-center gap-4 rounded-2xl px-5 py-4 ${width} ${
                  mes
                    ? "bg-gradient-to-tr from-[#1a8cff] to-[#7b3fff] text-white shadow-lg shadow-blue-500/20"
                    : WHITE_CARD
                }`}
              >
                {mes ? (
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/20"
                  >
                    <Icon className="size-6" />
                  </span>
                ) : (
                  <IconBadge icon={lv.icon} />
                )}
                <div className="min-w-0">
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      mes ? "text-white/80" : "text-gray-500 dark:text-neutral-400"
                    }`}
                  >
                    ISA-95 · {lv.level}
                  </p>
                  <p
                    className={`text-lg font-bold ${mes ? "text-white" : "text-gray-900 dark:text-neutral-50"}`}
                  >
                    {lv.name}
                  </p>
                  <p
                    className={`text-sm md:text-base ${mes ? "text-white/90" : "text-gray-600 dark:text-neutral-400"}`}
                  >
                    {lv.body}
                  </p>
                </div>
              </div>
            )
          })}
        </figure>
      )
    case "screens": {
      // Jak „Tak wygląda OmniEnergy”: opis i zrzut na przemian, zrzut powiększany kliknięciem.
      const t = ui(locale)
      return (
        <div className="space-y-20">
          {block.items.map((sc, i) => {
            const textFirst = i % 2 === 0
            return (
              // 30.11: karta z opisem i zrzut w jednym wierszu mają tę samą wysokość.
              <div key={sc.src} className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
                <div className={textFirst ? "order-2 lg:order-1" : "order-2"}>
                  <div className={`flex h-full flex-col justify-center p-8 ${SOFT_CARD}`}>
                    <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-neutral-100">
                      {sc.title}
                    </h3>
                    <p className="text-lg text-gray-600 dark:text-neutral-300">{sc.caption}</p>
                  </div>
                </div>
                <div className={textFirst ? "order-1 lg:order-2" : "order-1"}>
                  <div className="h-full overflow-hidden rounded-3xl border-4 border-blue-100 shadow-2xl dark:border-blue-800/60">
                    <ZoomableImage
                      src={sc.src}
                      alt={sc.alt}
                      width={sc.w}
                      height={sc.h}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      zoomLabel={t.zoom}
                      closeLabel={t.close}
                      className="lg:h-full"
                      imgClassName="h-auto w-full lg:h-full lg:object-cover lg:object-left-top"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )
    }
    case "cta":
      // 30.11: przycisk kontaktu w środku strony.
      return (
        <aside
          className={`mx-auto flex max-w-6xl flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8 ${SOFT_CARD}`}
        >
          <div className="space-y-1">
            <p className="text-xl font-bold text-gray-900 dark:text-neutral-50">{block.title}</p>
            <p className="text-gray-700 dark:text-neutral-300">{block.text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href={block.primary.href}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-tr from-[#1a8cff] to-[#7b3fff] px-6 py-3 font-semibold text-white shadow-md transition-transform duration-300 hover:scale-105"
            >
              {block.primary.label}
              <Arrow />
            </Link>
            {block.secondary && (
              <Link
                href={block.secondary.href}
                className="rounded-full border-2 border-blue-200 bg-white px-6 py-3 font-semibold text-[#1769e8] hover:border-blue-400 dark:border-blue-800/60 dark:bg-neutral-900 dark:text-[#7cb8ff]"
              >
                {block.secondary.label}
              </Link>
            )}
          </div>
        </aside>
      )
    case "cases":
      // 30.11: wdrożenia z linkami do opisów — przesuwany pasek jak „Zaufali nam” na stronie
      // głównej (klasy trusted-* w tailwind.css: pętla CSS, stoi po najechaniu i przy
      // prefers-reduced-motion), karty jasne w trybie jasnym (wygaszanie krawędzi nie robi szarych pasów), w ciemnym
      // ciemny fiolet; pasek z logo zawsze ciemny (logo CHP jest białe).
      return (
        <div className="space-y-8">
          <div className="trusted-mask relative overflow-hidden">
            <ul className="trusted-track flex w-max">
              {[...block.items, ...block.items].map((c, i) => {
                const copy = i >= block.items.length
                return (
                  <li
                    key={i}
                    aria-hidden={copy ? true : undefined}
                    className="trusted-slot flex shrink-0 px-3"
                  >
                    <article className="flex w-full flex-col overflow-hidden rounded-3xl border border-blue-200 bg-white shadow-sm dark:border-blue-400/20 dark:bg-[#0b1730] dark:shadow-none">
                      <div className="flex h-28 items-center justify-center border-b border-gray-200 bg-white px-8 dark:border-blue-400/20">
                        <Image
                          src={c.logo}
                          alt={copy ? "" : c.name}
                          width={c.logoW}
                          height={c.logoH}
                          sizes="180px"
                          className="max-h-16 w-auto object-contain"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-7">
                        <p className="mb-2 font-mono text-xs uppercase tracking-wider text-[#1769e8] dark:text-[#7cb8ff]">
                          {c.tag}
                        </p>
                        <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-neutral-100">
                          {c.name}
                        </h3>
                        <p className="mb-4 text-gray-600 dark:text-blue-100/75">{c.body}</p>
                        <Link
                          href={c.href}
                          tabIndex={copy ? -1 : undefined}
                          className="mt-auto inline-flex items-center gap-1 font-semibold text-[#1769e8] hover:underline dark:text-[#7cb8ff]"
                        >
                          {c.linkLabel} →
                        </Link>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ul>
          </div>
          <p className="text-center">
            <Link
              href={block.all.href}
              className={`font-semibold underline-offset-4 hover:underline ${ACCENT_TEXT}`}
            >
              {block.all.label} →
            </Link>
          </p>
        </div>
      )
  }
}

/** Sekcja treści: opis pod nagłówkiem = lead albo pierwszy akapit (jak na stronie OmniEnergy). */
function ContentSection({ s, band, locale }: { s: MesSection; band: boolean; locale: string }) {
  const [first, ...rest] = s.blocks
  const leadFromP = !s.lead && first?.type === "p"
  const description = s.lead ?? (!s.lead && first?.type === "p" ? first.text : undefined)
  const blocks = leadFromP ? rest : s.blocks
  return (
    <section id={s.id} className={`scroll-mt-24 ${band ? BAND : "py-20"}`}>
      <div className="container mx-auto px-4">
        <SectionHead title={s.title} description={description} />
        <div className="space-y-10">
          {blocks.map((b, i) => (
            <Block key={i} block={b} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** Temat strony w schema.org (WebPage.about), np. MES z odnośnikiem do Wikipedii. */
export type PillarAbout = { name: string; sameAs?: string }

export function PillarPage({
  locale,
  c,
  path,
  about,
}: {
  locale: string
  c: MesContent
  path: string
  about: PillarAbout
}) {
  const t = ui(locale)
  // Sekcja z blokiem wdrożeń — jej logotypy pokazujemy też pod nagłówkiem strony.
  const cases = c.sections
    .map((s) => ({ id: s.id, block: s.blocks.find((b) => b.type === "cases") }))
    .find((x): x is { id: string; block: Extract<MesBlock, { type: "cases" }> } => !!x.block)
  // 30.11: zrzut w nagłówku z danych (Andon hali — najnowszy ekran z widżetami).
  const heroScreen = c.hero.image

  const pageUrl = `${siteMetadata.siteUrl}${localizeHref(path, locale)}`
  const homeUrl = `${siteMetadata.siteUrl}${localizeHref("/", locale)}`
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: c.meta.title,
      description: c.meta.description,
      inLanguage: locale,
      isPartOf: { "@type": "WebSite", url: siteMetadata.siteUrl, name: "OmniMES" },
      about: { "@type": "Thing", ...about },
      mainEntity: {
        "@type": "SoftwareApplication",
        name: "OmniMES",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Manufacturing Execution System (MES)",
        operatingSystem: "Web, Linux, Windows",
        url: homeUrl,
        publisher: { "@id": `${siteMetadata.siteUrl}/#organization` },
      },
      publisher: { "@id": `${siteMetadata.siteUrl}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: c.breadcrumbHome, item: homeUrl },
        { "@type": "ListItem", position: 2, name: c.breadcrumb, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ]

  return (
    <main className="min-h-screen bg-white dark:bg-neutral-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className="relative mx-4 my-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-50 py-16 md:py-20 dark:from-blue-950/40 dark:via-indigo-950/20 dark:to-blue-950/40">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="min-w-0 space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 dark:border-blue-800/60 dark:bg-neutral-900/60">
                <span className="size-2 animate-pulse rounded-full bg-[#FF1CF7] motion-reduce:animate-none" />
                <span className={`font-medium ${ACCENT_TEXT}`}>{c.hero.badge}</span>
              </p>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                <span className="text-gray-900 dark:text-neutral-50">{c.hero.title}</span>{" "}
                <span className="bg-gradient-to-r from-[#1a8cff] to-[#7b3fff] bg-clip-text text-transparent">
                  {c.hero.titleHighlight}
                </span>
              </h1>
              <p className="text-lg leading-relaxed text-gray-600 md:text-xl dark:text-neutral-300">
                {c.hero.lead}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-tr from-[#1a8cff] to-[#7b3fff] px-8 py-4 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl"
                >
                  {c.hero.ctaDemo}
                  <Arrow />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-blue-200 bg-white px-8 py-4 font-semibold text-[#1769e8] transition-colors duration-300 hover:border-blue-400 dark:border-blue-800/60 dark:bg-neutral-900 dark:text-[#7cb8ff]"
                >
                  {c.hero.ctaContact}
                </Link>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
                {c.hero.facts.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 font-medium text-gray-700 dark:text-neutral-300"
                  >
                    <span className="flex size-8 items-center justify-center rounded-full bg-blue-100 text-[#1769e8] dark:bg-blue-900/50 dark:text-[#7cb8ff]">
                      <CheckIcon className="size-5" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 space-y-4">
              <div className="overflow-hidden rounded-2xl border-4 border-white shadow-2xl dark:border-neutral-800">
                <ZoomableImage
                  src={heroScreen.src}
                  alt={c.hero.imageAlt}
                  width={heroScreen.w}
                  height={heroScreen.h}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  zoomLabel={t.zoom}
                  closeLabel={t.close}
                  priority
                />
              </div>
              <dl className="grid grid-cols-3 gap-3">
                {c.hero.stats.map((st) => (
                  <div
                    key={st.value}
                    className="rounded-2xl border border-blue-100 bg-white/80 p-4 dark:border-blue-800/60 dark:bg-neutral-900/60"
                  >
                    <dt className="text-xs leading-snug text-gray-600 dark:text-neutral-400">
                      {st.label}
                    </dt>
                    <dd className={`mt-1 text-xl font-bold md:text-2xl ${ACCENT_TEXT}`}>
                      {st.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 30.11: problemy na produkcji zaraz pod nagłówkiem + logotypy wdrożeń */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_300px]">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl dark:text-neutral-50">
                {c.pains.title}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {c.pains.items.map((item) => (
                  <li key={item} className={`flex items-start gap-3 p-4 ${WHITE_CARD}`}>
                    <span
                      aria-hidden="true"
                      className="mt-2 size-2 shrink-0 rounded-full bg-gradient-to-tr from-[#1a8cff] to-[#7b3fff]"
                    />
                    <span className="text-gray-700 dark:text-neutral-300">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-lg font-semibold text-gray-900 dark:text-neutral-100">
                {c.pains.answer}
              </p>
              <a
                href={`#${c.sections[0].id}`}
                className={`inline-flex items-center gap-1 font-semibold hover:underline ${ACCENT_TEXT}`}
              >
                {c.pains.more} ↓
              </a>
            </div>
            {cases && (
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-neutral-400">
                  {c.pains.logosLabel}
                </p>
                <ul className="grid grid-cols-3 gap-3 lg:grid-cols-1">
                  {cases.block.items.map((item) => (
                    <li key={item.name}>
                      <a
                        href={`#${cases.id}`}
                        className="flex h-16 items-center justify-center rounded-2xl border border-gray-200 bg-white px-4 shadow-sm hover:border-[#2b7bff] lg:h-20 dark:border-white/10"
                      >
                        <Image
                          src={item.logo}
                          alt={item.name}
                          width={item.logoW}
                          height={item.logoH}
                          sizes="160px"
                          className="max-h-10 w-auto object-contain lg:max-h-12"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {c.sections.map((s, i) => (
        <ContentSection key={s.id} s={s} band={i % 2 === 0} locale={locale} />
      ))}

      {/* BO-1562: sekcja „Biznes widzi wynik, IT widzi solidną technologię” (zdjęta ze strony głównej
          w BO-1557) — po sekcji o OmniMES, przed FAQ. Pas tła na przemian z sekcjami treści. */}
      <div className={`scroll-mt-24 ${c.sections.length % 2 === 0 ? BAND_BG : ""}`}>
        <div className="container mx-auto px-4">
          <TechTrust />
        </div>
      </div>

      {/* FAQ */}
      <section id="faq" className={`scroll-mt-24 ${c.sections.length % 2 === 1 ? BAND : "py-20"}`}>
        <div className="container mx-auto px-4">
          <SectionHead title={c.faqTitle} />
          <div className="mx-auto max-w-4xl space-y-4">
            {c.faq.map(({ q, a }) => (
              <details key={q} className={`group p-6 ${WHITE_CARD}`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-gray-900 dark:text-neutral-100">
                  <h3 className="inline">{q}</h3>
                  <span
                    aria-hidden="true"
                    className={`text-2xl leading-none transition-transform group-open:rotate-45 ${ACCENT_TEXT}`}
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-gray-700 dark:text-neutral-300">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Przeczytaj więcej */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SectionHead title={c.related.title} />
          <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
            {c.related.items.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="flex h-full items-center rounded-2xl border border-gray-200 bg-gray-50 p-5 font-semibold text-gray-800 transition-colors hover:border-[#2b7bff] hover:text-[#1769e8] dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-200 dark:hover:text-[#7cb8ff]"
                >
                  {r.label} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-4 my-8 rounded-3xl bg-gradient-to-br from-[#1a8cff] via-[#7b3fff] to-[#b249f8] py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center text-white">
            <h2 className="mb-6 text-3xl font-bold md:text-5xl">{c.cta.title}</h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-blue-50 md:text-xl">{c.cta.text}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-white px-10 py-5 text-lg font-bold text-[#1769e8] transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
              >
                {c.cta.demo}
                <Arrow />
              </Link>
              <a
                href="https://cloud.omnimes.com"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 bg-white/10 px-10 py-5 text-lg font-bold text-white transition-transform duration-300 hover:scale-105 hover:border-white hover:bg-white/20"
              >
                {c.cta.cloud}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 bg-white/10 px-10 py-5 text-lg font-bold text-white transition-transform duration-300 hover:scale-105 hover:border-white hover:bg-white/20"
              >
                {c.cta.contact}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
