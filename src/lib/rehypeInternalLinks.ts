import { getDocuments } from "outstatic/server"
import { visit } from "unist-util-visit"

import { localizeHref } from "@/lib/localizeHref"
import { pairTranslations, SEO_LOCALES, TranslatableDoc } from "@/lib/seo"

// BO-1589: linki wewnętrzne we wpisach (Outstatic, markdown) bywały pisane tak, że kończyły się
// przekierowaniem: https://www.omnimes.com/..., /blog/<slug> bez języka, /pl/aktualności/<slug>,
// wpis PL linkujący angielski slug (i odwrotnie). Google zgłaszał takie adresy jako „Strona zawiera
// przekierowanie” i marnował na nie budżet skanowania. Wtyczka poprawia je przy budowie strony,
// więc nowy wpis z takim linkiem nie tworzy kolejnych przekierowań.

const OWN_HOST = /^https?:\/\/(www\.)?omnimes\.com(?=\/|$|[?#])/i
const LOCALE_PREFIX = /^\/(pl|en|de)(?=\/|$)/
const ARTICLE = /^\/(pl|en|de)\/(blog|news|implementation)\/([^/?#]+)\/?([?#].*)?$/
const LEGACY_NEWS = /^\/(pl|en|de)\/(?:aktualno%C5%9Bci|aktualności|aktualnosci)\/([^/?#]+)/i
const SECTIONS: Record<string, string> = { blog: "posts", news: "news", implementation: "implementation" }

type Pairs = Map<string, Record<string, string>>
const cache = new Map<string, Pairs>()

function pairsFor(collection: string): Pairs {
  let pairs = cache.get(collection)
  if (!pairs) {
    const docs = getDocuments(collection, ["slug", "lang", "publishedAt", "status", "translation"]).filter(
      (d) => d.status === "published"
    )
    pairs = pairTranslations(docs as TranslatableDoc[])
    cache.set(collection, pairs)
  }
  return pairs
}

/** Adres artykułu w danym języku; gdy wersji w tym języku nie ma — w języku oryginału. */
function articlePath(collection: string, slug: string, locale: string) {
  const pairs = pairsFor(collection)
  for (const lang of SEO_LOCALES) {
    const languages = pairs.get(`${lang}:${slug}`)
    if (languages) {
      return languages[locale] ? { locale, slug: languages[locale] } : { locale: lang, slug }
    }
  }
  return undefined
}

export function normalizeInternalHref(href: string, locale: string): string {
  let path = href.trim()
  if (OWN_HOST.test(path)) path = path.replace(OWN_HOST, "") || "/"
  if (!path.startsWith("/") || path.startsWith("//")) return href
  if (path === "/" || path.startsWith("/?") || path.startsWith("/#")) return `/${locale}${path.slice(1)}`

  const legacy = path.match(LEGACY_NEWS)
  if (legacy) path = path.replace(LEGACY_NEWS, `/${legacy[1]}/news/${legacy[2]}`)

  if (!LOCALE_PREFIX.test(path)) {
    // /blog/x, /contact, /tags/mes … → wersja w języku wpisu
    const localized = localizeHref(path, locale)
    path = localized.startsWith(`/${locale}`) ? localized : `/${locale}${localized}`
  }

  const article = path.match(ARTICLE)
  if (article) {
    const [, linkLocale, section, slug, rest = ""] = article
    const target = linkLocale === "de" ? "en" : linkLocale
    const resolved = articlePath(SECTIONS[section], decodeURIComponent(slug), target)
    if (resolved) return `/${resolved.locale}/${section}/${resolved.slug}${rest}`
  }
  return path
}

export default function rehypeInternalLinks(options: { locale?: string } = {}) {
  const locale = options.locale && SEO_LOCALES.includes(options.locale as "pl") ? options.locale : "pl"
  return (tree: unknown) => {
    visit(tree as never, "element", (node: { tagName?: string; properties?: Record<string, unknown> }) => {
      if (node.tagName !== "a" || typeof node.properties?.href !== "string") return
      node.properties.href = normalizeInternalHref(node.properties.href, locale)
    })
  }
}
