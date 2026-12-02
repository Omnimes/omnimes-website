import { slug } from "github-slugger"

// BO-1589: adres strony tagu bez polskich znaków. github-slugger zostawia litery Unicode
// („Przemysł 5.0” → „przemysł-50”), a taki adres na Vercelu nie trafiał w wygenerowaną
// stronę i dawał 404 (GSC: „Nie znaleziono”, „Błąd przekierowania”).
export function tagSlug(label: string | undefined | null): string {
  return slug(
    String(label ?? "")
      .replace(/ł/g, "l")
      .replace(/Ł/g, "L")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
  )
}
