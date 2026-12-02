// BO-1558: dane firmy w jednym miejscu (O nas, Kontakt, stopka).
// NIP i REGON: polityka prywatności (PrivacyPolicy.paragraph4).
export const COMPANY = {
  name: "Multiprojekt Automatyka Sp. z o.o.",
  // 30.11.2026: adres podany przez Martina (wcześniej ul. Pilotów 2E, 31-462 Kraków)
  street: "ul. Siwka 11",
  city: "31-588 Kraków",
  nip: "675-144-15-70",
  regon: "121401320",
  phone: "+48 730 002 118",
  phoneHref: "tel:+48730002118",
  // Ten sam adres przyjmuje formularz kontaktowy (api/form, SUPPORT_EMAIL)
  email: "support@omnimes.com",
  mapQuery: "Siwka 11, 31-588 Kraków",
  x: "https://x.com/OmnimesOfficial",
  youtube: "https://www.youtube.com/@omni-mes",
  // BO-1562: strona LinkedIn „OmniMES | Smart MES System” (showcase)
  linkedin: "https://www.linkedin.com/showcase/omnimes-smart-mes-system/",
}

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY.mapQuery
)}`
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  COMPANY.mapQuery
)}&output=embed`
