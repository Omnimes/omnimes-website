#!/usr/bin/env node
/**
 * BO-1589: kontrola indeksowania omnimes.com — żeby nowy wpis nie tworzył problemów w Google
 * Search Console i był od razu gotowy do zindeksowania.
 *
 *   node scripts/sprawdz-seo.mjs              — treści Outstatic (bez sieci, kilka sekund)
 *   node scripts/sprawdz-seo.mjs --produkcja  — strona na żywo: każdy adres z sitemap.xml
 *                                               (200, canonical na siebie, brak noindex,
 *                                               hreflang i linki wewnętrzne bez przekierowań)
 *   SITE_URL=https://… node scripts/sprawdz-seo.mjs --produkcja   — inny adres (np. podgląd)
 *
 * Kod wyjścia 1 = błędy, które blokują indeksowanie. Ostrzeżenia nie zmieniają kodu wyjścia.
 * W GitHub Actions: .github/workflows/kontrola-seo.yml (push do main i po wdrożeniu na Vercelu).
 */
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")
const CONTENT = join(ROOT, "outstatic", "content")
const COLLECTIONS = { posts: "blog", news: "news", implementation: "implementation" }
const SEO_LOCALES = ["pl", "en"]
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const PILLAR = { pl: "/pl/system-mes", en: "/en/mes-system" }

const errors = []
const warnings = []
const err = (where, msg) => errors.push(`${where}: ${msg}`)
const warn = (where, msg) => warnings.push(`${where}: ${msg}`)

/** Nagłówek wpisu Outstatic: proste pola `klucz: wartość` / `klucz: 'wartość'` (także wielowierszowe). */
function matter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) return { data: {}, content: text }
  const data = {}
  const lines = m[1].split(/\r?\n/)
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z_][\w-]*):\s?(.*)$/)
    if (!kv) continue
    let value = kv[2]
    for (const q of ["'", '"']) {
      if (value.startsWith(q)) {
        let buf = value.slice(1)
        const closed = (b) => new RegExp(`(^|[^${q}])(${q}${q})*${q}$`).test(b)
        while (!closed(buf) && i + 1 < lines.length) buf += "\n" + lines[++i]
        value = buf.slice(0, -1).replaceAll(q + q, q)
      }
    }
    data[kv[1]] = value.trim() === "" ? undefined : value
  }
  return { data, content: m[2] }
}

function loadCollection(collection) {
  const dir = join(CONTENT, collection)
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(readFileSync(join(dir, file), "utf8"))
      return { file: `${collection}/${file}`, collection, content, ...data, lang: data.lang ?? "pl" }
    })
    .filter((d) => d.status === "published")
}

/** Ta sama logika co pairTranslations w src/lib/seo.ts (pole translation → ta sama data → ten sam dzień). */
function pair(docs) {
  const usable = docs.filter((d) => SEO_LOCALES.includes(d.lang))
  const key = (d) => `${d.lang}:${d.slug}`
  const bySlug = new Map(usable.map((d) => [key(d), d]))
  const paired = new Map()
  const link = (a, b) => {
    paired.set(key(a), b)
    paired.set(key(b), a)
  }
  for (const d of usable) {
    if (!d.translation || paired.has(key(d))) continue
    const other = bySlug.get(`${d.lang === "pl" ? "en" : "pl"}:${d.translation}`)
    if (!other) err(d.file, `pole translation „${d.translation}” nie wskazuje opublikowanego wpisu w drugim języku`)
    else if (!paired.has(key(other))) link(d, other)
  }
  for (const len of [undefined, 10]) {
    const groups = new Map()
    for (const d of usable.filter((x) => !paired.has(key(x)))) {
      const k = String(d.publishedAt ?? "").slice(0, len)
      if (k) groups.set(k, [...(groups.get(k) ?? []), d])
    }
    for (const g of groups.values()) {
      const pl = g.filter((d) => d.lang === "pl")
      const en = g.filter((d) => d.lang === "en")
      if (pl.length === 1 && en.length === 1) link(pl[0], en[0])
    }
  }
  return paired
}

function checkContent() {
  for (const [collection, section] of Object.entries(COLLECTIONS)) {
    const docs = loadCollection(collection)
    const seen = new Map()
    let deCount = 0
    for (const d of docs) {
      if (!d.slug) err(d.file, "brak pola slug")
      else if (!SLUG.test(d.slug))
        err(d.file, `slug „${d.slug}” — tylko małe litery a-z, cyfry i myślniki (bez polskich znaków i spacji)`)
      if (d.slug && seen.has(d.slug)) err(d.file, `slug „${d.slug}” jest już w ${seen.get(d.slug)}`)
      seen.set(d.slug, d.file)
      if (!["pl", "en", "de"].includes(d.lang)) err(d.file, `lang „${d.lang}” — dozwolone pl albo en`)
      if (d.lang === "de") {
        deCount++
        continue // wersja niemiecka strony jest wyłączona: adres przekierowuje na EN, nie trafia do Google
      }
      if (!String(d.title ?? "").trim()) err(d.file, "brak tytułu")
      if (!String(d.description ?? "").trim()) err(d.file, "brak description (opis w wynikach Google)")
      if (!d.publishedAt) err(d.file, "brak publishedAt")
      if (/\]\((?:www\.)?omnimes\.com/i.test(d.content))
        err(d.file, "link bez https:// (np. „www.omnimes.com/…”) — działa jak ścieżka względna i daje 404; użyj /pl/… albo /en/…")
      if (collection === "posts" && SEO_LOCALES.includes(d.lang) && !d.content.includes(PILLAR[d.lang]))
        warn(d.file, `brak linku do strony „System MES” (${PILLAR[d.lang]}) — dodaj go w treści, jeśli wpis dotyczy produkcji`)
    }
    const pairs = pair(docs)
    for (const d of docs.filter((x) => SEO_LOCALES.includes(x.lang) && !pairs.has(`${x.lang}:${x.slug}`)))
      warn(
        d.file,
        `brak wersji w drugim języku (hreflang) — jeśli istnieje, wpisz jej slug w pole translation`
      )
    console.log(`${collection}: ${docs.length} opublikowanych (${section}), w tym ${deCount} po niemiecku (nie trafiają do Google)`)
  }
}

// ---------- strona na żywo ----------

const UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
async function head(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { redirect: "manual", headers: { "User-Agent": UA } })
      const body = res.status === 200 ? await res.text() : ""
      return { status: res.status, headers: res.headers, body }
    } catch (e) {
      if (attempt === 2) return { status: -1, headers: new Headers(), body: String(e) }
    }
  }
}

async function pool(items, size, fn) {
  const out = []
  let i = 0
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (i < items.length) {
        const idx = i++
        out[idx] = await fn(items[idx])
      }
    })
  )
  return out
}

async function checkProduction() {
  const site = (process.env.SITE_URL || "https://www.omnimes.com/").replace(/\/?$/, "/")
  const host = new URL(site).origin
  // adresy z mapy/canonical/hreflang zawsze sprawdzamy na badanym hoście (lokalny build ma w mapie SITE_URL z .env)
  const toHost = (u) => u.replace(/^https?:\/\/(www\.omnimes\.com|omnimes\.com|localhost(:\d+)?|127\.0\.0\.1(:\d+)?)/, host)
  const sm = await head(`${site}sitemap.xml`)
  if (sm.status !== 200) return err("sitemap.xml", `HTTP ${sm.status}`)
  const urls = [...sm.body.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => toHost(m[1]))
  console.log(`sitemap.xml: ${urls.length} adresów`)
  const links = new Map()
  const hreflangs = new Set()
  await pool(urls, 8, async (url) => {
    const r = await head(url)
    if (r.status !== 200) return err(url, `HTTP ${r.status}${r.headers.get("location") ? ` → ${r.headers.get("location")}` : ""} (adres z mapy musi zwracać 200)`)
    const headPart = r.body.split("</head>")[0]
    const canonical = headPart.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/)?.[1]
    if (!canonical) err(url, "brak canonical")
    else if (decodeURI(toHost(canonical)) !== decodeURI(url))
      err(url, `canonical wskazuje inny adres: ${canonical}`)
    const robots = (headPart.match(/<meta[^>]+name="robots"[^>]+content="([^"]+)"/)?.[1] ?? "") + (r.headers.get("x-robots-tag") ?? "")
    if (/noindex/i.test(robots)) err(url, "noindex na stronie z mapy witryny")
    if (/hreflang=/i.test(r.headers.get("link") ?? "")) err(url, "nagłówek HTTP Link z hreflang (powinien być tylko w <head>)")
    for (const m of headPart.matchAll(/<link[^>]+hrefLang="[^"]+"[^>]+href="([^"]+)"/gi)) hreflangs.add(toHost(m[1]))
    for (const m of r.body.matchAll(/<a[^>]+href="(\/(?:pl|en)[^"#?]*|https?:\/\/(?:www\.)?omnimes\.com[^"#?]*)"/g)) {
      const target = m[1].startsWith("/") ? host + m[1] : toHost(m[1])
      if (!links.has(target)) links.set(target, url)
    }
  })
  const targets = [...new Set([...links.keys(), ...hreflangs])]
  console.log(`linki wewnętrzne i hreflang do sprawdzenia: ${targets.length}`)
  await pool(targets, 8, async (t) => {
    const r = await head(t)
    if (r.status === 200) return
    const from = links.get(t) ?? "hreflang"
    const msg = `HTTP ${r.status}${r.headers.get("location") ? ` → ${r.headers.get("location")}` : ""} (link z ${from})`
    if (r.status >= 500 || r.status === 404 || hreflangs.has(t)) err(t, msg)
    else warn(t, msg)
  })
}

const production = process.argv.includes("--produkcja")
if (production) await checkProduction()
else checkContent()

for (const w of warnings) console.log(`OSTRZEŻENIE ${w}`)
for (const e of errors) console.log(`BŁĄD ${e}`)
console.log(`\nWynik: ${errors.length} błędów, ${warnings.length} ostrzeżeń`)
process.exit(errors.length ? 1 : 0)
