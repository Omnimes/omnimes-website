/**
 * BO-1576: po wdrożeniu www.omnimes.com zgłasza wyszukiwarkom nowe, zmienione i usunięte strony.
 *
 *  - IndexNow (Bing, Yandex, Seznam, Naver): lista zmienionych adresów.
 *  - Google Search Console: ponowne przesłanie sitemap.xml, gdy doszły albo zniknęły adresy
 *    (np. nowy wpis na blogu). Google nie ma API do „Poproś o zindeksowanie” zwykłych stron —
 *    Indexing API jest tylko dla ofert pracy i transmisji na żywo, więc go nie używamy.
 *
 * Uruchamia go GitHub Action .github/workflows/zglos-zmiany.yml po udanym wdrożeniu
 * produkcyjnym na Vercelu. Czysty Node (bez npm ci) — działa też lokalnie:
 *
 *   node scripts/zglos-zmiany.mjs --od <sha> [--do <sha>] [--proba]
 *
 *   --od     commit poprzedniego wdrożenia; bez niego skrypt szuka go w GitHub Deployments
 *            (potrzebne GITHUB_TOKEN i GITHUB_REPOSITORY)
 *   --do     commit bieżącego wdrożenia (domyślnie HEAD)
 *   --proba  tylko wypisz adresy, nic nie wysyłaj
 *
 * Zmienne: GSC_SERVICE_ACCOUNT — JSON klucza konta usługi Google z dostępem do usługi
 * omnimes.com w Search Console (bez niego krok Google jest pomijany); DEPLOYMENT_ID — id
 * bieżącego wdrożenia (z wydarzenia GitHub), żeby nie porównywać go z samym sobą.
 *
 * Jak plik przekłada się na adres:
 *  - outstatic/content/<kolekcja>/<plik>.md → /<lang>/<segment>/<slug>
 *  - src/app/[locale]/(grupa)/<trasa>/** (strona bez [parametrów]) → trasa z pathnames w src/config.ts
 *  - src/data/<nazwaWCamelCase>.ts → trasa /<nazwa-w-kebab-case>, jeśli taka jest (np. systemMes.ts)
 * Zmiany wspólne (komponenty, messages/*.json, style) nie są zgłaszane — dotyczą wielu stron,
 * a wyszukiwarki i tak odczytają je przy kolejnym przejściu. Adresy nowe i zmienione są
 * zgłaszane tylko wtedy, gdy są w aktualnej sitemapie; usunięte — tylko gdy z niej zniknęły.
 */
import { execFileSync } from "node:child_process"
import { sign } from "node:crypto"
import { readdirSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const HOST = "www.omnimes.com"
const BASE = `https://${HOST}`
const SITEMAP = `${BASE}/sitemap.xml`
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
// Jak w src/lib/generateSitemapXML.ts (collectionPathSegment) — dopisz tu nową kolekcję razem z tamtą.
const COLLECTION_SEGMENT = { posts: "blog", news: "news", courses: "courses", implementation: "implementation" }
const LOCALES = ["pl", "en"]

// ---------- argumenty ----------
const argv = process.argv.slice(2)
const arg = (name) => {
  const i = argv.indexOf(name)
  return i >= 0 ? argv[i + 1] : undefined
}
const DRY = argv.includes("--proba")

const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim()
const gitOk = (...args) => {
  try {
    git(...args)
    return true
  } catch {
    return false
  }
}

// ---------- poprzednie wdrożenie ----------
async function previousDeploymentSha(currentSha) {
  const { GITHUB_TOKEN, GITHUB_REPOSITORY, DEPLOYMENT_ID } = process.env
  if (!GITHUB_TOKEN || !GITHUB_REPOSITORY) return undefined
  const gh = async (url) => {
    const res = await fetch(url.startsWith("http") ? url : `https://api.github.com${url}`, {
      headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: "application/vnd.github+json" },
    })
    if (!res.ok) throw new Error(`GitHub API ${res.status} dla ${url}`)
    return res.json()
  }
  const deployments = await gh(
    `/repos/${GITHUB_REPOSITORY}/deployments?environment=Production&per_page=30`
  )
  // Lista jest od najnowszego. Bez DEPLOYMENT_ID (uruchomienie ręczne) pomijamy wszystko do
  // wdrożenia bieżącego commitu włącznie; gdy go nie ma na liście — tylko wdrożenia tego commitu.
  const idx = deployments.findIndex((d) => d.sha === currentSha)
  for (const [i, d] of deployments.entries()) {
    if (DEPLOYMENT_ID ? d.id >= Number(DEPLOYMENT_ID) : i <= idx || d.sha === currentSha) continue
    const statuses = await gh(d.statuses_url)
    if (statuses[0]?.state === "success") return d.sha
  }
  return undefined
}

// ---------- sitemap ----------
async function sitemapUrls() {
  const res = await fetch(SITEMAP, { headers: { "Cache-Control": "no-cache" } })
  if (!res.ok) throw new Error(`${SITEMAP} odpowiada ${res.status}`)
  const xml = await res.text()
  return new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))
}

// ---------- pathnames z src/config.ts ----------
function loadPathnames() {
  const src = readFileSync(join(ROOT, "src", "config.ts"), "utf8")
  const start = src.indexOf("export const pathnames = {")
  const end = src.indexOf("} satisfies", start)
  if (start < 0 || end < 0) throw new Error("Nie znalazłem pathnames w src/config.ts")
  const body = src
    .slice(src.indexOf("{", start), end + 1)
    .replace(/\/\/[^\n]*/g, "")
    .replace(/([{,]\s*)([A-Za-z_]\w*)\s*:/g, '$1"$2":')
    .replace(/,(\s*[}\]])/g, "$1")
  return JSON.parse(body)
}

function routeUrls(pathnames, route) {
  const entry = pathnames[route]
  if (entry === undefined) return []
  return LOCALES.map((lang) => {
    const p = typeof entry === "string" ? entry : entry[lang]
    if (p === undefined) return undefined
    return `${BASE}/${lang}${p === "/" ? "" : p}`
  }).filter(Boolean)
}

// ---------- treści Outstatic ----------
function frontmatter(text) {
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ""
  const field = (name) =>
    fm.match(new RegExp(`^${name}:\\s*['"]?([^'"\\r\\n]+)['"]?\\s*$`, "m"))?.[1]?.trim()
  return { slug: field("slug"), lang: field("lang") }
}

function contentUrl(file, text) {
  const m = file.match(/^outstatic\/content\/([^/]+)\/([^/]+)\.mdx?$/)
  if (!m) return undefined
  const segment = COLLECTION_SEGMENT[m[1]] ?? m[1]
  const { slug, lang } = frontmatter(text)
  return `${BASE}/${lang || "pl"}/${segment}/${slug || m[2]}`
}

// ---------- strony aplikacji ----------
function appRoute(file) {
  const m = file.match(/^src\/app\/\[locale\]\/(.+)$/)
  if (!m) return undefined
  // layout, szablon i strony błędów obejmują wiele tras — nie przypisujemy ich jednej stronie
  if (/^(layout|template|loading|error|not-found|default)\.[jt]sx?$/.test(m[1].split("/").pop())) return undefined
  const parts = m[1].split("/").slice(0, -1) // bez nazwy pliku
  // najbliższy katalog z page.tsx w górę drzewa
  for (let n = parts.length; n >= 0; n--) {
    const dir = parts.slice(0, n)
    let files
    try {
      files = readdirSync(join(ROOT, "src", "app", "[locale]", ...dir))
    } catch {
      continue
    }
    if (!files.includes("page.tsx")) continue
    const segs = dir.filter((s) => !/^\(.*\)$/.test(s))
    if (segs.some((s) => s.startsWith("["))) return undefined // trasa z parametrem: wiele stron
    if (n === 0) return undefined // layout/plik wspólny dla całej aplikacji
    return "/" + segs.join("/") || "/"
  }
  return undefined
}

function dataRoute(file, pathnames) {
  const m = file.match(/^src\/data\/([A-Za-z0-9]+)\.tsx?$/)
  if (!m) return undefined
  const route = "/" + m[1].replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  return pathnames[route] !== undefined ? route : undefined
}

// ---------- zmiany między wdrożeniami ----------
function changedUrls(from, to, pathnames) {
  const lines = git("diff", "--name-status", "-M", `${from}..${to}`).split("\n").filter(Boolean)
  const touched = new Set() // nowe i zmienione
  const added = new Set() // tylko nowe (pliki dodane albo po zmianie nazwy)
  const removed = new Set()
  const read = (rev, file) => {
    try {
      return git("show", `${rev}:${file}`)
    } catch {
      return ""
    }
  }
  const handle = (file, rev, target) => {
    const content = contentUrl(file, read(rev, file))
    if (content) return target.add(content)
    const route = appRoute(file) ?? dataRoute(file, pathnames)
    if (route) routeUrls(pathnames, route).forEach((u) => target.add(u))
  }
  for (const line of lines) {
    const [status, a, b] = line.split("\t")
    if (status.startsWith("R")) {
      handle(a, from, removed)
      handle(b, to, touched)
      handle(b, to, added)
    } else if (status === "D") handle(a, from, removed)
    else {
      handle(a, to, touched)
      if (status === "A") handle(a, to, added)
    }
  }
  return { touched, added, removed, files: lines.length }
}

// ---------- IndexNow ----------
function indexNowKey() {
  for (const f of readdirSync(join(ROOT, "public"))) {
    const m = f.match(/^([0-9a-f]{32})\.txt$/)
    if (m && readFileSync(join(ROOT, "public", f), "utf8").trim() === m[1]) return m[1]
  }
  throw new Error("Brak pliku klucza IndexNow w public/")
}

async function submitIndexNow(urls) {
  const key = indexNowKey()
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key, keyLocation: `${BASE}/${key}.txt`, urlList: urls }),
  })
  console.log(`IndexNow: ${res.status} ${res.statusText} — zgłoszono ${urls.length} adresów`)
  if (res.status >= 300) throw new Error(`IndexNow odrzucił zgłoszenie (${res.status})`)
}

// ---------- Google Search Console ----------
async function googleToken(sa) {
  const now = Math.floor(Date.now() / 1000)
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url")
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/webmasters",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`
  const jwt = `${unsigned}.${sign("RSA-SHA256", Buffer.from(unsigned), sa.private_key).toString("base64url")}`
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  })
  const data = await res.json()
  if (!data.access_token) throw new Error(`Google OAuth: ${res.status} ${data.error ?? ""}`)
  return data.access_token
}

async function resubmitSitemap() {
  const raw = process.env.GSC_SERVICE_ACCOUNT
  if (!raw) {
    console.log("Google: brak sekretu GSC_SERVICE_ACCOUNT — pomijam ponowne przesłanie mapy witryny")
    return
  }
  const token = await googleToken(JSON.parse(raw))
  const api = "https://www.googleapis.com/webmasters/v3/sites"
  const auth = { Authorization: `Bearer ${token}` }
  const sites = (await (await fetch(api, { headers: auth })).json()).siteEntry ?? []
  const site = ["sc-domain:omnimes.com", `${BASE}/`, "https://omnimes.com/"]
    .map((u) => sites.find((s) => s.siteUrl === u && s.permissionLevel !== "siteUnverifiedUser"))
    .find(Boolean)
  if (!site) throw new Error("Konto usługi nie ma dostępu do usługi omnimes.com w Search Console")
  const url = `${api}/${encodeURIComponent(site.siteUrl)}/sitemaps/${encodeURIComponent(SITEMAP)}`
  const res = await fetch(url, { method: "PUT", headers: auth })
  console.log(`Google Search Console (${site.siteUrl}): mapa witryny przesłana ponownie — ${res.status}`)
  if (!res.ok) throw new Error(`Search Console odrzucił mapę witryny (${res.status})`)
}

// ---------- główny przebieg ----------
async function main() {
  const to = git("rev-parse", arg("--do") ?? "HEAD")
  const fromRef = arg("--od") ?? (await previousDeploymentSha(to))
  if (!fromRef) {
    console.log("Nie znalazłem poprzedniego wdrożenia — nic nie zgłaszam")
    return
  }
  if (!gitOk("cat-file", "-e", `${fromRef}^{commit}`)) {
    console.log(`Commit poprzedniego wdrożenia ${fromRef} nie istnieje w repo — nic nie zgłaszam`)
    return
  }
  const from = git("rev-parse", fromRef)
  console.log(`Zmiany ${from.slice(0, 7)}..${to.slice(0, 7)}`)
  if (from === to) {
    console.log("Ten sam commit co poprzednie wdrożenie — nic nie zgłaszam")
    return
  }

  const pathnames = loadPathnames()
  const { touched, added, removed, files } = changedUrls(from, to, pathnames)
  const live = await sitemapUrls()
  const updated = [...touched].filter((u) => live.has(u))
  const gone = [...removed].filter((u) => !live.has(u) && !touched.has(u))
  const skipped = [...touched].filter((u) => !live.has(u))

  console.log(`Zmienione pliki: ${files}; adresy do zgłoszenia: ${updated.length} nowe/zmienione, ${gone.length} usunięte`)
  updated.forEach((u) => console.log(`  + ${u}`))
  gone.forEach((u) => console.log(`  - ${u}`))
  if (skipped.length) console.log(`Pominięte (nie ma ich w sitemapie): ${skipped.join(", ")}`)

  const urls = [...updated, ...gone]
  if (!urls.length) return
  if (DRY) {
    console.log("--proba: nic nie wysyłam")
    return
  }
  await submitIndexNow(urls)

  // Google czyta mapę witryny sam; ponowne przesłanie przyspiesza zauważenie nowych i usuniętych
  // adresów. Przy samej zmianie treści istniejącej strony nic nie daje, więc wtedy go nie robimy.
  if ([...added].some((u) => live.has(u)) || gone.length) await resubmitSitemap()
  else console.log("Google: brak nowych ani usuniętych stron — mapy witryny nie przesyłam")
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
