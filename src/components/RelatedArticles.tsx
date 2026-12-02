import Link from "next/link"
import { getDocuments } from "outstatic/server"

// BO-1589: w GSC 44 wpisy z mapy witryny były „wykryte – obecnie niezindeksowane” (Google ich
// nawet nie zeskanował), a strona odsyłająca to zwykle stary adres z przekierowaniem. Wpis linkował
// tylko do stron tagów (noindex). Sekcja „Powiązane artykuły” daje każdemu wpisowi kilka linków
// z innych wpisów w tym samym języku — dobór po wspólnych tagach, potem po dacie.

type Tag = { value?: string; label?: string }
type Doc = {
  slug: string
  title: string
  lang?: string
  status?: string
  publishedAt?: string
  tags?: Tag[]
}

const HEADINGS: Record<string, { blog: string; news: string }> = {
  pl: { blog: "Powiązane artykuły", news: "Zobacz też" },
  en: { blog: "Related articles", news: "See also" },
}

const COUNT = 4

function tagKeys(tags?: Tag[]) {
  return new Set((tags ?? []).map((t) => (t.value ?? t.label ?? "").toLowerCase()).filter(Boolean))
}

export function relatedArticles(
  collection: string,
  locale: string,
  currentSlug: string,
  currentTags?: Tag[]
): Doc[] {
  const docs = (getDocuments(collection, ["slug", "title", "lang", "status", "publishedAt", "tags"]) as Doc[]).filter(
    (d) => d.status === "published" && (d.lang ?? "pl") === locale && d.slug !== currentSlug
  )
  const own = tagKeys(currentTags)
  return docs
    .map((d) => ({ d, score: [...tagKeys(d.tags)].filter((k) => own.has(k)).length }))
    .sort((a, b) => b.score - a.score || (b.d.publishedAt ?? "").localeCompare(a.d.publishedAt ?? ""))
    .slice(0, COUNT)
    .map(({ d }) => d)
}

export default function RelatedArticles({
  collection,
  section,
  locale,
  currentSlug,
  tags,
}: {
  collection: "posts" | "news"
  section: "blog" | "news"
  locale: string
  currentSlug: string
  tags?: Tag[]
}) {
  const items = relatedArticles(collection, locale, currentSlug, tags)
  if (items.length === 0) return null
  const heading = (HEADINGS[locale] ?? HEADINGS.en)[section]
  const dateFormat = new Intl.DateTimeFormat(locale === "pl" ? "pl-PL" : "en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
  return (
    <section aria-labelledby="related-articles" className="mx-auto w-full max-w-5xl px-4 pb-16 pt-4">
      <h2 id="related-articles" className="mb-6 text-2xl font-semibold text-gray-900 dark:text-gray-100">
        {heading}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((d) => (
          <li key={d.slug}>
            <Link
              href={`/${locale}/${section}/${d.slug}`}
              className="block h-full rounded-xl border border-gray-200 p-4 transition hover:border-primary-500 dark:border-gray-700"
            >
              {d.publishedAt && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {dateFormat.format(new Date(d.publishedAt))}
                </span>
              )}
              <span className="mt-1 block font-medium leading-snug text-gray-900 dark:text-gray-100">
                {d.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
