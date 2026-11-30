import Image from "next/image"
import { COMPANY } from "@/data/company"
import { useLocale, useTranslations } from "next-intl"

import Link from "@/components/LocaleLink"

import { Company } from "./Company"
import { CompanyMap } from "./CompanyMap"
import { Heading } from "./ui/Heading"

const Stats = () => {
  const t = useTranslations("Team")
  // stat2 (5+ branż) wyłączone (2026-05-11) na życzenie. Klucze zostają w i18n
  // (Team.stat2Value / stat2Label) na wypadek przywrócenia.
  const items = [
    { value: t("stat1Value"), label: t("stat1Label") },
    { value: t("stat3Value"), label: t("stat3Label") },
    { value: t("stat4Value"), label: t("stat4Label") },
  ]
  return (
    <div className="mx-auto max-w-screen-lg pt-16">
      <Heading text={t("statsTitle")} />
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
        {items.map((item) => (
          <div
            key={item.label}
            className="border-default-200 dark:bg-content1/60 rounded-xl border bg-white/60 px-4 py-6 text-center shadow-sm backdrop-blur-sm"
          >
            <div className="bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
              {item.value}
            </div>
            <div className="mt-2 text-sm text-gray-600 md:text-base dark:text-gray-400">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// BO-1558: trzy realizacje z logami klientów
const CASES = [
  {
    key: "caseChp",
    name: "CHP Group",
    logo: "/images/clients/jasne/chp-group.webp",
    slug: {
      pl: "chp-group-monitoring-wypalarek-blach",
      en: "chp-group-sheet-metal-cutting-machine-monitoring",
    },
  },
  {
    key: "caseRelpol",
    name: "Relpol",
    logo: "/images/clients/jasne/relpol.webp",
    slug: {
      pl: "relpol-partnerstwo-inteligentna-siec-pomiarow-energii",
      en: "relpol-partnership-smart-energy-metering-network",
    },
  },
  {
    key: "caseEldrew",
    name: "Eldrew",
    logo: "/images/clients/jasne/eldrew.webp",
    slug: {
      pl: "eldrew-producent-opakowan-drewnianych",
      en: "eldrew-manufacturer-of-wooden-packaging",
    },
  },
] as const

const Cases = () => {
  const a = useTranslations("About")
  const locale = useLocale() === "en" ? "en" : "pl"
  return (
    <div className="mx-auto max-w-screen-lg pt-16 text-left">
      <h2 className="text-center text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
        {a("casesTitle")}
      </h2>
      <p className="mt-3 text-center text-gray-700 dark:text-gray-300">{a("casesIntro")}</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {CASES.map((c) => (
          <Link
            key={c.key}
            href={`/implementation/${c.slug[locale]}`}
            className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-colors hover:border-[#b249f8] dark:border-gray-700 dark:bg-gray-900/40"
          >
            <div className="flex h-20 items-center justify-center rounded-xl border border-gray-200 bg-white px-6 dark:border-white/10">
              <Image
                src={c.logo}
                alt={c.name}
                width={200}
                height={80}
                className="max-h-12 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">{c.name}</p>
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{a(c.key)}</p>
            <span className="mt-4 text-sm font-semibold text-[#b249f8]">{a("casesCta")} →</span>
          </Link>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Link href="/implementation" className="font-semibold text-[#b249f8] hover:underline">
          {a("casesAll")} →
        </Link>
      </div>
    </div>
  )
}

const CompanyData = () => {
  const a = useTranslations("About")
  const f = useTranslations("Footer")
  return (
    <div className="mx-auto grid max-w-screen-lg gap-8 pt-16 text-left md:grid-cols-2">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
          {a("dataTitle")}
        </h2>
        <dl className="mt-6 space-y-4 text-gray-800 dark:text-gray-200">
          <div>
            <dt className="text-sm text-gray-600 dark:text-gray-400">{COMPANY.name}</dt>
            <dd>
              {COMPANY.street}, {COMPANY.city}
            </dd>
          </div>
          <div className="flex gap-8">
            <div>
              <dt className="text-sm text-gray-600 dark:text-gray-400">{f("nip")}</dt>
              <dd>{COMPANY.nip}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-600 dark:text-gray-400">REGON</dt>
              <dd>{COMPANY.regon}</dd>
            </div>
          </div>
          <div>
            <dt className="text-sm text-gray-600 dark:text-gray-400">{a("phone")}</dt>
            <dd>
              <a href={COMPANY.phoneHref} className="font-semibold hover:underline">
                {COMPANY.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-gray-600 dark:text-gray-400">{a("email")}</dt>
            <dd>
              <a href={`mailto:${COMPANY.email}`} className="font-semibold hover:underline">
                {COMPANY.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <CompanyMap />
    </div>
  )
}

const CtaBlock = () => {
  const t = useTranslations("Team")
  return (
    <div className="border-default-200 to-default-100/40 dark:from-default-50/40 mx-auto mt-16 max-w-screen-lg rounded-2xl border bg-gradient-to-br from-white/40 px-6 py-10 text-center dark:to-black/40">
      <h3 className="text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
        {t("ctaTitle")}
      </h3>
      <p className="mx-auto mt-3 max-w-2xl text-base text-gray-600 dark:text-gray-400">
        {t("ctaSubtitle")}
      </p>
      <div className="mt-6 flex items-center justify-center">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] px-6 py-3 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
        >
          {t("ctaContact")}
        </Link>
      </div>
    </div>
  )
}

export const Team = () => {
  return (
    <div className="mx-auto max-w-screen-xl py-8 text-center lg:py-16">
      <Company />
      {/* BO-1558: szary akapit „descriptionCompany” zastąpiony wstępem w <Company /> */}
      <Stats />
      <Cases />
      <CompanyData />
      <CtaBlock />
      {/* Sekcja zespołu wyłączona (2026-05-11) — bez imion i twarzy. Treść zachowana w i18n (descriptionTeam, tilte) i w TeamsData. */}
      {/* <div className="mx-auto mb-8 max-w-screen-lg pt-16 lg:mb-16">
        <Heading text={t("tilte")} />
        <DescriptionPrimary text={t("descriptionTeam")} />
      </div>
      <div className="flex flex-col items-center gap-8 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:gap-16">
        {TeamsData.map((author: Teams) => {
          const { name, avatar, occupation, github, linkedin } = author
          return (
            <CardAuthor
              key={name}
              image={avatar}
              name={name}
              occupation={occupation}
              github={github}
              linkedin={linkedin}
            />
          )
        })}
      </div> */}
    </div>
  )
}
