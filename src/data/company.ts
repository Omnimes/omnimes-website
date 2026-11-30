// BO-1558: dane firmy w jednym miejscu (O nas, Kontakt, stopka).
// Źródło danych rejestrowych: polityka prywatności (PrivacyPolicy.paragraph4).
export const COMPANY = {
  name: "Multiprojekt Automatyka Sp. z o.o.",
  street: "ul. Pilotów 2E",
  city: "31-462 Kraków",
  nip: "675-144-15-70",
  regon: "121401320",
  phone: "+48 730 002 118",
  phoneHref: "tel:+48730002118",
  // Ten sam adres przyjmuje formularz kontaktowy (api/form, SUPPORT_EMAIL)
  email: "support@omnimes.com",
  mapQuery: "Pilotów 2E, 31-462 Kraków",
  x: "https://x.com/OmnimesOfficial",
  youtube: "https://www.youtube.com/@omni-mes",
}

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY.mapQuery
)}`
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  COMPANY.mapQuery
)}&output=embed`
