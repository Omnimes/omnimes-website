// BO-1881: filtr antyspamowy formularzy (demo i kontakt).
//
// Od października 2026 przychodzą zgłoszenia od botów: losowe imię i nazwisko
// („Drmkdci Rfkppq”), firma „<losowe słowo> LLC” i cudzy adres e-mail. Nasz serwer
// wysyłał wtedy dane demo obcym osobom, a zespół dostawał kilka–kilkanaście maili dziennie.
//
// Warstwy (w tej kolejności):
//  1. Pole-pułapka (honeypot) — niewidoczne dla człowieka; wypełnione = bot. Cicha odmowa:
//     bot dostaje „sukces”, nikt nie dostaje maila.
//  2. Podpisany token formularza (GET /api/form-token, HMAC) z czasem wydania:
//     brak / zły podpis / starszy niż MAX_AGE_MS → prosimy odświeżyć stronę;
//     wysłanie szybciej niż MIN_FILL_MS po otwarciu formularza → prosimy spróbować ponownie.
//     Odcina wysyłanie prosto na API i automaty wypełniające formularz w ułamku sekundy.
//  3. Odcisk tej kampanii (firma „<jedno słowo> LLC” + losowe ciągi liter + adres Gmail
//     z wieloma kropkami). Tu możliwa pomyłka, więc człowiek dostaje widoczny komunikat
//     z adresem support@ — nikt nie znika po cichu.
import { createHash, createHmac, timingSafeEqual } from "crypto"
import { NextResponse } from "next/server"

import { HONEYPOT_FIELD, TOKEN_FIELD } from "./antispamFields"

const MIN_FILL_MS = 3_000
const MAX_AGE_MS = 12 * 60 * 60 * 1000

export type SpamVerdict =
  | { ok: true }
  | { ok: false; action: "silent" | "retry" | "manual"; reason: string }

function secret(): string | null {
  if (process.env.FORM_TOKEN_SECRET) return process.env.FORM_TOKEN_SECRET
  // Bez osobnej zmiennej: klucz pochodny od hasła SMTP (tylko po stronie serwera).
  // Bez hasła SMTP formularze i tak nie wysyłają poczty (503).
  if (process.env.MY_PASSWORD) {
    return createHash("sha256").update(`omnimes-form-token:${process.env.MY_PASSWORD}`).digest("hex")
  }
  return null
}

function sign(payload: string, key: string): string {
  return createHmac("sha256", key).update(payload).digest("base64url")
}

export function createFormToken(now = Date.now()): string | null {
  const key = secret()
  if (!key) return null
  const payload = String(now)
  return `${payload}.${sign(payload, key)}`
}

function verifyToken(token: unknown, now: number): "ok" | "missing" | "invalid" | "fast" | "old" {
  if (typeof token !== "string" || !token) return "missing"
  const key = secret()
  if (!key) return "invalid"
  const [payload, sig] = token.split(".")
  if (!payload || !sig || !/^\d{10,16}$/.test(payload)) return "invalid"
  const expected = Buffer.from(sign(payload, key))
  const given = Buffer.from(sig)
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return "invalid"
  const age = now - Number(payload)
  if (age < MIN_FILL_MS) return "fast"
  if (age > MAX_AGE_MS) return "old"
  return "ok"
}

// --- Warstwa 3: odcisk kampanii z losowymi nazwami ---------------------------------

const VOWEL = /[aeiouyąęóéèáàíìúùâêîôûäöüåæøěůýœ]/i
// Połączenia liter prawie niespotykane w imionach, nazwiskach i nazwach firm w językach
// europejskich (sprawdzone na 47 zgłoszeniach botów z 10–12.2026 i na prawdziwych nazwach).
const RARE_PAIR =
  /q[^u]|x[^aeiouyst]|[^aeioucs]x|j[bcdfgkmpqstvwxz]|[bcdfgkpqtvx]j|w[bcdfgjkmpqvx]|[bcdfgjkmpqtvx]w|v[bcdfgjkmpqtwx]|[bcdfgjkmpqwx]v|z[bdfgjkpqx]|[bfgjkpqx]z|f[bcdgjkmpqvwxz]|[bcdgjkmpqvwxz]f|g[bcdfjkpqvx]|[bcdjkpqvx]g|k[bcdgjmpqtvx]|[bcdgjmpqvx]k|h[bcdfgjkpqvxz]|p[bcdgjkmqvx]|[bcdgjkmqvx]p|d[bcfgjkmpqtx]|c[bdfgjmpqvwx]|m[bcdfgjkqtvwxz]|([bcdfghjklmnpqrstvwxz])\1\1/g

function longestConsonantRun(word: string): number {
  let max = 0
  let run = 0
  for (const ch of word) {
    if (VOWEL.test(ch)) run = 0
    else max = Math.max(max, ++run)
  }
  return max
}

/** Punkty „losowości” jednego słowa (0 = wygląda jak słowo). */
export function gibberishScore(word: string): number {
  const w = word.toLowerCase().normalize("NFC")
  if (!/^\p{L}+$/u.test(w) || w.length < 3) return 0
  let score = 0
  if (!VOWEL.test(w)) score += 2
  const run = longestConsonantRun(w)
  if (run >= 5) score += 2
  else if (run >= 4) score += 1
  score += (w.match(RARE_PAIR) || []).length
  return score
}

const words = (s: unknown) => (typeof s === "string" ? s.trim().split(/\s+/).filter(Boolean) : [])

/** Punkty podobieństwa do kampanii botów; od 4 w górę — zgłoszenie do ręcznego kontaktu. */
export function campaignScore(f: { name?: unknown; lastName?: unknown; company?: unknown; email?: unknown }): number {
  let score = 0
  const company = typeof f.company === "string" ? f.company.trim() : ""
  const llc = company.match(/^(\p{L}+)\s+LLC\.?$/iu)
  if (llc) score += 2
  const fieldWords = [...(llc ? [llc[1]] : []), ...words(f.name), ...words(f.lastName)]
  score += Math.min(3, fieldWords.reduce((sum, w) => sum + gibberishScore(w), 0))
  const email = typeof f.email === "string" ? f.email.toLowerCase().trim() : ""
  const [local, domain] = email.split("@")
  if (local && /^(gmail|googlemail)\.com$/.test(domain || "") && (local.match(/\./g) || []).length >= 3) {
    score += 2
  }
  return score
}

const CAMPAIGN_THRESHOLD = 4

/** Sprawdza zgłoszenie z formularza. `body` to sparsowany JSON żądania. */
export function checkSubmission(body: Record<string, unknown>, now = Date.now()): SpamVerdict {
  const hp = body[HONEYPOT_FIELD]
  if (typeof hp === "string" && hp.trim() !== "") {
    return { ok: false, action: "silent", reason: "honeypot" }
  }
  const token = verifyToken(body[TOKEN_FIELD], now)
  if (token !== "ok") return { ok: false, action: "retry", reason: `token-${token}` }

  const score = campaignScore(body)
  if (score >= CAMPAIGN_THRESHOLD) return { ok: false, action: "manual", reason: `campaign-${score}` }
  return { ok: true }
}

/** Wpis do logów Vercela — bez pełnego adresu e-mail (to zwykle cudzy adres). */
export function logBlocked(kind: string, verdict: SpamVerdict, body: Record<string, unknown>) {
  if (verdict.ok) return
  const email = typeof body.email === "string" ? body.email : ""
  console.warn(
    `[antispam] ${kind}: odrzucone (${verdict.reason}, ${verdict.action})`,
    JSON.stringify({
      company: typeof body.company === "string" ? body.company.slice(0, 80) : "",
      emailDomain: email.split("@")[1] || "",
    })
  )
}

/**
 * Odpowiedź dla odrzuconego zgłoszenia. `code` czyta formularz, żeby pokazać właściwy komunikat.
 * silent — bot widzi „sukces”, poczta nie wychodzi; retry — odśwież token i wyślij jeszcze raz;
 * manual — prosimy o kontakt mailowy (możliwa pomyłka filtra, więc nie po cichu).
 */
export function blockedResponse(verdict: SpamVerdict, successMessage: string, supportEmail: string) {
  if (verdict.ok) throw new Error("blockedResponse: zgłoszenie nie jest odrzucone")
  if (verdict.action === "silent") {
    return NextResponse.json({ message: successMessage, success: true })
  }
  if (verdict.action === "retry") {
    return NextResponse.json(
      { error: "Formularz wygasł lub został wysłany zbyt szybko. Spróbuj ponownie.", code: "retry" },
      { status: 400 }
    )
  }
  return NextResponse.json(
    {
      error: `Nie możemy automatycznie przyjąć tego zgłoszenia. Napisz do nas: ${supportEmail}`,
      code: "manual",
    },
    { status: 422 }
  )
}
