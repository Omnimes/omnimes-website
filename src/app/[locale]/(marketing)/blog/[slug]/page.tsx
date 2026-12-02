import "highlight.js/styles/github-dark.css"

import { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"
import { getLocalePrimaryDialects } from "@/data/locales"
import { siteMetadata } from "@/data/siteMetadata"
import RelatedArticles from "@/components/RelatedArticles"
import PostLayout from "@/layouts/PostLayout"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { getDocumentSlugs, load } from "outstatic/server"

import { localizeHref } from "@/lib/localizeHref"
import MDXServer from "@/lib/mdxServer"
import { articleLanguages, metaDescription } from "@/lib/seo"
import { findArticleRedirect, getArticleLanguages } from "@/lib/translationsServer"

import { ExtendedOstDocument } from "../page"

// BO-1553: adresy spoza listy z buildu = 404 bez renderowania w funkcji (Vercel dawał 500)
export const dynamicParams = false

export async function generateStaticParams() {
  const posts = getDocumentSlugs("posts")
  return posts.map((slug) => ({ slug }))
}

async function getData({ params }: { params: { slug: string; locale: string } }) {
  const db = await load()
  const post = await db
    .find<ExtendedOstDocument>({ collection: "posts", slug: params.slug, lang: params.locale }, [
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

  if (!post) {
    return undefined
  }

  const content = await MDXServer(post.content, params.locale)
  return {
    ...post,
    content,
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}): Promise<Metadata> {
  const resolvedParams = await params
  const post = await getData({ params: resolvedParams })
  const locale = resolvedParams.locale
  const t = await getTranslations({ locale, namespace: "Metadata" })

  if (!post) {
    return {
      title: t("postNotFound"),
    }
  }

  const cover = post.coverImage?.startsWith("http")
    ? post.coverImage
    : `${siteMetadata.siteUrl}${post.coverImage}`

  // BO-1426: hreflang to the other language version + x-default
  const languages = articleLanguages(await getArticleLanguages("posts", post.slug, locale), "blog")
  const description = metaDescription(post.description)

  return {
    title: post.title,
    description,
    alternates: {
      canonical: siteMetadata.siteUrl + "/" + locale + "/blog/" + post.slug,
      languages,
    },
    openGraph: {
      title: post.title,
      description,
      siteName: siteMetadata.title,
      locale: getLocalePrimaryDialects(locale),
      type: "article",
      publishedTime: new Date(post.publishedAt).toISOString(),
      url: siteMetadata.siteUrl + "/" + locale + "/blog/" + post.slug,
      images: [
        {
          url: cover,
          width: 1200,
          height: 630,
        },
      ],
      authors: post.author?.name || "",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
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

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}) {
  const resolvedParams = await params
  setRequestLocale(resolvedParams.locale)

  const post = await getData({ params: resolvedParams })

  if (!post) {
    // BO-1582: tłumaczenie, oryginał w jego języku albo odpowiednik starego wpisu DE
    const target = await findArticleRedirect("posts", resolvedParams.slug, resolvedParams.locale)
    if (target) permanentRedirect(`/${target.locale}/blog/${target.slug}`)
  }

  // BO-1553: nieistniejący wpis = prawdziwe 404 (GSC zgłaszał „pozorny błąd 404”)
  if (!post) notFound()

  const cover = post.coverImage?.startsWith("http")
    ? post.coverImage
    : `${siteMetadata.siteUrl}${post.coverImage}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: metaDescription(post.description),
    image: cover,
    datePublished: new Date(post.publishedAt).toISOString(),
    author: {
      "@type": "Person",
      name: post.author?.name || siteMetadata.author,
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
      "@id": `${siteMetadata.siteUrl}/${resolvedParams.locale}/blog/${post.slug}`,
    },
    inLanguage: resolvedParams.locale,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PostLayout post={post} />
      <RelatedArticles
        collection="posts"
        section="blog"
        locale={resolvedParams.locale}
        currentSlug={post.slug}
        tags={post.tags as { value?: string; label?: string }[]}
      />
    </>
  )
}
