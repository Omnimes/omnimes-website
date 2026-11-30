// BO-1559: wpisy PL mają część tagów po angielsku albo bez polskich znaków.
// Słownik zmienia tylko wyświetlaną nazwę — adres strony tagu (/pl/tagi/<slug z oryginału>)
// zostaje bez zmian, więc zaindeksowane adresy dalej działają.
const PL: Record<string, string> = {
  "MES System": "System MES",
  "MES system": "System MES",
  "Smart Factory": "Inteligentna fabryka",
  SmartFactory: "Inteligentna fabryka",
  "Digital Twin": "Cyfrowy bliźniak",
  "time-series data": "Dane szeregów czasowych",
  "Industry 4.0": "Przemysł 4.0",
  "Industry 5.0": "Przemysł 5.0",
  industry50: "Przemysł 5.0",
  "AI local": "Lokalne AI",
  "AGENT AI": "Agent AI",
  robotics: "Robotyka",
  "Data Security": "Bezpieczeństwo danych",
  "Data Visualization": "Wizualizacja danych",
  "Micro Services": "Mikrousługi",
  technology: "Technologia",
  industry: "Przemysł",
  IndustrialIoT: "Przemysłowy IoT",
  IndustrialIT: "IT przemysłowe",
  "on premise": "Instalacja lokalna",
  Omnimes: "OmniMES",
  Omnnimes: "OmniMES",
  omnicloud: "OmniCloud",
  cyberbezpieczenstwo: "Cyberbezpieczeństwo",
  Wdrozenie: "Wdrożenie",
  saas: "SaaS",
  docker: "Docker",
  redash: "Redash",
  mongoDb: "MongoDB",
  "it-ot": "IT/OT",
  "Data,": "Dane",
}

export function tagLabel(label: string, locale: string): string {
  if (locale !== "pl") return label
  return PL[label] ?? label
}
