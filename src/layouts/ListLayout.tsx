"use client"

import { useState } from "react"
import { tagLabel } from "@/data/tagLabels"
import { usePathname } from "@/navigation"
import { useLocale, useTranslations } from "next-intl"
import { LuCalendar, LuSearch } from "react-icons/lu"

import getFormattedDate from "@/lib/getFormattedDate"
import { tagSlug } from "@/lib/tagSlug"
import { CustomLink } from "@/components/Link"
import { ExtendedOstDocument } from "@/app/[locale]/(marketing)/blog/page"

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: ExtendedOstDocument[]
  title: string
  initialDisplayPosts?: ExtendedOstDocument[]
  pagination?: PaginationProps
  /** Bez znaczenia od BO-1869: okładki zawsze w całości (contain z rozmytym tłem). */
  imageFit?: "cover" | "contain"
  /** BO-1559: zdanie wstępu pod widocznym nagłówkiem */
  intro?: string
  /** BO-1559: wpisy starsze niż ta data (ISO) trafiają do zwiniętego „Archiwum” */
  archiveBefore?: string
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const t = useTranslations("Pagination")
  const pathname = usePathname()
  const basePath = pathname?.split("/")[1]
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <nav className="ol-pagination">
      {prevPage ? (
        <CustomLink
          href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
          rel="prev"
          className="ol-page-link"
        >
          ← {t("prev")}
        </CustomLink>
      ) : (
        <span className="ol-page-link ol-page-disabled">← {t("prev")}</span>
      )}

      <span className="ol-page-indicator">
        {currentPage} <span className="ol-page-sep">{t("of")}</span> {totalPages}
      </span>

      {nextPage ? (
        <CustomLink
          href={`/${basePath}/page/${currentPage + 1}`}
          rel="next"
          className="ol-page-link"
        >
          {t("next")} →
        </CustomLink>
      ) : (
        <span className="ol-page-link ol-page-disabled">{t("next")} →</span>
      )}
    </nav>
  )
}

export default function ListLayout({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
  intro,
  archiveBefore,
}: ListLayoutProps) {
  const [searchValue, setSearchValue] = useState("")
  const filteredBlogPosts = posts.filter((post) => {
    const searchContent = [post.title, post.subtitle, post.keywords, post.description]
      .filter(Boolean)
      .join(" ")
    return searchContent.toLowerCase().includes(searchValue.toLowerCase())
  })
  const t = useTranslations("ListLayout")
  const lang = useLocale()
  const pathname = usePathname()
  const basePath = pathname?.split("/")[1]
  const displayPosts =
    initialDisplayPosts.length > 0 && !searchValue ? initialDisplayPosts : filteredBlogPosts
  // BO-1559: przy kilku wpisach wyszukiwarka tylko przeszkadza
  const showSearch = posts.length > 6
  const isArchived = (post: ExtendedOstDocument) =>
    !!archiveBefore && !searchValue && !!post.publishedAt && post.publishedAt < archiveBefore
  const currentPosts = displayPosts.filter((p) => !isArchived(p))
  const archivedPosts = displayPosts.filter(isArchived)

  const renderCard = (post: ExtendedOstDocument) => {
    const { title, description, tags, publishedAt, slug, coverImage } = post
    const tagList = Array.isArray(tags) ? (tags as { value: string; label: string }[]) : []
    const href = `/${basePath}/${slug}`

    return (
      <article key={slug} className="ol-card">
        <CustomLink href={href} className="ol-card-cover-link">
          {coverImage ? (
            <div className="ol-card-cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={coverImage} alt="" aria-hidden loading="lazy" className="ol-card-cover-bg" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverImage}
                alt={`${lang === "pl" ? "Okładka" : "Cover"}: ${title}`}
                loading="lazy"
                className="ol-card-cover-img"
              />
            </div>
          ) : (
            <div className="ol-card-cover ol-card-cover-empty">
              <LuSearch aria-hidden />
            </div>
          )}
        </CustomLink>

        <div className="ol-card-body">
          {/* BO-1869: data pod okładką, nie na niej — plakietka zasłaniała napisy okładki */}
          {publishedAt && (
            <div className="ol-card-date">
              <LuCalendar aria-hidden />
              <time dateTime={publishedAt}>{getFormattedDate(publishedAt, lang)}</time>
            </div>
          )}
          {tagList.length > 0 && (
            <div className="ol-card-tags">
              {tagList.map((tag, i) => (
                <CustomLink
                  key={`${slug}-${tag.value}-${i}`}
                  href={`/tags/${tagSlug(tag.label)}`}
                  className="ol-card-tag"
                >
                  {tagLabel(tag.label, lang)}
                </CustomLink>
              ))}
            </div>
          )}

          <h2 className="ol-card-title">
            <CustomLink href={href}>{title}</CustomLink>
          </h2>

          {description && <p className="ol-card-desc">{description}</p>}

          <CustomLink href={href} className="ol-card-cta">
            {t("readMore")} →
          </CustomLink>
        </div>
      </article>
    )
  }

  return (
    <div className="ol-root">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500&display=swap"
      />

      <header className="ol-header">
        {/* BO-1559: widoczny nagłówek i wstęp zamiast samej wyszukiwarki */}
        <h1 className="ol-h1">{title}</h1>
        {intro && <p className="ol-intro">{intro}</p>}
        {showSearch && (
          <div className="ol-search">
            <LuSearch aria-hidden />
            <input
              aria-label={t("search")}
              type="text"
              placeholder={t("search")}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>
        )}
      </header>

      {!filteredBlogPosts.length ? (
        <div className="ol-empty">
          <LuSearch aria-hidden />
          <p>{t("NotFound")}</p>
        </div>
      ) : (
        <>
          <div className="ol-grid">{currentPosts.map(renderCard)}</div>
          {archivedPosts.length > 0 && (
            <details className="ol-archive">
              <summary>
                {t("archive")} ({archivedPosts.length})
              </summary>
              <div className="ol-grid">{archivedPosts.map(renderCard)}</div>
            </details>
          )}
        </>
      )}

      {pagination && pagination.totalPages > 1 && !searchValue && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}

      <style>{`
        .ol-root {
          --ink:    #1a1714;
          --ink2:   #3d3a35;
          --ink3:   #7a756e;
          --paper:  #ffffff;
          --paper2: #fafafa;
          --paper3: #f2f2f2;
          --steel:  #1c3a5c;
          --copper: #e10ad8;
          --copper2:#ff1cf7;
          --teal:   #0e6b5e;
          --rule:   #e5e5e5;
          --serif:  'Playfair Display', 'Georgia', serif;
          --body:   'Libre Baskerville', 'Georgia', serif;
          --mono:   'IBM Plex Mono', ui-monospace, monospace;
          --sans:   'IBM Plex Sans', system-ui, sans-serif;

          color: var(--ink);
          font-family: var(--body);
          -webkit-font-smoothing: antialiased;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 32px 64px;
        }
        html.dark .ol-root,
        .dark .ol-root,
        .ol-root.dark {
          --ink:    #f5f2ec;
          --ink2:   #d4cfc4;
          --ink3:   #8b857b;
          --paper:  #0f0e0d;
          --paper2: #1a1816;
          --paper3: #242120;
          --steel:  #8fb3dc;
          --copper: #f472b6;
          --copper2:#ff1cf7;
          --teal:   #5eead4;
          --rule:   #2e2a27;
        }
        .ol-root,
        .ol-root .ol-h1,
        .ol-root .ol-card-title {
          color: var(--ink);
        }

        .ol-header {
          padding: 40px 0 28px;
          margin-bottom: 20px;
        }
        .ol-eyebrow {
          font-family: var(--mono);
          font-size: .7rem;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: var(--copper);
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .ol-eyebrow::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--rule);
        }
        .ol-h1 {
          font-family: var(--serif);
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -.02em;
          margin-bottom: 24px;
        }
        .ol-intro {
          font-family: var(--sans);
          font-size: 1.05rem;
          line-height: 1.6;
          color: var(--ink2);
          max-width: 46rem;
          margin: -8px 0 24px;
        }
        .ol-archive {
          margin-top: 48px;
          border-top: 1px solid var(--rule);
          padding-top: 24px;
        }
        .ol-archive summary {
          cursor: pointer;
          font-family: var(--mono);
          font-size: .8rem;
          letter-spacing: .12em;
          text-transform: uppercase;
          color: var(--ink3);
          margin-bottom: 24px;
        }
        .ol-search {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 18px;
          border: 1px solid var(--rule);
          border-radius: 999px;
          background: var(--paper);
          width: 100%;
          transition: border-color .15s, box-shadow .15s;
        }
        .ol-search:focus-within {
          border-color: var(--copper);
          box-shadow: 0 0 0 3px rgba(219, 39, 119, 0.12);
        }
        .ol-search svg { color: var(--ink3); flex-shrink: 0; }
        .ol-search input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          font-family: var(--sans);
          font-size: .95rem;
          color: var(--ink);
        }
        .ol-search input::placeholder { color: var(--ink3); }

        .ol-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px;
        }
        .ol-card {
          background: var(--paper);
          border: 1px solid var(--rule);
          border-radius: 18px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: border-color .2s, transform .3s, box-shadow .3s;
        }
        .ol-card:hover {
          border-color: var(--copper);
          transform: translateY(-3px);
          box-shadow: 0 14px 36px -18px rgba(219, 39, 119, 0.25);
        }

        .ol-card-cover-link { display: block; }
        .ol-card-cover {
          position: relative;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #111c33;
        }
        /* Okładka zawsze w całości (BO-1869): pierwszy plan contain, tło to rozmyta kopia grafiki. */
        .ol-card-cover-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: blur(24px);
          opacity: .6;
          transform: scale(1.1);
          transition: transform .6s ease;
        }
        .ol-card-cover-img {
          position: relative;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .ol-card:hover .ol-card-cover-bg {
          transform: scale(1.2);
        }
        .ol-card-cover-empty {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--ink3);
        }
        .ol-card-cover-empty svg { width: 28px; height: 28px; }

        .ol-card-date {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--mono);
          font-size: .68rem;
          letter-spacing: .04em;
          color: var(--ink3);
        }
        .ol-card-date svg { color: var(--copper); width: 12px; height: 12px; }

        .ol-card-body {
          padding: 22px 22px 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
        }
        .ol-card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .ol-card-tag {
          font-family: var(--mono);
          font-size: .6rem;
          letter-spacing: .06em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(219, 39, 119, 0.08);
          color: var(--copper);
          border: 1px solid rgba(219, 39, 119, 0.25);
          text-decoration: none;
          transition: background .15s, border-color .15s;
        }
        .ol-card-tag:hover {
          background: rgba(219, 39, 119, 0.18);
          border-color: var(--copper);
        }
        html.dark .ol-card-tag,
        .dark .ol-card-tag {
          background: rgba(244, 114, 182, 0.12);
          border-color: rgba(244, 114, 182, 0.3);
        }

        .ol-card-title {
          font-family: var(--serif);
          font-size: 1.3rem;
          font-weight: 600;
          line-height: 1.25;
          letter-spacing: -.01em;
          margin: 0;
        }
        .ol-card-title a {
          color: inherit;
          text-decoration: none;
          transition: color .2s;
        }
        .ol-card-title a:hover { color: var(--copper); }
        .ol-card-desc {
          font-family: var(--sans);
          font-size: .92rem;
          line-height: 1.55;
          color: var(--ink2);
          font-weight: 300;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin: 0;
        }
        .ol-card-cta {
          font-family: var(--mono);
          font-size: .68rem;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: var(--copper);
          text-decoration: none;
          margin-top: auto;
          padding-top: 6px;
          transition: color .15s, gap .15s;
        }
        .ol-card-cta:hover { color: var(--copper2); }

        .ol-empty {
          padding: 80px 0;
          text-align: center;
          color: var(--ink3);
        }
        .ol-empty svg {
          width: 32px;
          height: 32px;
          margin: 0 auto 16px;
          display: block;
        }
        .ol-empty p {
          font-family: var(--sans);
          font-size: 1rem;
        }

        .ol-pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 24px;
          padding: 48px 0 16px;
          margin-top: 36px;
          font-family: var(--mono);
          font-size: .74rem;
          letter-spacing: .08em;
          text-transform: uppercase;
        }
        .ol-page-link {
          color: var(--ink2);
          text-decoration: none;
          padding: 8px 18px;
          border: 1px solid var(--rule);
          border-radius: 999px;
          transition: border-color .15s, color .15s, background .15s;
        }
        .ol-page-link:hover {
          border-color: var(--copper);
          color: var(--copper);
          background: rgba(219, 39, 119, 0.06);
        }
        .ol-page-disabled {
          color: var(--ink3);
          border-color: var(--rule);
          opacity: .45;
          cursor: not-allowed;
        }
        .ol-page-disabled:hover {
          border-color: var(--rule);
          color: var(--ink3);
          background: transparent;
        }
        .ol-page-indicator {
          color: var(--copper);
          font-weight: 500;
        }
        .ol-page-sep { color: var(--ink3); margin: 0 4px; }

        @media (max-width: 1024px) {
          .ol-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
        }
        @media (max-width: 640px) {
          .ol-root { padding: 0 20px 48px; }
          .ol-grid { grid-template-columns: 1fr; gap: 20px; }
          .ol-card-title { font-size: 1.2rem; }
        }
      `}</style>
    </div>
  )
}
