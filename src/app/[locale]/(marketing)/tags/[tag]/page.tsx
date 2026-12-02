import { Metadata } from "next"
import { notFound } from "next/navigation"
import { getLocalePrimaryDialects } from "@/data/locales"
import ListLayout from "@/layouts/ListLayoutWithTags"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { getDocuments, load } from "outstatic/server"

import { genPageMetadata } from "@/app/seo"

import { ExtendedOstDocument } from "../../blog/page"
import { tagSlug } from "@/lib/tagSlug"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; tag: string }>
}): Promise<Metadata> {
  const { locale, tag } = await params
  const t = await getTranslations({ locale, namespace: "Tag" })
  const title = t("title", { tag: decodeURIComponent(tag) })
  const description = t("desc", { tag: decodeURIComponent(tag) })
  const keywords = t("keywords", { tag: decodeURIComponent(tag) })
  const localeShort = getLocalePrimaryDialects(locale)
  const obj = {
    title,
    description,
    keywords,
    localeShort,
    locale,
    path: `/tags/${tag}`,
    // BO-1426: tag pages are thin listings — keep them out of the index, follow links
    noindex: true,
  }
  return genPageMetadata(obj)
}

// BO-1582: tylko tagi z buildu. Tag bez wpisów w danym języku (np. /en/tags/<tag PL>) renderował się
// na żądanie — na Vercelu 500, a wcześniej 200 z napisem „nie znaleziono” (pozorny 404 w GSC).
export const dynamicParams = false

export async function generateStaticParams({
  params,
}: {
  params: { locale: string; tag: string }
}) {
  const { locale } = params

  const tags = (await getDataTags(locale)) as {
    value: string
    label: string
    count: number
  }[]

  if (!tags || tags.length === 0) {
    return []
  }

  return tags.map((tag) => ({
    locale,
    tag: tagSlug(tag.label),
  }))
}

async function getDataTags(locale: string) {
  const posts = getDocuments("posts", ["lang", "tags"])

  if (!posts || posts.length == 0 || posts === undefined) return undefined

  const localePosts = posts.filter((post) => post.lang == locale).map((post) => post.tags)
  const tagCounts = {} as Record<string, { value: string; label: string; count: number }>

  if (localePosts.length > 0) {
    localePosts.forEach((tagsArray) => {
      if (Array.isArray(tagsArray)) {
        tagsArray.forEach((tagObj) => {
          const keyword = tagSlug(tagObj.label) // BO-1589: klucz = adres strony tagu
          if (tagCounts[keyword]) {
            tagCounts[keyword].count += 1
          } else {
            tagCounts[keyword] = { value: tagObj.value, label: tagObj.label, count: 1 }
          }
        })
      }
    })
  }

  return Object.values(tagCounts)
}

async function getData(locale: string, tagParams: string) {
  const db = await load()
  const posts = await db
    .find<ExtendedOstDocument>({ collection: "posts", lang: locale }, [
      "title",
      "publishedAt",
      "description",
      "slug",
      "tags",
    ])
    .sort({ publishedAt: -1 })
    .toArray()

  if (!posts) return undefined
  return posts.filter((post) =>
    (post.tags ?? []).some((tag) => tagSlug(tag.label) == tagSlug(decodeURIComponent(tagParams)))
  )
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ locale: string; tag: string }>
}) {
  const { locale, tag } = await params
  setRequestLocale(locale)
  const tags = (await getDataTags(locale)) as { value: string; label: string; count: number }[]
  if (tags?.length == 0 || !tags) notFound()
  const posts = await getData(locale, tag)
  if (posts?.length == 0 || !posts) notFound()

  return <ListLayout posts={posts} tags={tags} tag={tag} />
}
