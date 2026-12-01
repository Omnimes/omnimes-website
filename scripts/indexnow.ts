/**
 * BO-1568: IndexNow — powiadomienie Binga (i innych wyszukiwarek protokołu IndexNow:
 * Yandex, Seznam, Naver) o nowych lub zmienionych adresach www.omnimes.com.
 * Google nie obsługuje IndexNow — tam zgłaszamy w Search Console.
 *
 * Klucz to plik public/<klucz>.txt (treść = nazwa pliku). Skrypt znajduje go sam.
 * Zgłaszaj dopiero po wdrożeniu na Vercelu (adres musi odpowiadać 200).
 *
 * Użycie:
 *   npx tsx scripts/indexnow.ts <url> [<url> ...]   — wybrane adresy
 *   npx tsx scripts/indexnow.ts --sitemap           — wszystkie adresy z sitemap.xml (limit 10 000)
 */
import { readdirSync, readFileSync } from "fs"
import { join } from "path"

const HOST = "www.omnimes.com"
const ENDPOINT = "https://api.indexnow.org/indexnow"

function findKey(): string {
  const dir = join(__dirname, "..", "public")
  for (const f of readdirSync(dir)) {
    const m = f.match(/^([0-9a-f]{32})\.txt$/)
    if (m && readFileSync(join(dir, f), "utf8").trim() === m[1]) return m[1]
  }
  throw new Error("Brak pliku klucza IndexNow w public/ (<32 znaki hex>.txt)")
}

async function sitemapUrls(): Promise<string[]> {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
}

async function main() {
  const args = process.argv.slice(2)
  const urls = args.includes("--sitemap") ? await sitemapUrls() : args
  if (!urls.length) throw new Error("Podaj adresy albo --sitemap")
  const bad = urls.filter((u) => new URL(u).host !== HOST)
  if (bad.length) throw new Error(`Adresy spoza ${HOST}: ${bad.join(", ")}`)
  const key = findKey()
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key,
      keyLocation: `https://${HOST}/${key}.txt`,
      urlList: urls.slice(0, 10000),
    }),
  })
  // 200/202 = przyjęte; 403 = klucz nie zgadza się z plikiem na stronie; 422 = adresy spoza hosta
  console.log(
    `IndexNow: ${res.status} ${res.statusText} — zgłoszono ${Math.min(urls.length, 10000)} adresów`
  )
  if (res.status >= 300) process.exit(1)
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
