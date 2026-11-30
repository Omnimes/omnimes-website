// src/app/[locale]/(marketing)/system-mes/page.tsx
// BO-1553: strona filarowa „System MES” — /pl/system-mes, /en/mes-system.
// Server component: cała treść (src/data/systemMes.ts) jest w HTML z serwera.
import { ReactNode } from "react"
import Image from "next/image"
import { getLocalePrimaryDialects } from "@/data/locales"
import { siteMetadata } from "@/data/siteMetadata"
import { MesBlock, MesIcon, systemMesContent } from "@/data/systemMes"
import { setRequestLocale } from "next-intl/server"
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
import { genPageMetadata } from "@/app/seo"

const PATH = "/system-mes"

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

function IconBadge({ icon, size = "md" }: { icon: MesIcon; size?: "md" | "lg" }) {
  const Icon = ICONS[icon]
  const box = size === "lg" ? "size-14 rounded-2xl" : "size-12 rounded-xl"
  return (
    <span
      aria-hidden="true"
      className={`${box} flex shrink-0 items-center justify-center bg-gradient-to-tr from-[#FF1CF7]/15 to-[#b249f8]/20 text-[#7c3aed] ring-1 ring-purple-200 dark:text-[#c4a7ff] dark:ring-purple-800/60`}
    >
      <Icon className={size === "lg" ? "size-7" : "size-6"} />
    </span>
  )
}

function content(locale: string) {
  return systemMesContent[locale === "pl" ? "pl" : "en"]
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const c = content(locale)
  return genPageMetadata({
    title: c.meta.title,
    description: c.meta.description,
    keywords: c.meta.keywords,
    localeShort: getLocalePrimaryDialects(locale),
    locale,
    path: PATH,
  })
}

/** Tekst z linkami w formacie [etykieta](/sciezka) → węzły React z lokalizowanymi linkami. */
function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(
      <Link
        key={m.index}
        href={m[2]}
        className="font-medium text-[#7c3aed] underline decoration-[#7c3aed]/40 underline-offset-2 hover:decoration-[#7c3aed] dark:text-[#c4a7ff]"
      >
        {m[1]}
      </Link>
    )
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

function Check() {
  return (
    <svg
      aria-hidden="true"
      className="mt-1 size-5 shrink-0 text-[#b249f8]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}

function Block({ block }: { block: MesBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-lg leading-8 text-gray-700 dark:text-neutral-300">
          <RichText text={block.text} />
        </p>
      )
    case "list":
      return (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-lg text-gray-700 dark:text-neutral-300"
            >
              <Check />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      )
    case "callout":
      return (
        <div className="rounded-2xl border-l-4 border-[#b249f8] bg-purple-50 p-6 dark:bg-purple-950/30">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#7c3aed] dark:text-[#c4a7ff]">
            {block.title}
          </p>
          <p className="text-lg font-medium text-gray-900 dark:text-neutral-100">{block.text}</p>
        </div>
      )
    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-neutral-800">
          <table className="w-full min-w-[640px] text-left text-sm md:text-base">
            <thead className="bg-gray-50 dark:bg-neutral-900">
              <tr>
                {block.head.map((h, i) => (
                  <th
                    key={i}
                    scope="col"
                    className={`px-4 py-3 font-semibold text-gray-900 dark:text-neutral-100 ${
                      h === "MES" ? "bg-purple-100 dark:bg-purple-950/50" : ""
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-gray-200 dark:border-neutral-800">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th
                        key={i}
                        scope="row"
                        className="px-4 py-3 font-semibold text-gray-900 dark:text-neutral-100"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td
                        key={i}
                        className={`px-4 py-3 text-gray-700 dark:text-neutral-300 ${
                          i === 2 ? "bg-purple-50 font-medium dark:bg-purple-950/30" : ""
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
    case "cards":
      return (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((card) => (
            <div
              key={card.title}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
            >
              {card.icon && (
                <div className="mb-4">
                  <IconBadge icon={card.icon} />
                </div>
              )}
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-neutral-50">
                {card.title}
              </h3>
              <p className="mb-4 text-gray-600 dark:text-neutral-400">{card.body}</p>
              {card.href && (
                <Link
                  href={card.href}
                  className="mt-auto inline-flex items-center gap-1 font-medium text-[#7c3aed] hover:underline dark:text-[#c4a7ff]"
                >
                  {card.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
      )
    case "steps":
      return (
        <ol className="space-y-4">
          {block.items.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-neutral-50">{step.title}</h3>
                <p className="text-gray-600 dark:text-neutral-400">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      )
    case "isa95":
      // Piramida ISA-95: poziom 4 (ERP) na górze, najwęższy; MES wyróżniony.
      return (
        <figure className="space-y-2">
          {block.levels.map((lv, i) => {
            const mes = lv.level === "3"
            const width = ["md:w-[64%]", "md:w-[73%]", "md:w-[82%]", "md:w-[91%]", "md:w-full"][i]
            return (
              <div
                key={lv.level}
                className={`mx-auto flex w-full items-center gap-4 rounded-2xl px-5 py-4 ${width} ${
                  mes
                    ? "bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] text-white shadow-lg shadow-purple-500/20"
                    : "border border-gray-200 bg-gray-50 dark:border-neutral-800 dark:bg-neutral-900"
                }`}
              >
                {mes ? (
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/20"
                  >
                    {(() => {
                      const Icon = ICONS[lv.icon]
                      return <Icon className="size-6" />
                    })()}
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
    case "cta":
      // 30.11: przycisk kontaktu w środku strony.
      return (
        <aside className="flex flex-col gap-5 rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 via-fuchsia-50 to-blue-50 p-6 md:flex-row md:items-center md:justify-between md:p-8 dark:border-purple-800/60 dark:from-purple-950/40 dark:via-fuchsia-950/20 dark:to-blue-950/40">
          <div className="space-y-1">
            <p className="text-xl font-bold text-gray-900 dark:text-neutral-50">{block.title}</p>
            <p className="text-gray-700 dark:text-neutral-300">{block.text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href={block.primary.href}
              className="rounded-full bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] px-6 py-3 font-semibold text-white shadow-md transition-transform duration-300 hover:scale-105"
            >
              {block.primary.label}
            </Link>
            {block.secondary && (
              <Link
                href={block.secondary.href}
                className="rounded-full border-2 border-purple-200 bg-white px-6 py-3 font-semibold text-[#7c3aed] hover:border-purple-400 dark:border-purple-800/60 dark:bg-neutral-900 dark:text-[#c4a7ff]"
              >
                {block.secondary.label}
              </Link>
            )}
          </div>
        </aside>
      )
    case "cases":
      // 30.11: wdrożenia i partnerzy (dowód społeczny) z linkami do opisów realizacji.
      return (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {block.items.map((c) => (
              <article
                key={c.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
              >
                <div className="flex h-32 items-center justify-center bg-white p-6">
                  <Image
                    src={c.logo}
                    alt={c.name}
                    width={1200}
                    height={630}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-gray-200 p-6 dark:border-neutral-800">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#7c3aed] dark:text-[#c4a7ff]">
                    {c.tag}
                  </p>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-neutral-50">
                    {c.name}
                  </h3>
                  <p className="mb-4 text-gray-600 dark:text-neutral-400">{c.body}</p>
                  <Link
                    href={c.href}
                    className="mt-auto inline-flex items-center gap-1 font-medium text-[#7c3aed] hover:underline dark:text-[#c4a7ff]"
                  >
                    {c.linkLabel} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <Link
            href={block.all.href}
            className="inline-flex items-center gap-1 font-semibold text-[#7c3aed] hover:underline dark:text-[#c4a7ff]"
          >
            {block.all.label} →
          </Link>
        </div>
      )
    case "screens":
      return (
        <div className="grid gap-6 md:grid-cols-2">
          {block.items.map((sc) => (
            <figure
              key={sc.src}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              <a
                href={sc.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden"
              >
                <div className="flex items-center gap-1.5 border-b border-gray-200 bg-gray-50 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-800/60">
                  <span className="size-2.5 rounded-full bg-red-400" />
                  <span className="size-2.5 rounded-full bg-yellow-400" />
                  <span className="size-2.5 rounded-full bg-green-400" />
                </div>
                <Image
                  src={sc.src}
                  alt={sc.alt}
                  width={1400}
                  height={875}
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                  className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>
              <figcaption className="space-y-1 p-5">
                <p className="font-semibold text-gray-900 dark:text-neutral-50">{sc.title}</p>
                <p className="text-sm text-gray-600 dark:text-neutral-400">{sc.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      )
  }
}

export default async function SystemMesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const c = content(locale)
  // Sekcja z blokiem wdrożeń — jej logotypy pokazujemy też pod nagłówkiem strony.
  const cases = c.sections
    .map((s) => ({ id: s.id, block: s.blocks.find((b) => b.type === "cases") }))
    .find((x): x is { id: string; block: Extract<MesBlock, { type: "cases" }> } => !!x.block)

  const pageUrl = `${siteMetadata.siteUrl}${localizeHref(PATH, locale)}`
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
      about: {
        "@type": "Thing",
        name: "Manufacturing Execution System (MES)",
        sameAs: "https://en.wikipedia.org/wiki/Manufacturing_execution_system",
      },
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

      <nav aria-label="breadcrumb" className="container mx-auto px-4 pt-6 text-sm">
        <ol className="flex gap-2 text-gray-500 dark:text-neutral-400">
          <li>
            <Link href="/" className="hover:underline">
              {c.breadcrumbHome}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-gray-900 dark:text-neutral-100">
            {c.breadcrumb}
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="relative mx-4 my-6 overflow-hidden rounded-3xl bg-gradient-to-br from-purple-50 via-fuchsia-50 to-blue-50 py-14 md:py-20 dark:from-purple-950/40 dark:via-fuchsia-950/20 dark:to-blue-950/40">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="min-w-0 space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-2 text-sm font-medium text-[#7c3aed] dark:border-purple-800/60 dark:bg-neutral-900/60 dark:text-[#c4a7ff]">
                <span className="size-2 rounded-full bg-[#b249f8]" />
                {c.hero.badge}
              </p>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                <span className="text-gray-900 dark:text-neutral-50">{c.hero.title}</span>{" "}
                <span className="bg-gradient-to-r from-[#FF1CF7] to-[#b249f8] bg-clip-text text-transparent">
                  {c.hero.titleHighlight}
                </span>
              </h1>
              <p className="text-lg leading-relaxed text-gray-700 md:text-xl dark:text-neutral-300">
                {c.hero.lead}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] px-7 py-3.5 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105"
                >
                  {c.hero.ctaDemo}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-purple-200 bg-white px-7 py-3.5 font-semibold text-[#7c3aed] hover:border-purple-400 dark:border-purple-800/60 dark:bg-neutral-900 dark:text-[#c4a7ff]"
                >
                  {c.hero.ctaContact}
                </Link>
              </div>
            </div>
            <div className="min-w-0 space-y-4">
              <div className="overflow-hidden rounded-2xl border-4 border-white shadow-2xl dark:border-neutral-800">
                <Image
                  src="/images/hero/factory-poster.jpg"
                  alt={c.hero.imageAlt}
                  width={1600}
                  height={900}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  priority
                  className="h-auto w-full"
                />
              </div>
              <ul className="grid gap-3 sm:grid-cols-3">
                {c.hero.facts.map((f) => (
                  <li
                    key={f}
                    className="rounded-xl bg-white/80 p-3 text-sm font-medium text-gray-800 shadow-sm dark:bg-neutral-900/70 dark:text-neutral-200"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 30.11: problemy na produkcji zaraz pod nagłówkiem + logotypy wdrożeń */}
      <section className="container mx-auto px-4 pt-4">
        <div className="grid gap-8 rounded-3xl border border-gray-200 p-6 md:p-10 lg:grid-cols-[1fr_320px] dark:border-neutral-800">
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl dark:text-neutral-50">
              {c.pains.title}
            </h2>
            <ul className="space-y-3">
              {c.pains.items.map((item) => (
                <li key={item} className="flex gap-3 text-lg text-gray-700 dark:text-neutral-300">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-2 shrink-0 rounded-full bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8]"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-lg font-semibold text-gray-900 dark:text-neutral-100">
              {c.pains.answer}
            </p>
            <a
              href={`#${c.sections[0].id}`}
              className="inline-flex items-center gap-1 font-semibold text-[#7c3aed] hover:underline dark:text-[#c4a7ff]"
            >
              {c.pains.more} ↓
            </a>
          </div>
          {cases && (
            <div className="space-y-4 lg:border-l lg:border-gray-200 lg:pl-8 dark:lg:border-neutral-800">
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-neutral-400">
                {c.pains.logosLabel}
              </p>
              <ul className="grid grid-cols-3 gap-3 lg:grid-cols-1">
                {cases.block.items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={`#${cases.id}`}
                      className="flex h-16 items-center justify-center rounded-xl border border-gray-200 bg-white p-2 hover:border-[#b249f8] lg:h-20 dark:border-neutral-800"
                    >
                      <Image
                        src={item.logo}
                        alt={item.name}
                        width={1200}
                        height={630}
                        sizes="160px"
                        className="h-full w-auto object-contain"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <div className="container mx-auto grid grid-cols-1 gap-12 px-4 py-10 lg:grid-cols-[260px_1fr]">
        {/* Spis treści */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav
            aria-label={c.tocTitle}
            className="rounded-2xl border border-gray-200 p-5 dark:border-neutral-800"
          >
            <p className="mb-3 font-semibold text-gray-900 dark:text-neutral-100">{c.tocTitle}</p>
            <ol className="space-y-2 text-sm">
              {c.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-gray-600 hover:text-[#7c3aed] dark:text-neutral-400 dark:hover:text-[#c4a7ff]"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="text-gray-600 hover:text-[#7c3aed] dark:text-neutral-400 dark:hover:text-[#c4a7ff]"
                >
                  {c.faqTitle}
                </a>
              </li>
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 space-y-16">
          {c.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl dark:text-neutral-50">
                {s.title}
              </h2>
              {s.lead && <p className="text-xl text-gray-600 dark:text-neutral-400">{s.lead}</p>}
              {s.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </section>
          ))}

          <section id="faq" className="scroll-mt-24 space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl dark:text-neutral-50">
              {c.faqTitle}
            </h2>
            <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200 dark:divide-neutral-800 dark:border-neutral-800">
              {c.faq.map(({ q, a }) => (
                <details key={q} className="group p-5" open={false}>
                  <summary className="cursor-pointer list-none text-lg font-semibold text-gray-900 dark:text-neutral-100">
                    <h3 className="inline">{q}</h3>
                  </summary>
                  <p className="mt-3 text-gray-700 dark:text-neutral-300">{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-neutral-50">
              {c.related.title}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {c.related.items.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="block rounded-xl border border-gray-200 p-4 font-medium text-gray-800 hover:border-[#b249f8] hover:text-[#7c3aed] dark:border-neutral-800 dark:text-neutral-200 dark:hover:text-[#c4a7ff]"
                  >
                    {r.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl bg-gradient-to-tr from-[#2a0b45] to-[#0b1d4a] p-8 text-white md:p-12">
            <h2 className="mb-3 text-3xl font-bold">{c.cta.title}</h2>
            <p className="mb-6 max-w-2xl text-lg text-gray-200">{c.cta.text}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/demo"
                className="rounded-full bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] px-7 py-3 font-semibold text-white"
              >
                {c.cta.demo}
              </Link>
              <a
                href="https://cloud.omnimes.com"
                className="rounded-full border-2 border-white/40 px-7 py-3 font-semibold text-white hover:border-white"
              >
                {c.cta.cloud}
              </a>
              <Link
                href="/contact"
                className="rounded-full border-2 border-white/40 px-7 py-3 font-semibold text-white hover:border-white"
              >
                {c.cta.contact}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
