import "highlight.js/styles/github-dark.css"

import { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"
import { getLocalePrimaryDialects } from "@/data/locales"
import { siteMetadata } from "@/data/siteMetadata"
import ImplementationLayout from "@/layouts/ImplementationLayout"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { getDocumentSlugs, load } from "outstatic/server"

import { localizeHref } from "@/lib/localizeHref"
import MDXServer from "@/lib/mdxServer"
import { articleLanguages, metaDescription } from "@/lib/seo"
import { findArticleRedirect, getArticleLanguages } from "@/lib/translationsServer"

// typ z listy kursów
import { ExtendedOstDocument } from "../page"

// BO-1553: adresy spoza listy z buildu = 404 bez renderowania w funkcji (Vercel dawał 500)
export const dynamicParams = false

export async function generateStaticParams() {
  const implementation = getDocumentSlugs("implementation") // ⬅ tu zmiana
  return implementation.map((slug) => ({ slug }))
}

async function getData({ params }: { params: { slug: string; locale: string } }) {
  const db = await load()
  const course = await db
    .find<ExtendedOstDocument>(
      { collection: "implementation", slug: params.slug, lang: params.locale }, // ⬅ tu zmiana
      [
        "title",
        "publishedAt",
        "description",
        "slug",
        "author",
        "content",
        "coverImage",
        "tags",
        "lang",
      ]
    )
    .first()

  if (!course) {
    return undefined
  }

  const content = await MDXServer(course.content, params.locale)
  return {
    ...course,
    content,
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}): Promise<Metadata> {
  const resolvedParams = await params
  const course = await getData({ params: resolvedParams })
  const locale = resolvedParams.locale
  const t = await getTranslations({ locale, namespace: "Metadata" })

  if (!course) {
    return {
      title: t("implementationNotFound"),
    }
  }

  // BO-1426: canonical to the article itself (was the list page), hreflang to the translation
  const languages = articleLanguages(
    await getArticleLanguages("implementation", course.slug, locale),
    "implementation"
  )
  const description = metaDescription(course.description)
  return {
    title: course.title,
    description,
    alternates: {
      canonical: siteMetadata.siteUrl + "/" + locale + "/implementation/" + course.slug,
      ...(Object.keys(languages).length > 1 && { languages }),
    },
    openGraph: {
      title: course.title,
      description,
      siteName: siteMetadata.title,
      locale: getLocalePrimaryDialects(locale),
      type: "article",
      publishedTime: new Date(course.publishedAt).toISOString(),
      url: siteMetadata.siteUrl + "/" + locale + "/implementation/" + course.slug,
      images: [siteMetadata.socialBanner],
      authors: course.author?.name || "",
    },
    twitter: {
      card: "summary_large_image",
      title: course.title,
      description,
      images: [siteMetadata.socialBanner],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  }
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}) {
  const resolvedParams = await params
  setRequestLocale(resolvedParams.locale)

  const course = await getData({ params: resolvedParams })

  if (!course) {
    // BO-1582: /en/implementation/<slug PL> dawał 404 — przekieruj do tłumaczenia albo oryginału
    const target = await findArticleRedirect(
      "implementation",
      resolvedParams.slug,
      resolvedParams.locale
    )
    if (target) permanentRedirect(`/${target.locale}/implementation/${target.slug}`)
  }

  // BO-1553: nieistniejący wpis = prawdziwe 404 (GSC zgłaszał „pozorny błąd 404”)
  if (!course) notFound()

  return (
    <ImplementationLayout
      post={course}
      backPath="/implementation" // ścieżka do listy kursów
      showBackLinks={true} // pokaż linki powrotu
    />
  )
}
