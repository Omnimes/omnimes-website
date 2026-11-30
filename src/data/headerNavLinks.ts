import { IconType } from "react-icons/lib"
import {
  LuBookOpen,
  LuCircleHelp,
  LuHistory,
  LuImages,
  LuMessageCircle,
  LuNewspaper,
  LuYoutube,
} from "react-icons/lu"

// BO-1554: menu główne. Dwie pozycje produktowe (kategoria + marka pod spodem),
// potem zwykłe linki, menu „Zasoby” i przycisk „Kontakt”.
export const headerProductLinks: ProductLink[] = [
  // BO-1553: strona „System MES” — link z każdej podstrony
  {
    href: "/system-mes",
    title: "system-mes",
    sub: "system-mes-sub",
    // BO-1566: marka w kolorze produktu (OmniMES niebieski, OmniEnergy zielony)
    tone: "text-[#1a7dff] dark:text-[#6ea8ff]",
  },
  {
    href: "/omnienergy",
    title: "energy",
    sub: "energySub",
    aria: "energyTitle",
    tone: "text-emerald-600 dark:text-emerald-400",
  },
]

export const headerNavLinks: NavLink[] = [
  { href: "/", title: "home" },
  { href: "/implementation", title: "implementation" },
  { href: "/blog", title: "blog" },
  { href: "/about", title: "about" },
]

export const headerContactLink: NavLink = { href: "/contact", title: "contact" }

// Menu „Zasoby” (dawniej „OmniMES ▾” z FAQ i Galerią oraz osobne „Dokumentacja ▾”).
// Oferta (/offer, wyłączona 2026-05-08), Funkcje (/project, 2026-05-11) i Pulpit demo
// zostają poza menu.
export const headerResources: ResourceSection[] = [
  {
    title: "resourcesHelp",
    items: [
      {
        href: "https://docs.omnimes.com/s/1c357062-fcc1-4fbe-a88e-09285cda6e02/doc/wstep-XMdRkBsh9c",
        hrefByLocale: {
          pl: "https://docs.omnimes.com/s/1c357062-fcc1-4fbe-a88e-09285cda6e02/doc/wstep-XMdRkBsh9c",
          en: "https://docs.omnimes.com/s/cb8b19e0-ec6d-4e1a-8690-b0ddd67ad1cd/doc/introduction-98dAKUj3hP",
        },
        title: "documentation",
        desc: "docsDesc",
        icon: LuBookOpen,
        color: "#0070f0",
        external: true,
      },
      {
        href: "https://cloud.omnimes.com/askme?lang=pl",
        hrefByLocale: {
          pl: "https://cloud.omnimes.com/askme?lang=pl",
          en: "https://cloud.omnimes.com/askme?lang=en",
        },
        title: "chatDocs",
        desc: "chatDocsDesc",
        icon: LuMessageCircle,
        color: "#18c964",
        external: true,
      },
      {
        href: "https://www.youtube.com/@omni-mes",
        title: "coursesVideo",
        desc: "coursesDesc",
        icon: LuYoutube,
        color: "#f31260",
        external: true,
      },
      {
        href: "/faq",
        hrefByLocale: {
          en: "https://docs.omnimes.com/s/cb8b19e0-ec6d-4e1a-8690-b0ddd67ad1cd/doc/faq-IFQjCNYt1Q",
          pl: "https://docs.omnimes.com/s/1c357062-fcc1-4fbe-a88e-09285cda6e02/doc/faq-XN4QKuFPZL",
        },
        title: "faq",
        desc: "faqShortDesc",
        icon: LuCircleHelp,
        color: "#9455d3",
        external: true,
      },
    ],
  },
  {
    title: "resourcesNewsSection",
    items: [
      {
        href: "/news",
        title: "news",
        desc: "newsShortDesc",
        icon: LuNewspaper,
        color: "#b249f8",
      },
      {
        href: "/changelog",
        title: "changelog",
        desc: "changelogDesc",
        icon: LuHistory,
        color: "#c7861f",
      },
      {
        href: "/gallery",
        title: "gallery",
        desc: "galleryShortDesc",
        icon: LuImages,
        color: "#0e9384",
      },
    ],
  },
]

export const resolveResourceHref = (item: ResourceLink, locale: string) =>
  item.hrefByLocale?.[locale === "en" ? "en" : "pl"] ?? item.href

type ProductLink = {
  href: string
  /** Klucz tłumaczenia: kategoria (duży tekst). */
  title: string
  /** Klucz tłumaczenia: marka (mały tekst pod spodem). */
  sub: string
  /** Klucz tłumaczenia pełnej nazwy (title/aria-label), gdy inna niż tytuł. */
  aria?: string
  /** Klasy koloru marki (podpis produktu i aktywna pozycja). */
  tone: string
}

type NavLink = {
  href: string
  title: string
  external?: boolean
}

export type ResourceLink = {
  href: string
  /** When set, overrides `href` based on active locale (used for external locale-specific docs). */
  hrefByLocale?: { en: string; pl: string }
  title: string
  icon: IconType
  desc: string
  color: string
  external?: boolean
}

type ResourceSection = { title: string; items: ResourceLink[] }
