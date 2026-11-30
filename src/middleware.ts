import { NextRequest, NextResponse } from "next/server"
import { withAuth } from "next-auth/middleware"
import createMiddleware from "next-intl/middleware"

import { localeDetection, localePrefix, locales, pathnames } from "./config"

const adminPages = ["/admin", "/admin/users"] // dodawać wszystkie admin page
const LoginAndRegisterPages = ["/login", "/register"]
const protectedPages = [
  "/dashboard",
  "/dashboard/settings",
  "/dashboard/demo",
  "/dashboard/become-developer",
] // dodawać wszystkie protected page
const developerPages = [
  "/dashboard/billing",
  "/dashboard/materials",
  "/dashboard/materials/advertising",
  "/dashboard/materials/information",
  "/dashboard/materials/manual",
  "/dashboard/support",
  "/dashboard/webinars",
  "/docs",
] // dodawać wszystkie developer page
export const excludePaths = [
  ...adminPages,
  ...protectedPages,
  ...developerPages,
  "/blog/[slug]",
  "/courses",
  "/courses/[slug]",
  "/project",
  "/project/monitoring",
  "/project/dashboard",
  "/project/gpt-assistant",
  "/project/planogram",
  "/project/history-events",
  "/project/schedule",
  "/project/analysis",
  "/project/report-creator",
  "/project/configurator",
  "/project/administration",
  "/project/installation",
  "/project/subscription",
  "/tags",
  "/tags/[tag]",
  "/verify-email",
  "/terms", // placeholder page, noindex until it has content (BO-1426)
  // Auth-walled or low-value pages — keep out of sitemap to avoid GSC
  // "Page with redirect" warnings (auth middleware redirects them to /login).
  "/documentation",
  "/login",
  "/register",
]
export const defaultLocale = "pl" as const

export const intlMiddleware = createMiddleware({
  defaultLocale,
  locales,
  pathnames,
  localeDetection,
  localePrefix,
})

// Middleware dla uzytkowników zalogowanych
const authMiddleware = withAuth(
  // Note that this callback is only invoked if
  // the `authorized` callback has returned `true`
  // and not for pages listed in `pages`.
  function onSuccess(req) {
    return intlMiddleware(req)
  },
  {
    callbacks: {
      authorized: ({ token }) => token != null,
    },
    pages: {
      signIn: `/login`,
    },
  }
)

// Middleware dla użytkowników Administracyjnych
const adminMidleware = withAuth(
  function onSuccess(req) {
    return intlMiddleware(req)
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        return token?.role === "admin"
      },
    },
    pages: {
      signIn: `/`,
    },
  }
)

// Middleware dla użytkowników Administracyjnych
const developerMidleware = withAuth(
  function onSuccess(req) {
    return intlMiddleware(req)
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        return token?.role === "developer" || token?.role === "admin"
      },
    },
    pages: {
      signIn: `/dashboard`,
    },
  }
)

// Middleware dla uzytkowników zalogowanych
const LoginAndRegisterMiddleware = withAuth(
  function onSuccess(req) {
    return intlMiddleware(req)
  },
  {
    callbacks: {
      authorized: ({ token }) => token == null,
    },
    pages: {
      signIn: `/`,
    },
  }
)

// BO-1426: the sitemap used to list PL news as /pl/aktualności/<slug> (404).
// News articles live at /<locale>/news/<slug>; only the list is localized
// (/pl/aktualności). Search engines already know the old URLs, so redirect them.
const LEGACY_NEWS_DETAIL = /^\/(pl|en|de)\/(?:aktualności|aktualnosci)\/([^/]+)\/?$/i
// BO-1560: lista aktualności ma adres bez polskiego znaku (/pl/aktualnosci).
const LEGACY_NEWS_LIST = /^\/pl\/aktualności\/?$/i
// BO-1559: lista realizacji ma polski adres (/pl/realizacje), ale wpisy i strony
// listy zostają pod /<locale>/implementation/... (statyczne parametry, dynamicParams = false).
// Adres zgadnięty od listy, np. /pl/realizacje/<slug>, dawał 404 — przekieruj go.
const IMPLEMENTATION_DETAIL = /^\/(pl|en)\/realizacje\/(.+?)\/?$/i

export default function middleware(req: NextRequest) {
  let decodedPath = req.nextUrl.pathname
  try {
    decodedPath = decodeURIComponent(decodedPath)
  } catch {
    /* keep raw path */
  }
  if (LEGACY_NEWS_LIST.test(decodedPath)) {
    const target = req.nextUrl.clone()
    target.pathname = "/pl/aktualnosci"
    return NextResponse.redirect(target, 308)
  }
  const legacyNews = decodedPath.match(LEGACY_NEWS_DETAIL)
  if (legacyNews) {
    const target = req.nextUrl.clone()
    const locale = legacyNews[1].toLowerCase() === "en" ? "en" : "pl"
    target.pathname = `/${locale}/news/${legacyNews[2]}`
    return NextResponse.redirect(target, 308)
  }
  const implementationDetail = req.nextUrl.pathname.match(IMPLEMENTATION_DETAIL)
  if (implementationDetail) {
    const target = req.nextUrl.clone()
    target.pathname = `/${implementationDetail[1].toLowerCase()}/implementation/${implementationDetail[2]}`
    return NextResponse.redirect(target, 308)
  }

  /* Dopasowanie do chronionych tras */
  const ProtectedPathnameRegexp = RegExp(
    `^(/(${locales.join("|")}))?(${protectedPages
      .flatMap((p) => (p === "/" ? ["", "/"] : p))
      .join("|")})/?$`,
    "i"
  )

  /* Dopasowanie do chronionych tras administracyjnych */
  const AdminPathnameRegexp = RegExp(
    `^(/(${locales.join("|")}))?(${adminPages
      .flatMap((p) => (p === "/" ? ["", "/"] : p))
      .join("|")})/?$`,
    "i"
  )

  /* Dopasowanie do tras logowania i rejestracji */
  const LoginAndRegisterPathnameRegexp = RegExp(
    `^(/(${locales.join("|")}))?(${LoginAndRegisterPages.flatMap((p) =>
      p === "/" ? ["", "/"] : p
    ).join("|")})/?$`,
    "i"
  )

  /* Dopasowanie do chronionych tras developera */
  const DeveloperPathnameRegexp = RegExp(
    `^(/(${locales.join("|")}))?(${developerPages
      .flatMap((p) => (p === "/" ? ["", "/"] : p))
      .join("|")})/?$`,
    "i"
  )

  /* Sprawdzenie czy trasa jest dostępna tylko dla admina */
  if (AdminPathnameRegexp.test(req.nextUrl.pathname)) {
    return (adminMidleware as any)(req)
  }

  /* Sprawdzenie czy trasa jest dostępna tylko dla developera i admina */
  if (DeveloperPathnameRegexp.test(req.nextUrl.pathname)) {
    return (developerMidleware as any)(req)
  }

  /* Trasy dla niezalogowanych - blokujemy dla zalogowanych */
  if (LoginAndRegisterPathnameRegexp.test(req.nextUrl.pathname)) {
    return (LoginAndRegisterMiddleware as any)(req)
  }

  /* Sprawdzenie czy trasa jest dostępna tylko dla zalogowanego uzytkownika */
  if (ProtectedPathnameRegexp.test(req.nextUrl.pathname)) {
    return (authMiddleware as any)(req)
  } else {
    return intlMiddleware(req)
  }
}

export const config = {
  matcher: [
    "/((?!api/|_next/|_proxy/|_vercel|_static|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)",
  ],
}
