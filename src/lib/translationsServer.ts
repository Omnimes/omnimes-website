import { readFileSync } from "node:fs"
import path from "node:path"
import { getDocuments, load } from "outstatic/server"

import { pairTranslations, SEO_LOCALES, TranslatableDoc } from "@/lib/seo"

// BO-1426: language versions of an article (slug per locale), shared by
// hreflang metadata, the language switcher and the sitemap.
export async function getArticleLanguages(
  collection: string,
  slug: string,
  lang: string
): Promise<Record<string, string>> {
  // BO-1589: getDocuments czyta frontmatter z plików — load() korzysta z metadata.json,
  // w którym nie ma pola `translation` (jawne łączenie wersji językowych).
  const docs = getDocuments(collection, ["slug", "lang", "publishedAt", "status", "translation"]).filter(
    (d) => d.status === "published"
  ) as TranslatableDoc[]
  return pairTranslations(docs).get(`${lang}:${slug}`) ?? { [lang]: slug }
}

/** Slug of the same article in `targetLocale`, or null when there is no translation. */
export async function findTranslatedSlugIn(
  collection: string,
  slug: string,
  targetLocale: string
): Promise<string | null> {
  const db = await load()
  const source = await db.find<TranslatableDoc>({ collection, slug }, ["lang"]).first()
  if (!source || (source.lang ?? "pl") === targetLocale) return null
  const languages = await getArticleLanguages(collection, slug, source.lang ?? "pl")
  return languages[targetLocale] ?? null
}

/**
 * BO-1582: where to send a request for an article that does not exist in `targetLocale`.
 * GSC reported 404 / soft 404 for addresses with the slug in another language
 * (/en/blog/<PL slug>, /pl/news/<EN slug>) and for old German articles (DE is not served).
 * Order: translation in `targetLocale` → the article in its own language (PL/EN) →
 * for a DE article, the PL/EN version published at the same time (target locale first, then EN, then PL).
 * Returns null when nothing matches (the page then answers 404).
 */
export async function findArticleRedirect(
  collection: string,
  slug: string,
  targetLocale: string
): Promise<{ locale: string; slug: string } | null> {
  const db = await load()
  const source =
    (await db
      .find<TranslatableDoc>({ collection, slug }, ["slug", "lang", "publishedAt"])
      .first()) ?? readFrontMatter(collection, slug)
  if (!source) return null
  const sourceLang = source.lang ?? "pl"

  if ((SEO_LOCALES as readonly string[]).includes(sourceLang)) {
    if (sourceLang === targetLocale) return null
    const translated = await findTranslatedSlugIn(collection, slug, targetLocale)
    if (translated) return { locale: targetLocale, slug: translated }
    return { locale: sourceLang, slug }
  }

  // Inactive language (DE): pick the PL/EN article written together with it.
  if (!source.publishedAt) return null
  const docs = await db
    .find<TranslatableDoc>({ collection, status: "published" }, ["slug", "lang", "publishedAt"])
    .toArray()
  const active = docs.filter((d) => (SEO_LOCALES as readonly string[]).includes(d.lang ?? "pl"))
  const order = [targetLocale, "en", "pl"]
  const pick = (same: (d: TranslatableDoc) => boolean) => {
    for (const lang of order) {
      const hit = active.filter((d) => (d.lang ?? "pl") === lang && same(d))
      if (hit.length === 1) return { locale: lang, slug: hit[0].slug }
    }
    return null
  }
  return (
    pick((d) => d.publishedAt === source.publishedAt) ??
    pick((d) => (d.publishedAt ?? "").slice(0, 10) === source.publishedAt!.slice(0, 10))
  )
}

/** Old DE articles are not in Outstatic's metadata.json, so read `lang` and `publishedAt` from the file. */
function readFrontMatter(collection: string, slug: string): TranslatableDoc | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null
  try {
    const file = path.join(process.cwd(), "outstatic", "content", collection, `${slug}.md`)
    // front matter = lines between the first two "---"; only `key: value` pairs are needed
    const lines = readFileSync(file, "utf8")
      .split(String.fromCharCode(10))
      .map((l) => l.trimEnd())
    const end = lines.indexOf("---", 1)
    const field = (name: string) => {
      const line = lines.slice(1, end).find((l) => l.startsWith(`${name}:`))
      return line
        ? line
            .slice(name.length + 1)
            .trim()
            .replace(/^['"]|['"]$/g, "") || null
        : null
    }
    return { slug, lang: field("lang") ?? "de", publishedAt: field("publishedAt") }
  } catch {
    return null
  }
}
