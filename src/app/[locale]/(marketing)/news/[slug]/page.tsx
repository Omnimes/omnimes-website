import "highlight.js/styles/github-dark.css"

import { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"
import { getLocalePrimaryDialects } from "@/data/locales"
import { siteMetadata } from "@/data/siteMetadata"
import RelatedArticles from "@/components/RelatedArticles"
import NewsLayout from "@/layouts/NewsLayout"
import { getTranslations } from "next-intl/server"
import { OstDocument } from "outstatic"
import { getDocumentSlugs, load } from "outstatic/server"

import { localizeHref } from "@/lib/localizeHref"
import MDXServer from "@/lib/mdxServer"
import { articleLanguages, metaDescription } from "@/lib/seo"
import { findArticleRedirect, getArticleLanguages } from "@/lib/translationsServer"

// BO-1553: adresy spoza listy z buildu = 404 bez renderowania w funkcji (Vercel dawał 500)
export const dynamicParams = false

export async function generateStaticParams() {
  const news = getDocumentSlugs("news")
  return news.map((slug) => ({ slug }))
}

async function getData(locale: string, slug: string) {
  const db = await load()
  const news = await db
    .find<OstDocument>({ collection: "news", slug, lang: locale }, [
      "title",
      "publishedAt",
      "description",
      "slug",
      "author",
      "content",
      "coverImage",
      "tags",
      "lang",
    ])
    .first()

  if (!news) {
    return undefined
  }

  const content = await MDXServer(news.content, locale)
  return {
    ...news,
    content,
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const news = await getData(locale, slug)
  const t = await getTranslations({ locale, namespace: "NewsData" })

  if (!news) {
    return {
      title: t("newsNotFound"),
    }
  }

  // --- KLUCZOWA CZĘŚĆ: wybór obrazka ---
  // jeśli jest coverImage -> użyj go, inaczej globalny socialBanner
  const rawCover = (news as any).coverImage || siteMetadata.socialBanner

  // pełny URL (X / LinkedIn / FB tego wymagają)
  const cover =
    typeof rawCover === "string" && rawCover.startsWith("http")
      ? rawCover
      : `${siteMetadata.siteUrl}${rawCover}`

  const baseUrl = `${siteMetadata.siteUrl}/${locale}/news/${news.slug}`
  // BO-1426: hreflang to the other language version + x-default
  const languages = articleLanguages(await getArticleLanguages("news", news.slug, locale), "news")
  const description = metaDescription(news.description)

  return {
    title: news.title,
    description,
    alternates: {
      canonical: baseUrl, // canonical na konkretny news, nie na /news
      ...(Object.keys(languages).length > 1 && { languages }),
    },
    openGraph: {
      title: news.title,
      description,
      siteName: siteMetadata.title,
      locale: getLocalePrimaryDialects(locale),
      type: "article",
      publishedTime: new Date(news.publishedAt).toISOString(),
      url: baseUrl,
      images: [
        {
          url: cover,
          width: 1200,
          height: 630,
        },
      ],
      authors: (news as any).author?.name || "",
    },
    twitter: {
      card: "summary_large_image",
      title: news.title,
      description,
      images: [cover],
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

export default async function NewsPost({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const news = await getData(locale, slug)
  const t = await getTranslations("NewsData")

  if (!news) {
    // BO-1582: tłumaczenie, oryginał w jego języku albo odpowiednik starego wpisu DE
    const target = await findArticleRedirect("news", slug, locale)
    if (target) permanentRedirect(`/${target.locale}/news/${target.slug}`)
  }

  // BO-1553: nieistniejący wpis = prawdziwe 404 (GSC zgłaszał „pozorny błąd 404”)
  if (!news) notFound()

  const rawCover = (news as any).coverImage || siteMetadata.socialBanner
  const coverUrl =
    typeof rawCover === "string" && rawCover.startsWith("http")
      ? rawCover
      : `${siteMetadata.siteUrl}${rawCover}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: news.title,
    description: metaDescription(news.description),
    image: coverUrl,
    datePublished: new Date(news.publishedAt).toISOString(),
    author: {
      "@type": "Organization",
      name: "OmniMES",
    },
    publisher: {
      "@type": "Organization",
      name: "OmniMES",
      logo: {
        "@type": "ImageObject",
        url: `${siteMetadata.siteUrl}/images/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteMetadata.siteUrl}/${locale}/news/${news.slug}`,
    },
    inLanguage: locale,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NewsLayout post={news} />
      <RelatedArticles
        collection="news"
        section="news"
        locale={locale}
        currentSlug={news.slug}
        tags={(news as { tags?: { value?: string; label?: string }[] }).tags}
      />
    </>
  )
}
