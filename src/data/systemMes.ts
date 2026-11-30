// BO-1553: treść strony filarowej „System MES” (/pl/system-mes, /en/mes-system).
// Strona odpowiada na frazy: „system MES”, „MES system”, „MES”, „system realizacji produkcji”
// („co to jest system MES”, „wdrożenie systemu MES”, „ile kosztuje system MES”).
// Linki w tekście: [tekst](/sciezka) — ścieżki wewnętrzne bez języka (localizeHref dokłada /pl, /en).

export type MesBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | {
      type: "cards"
      items: { title: string; body: string; href?: string; linkLabel?: string; icon?: MesIcon }[]
    }
  | { type: "isa95"; levels: { level: string; name: string; body: string; icon: MesIcon }[] }
  | { type: "screens"; items: { src: string; title: string; caption: string; alt: string }[] }
  | { type: "steps"; items: { title: string; body: string }[] }
  | { type: "callout"; title: string; text: string }
  // 30.11: przycisk kontaktu w środku strony i blok wdrożeń (dowód społeczny).
  | {
      type: "cta"
      title: string
      text: string
      primary: { label: string; href: string }
      secondary?: { label: string; href: string }
    }
  | {
      type: "cases"
      items: {
        name: string
        logo: string
        tag: string
        body: string
        href: string
        linkLabel: string
      }[]
      all: { label: string; href: string }
    }

// Nazwy ikon (mapowane na react-icons w page.tsx) — dane zostają zwykłym TS bez JSX.
export type MesIcon =
  | "gauge"
  | "calendar"
  | "tablet"
  | "cable"
  | "wrench"
  | "badge"
  | "branch"
  | "zap"
  | "sparkles"
  | "blocks"
  | "shield"
  | "bot"
  | "trending"
  | "bell"
  | "database"
  | "package"
  | "leaf"
  | "clipboard"
  | "building"
  | "factory"
  | "monitor"
  | "cpu"
  | "cog"

export type MesSection = { id: string; title: string; lead?: string; blocks: MesBlock[] }

export type MesContent = {
  meta: { title: string; description: string; keywords: string }
  breadcrumbHome: string
  breadcrumb: string
  hero: {
    badge: string
    title: string
    titleHighlight: string
    lead: string
    ctaDemo: string
    ctaContact: string
    facts: string[]
    imageAlt: string
  }
  // 30.11: krótki blok problemów zaraz pod nagłówkiem (zamiast długiego wstępu).
  pains: { title: string; items: string[]; answer: string; more: string; logosLabel: string }
  tocTitle: string
  sections: MesSection[]
  faqTitle: string
  faq: { q: string; a: string }[]
  related: { title: string; items: { label: string; href: string }[] }
  cta: { title: string; text: string; demo: string; contact: string; cloud: string }
}

const pl: MesContent = {
  meta: {
    title: "System MES – system realizacji produkcji | OmniMES",
    description:
      "System MES (Manufacturing Execution System) – co to jest, jakie ma funkcje, czym różni się od ERP i SCADA, jak przebiega wdrożenie i ile kosztuje. Zobacz OmniMES.",
    keywords:
      "system MES, MES, MES system, systemy MES, system realizacji produkcji, Manufacturing Execution System, system klasy MES, co to jest system MES, wdrożenie systemu MES, oprogramowanie MES, MES a ERP, OEE, ISA-95, monitoring produkcji, OmniMES",
  },
  breadcrumbHome: "Strona główna",
  breadcrumb: "System MES",
  hero: {
    badge: "Przewodnik po systemach MES",
    title: "System MES",
    titleHighlight: "– czym jest system realizacji produkcji i co daje fabryce",
    lead: "System MES (ang. Manufacturing Execution System, po polsku system realizacji produkcji) to oprogramowanie, które prowadzi i rejestruje produkcję na hali: zbiera dane z maszyn, liczy OEE i pokazuje, co hamuje produkcję.",
    ctaDemo: "Zobacz demo OmniMES",
    ctaContact: "Porozmawiaj o wdrożeniu",
    facts: [
      "MES to poziom 3 modelu ISA-95 – między ERP a sterownikami",
      "Dane z maszyn zbierane automatycznie, bez ręcznych raportów",
      "OEE, przestoje, zlecenia, jakość i energia w jednym systemie",
    ],
    imageAlt:
      "Linia produkcyjna w systemie MES OmniMES: stan maszyn, postój, OEE i zużycie energii na sztukę",
  },
  pains: {
    title: "Jeśli kierujesz produkcją, pewnie to znasz",
    items: [
      "O wydajności zmiany dowiadujesz się następnego dnia – z raportu w Excelu.",
      "Krótkie postoje znikają z raportów i nikt nie wie, ile naprawdę kosztują.",
      "Plan rozjeżdża się z halą, a o spóźnionym zleceniu dowiadujesz się za późno.",
      "Produkcja, utrzymanie ruchu i controlling mają inne liczby.",
      "Nie wiesz, ile energii zużywa jedna sztuka wyrobu.",
    ],
    answer:
      "To nie wina ludzi, tylko braku danych z maszyn w czasie rzeczywistym. Właśnie to rozwiązuje system MES.",
    more: "Zobacz, jak działa system MES",
    logosLabel: "Wdrożenia i partnerzy",
  },
  tocTitle: "Spis treści",
  sections: [
    {
      id: "co-to-jest-system-mes",
      title: "Co to jest system MES?",
      blocks: [
        {
          type: "p",
          text: "MES (Manufacturing Execution System) to klasa oprogramowania przemysłowego, która nadzoruje wykonanie produkcji w czasie rzeczywistym. W polskiej literaturze nazywa się go systemem realizacji produkcji albo systemem wykonawczym produkcji. ERP mówi, co i kiedy wyprodukować, sterowniki PLC poruszają maszynami, a system MES łączy te dwa światy: przekazuje zlecenie na halę, śledzi jego wykonanie sztuka po sztuce i odsyła do ERP informację, co naprawdę powstało, w jakim czasie i jakim kosztem.",
        },
        {
          type: "p",
          text: "Bez MES dane o produkcji pochodzą zwykle z ręcznie wypełnianych raportów zmianowych i arkuszy kalkulacyjnych. Są spóźnione o dzień, a krótkie postoje i przyczyny strat w ogóle w nich nie występują. System MES czyta sygnały bezpośrednio ze sterowników i liczników, więc kierownik widzi stan każdej maszyny na żywo, a nie po zakończeniu zmiany. Więcej o tym, skąd biorą się błędy w raportach, piszemy w artykule [Dlaczego dane z produkcji nie są wiarygodne](/blog/dlaczego-dane-z-produkcji-nie-sa-wiarygodne-najczestsze-bledy-w-raportowaniu-i-jak-rozwiazuje-je-mes).",
        },
        {
          type: "callout",
          title: "Definicja w jednym zdaniu",
          text: "System MES to oprogramowanie, które zarządza, monitoruje i dokumentuje przebieg produkcji na hali w czasie rzeczywistym – od zlecenia z ERP do meldunku o wykonaniu.",
        },
      ],
    },
    {
      id: "isa-95",
      title: "Miejsce systemu MES w zakładzie: model ISA-95",
      blocks: [
        {
          type: "p",
          text: "Międzynarodowa norma ISA-95 (IEC 62264) dzieli systemy fabryki na poziomy. Poziomy 0–2 to proces, czujniki, sterowniki PLC i systemy SCADA/HMI. Poziom 4 to planowanie biznesowe, czyli ERP. System MES zajmuje poziom 3: zarządzanie operacjami produkcyjnymi. Działa w skali minut, zmian i zleceń – szybciej niż ERP, który planuje w dniach i tygodniach, i mądrzej niż SCADA, która widzi pojedyncze sygnały, ale nie wie, do którego zlecenia należą.",
        },
        {
          type: "isa95",
          levels: [
            {
              level: "4",
              name: "ERP",
              body: "Zamówienia, plan produkcji, magazyn, księgowość. Skala: dni i tygodnie.",
              icon: "building",
            },
            {
              level: "3",
              name: "MES",
              body: "Zlecenia na hali, harmonogram, OEE, jakość, genealogia partii, utrzymanie ruchu. Skala: minuty, zmiany, zlecenia.",
              icon: "factory",
            },
            {
              level: "2",
              name: "SCADA i HMI",
              body: "Wizualizacja i nadzór nad procesem. Skala: sekundy.",
              icon: "monitor",
            },
            {
              level: "1",
              name: "PLC, czujniki, liczniki",
              body: "Sterowanie maszynami i pomiary. Skala: milisekundy.",
              icon: "cpu",
            },
            { level: "0", name: "Maszyny i proces", body: "Sam proces produkcyjny.", icon: "cog" },
          ],
        },
      ],
    },
    {
      id: "mes-erp-scada",
      title: "MES, ERP i SCADA – czym się różnią?",
      lead: "To najczęstsze pytanie przy wyborze systemu. Te systemy się uzupełniają, a nie zastępują.",
      blocks: [
        {
          type: "table",
          head: ["", "ERP", "MES", "SCADA"],
          rows: [
            [
              "Główne pytanie",
              "Co i kiedy wyprodukować?",
              "Jak przebiega produkcja i dlaczego?",
              "Co dzieje się z maszyną teraz?",
            ],
            ["Skala czasu", "dni, tygodnie", "minuty, zmiany, zlecenia", "milisekundy, sekundy"],
            [
              "Dane",
              "zamówienia, stany magazynowe, koszty",
              "zlecenia, przestoje, OEE, braki, partie, energia na sztukę",
              "sygnały procesowe, alarmy",
            ],
            [
              "Użytkownicy",
              "zarząd, planowanie, finanse",
              "kierownik produkcji, operator, utrzymanie ruchu, jakość",
              "automatyk, operator procesu",
            ],
            [
              "Przykład",
              "zamówienie na 5000 sztuk",
              "zlecenie 60% wykonane, linia 2 stoi 12 min z braku materiału",
              "temperatura pieca 182°C",
            ],
          ],
        },
        {
          type: "p",
          text: "W praktyce MES pobiera zlecenia z ERP, a po ich wykonaniu odsyła meldunki, przyjęcia wyrobu i zużycia materiału. OmniMES ma gotowe ustawienia dla SAP Business One, enova365, Comarch Optima i XL, Symfonii i Subiekta oraz bezpośrednie połączenia z Business Central, SAP S/4HANA i Odoo.",
        },
      ],
    },
    {
      id: "funkcje-systemu-mes",
      title: "Funkcje systemu MES",
      lead: "Organizacja MESA International opisała 11 podstawowych funkcji MES. Poniżej najważniejsze z nich – i jak działają w OmniMES.",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Monitoring maszyn i OEE",
              icon: "gauge",
              body: "Stan każdej maszyny na żywo, przestoje z przyczynami i wskaźnik OEE (dostępność × wydajność × jakość) liczony według ISO 22400. Widzisz także mikroprzestoje, które w ręcznych raportach giną.",
              href: "/blog/efektywne-utrzymanie-ruchu-jak-system-mes-pomaga-w-minimalizacji-mikroprzestojow-w-produkcji",
              linkLabel: "Jak MES ogranicza mikroprzestoje",
            },
            {
              title: "Zlecenia i harmonogram produkcji",
              icon: "calendar",
              body: "Zlecenia z ERP trafiają do harmonogramu z wykrywaniem kolizji i kontrolą dostępności materiału. Postęp zlecenia jest liczony automatycznie z liczników maszyn.",
            },
            {
              title: "Panel operatora",
              icon: "tablet",
              body: "Operator na tablecie przy maszynie rozpoczyna i kończy zlecenie, podaje przyczynę postoju, zgłasza awarię ze zdjęciem i potwierdza instrukcje stanowiskowe.",
            },
            {
              title: "Zbieranie danych z maszyn",
              icon: "cable",
              body: "Dane trafiają do MES automatycznie przez MQTT i Sparkplug B. Starsze maszyny podłączamy przez bramki obsługujące ponad 300 protokołów (m.in. S7, Modbus, OPC UA), bez wymiany sterownika.",
              href: "/blog/jak-skomunikowac-starsze-maszyny-produkcyjne-z-systemem-mes",
              linkLabel: "Jak podłączyć starsze maszyny",
            },
            {
              title: "Utrzymanie ruchu",
              icon: "wrench",
              body: "Zgłoszenia awarii, przeglądy według kalendarza lub motogodzin, części zamienne z magazynu oraz wskaźniki MTBF i MTTR dla każdej maszyny.",
            },
            {
              title: "Jakość i SPC",
              icon: "badge",
              body: "Plany kontroli, karty SPC i rejestr braków powiązany ze zleceniem, maszyną i zmianą. Odchylenia widać, zanim powstanie cała partia złych wyrobów.",
              href: "/blog/systemy-mes-z-analityka-danych-w-czasie-rzeczywistym-rewolucja-w-kontroli-jakosci-produkcji",
              linkLabel: "MES w kontroli jakości",
            },
            {
              title: "Identyfikowalność i genealogia partii",
              icon: "branch",
              body: "Z jakich partii materiału, na której maszynie i przy jakich parametrach powstał wyrób. Wycofanie produktu przećwiczysz przed audytem BRCGS lub IFS.",
              href: "/blog/traceability-w-mes-genealogia-wyrobu-digital-product-passport-5-miesiecy-do-18-lutego-2027",
              linkLabel: "Genealogia wyrobu w MES",
            },
            {
              title: "Energia na sztukę",
              icon: "zap",
              body: "Moduł OmniEnergy liczy kWh, koszt i CO2 na maszynę, zlecenie i sztukę oraz dostarcza dane do ISO 50001 i raportu ESRS.",
              href: "/omnienergy",
              linkLabel: "Poznaj OmniEnergy",
            },
            {
              title: "Raporty i asystent AI",
              icon: "sparkles",
              body: "Raporty zmianowe, Pareto strat i pulpity bez arkuszy kalkulacyjnych. O wyniki produkcji zapytasz asystenta AI przez otwarty standard MCP – z uprawnieniami użytkownika.",
              href: "/blog/model-context-protocol-mcp-nowy-standard-integracji-ai-z-systemami-mes",
              linkLabel: "AI i MES: standard MCP",
            },
          ],
        },
      ],
    },
    {
      id: "ekrany-systemu-mes",
      title: "Jak wygląda system MES? Ekrany OmniMES",
      lead: "Prawdziwe widoki systemu z instancji demonstracyjnej – tak pracuje kierownik produkcji, utrzymanie ruchu i energetyk.",
      blocks: [
        {
          type: "screens",
          items: [
            {
              src: "/images/system-mes/pl/monitoring.webp",
              title: "Monitoring maszyn na żywo",
              caption:
                "Stan każdej maszyny, ostatnia zmiana stanu i zużycie mediów – także w trybie TV na hali.",
              alt: "Monitoring maszyn w systemie MES OmniMES: produkcja, postój nieplanowany i awaria na liczniku",
            },
            {
              src: "/images/system-mes/pl/oee.webp",
              title: "OEE i koszt przestojów",
              caption:
                "Dostępność OEE, przestoje i ich koszt w złotych oraz struktura czasu pracy każdej maszyny.",
              alt: "Panel OEE i kosztu przestojów w systemie MES OmniMES",
            },
            {
              src: "/images/system-mes/pl/hala-3d.webp",
              title: "Hala 3D – cyfrowy bliźniak",
              caption:
                "Model hali ze stanami i OEE maszyn na żywo oraz rekomendacjami zużycia mediów.",
              alt: "Hala 3D w OmniMES: model zakładu ze stanem maszyn i OEE",
            },
            {
              src: "/images/system-mes/pl/utrzymanie-ruchu.webp",
              title: "Utrzymanie ruchu: MTBF i MTTR",
              caption:
                "Awarie, czas napraw i dostępność dla każdej maszyny, liczone ze zgłoszeń i z telemetrii.",
              alt: "Wskaźniki MTBF i MTTR w module utrzymania ruchu OmniMES",
            },
            {
              src: "/images/system-mes/pl/jakosc-spc.webp",
              title: "Jakość i karty SPC",
              caption:
                "Karty kontrolne ze wskaźnikami Cp i Cpk oraz naruszeniami reguł Western Electric.",
              alt: "Karty SPC i wskaźniki zdolności procesu w systemie MES OmniMES",
            },
            {
              src: "/images/system-mes/pl/energia.webp",
              title: "Energia – OmniEnergy",
              caption: "Wskaźniki EnPI i trend efektywności energetycznej dla ISO 50001.",
              alt: "Panel OmniEnergy: trend wskaźnika efektywności energetycznej",
            },
          ],
        },
        {
          type: "cta",
          title: "Zobacz te ekrany na żywo",
          text: "Wersja demonstracyjna OmniMES działa na danych przykładowej fabryki. Kliknij maszynę, zlecenie albo wykres OEE i sprawdź, jak wygląda praca z systemem MES.",
          primary: { label: "Otwórz demo", href: "/demo" },
          secondary: { label: "Porozmawiaj o wdrożeniu", href: "/contact" },
        },
      ],
    },
    {
      id: "korzysci",
      title: "Korzyści z wdrożenia systemu MES",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Więcej sztuk z tych samych maszyn",
              body: "Widzisz każdy postój i jego przyczynę, więc wiesz, co poprawić najpierw.",
              icon: "trending",
            },
            {
              title: "Szybsza reakcja na awarie",
              body: "Alarm o postoju trafia do utrzymania ruchu w ciągu minut, a nie po zakończeniu zmiany.",
              icon: "bell",
            },
            {
              title: "Wiarygodne dane zamiast ręcznych raportów",
              body: "Meldunki do ERP wracają same, bez przepisywania.",
              icon: "database",
            },
            {
              title: "Mniej braków",
              body: "Odchylenia jakościowe są widoczne w trakcie zlecenia, a nie przy odbiorze partii.",
              icon: "package",
            },
            {
              title: "Niższy koszt energii",
              body: "Zużycie i koszt energii na sztukę oraz alarm, gdy odbiega od normy.",
              icon: "leaf",
            },
            {
              title: "Spokojny audyt",
              body: "Pełna genealogia partii i dziennik zdarzeń na potrzeby klientów, norm i przepisów.",
              icon: "clipboard",
            },
          ],
        },
        {
          type: "p",
          text: "Ile to daje w liczbach? Zakłady, które zaczynają mierzyć OEE automatycznie, zwykle odkrywają, że rzeczywista efektywność jest wyraźnie niższa niż w raportach. Sam pomiar i praca nad największymi stratami potrafi podnieść efektywność produkcji nawet o 30%. Przykład wyliczenia zwrotu z inwestycji pokazujemy na [stronie głównej](/), a o łączeniu OEE z zarządzaniem energią piszemy w artykule [o ROI z OEE i energii](/blog/jak-systemy-mes-pomagaja-poprawiac-efektywnosc-energetyczna-przedsiebiorstw).",
        },
      ],
    },
    {
      id: "wdrozenia-systemu-mes",
      title: "Wdrożenia systemu MES OmniMES",
      lead: "Przykłady zakładów i partnerów, którzy pracują z OmniMES.",
      blocks: [
        {
          type: "cases",
          items: [
            {
              name: "CHP Group",
              logo: "/images/system-mes/chp-group-logo.png",
              tag: "Obróbka blach · OmniMES + OmniEnergy",
              body: "Monitoring trzech wypalarek blach: stan pracy oraz zużycie energii elektrycznej i sprężonego powietrza. Firma zna rzeczywisty koszt cięcia każdą metodą i wycenia usługi na podstawie danych, a nie szacunków.",
              href: "/implementation/chp-group-monitoring-wypalarek-blach",
              linkLabel: "Opis wdrożenia",
            },
            {
              name: "Eldrew",
              logo: "/images/system-mes/eldrew-logo.png",
              tag: "Opakowania drewniane · OmniMES",
              body: "OmniMES w wybranych procesach produkcji palet: system zintegrowany z maszynami i dopasowany do specyfiki branży opakowań drewnianych.",
              href: "/implementation/eldrew-producent-opakowan-drewnianych",
              linkLabel: "Opis wdrożenia",
            },
            {
              name: "Relpol S.A.",
              logo: "/images/relpol/relpol-logo.png",
              tag: "Partner · liczniki energii RMM",
              body: "Wspólna oferta z producentem przekaźników i liczników energii: sprzęt pomiarowy Relpolu i OmniMES z modułem OmniEnergy. Jeden dostawca sprzętu i oprogramowania, jedno wsparcie techniczne.",
              href: "/implementation/relpol-partnerstwo-inteligentna-siec-pomiarow-energii",
              linkLabel: "O partnerstwie",
            },
          ],
          all: { label: "Wszystkie realizacje", href: "/implementation" },
        },
      ],
    },
    {
      id: "kiedy-potrzebny-mes",
      title: "Kiedy firma potrzebuje systemu MES?",
      blocks: [
        {
          type: "p",
          text: "MES najszybciej zwraca się w produkcji powtarzalnej, seryjnej i wielkoseryjnej, ale także mniejsze zakłady z kilkunastoma maszynami korzystają z niego, jeśli startują od wersji w chmurze i od monitoringu najważniejszych maszyn. Sygnały, że to dobry moment:",
        },
        {
          type: "list",
          items: [
            "raporty zmianowe są wypełniane ręcznie, a dane z nich nie zgadzają się z ERP,",
            "nie wiesz, ile naprawdę trwają przestoje i co je powoduje,",
            "plan produkcji regularnie się rozjeżdża, a o opóźnieniach dowiadujesz się za późno,",
            "klient lub audytor wymaga identyfikowalności partii,",
            "rośnie koszt energii, a nie wiesz, które maszyny i zlecenia go generują,",
            "przygotowujesz zakład do ISO 50001, NIS2, CRA albo cyfrowego paszportu produktu.",
          ],
        },
        {
          type: "cta",
          title: "Rozpoznajesz te sytuacje u siebie?",
          text: "Opowiedz nam o swojej hali. Podpowiemy, od których maszyn zacząć i jak zaplanować pilotaż.",
          primary: { label: "Umów rozmowę", href: "/contact" },
        },
      ],
    },
    {
      id: "wdrozenie-systemu-mes",
      title: "Jak przebiega wdrożenie systemu MES?",
      lead: "Najlepiej działa wdrożenie etapami: najpierw pilotaż na kilku maszynach, potem kolejne linie i moduły.",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Rozmowa i analiza produkcji",
              body: "Poznajemy park maszynowy, procesy i cele – co ma się poprawić i jak to zmierzymy.",
            },
            {
              title: "Pilotaż na kilku maszynach",
              body: "Podłączamy wybrane maszyny przez sterowniki lub bramki. Po kilku dniach widać pierwsze stany, przestoje i OEE.",
            },
            {
              title: "Konfiguracja i integracja z ERP",
              body: "Ustawiamy przyczyny postojów, zmiany, zlecenia, jakość i meldunki zwrotne do ERP.",
            },
            {
              title: "Szkolenie zespołu",
              body: "Operatorzy, utrzymanie ruchu i kierownicy uczą się pracy na swoich panelach.",
            },
            {
              title: "Rozbudowa i rozwój",
              body: "Kolejne linie, moduł energii, utrzymanie ruchu i asystent AI. Aktualizacje trwają zwykle 1–3 minuty i w razie problemu same wracają do poprzedniej wersji.",
            },
          ],
        },
        {
          type: "p",
          text: "Szczegóły opisujemy w przewodnikach: [Od czego zacząć wdrożenie systemu MES](/blog/od-czego-zaczac-wdrozenie-systemu-mes-praktyczny-przewodnik-krok-po-kroku) oraz [Pilotażowe wdrożenie systemu MES](/blog/pilotazowe-wdrozenie-systemu-mes-jak-zaczac-i-dlaczego-warto-zrobic-to-etapami). Nasze realizacje znajdziesz na stronie [wdrożeń](/implementation).",
        },
      ],
    },
    {
      id: "koszt-systemu-mes",
      title: "Ile kosztuje system MES?",
      blocks: [
        {
          type: "p",
          text: "Koszt systemu MES zależy od liczby maszyn, zakresu modułów, sposobu uruchomienia i tego, ile maszyn trzeba doposażyć w bramki komunikacyjne. Na całkowity koszt składają się:",
        },
        {
          type: "list",
          items: [
            "abonament w chmurze albo licencje na własny serwer,",
            "bramki komunikacyjne, panele HMI lub sterowniki tam, gdzie ich brakuje,",
            "konfiguracja systemu i podłączenie maszyn,",
            "integracja z ERP i szkolenie zespołu,",
            "utrzymanie i aktualizacje w kolejnych latach.",
          ],
        },
        {
          type: "p",
          text: "W modelu chmurowym (SaaS) nie kupujesz serwera ani nie zatrudniasz administratora – OmniMES uruchomisz na platformie w 5–10 minut. Wersja na własnym serwerze (Linux lub Windows) zostawia dane w zakładzie, także bez dostępu do internetu. Porównanie obu modeli znajdziesz w artykule [Chmura czy on-premise](/blog/chmura-czy-on-premise-jak-wybrac-najlepszy-model-wdrozenia-systemu-mes). Wycenę dla Twojego zakładu przygotujemy po krótkiej rozmowie – [napisz do nas](/contact).",
        },
        {
          type: "cta",
          title: "Ile kosztowałby MES w Twoim zakładzie?",
          text: "Napisz, ile maszyn chcesz monitorować i z jakimi systemami OmniMES ma się połączyć. Przygotujemy wycenę.",
          primary: { label: "Poproś o wycenę", href: "/contact" },
          secondary: { label: "Otwórz demo", href: "/demo" },
        },
      ],
    },
    {
      id: "omnimes",
      title: "OmniMES – polski system MES z modułem energii",
      blocks: [
        {
          type: "p",
          text: "OmniMES to system realizacji produkcji rozwijany w Polsce przez firmę Multiprojekt. Zbiera dane bezpośrednio z maszyn i liczników energii, prowadzi zlecenia od ERP do meldunku, a stany maszyn, przestoje, OEE, jakość i koszt energii na sztukę pokazuje na żywo. Działa w chmurze albo na Twoim serwerze.",
        },
        {
          type: "cards",
          items: [
            {
              title: "Otwarte standardy",
              icon: "blocks",
              body: "MQTT z pełnym Sparkplug B, PostgreSQL z TimescaleDB, API z opisem OpenAPI. Twoje dane nie są zamknięte w jednym formacie.",
              href: "/blog/omnimes-i-architektura-mikrouslug-fundament-elastycznego-systemu-klasy-mes",
              linkLabel: "Architektura OmniMES",
            },
            {
              title: "Bezpieczeństwo i zgodność",
              icon: "shield",
              body: "Uprawnienia sprawdzane przez serwer, niezmienialny dziennik zdarzeń, szyfrowane kopie i proces wydań przygotowany pod Cyber Resilience Act.",
              href: "/security",
              linkLabel: "Bezpieczeństwo OmniMES",
            },
            {
              title: "Asystent AI pod kontrolą",
              icon: "bot",
              body: "Asystent odpowiada na pytania o produkcję i przygotowuje plany, a zmiany czekają na zatwierdzenie człowieka. Model do wyboru, także lokalny.",
            },
          ],
        },
      ],
    },
  ],
  faqTitle: "Najczęstsze pytania o system MES",
  faq: [
    {
      q: "Co to jest system MES?",
      a: "System MES (Manufacturing Execution System, system realizacji produkcji) to oprogramowanie, które w czasie rzeczywistym zarządza, monitoruje i dokumentuje produkcję na hali: przekazuje zlecenia na stanowiska, zbiera dane z maszyn, liczy OEE, rejestruje przestoje, jakość i genealogię partii oraz odsyła wyniki do ERP.",
    },
    {
      q: "Jak rozwinąć skrót MES?",
      a: "MES to skrót od angielskiego Manufacturing Execution System. Po polsku mówi się system realizacji produkcji, system wykonawczy produkcji albo system klasy MES.",
    },
    {
      q: "Czym różni się MES od ERP?",
      a: "ERP planuje: przyjmuje zamówienia, liczy materiały i koszty w skali dni i tygodni. MES realizuje: prowadzi zlecenia na hali w skali minut i zmian, zbiera dane z maszyn i pokazuje, co faktycznie powstało, w jakim czasie i z jakimi stratami. Oba systemy wymieniają się danymi.",
    },
    {
      q: "Czym różni się MES od SCADA?",
      a: "SCADA nadzoruje proces technologiczny i pokazuje sygnały z maszyn w czasie rzeczywistym. MES nadaje tym sygnałom kontekst biznesowy: przypisuje je do zleceń, zmian, operatorów i partii, liczy OEE i koszty oraz prowadzi przepływ pracy na hali.",
    },
    {
      q: "Ile trwa wdrożenie systemu MES?",
      a: "Pilotaż na kilku maszynach zwykle trwa kilka tygodni, a pierwsze dane o stanach maszyn widać po kilku dniach od podłączenia. Pełne wdrożenie na cały zakład, z integracją z ERP, jakością i utrzymaniem ruchu, prowadzi się etapami przez kilka miesięcy.",
    },
    {
      q: "Czy system MES opłaca się w małej firmie?",
      a: "Tak, jeśli zaczyna się od zakresu, który szybko się zwraca: automatycznego monitoringu najważniejszych maszyn i OEE w modelu chmurowym. Nie trzeba wtedy kupować serwera ani zatrudniać administratora, a kolejne moduły dodaje się, gdy pierwsze przynoszą wynik.",
    },
    {
      q: "Czy do MES podłączę stare maszyny?",
      a: "Tak. Sterownika nie trzeba wymieniać ani przeprogramowywać. Starsze maszyny podłącza się przez bramki komunikacyjne, które obsługują ponad 300 protokołów (m.in. S7, Modbus, OPC UA) i wysyłają dane do systemu MES przez MQTT.",
    },
    {
      q: "MES w chmurze czy na własnym serwerze?",
      a: "Oba modele są dobre. Chmura daje najszybszy start i brak kosztów infrastruktury. Własny serwer zostawia dane w zakładzie i działa także bez internetu. OmniMES jest dostępny w obu wersjach z tymi samymi funkcjami.",
    },
  ],
  related: {
    title: "Przeczytaj więcej o systemach MES",
    items: [
      {
        label: "MES w 2025: system MES jako kręgosłup danych produkcyjnych",
        href: "/blog/mes-w-2025-dlaczego-system-mes-to-juz-nie-system-na-hale-tylko-kregoslup-danych-produkcyjnych",
      },
      {
        label: "Od czego zacząć wdrożenie systemu MES?",
        href: "/blog/od-czego-zaczac-wdrozenie-systemu-mes-praktyczny-przewodnik-krok-po-kroku",
      },
      {
        label: "Jak integracja MES z IoT zmienia produkcję",
        href: "/blog/jak-integracja-systemow-mes-z-iot-transformuje-wspolczesna-produkcje-i-zapewnia-roi-powyzej-25",
      },
      {
        label: "Efektywne utrzymanie ruchu z systemem MES",
        href: "/blog/efektywne-utrzymanie-ruchu-jak-system-mes-pomaga-w-minimalizacji-mikroprzestojow-w-produkcji",
      },
      {
        label: "NIS2 i KSC2: MES w zgodności cyberbezpieczeństwa",
        href: "/blog/nis2-i-ksc2-w-2026-jak-mes-staje-sie-elementem-cyber-compliance-polskiej-fabryki",
      },
      {
        label: "Jak systemy MES poprawiają efektywność energetyczną",
        href: "/blog/jak-systemy-mes-pomagaja-poprawiac-efektywnosc-energetyczna-przedsiebiorstw",
      },
    ],
  },
  cta: {
    title: "Zobacz system MES w działaniu",
    text: "Otwórz wersję demonstracyjną OmniMES z danymi przykładowej fabryki albo porozmawiaj z nami o wdrożeniu w Twoim zakładzie.",
    demo: "Otwórz demo",
    contact: "Kontakt",
    cloud: "Uruchom w chmurze",
  },
}

const en: MesContent = {
  meta: {
    title: "MES System – Manufacturing Execution System | OmniMES",
    description:
      "What is an MES (Manufacturing Execution System)? Functions, MES vs ERP vs SCADA, implementation steps, costs and ROI – and how the OmniMES system works.",
    keywords:
      "MES system, MES, manufacturing execution system, MES software, what is MES, MES vs ERP, MES implementation, OEE, ISA-95, production monitoring, shop floor system, OmniMES",
  },
  breadcrumbHome: "Home",
  breadcrumb: "MES system",
  hero: {
    badge: "A practical guide to MES",
    title: "MES system",
    titleHighlight: "– what a manufacturing execution system is and what it does for your plant",
    lead: "An MES (Manufacturing Execution System) is software that runs and records production on the shop floor: it collects data from machines, calculates OEE and shows what slows production down.",
    ctaDemo: "See the OmniMES demo",
    ctaContact: "Talk to us about implementation",
    facts: [
      "MES is level 3 of the ISA-95 model – between ERP and PLCs",
      "Machine data collected automatically, no manual reports",
      "OEE, downtime, orders, quality and energy in one system",
    ],
    imageAlt:
      "Production line in the OmniMES MES system: machine states, downtime, OEE and energy per unit",
  },
  pains: {
    title: "If you run production, this will sound familiar",
    items: [
      "You learn how the shift performed the next day – from an Excel report.",
      "Short stops vanish from reports and nobody knows what they really cost.",
      "The plan drifts away from the shop floor and late orders surface too late.",
      "Production, maintenance and controlling all have different numbers.",
      "You do not know how much energy one unit of product uses.",
    ],
    answer:
      "It is not the people – it is the lack of real-time machine data. That is exactly what an MES system fixes.",
    more: "See how an MES works",
    logosLabel: "Implementations and partners",
  },
  tocTitle: "Contents",
  sections: [
    {
      id: "what-is-an-mes-system",
      title: "What is an MES system?",
      blocks: [
        {
          type: "p",
          text: "MES (Manufacturing Execution System) is a class of industrial software that supervises the execution of production in real time. ERP decides what to make and when, PLCs drive the machines, and the MES connects the two: it dispatches the order to the shop floor, tracks its execution piece by piece and reports back to ERP what was actually produced, how long it took and what it cost.",
        },
        {
          type: "p",
          text: "Without an MES, production data usually comes from hand-written shift reports and spreadsheets. It arrives a day late, and short stops and loss reasons are missing altogether. An MES reads signals directly from controllers and meters, so the production manager sees the state of every machine live, not at the end of the shift.",
        },
        {
          type: "callout",
          title: "One-sentence definition",
          text: "An MES is software that manages, monitors and documents shop-floor production in real time – from the ERP order to the completion report.",
        },
      ],
    },
    {
      id: "isa-95",
      title: "Where the MES sits in the plant: the ISA-95 model",
      blocks: [
        {
          type: "p",
          text: "The international ISA-95 standard (IEC 62264) splits plant systems into levels. Levels 0–2 are the process, sensors, PLCs and SCADA/HMI. Level 4 is business planning – ERP. The MES occupies level 3: manufacturing operations management. It works in minutes, shifts and orders – faster than ERP, which plans in days and weeks, and with more context than SCADA, which sees individual signals but not the order they belong to.",
        },
        {
          type: "isa95",
          levels: [
            {
              level: "4",
              name: "ERP",
              body: "Orders, production plan, inventory, accounting. Time scale: days and weeks.",
              icon: "building",
            },
            {
              level: "3",
              name: "MES",
              body: "Shop-floor orders, scheduling, OEE, quality, batch genealogy, maintenance. Time scale: minutes, shifts, orders.",
              icon: "factory",
            },
            {
              level: "2",
              name: "SCADA and HMI",
              body: "Process visualisation and supervision. Time scale: seconds.",
              icon: "monitor",
            },
            {
              level: "1",
              name: "PLCs, sensors, meters",
              body: "Machine control and measurement. Time scale: milliseconds.",
              icon: "cpu",
            },
            {
              level: "0",
              name: "Machines and process",
              body: "The production process itself.",
              icon: "cog",
            },
          ],
        },
      ],
    },
    {
      id: "mes-erp-scada",
      title: "MES vs ERP vs SCADA – what is the difference?",
      lead: "This is the most common question when choosing a system. They complement each other rather than compete.",
      blocks: [
        {
          type: "table",
          head: ["", "ERP", "MES", "SCADA"],
          rows: [
            [
              "Key question",
              "What to make and when?",
              "How is production running, and why?",
              "What is the machine doing now?",
            ],
            ["Time scale", "days, weeks", "minutes, shifts, orders", "milliseconds, seconds"],
            [
              "Data",
              "orders, inventory, costs",
              "orders, downtime, OEE, scrap, batches, energy per unit",
              "process signals, alarms",
            ],
            [
              "Users",
              "management, planning, finance",
              "production manager, operator, maintenance, quality",
              "automation engineer, process operator",
            ],
            [
              "Example",
              "order for 5,000 parts",
              "order 60% done, line 2 stopped for 12 min – no material",
              "furnace temperature 182°C",
            ],
          ],
        },
        {
          type: "p",
          text: "In practice the MES pulls orders from ERP and, once they are done, sends back completion reports, goods receipts and material consumption. OmniMES has ready-made settings for SAP Business One and popular Polish ERPs, and direct connections to Business Central, SAP S/4HANA and Odoo.",
        },
      ],
    },
    {
      id: "mes-functions",
      title: "MES system functions",
      lead: "MESA International described 11 core MES functions. Here are the most important ones – and how they work in OmniMES.",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Machine monitoring and OEE",
              icon: "gauge",
              body: "Live state of every machine, downtime with reasons and OEE (availability × performance × quality) calculated according to ISO 22400 – including the micro-stops that manual reports miss.",
              href: "/blog/effective-maintenance-how-an-mes-system-helps-minimize-micro-downtimes-in-production",
              linkLabel: "How an MES reduces micro-stops",
            },
            {
              title: "Orders and scheduling",
              icon: "calendar",
              body: "ERP orders go into a schedule with conflict detection and material availability checks. Order progress is counted automatically from machine counters.",
            },
            {
              title: "Operator panel",
              icon: "tablet",
              body: "On a tablet next to the machine, the operator starts and ends orders, gives the downtime reason, reports a breakdown with a photo and confirms work instructions.",
            },
            {
              title: "Machine data collection",
              icon: "cable",
              body: "Data flows into the MES automatically over MQTT and Sparkplug B. Older machines connect through gateways that support 300+ protocols (S7, Modbus, OPC UA and more), with no PLC replacement.",
              href: "/blog/how-to-connect-legacy-production-machines-to-an-mes-system",
              linkLabel: "Connecting legacy machines",
            },
            {
              title: "Maintenance",
              icon: "wrench",
              body: "Breakdown tickets, inspections by calendar or operating hours, spare parts from the warehouse and MTBF and MTTR for every machine.",
            },
            {
              title: "Quality and SPC",
              icon: "badge",
              body: "Inspection plans, SPC charts and a scrap register linked to the order, machine and shift. Deviations show up before a whole batch goes bad.",
              href: "/blog/mes-systems-with-real-time-data-analytics-a-revolution-in-production-quality-control",
              linkLabel: "MES in quality control",
            },
            {
              title: "Traceability and batch genealogy",
              icon: "branch",
              body: "Which material batches, which machine and which parameters went into each product. Rehearse a product recall before your BRCGS or IFS audit.",
              href: "/blog/traceability-in-mes-building-product-genealogy-for-the-digital-product-passport-five-months-to-18-february-2027",
              linkLabel: "Product genealogy in MES",
            },
            {
              title: "Energy per unit",
              icon: "zap",
              body: "The OmniEnergy module calculates kWh, cost and CO2 per machine, order and unit and provides data for ISO 50001 and ESRS reporting.",
              href: "/omnienergy",
              linkLabel: "Discover OmniEnergy",
            },
            {
              title: "Reports and AI assistant",
              icon: "sparkles",
              body: "Shift reports, loss Pareto and dashboards without spreadsheets. Ask an AI assistant about production results through the open MCP standard – with the user's permissions.",
              href: "/blog/model-context-protocol-mcp-the-new-standard-for-ai-integration-with-mes-systems",
              linkLabel: "AI and MES: the MCP standard",
            },
          ],
        },
      ],
    },
    {
      id: "mes-screens",
      title: "What does an MES look like? OmniMES screens",
      lead: "Real views from the demo instance – this is how production managers, maintenance and energy managers work.",
      blocks: [
        {
          type: "screens",
          items: [
            {
              src: "/images/system-mes/en/monitoring.webp",
              title: "Live machine monitoring",
              caption:
                "The state of every machine, the last state change and media consumption – also in TV mode on the shop floor.",
              alt: "Machine monitoring in the OmniMES MES: production, unplanned stop and breakdown gauges",
            },
            {
              src: "/images/system-mes/en/oee.webp",
              title: "OEE and downtime cost",
              caption:
                "OEE availability, downtime and its cost, and the time structure of every machine.",
              alt: "OEE and downtime cost dashboard in the OmniMES MES",
            },
            {
              src: "/images/system-mes/en/hala-3d.webp",
              title: "3D plant – digital twin",
              caption:
                "A model of the plant with live machine states, OEE and media-use recommendations.",
              alt: "OmniMES 3D plant: factory model with machine states and OEE",
            },
            {
              src: "/images/system-mes/en/utrzymanie-ruchu.webp",
              title: "Maintenance: MTBF and MTTR",
              caption:
                "Breakdowns, repair time and availability for every machine, from tickets and telemetry.",
              alt: "MTBF and MTTR indicators in the OmniMES maintenance module",
            },
            {
              src: "/images/system-mes/en/jakosc-spc.webp",
              title: "Quality and SPC charts",
              caption: "Control charts with Cp and Cpk and Western Electric rule violations.",
              alt: "SPC control charts and process capability in the OmniMES MES",
            },
            {
              src: "/images/system-mes/en/energia.webp",
              title: "Energy – OmniEnergy",
              caption: "EnPI indicators and the energy performance trend for ISO 50001.",
              alt: "OmniEnergy dashboard: energy performance indicator trend",
            },
          ],
        },
        {
          type: "cta",
          title: "See these screens live",
          text: "The OmniMES demo runs on data from a sample factory. Click a machine, an order or an OEE chart and see what working with an MES is like.",
          primary: { label: "Open the demo", href: "/demo" },
          secondary: { label: "Talk to us about implementation", href: "/contact" },
        },
      ],
    },
    {
      id: "benefits",
      title: "Benefits of implementing an MES",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "More output from the same machines",
              body: "You see every stop and its cause, so you know what to fix first.",
              icon: "trending",
            },
            {
              title: "Faster response to breakdowns",
              body: "Downtime alerts reach maintenance within minutes, not after the shift.",
              icon: "bell",
            },
            {
              title: "Reliable data instead of manual reports",
              body: "Completion reports flow back to ERP automatically.",
              icon: "database",
            },
            {
              title: "Less scrap",
              body: "Quality deviations are visible during the order, not when the batch is inspected.",
              icon: "package",
            },
            {
              title: "Lower energy costs",
              body: "Energy use and cost per unit, with an alert when consumption deviates.",
              icon: "leaf",
            },
            {
              title: "Stress-free audits",
              body: "Full batch genealogy and an audit log for customers, standards and regulations.",
              icon: "clipboard",
            },
          ],
        },
        {
          type: "p",
          text: "Plants that start measuring OEE automatically usually discover that real efficiency is clearly lower than their reports suggested. Measuring and working on the biggest losses can raise production efficiency by up to 30%. See how to calculate MES return on investment on our [home page](/).",
        },
      ],
    },
    {
      id: "mes-implementations",
      title: "OmniMES MES implementations",
      lead: "Plants and partners working with OmniMES.",
      blocks: [
        {
          type: "cases",
          items: [
            {
              name: "CHP Group",
              logo: "/images/system-mes/chp-group-logo.png",
              tag: "Sheet metal processing · OmniMES + OmniEnergy",
              body: "Monitoring of three sheet metal cutting machines: operating status and consumption of electricity and compressed air. The company knows the real cost of each cutting method and prices its services on data, not estimates.",
              href: "/implementation/chp-group-sheet-metal-cutting-machine-monitoring",
              linkLabel: "Read the case study",
            },
            {
              name: "Eldrew",
              logo: "/images/system-mes/eldrew-logo.png",
              tag: "Wooden packaging · OmniMES",
              body: "OmniMES in selected pallet production processes: the system is integrated with the machines and tailored to the wooden packaging industry.",
              href: "/implementation/eldrew-manufacturer-of-wooden-packaging",
              linkLabel: "Read the case study",
            },
            {
              name: "Relpol S.A.",
              logo: "/images/relpol/relpol-logo.png",
              tag: "Partner · RMM energy meters",
              body: "A joint offering with the maker of relays and energy meters: Relpol metering hardware plus OmniMES with the OmniEnergy module. One vendor for hardware and software, one point of support.",
              href: "/implementation/relpol-partnership-smart-energy-metering-network",
              linkLabel: "About the partnership",
            },
          ],
          all: { label: "All implementations", href: "/implementation" },
        },
      ],
    },
    {
      id: "when-do-you-need-mes",
      title: "When does a company need an MES?",
      blocks: [
        {
          type: "p",
          text: "An MES pays back fastest in repetitive, batch and high-volume production, but smaller plants with a dozen machines benefit too if they start with a cloud version and monitoring of their key machines. Signs that the time is right:",
        },
        {
          type: "list",
          items: [
            "shift reports are filled in by hand and do not match ERP,",
            "you do not know how long downtime really lasts or what causes it,",
            "the production plan keeps slipping and you learn about delays too late,",
            "a customer or auditor requires batch traceability,",
            "energy costs are rising and you cannot tell which machines and orders drive them,",
            "you are preparing for ISO 50001, NIS2, the CRA or the Digital Product Passport.",
          ],
        },
        {
          type: "cta",
          title: "Recognise these situations?",
          text: "Tell us about your shop floor. We will suggest which machines to start with and how to plan a pilot.",
          primary: { label: "Book a call", href: "/contact" },
        },
      ],
    },
    {
      id: "mes-implementation",
      title: "How does an MES implementation work?",
      lead: "A phased approach works best: start with a pilot on a few machines, then add lines and modules.",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Conversation and production analysis",
              body: "We learn about your machines, processes and goals – what should improve and how we will measure it.",
            },
            {
              title: "Pilot on a few machines",
              body: "We connect selected machines through PLCs or gateways. Within days you see the first machine states, downtime and OEE.",
            },
            {
              title: "Configuration and ERP integration",
              body: "We set up downtime reasons, shifts, orders, quality and completion reports back to ERP.",
            },
            {
              title: "Team training",
              body: "Operators, maintenance and managers learn to work with their own panels.",
            },
            {
              title: "Roll-out and growth",
              body: "More lines, the energy module, maintenance and the AI assistant. Updates usually take 1–3 minutes and roll back automatically if something goes wrong.",
            },
          ],
        },
        {
          type: "p",
          text: "Read more in [Pilot MES implementation – how to start](/blog/pilot-mes-implementation-how-to-start-and-why-a-phased-approach-works-best) and see our [implementations](/implementation).",
        },
      ],
    },
    {
      id: "mes-cost",
      title: "How much does an MES system cost?",
      blocks: [
        {
          type: "p",
          text: "The cost of an MES depends on the number of machines, the modules you need, the deployment model and how many machines need communication gateways. The total cost of ownership includes:",
        },
        {
          type: "list",
          items: [
            "a cloud subscription or licences for your own server,",
            "communication gateways, HMI panels or PLCs where missing,",
            "system configuration and machine connection,",
            "ERP integration and team training,",
            "maintenance and updates in the following years.",
          ],
        },
        {
          type: "p",
          text: "With the cloud (SaaS) model you buy no server and need no administrator – OmniMES starts on our platform in 5–10 minutes. The on-premises version (Linux or Windows) keeps data inside the plant, even without internet access. Compare both in [Cloud or on-premise?](/blog/cloud-or-on-premise-how-to-choose-the-best-mes-deployment-model). For a quote for your plant, [contact us](/contact).",
        },
        {
          type: "cta",
          title: "What would an MES cost in your plant?",
          text: "Tell us how many machines you want to monitor and which systems OmniMES should connect to. We will prepare a quote.",
          primary: { label: "Request a quote", href: "/contact" },
          secondary: { label: "Open the demo", href: "/demo" },
        },
      ],
    },
    {
      id: "omnimes",
      title: "OmniMES – an MES system with an energy module",
      blocks: [
        {
          type: "p",
          text: "OmniMES is a manufacturing execution system developed in Poland by Multiprojekt. It collects data directly from machines and energy meters, runs orders from ERP to completion report and shows machine states, downtime, OEE, quality and energy cost per unit live. It runs in the cloud or on your own server.",
        },
        {
          type: "cards",
          items: [
            {
              title: "Open standards",
              icon: "blocks",
              body: "MQTT with full Sparkplug B, PostgreSQL with TimescaleDB and an API described in OpenAPI. Your data is not locked into one format.",
              href: "/blog/omnimes-and-microservice-architecture-the-foundation-of-a-flexible-mes-system",
              linkLabel: "OmniMES architecture",
            },
            {
              title: "Security and compliance",
              icon: "shield",
              body: "Server-side permissions, a tamper-proof audit log, encrypted backups and a release process prepared for the Cyber Resilience Act.",
              href: "/security",
              linkLabel: "OmniMES security",
            },
            {
              title: "AI assistant under control",
              icon: "bot",
              body: "The assistant answers production questions and prepares plans, while changes wait for human approval. Choose your model, including a local one.",
            },
          ],
        },
      ],
    },
  ],
  faqTitle: "Frequently asked questions about MES",
  faq: [
    {
      q: "What is an MES system?",
      a: "An MES (Manufacturing Execution System) is software that manages, monitors and documents shop-floor production in real time: it dispatches orders to workstations, collects machine data, calculates OEE, records downtime, quality and batch genealogy and reports results back to ERP.",
    },
    {
      q: "What does MES stand for?",
      a: "MES stands for Manufacturing Execution System – software for executing and tracking production on the shop floor.",
    },
    {
      q: "What is the difference between MES and ERP?",
      a: "ERP plans: it takes orders and calculates materials and costs over days and weeks. MES executes: it runs orders on the shop floor in minutes and shifts, collects machine data and shows what was actually produced, how long it took and what was lost. The two systems exchange data.",
    },
    {
      q: "What is the difference between MES and SCADA?",
      a: "SCADA supervises the technical process and displays machine signals in real time. MES adds business context to those signals: it links them to orders, shifts, operators and batches, calculates OEE and costs and runs the shop-floor workflow.",
    },
    {
      q: "How long does an MES implementation take?",
      a: "A pilot on a few machines usually takes a few weeks, and the first machine-state data appears within days of connection. A full plant roll-out with ERP integration, quality and maintenance is done in phases over several months.",
    },
    {
      q: "Is an MES worth it for a small manufacturer?",
      a: "Yes, if you start with the scope that pays back fastest: automatic monitoring of key machines and OEE in the cloud. You need no server or administrator, and you add modules once the first ones deliver results.",
    },
    {
      q: "Can I connect old machines to an MES?",
      a: "Yes. The PLC does not need to be replaced or reprogrammed. Older machines connect through communication gateways that support 300+ protocols (S7, Modbus, OPC UA and more) and send data to the MES over MQTT.",
    },
    {
      q: "Cloud MES or on-premises MES?",
      a: "Both work well. The cloud gives the fastest start and no infrastructure costs. Your own server keeps data in the plant and works without internet access. OmniMES is available in both versions with the same features.",
    },
  ],
  related: {
    title: "Read more about MES systems",
    items: [
      {
        label: "MES in 2025: the backbone of production data",
        href: "/blog/mes-in-2025-why-mes-systems-are-no-longer-just-shop-floor-systems-but-the-backbone-of-production-data",
      },
      {
        label: "Pilot MES implementation – how to start",
        href: "/blog/pilot-mes-implementation-how-to-start-and-why-a-phased-approach-works-best",
      },
      {
        label: "How MES–IoT integration transforms manufacturing",
        href: "/blog/how-the-integration-of-mes-with-iot-transforms-modern-manufacturing-and-delivers-roi-above-25",
      },
      {
        label: "Maximize ROI through OEE and energy management in MES/EMS",
        href: "/blog/maximize-roi-through-oee-optimization-and-energy-management-in-mes-ems-systems",
      },
      {
        label: "NIS2 in 2026: MES as cyber-compliance evidence",
        href: "/blog/nis2-and-the-polish-ksc2-act-in-2026-how-mes-becomes-cyber-compliance-evidence-for-an-eu-factory",
      },
      {
        label: "Cloud or on-premise MES?",
        href: "/blog/cloud-or-on-premise-how-to-choose-the-best-mes-deployment-model",
      },
    ],
  },
  cta: {
    title: "See an MES system in action",
    text: "Open the OmniMES demo with data from a sample factory, or talk to us about an implementation in your plant.",
    demo: "Open the demo",
    contact: "Contact",
    cloud: "Start in the cloud",
  },
}

export const systemMesContent: Record<"pl" | "en", MesContent> = { pl, en }
