// BO-1568: treść strony „System zarządzania produkcją” (/pl/system-zarzadzania-produkcja,
// /en/production-management-system). Układ i typy jak strona „System MES” (PillarPage).
// Strona odpowiada na frazy: „system zarządzania produkcją”, „systemy zarządzania produkcją”,
// „program do zarządzania produkcją”, „oprogramowanie do zarządzania produkcją”.
// Ludzie wpisują je zamiast „system realizacji produkcji”, a myślą o ERP, MRP, APS albo MES —
// strona porządkuje te pojęcia i prowadzi do /system-mes. Nie powtarzaj dosłownie tekstów
// z src/data/systemMes.ts (tabela MES/ERP/SCADA, FAQ, funkcje MESA są tam).
// Linki w tekście: [tekst](/sciezka) — ścieżki wewnętrzne bez języka.
import type { MesContent } from "./systemMes"

const pl: MesContent = {
  meta: {
    title: "System zarządzania produkcją – ERP, MES czy APS? | OmniMES",
    description:
      "System zarządzania produkcją: co obejmuje, czym różnią się ERP, MRP, APS i MES, których funkcji potrzebuje hala i jak OmniMES prowadzi produkcję od zlecenia do meldunku.",
    keywords:
      "system zarządzania produkcją, systemy zarządzania produkcją, system do zarządzania produkcją, program do zarządzania produkcją, oprogramowanie do zarządzania produkcją, zarządzanie produkcją, system produkcyjny, ERP, MRP, APS, MES, system MES, system realizacji produkcji, planowanie produkcji, harmonogram produkcji, OmniMES",
  },
  breadcrumbHome: "Strona główna",
  breadcrumb: "System zarządzania produkcją",
  hero: {
    badge: "Zarządzanie produkcją",
    title: "System zarządzania produkcją",
    titleHighlight: "– od planu w ERP do maszyny na hali",
    lead: "System zarządzania produkcją to oprogramowanie, które pomaga zaplanować, poprowadzić i rozliczyć produkcję. Zwykle tworzą go dwie warstwy: ERP planuje zamówienia i materiały, a system MES prowadzi zlecenia na hali i zbiera dane z maszyn. OmniMES to ta druga, najczęściej brakująca część.",
    ctaDemo: "Zobacz demo OmniMES",
    ctaContact: "Porozmawiaj o wdrożeniu",
    facts: [
      "Zlecenia z ERP trafiają na maszyny, a wyniki wracają do ERP",
      "Postęp zleceń, przestoje i OEE liczone z danych maszyn, bez ręcznego raportowania",
    ],
    stats: [
      { value: "ERP + MES", label: "plan i wykonanie w jednym obiegu danych" },
      { value: "9 ERP", label: "gotowe połączenia: SAP, Comarch, enova365, Odoo i inne" },
      { value: "na żywo", label: "stan zleceń i maszyn w każdej chwili zmiany" },
    ],
    image: { src: "/images/system-mes/pl/czas-pracy-v3.webp", w: 1800, h: 1069 },
    imageAlt:
      "Czas pracy maszyn w systemie zarządzania produkcją OmniMES: udział pracy, postojów i awarii każdej maszyny w ciągu dnia",
  },
  pains: {
    title: "Plan jest w ERP. A co dzieje się na hali?",
    items: [
      "Zlecenia są zaplanowane, ale stan ich realizacji znasz dopiero z raportu na koniec zmiany.",
      "Kierownik zmiany obchodzi halę, żeby sprawdzić, co jest gotowe i co stoi.",
      "O zagrożonym terminie klienta dowiadujesz się, gdy jest już za późno na reakcję.",
      "Meldunki z produkcji wpisuje się do ERP ręcznie, z opóźnieniem i z błędami.",
      "Nie wiesz, która maszyna jest wąskim gardłem i ile naprawdę trwa zlecenie.",
    ],
    answer:
      "Brakuje ogniwa między planem a halą: systemu, który zarządza wykonaniem produkcji w czasie rzeczywistym. W modelu ISA-95 to właśnie system MES.",
    more: "Zobacz, z czego składa się system zarządzania produkcją",
    logosLabel: "Zaufali nam",
  },
  tocTitle: "Spis treści",
  sections: [
    {
      id: "co-to-jest-system-zarzadzania-produkcja",
      title: "Co to jest system zarządzania produkcją?",
      blocks: [
        {
          type: "callout",
          title: "Definicja w jednym zdaniu",
          text: "System zarządzania produkcją to oprogramowanie, które obejmuje cały cykl wytwarzania: planowanie zleceń i materiałów, prowadzenie produkcji na stanowiskach, zbieranie danych z maszyn oraz rozliczenie czasu, ilości, jakości i kosztów.",
        },
        {
          type: "p",
          text: "To pojęcie szerokie. Jedni mają na myśli moduł produkcji w ERP, inni program do harmonogramowania, jeszcze inni [system MES](/system-mes), czyli system realizacji produkcji. Każdy z nich zarządza inną częścią produkcji, dlatego przed wyborem warto ustalić, którego problemu dotyczy decyzja: planu czy wykonania.",
        },
      ],
    },
    {
      id: "rodzaje-systemow-zarzadzania-produkcja",
      title: "Rodzaje systemów zarządzania produkcją: ERP, MRP, APS i MES",
      lead: "Te systemy nie konkurują ze sobą. Odpowiadają na różne pytania i działają w innej skali czasu.",
      blocks: [
        {
          type: "table",
          head: ["System", "Czym zarządza", "Skala czasu", "Typowy użytkownik"],
          rows: [
            [
              "ERP",
              "zamówienia, magazyn, zakupy, koszty i finanse firmy",
              "tygodnie, miesiące",
              "zarząd, sprzedaż, finanse",
            ],
            [
              "MRP / MRP II",
              "zapotrzebowanie na materiały i zdolności produkcyjne",
              "dni, tygodnie",
              "planista, zaopatrzenie",
            ],
            [
              "APS",
              "szczegółowy harmonogram z ograniczeniami maszyn i ludzi",
              "godziny, dni",
              "planista produkcji",
            ],
            [
              "MES",
              "wykonanie zleceń na hali: maszyny, operatorzy, przestoje, jakość, partie",
              "minuty, zmiany",
              "kierownik produkcji, mistrz, operator, utrzymanie ruchu",
            ],
          ],
        },
        {
          type: "p",
          text: "MRP i APS bywają modułami ERP albo osobnymi programami. MES działa bliżej maszyn: zna stan każdej z nich i wie, do którego zlecenia należy każda wyprodukowana sztuka. Dokładne porównanie MES z ERP i SCADA, z miejscem każdego systemu w modelu ISA-95, znajdziesz na stronie [system MES](/system-mes).",
        },
      ],
    },
    {
      id: "erp-czy-mes",
      title: "ERP czy MES – który system zarządza produkcją?",
      blocks: [
        {
          type: "p",
          text: "Oba, ale na innym poziomie. ERP odpowiada na pytanie „co, ile i na kiedy wyprodukować”. Zna zamówienia klientów, receptury i stany magazynu. Nie widzi jednak, co dzieje się na hali: kiedy maszyna stanęła, dlaczego zlecenie się opóźnia, ile sztuk poszło do braków.",
        },
        {
          type: "p",
          text: "Tę lukę wypełnia MES. Pobiera zlecenia z ERP, prowadzi je na stanowiskach, a z danych maszyn liczy postęp, przestoje i OEE. Po wykonaniu odsyła do ERP meldunki, przyjęcia wyrobu i zużycie materiału. Dzięki temu plan w ERP opiera się na faktach z hali, a nie na szacunkach.",
        },
        {
          type: "list",
          items: [
            "**Masz ERP, ale nie wiesz, co dzieje się na hali?** Potrzebujesz MES – ERP zostaje.",
            "**Nie masz ERP, a produkcję prowadzisz w Excelu?** Zacznij od monitoringu maszyn i zleceń w MES, ERP możesz dodać później.",
            "**Masz harmonogram, który rozjeżdża się z rzeczywistością?** MES pokaże realne czasy zleceń i postojów, na których oprzesz kolejny plan.",
          ],
        },
        {
          type: "p",
          text: "OmniMES ma gotowe ustawienia dla SAP Business One, enova365, Comarch Optima i XL, Symfonii i Subiekta oraz bezpośrednie połączenia z Business Central, SAP S/4HANA i Odoo.",
        },
      ],
    },
    {
      id: "funkcje-systemu-zarzadzania-produkcja",
      title: "Funkcje systemu zarządzania produkcją",
      lead: "Kompletny system zarządzania produkcją łączy funkcje planowania z funkcjami wykonania. Tak dzielą się między ERP a OmniMES.",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Planowanie zleceń",
              icon: "building",
              body: "ERP przyjmuje zamówienia i tworzy zlecenia produkcyjne. OmniMES pobiera je automatycznie, bez przepisywania.",
            },
            {
              title: "Harmonogram na maszynach",
              icon: "calendar",
              body: "Kierownik układa kolejność zleceń na maszynach w OmniMES. System wykrywa kolizje i sprawdza dostępność materiału.",
            },
            {
              title: "Zlecenia na stanowiskach",
              icon: "tablet",
              body: "Operator widzi swoje zlecenia na panelu przy maszynie, rozpoczyna je i kończy, podaje przyczyny postojów.",
            },
            {
              title: "Postęp i stan maszyn na żywo",
              icon: "gauge",
              body: "Sztuki, przestoje i OEE liczą się same z sygnałów maszyn. Opóźnione zlecenie widać w trakcie zmiany, a nie następnego dnia.",
            },
            {
              title: "Meldunki do ERP",
              icon: "database",
              body: "Wykonane ilości, przyjęcia wyrobu i zużycie materiału wracają do ERP automatycznie, bez ręcznego wpisywania.",
            },
            {
              title: "Jakość i partie",
              icon: "badge",
              body: "Kontrole i braki są przypisane do zlecenia, maszyny i zmiany, a genealogia partii pokazuje, z czego powstał wyrób.",
            },
            {
              title: "Utrzymanie ruchu",
              icon: "wrench",
              body: "Awarie zgłaszane z hali, przeglądy według kalendarza lub motogodzin i wskaźniki MTBF i MTTR dla każdej maszyny.",
            },
            {
              title: "Koszt energii zlecenia",
              icon: "zap",
              body: "Moduł OmniEnergy przypisuje zużycie energii do maszyny, zlecenia i sztuki, więc znasz pełny koszt wytworzenia.",
              href: "/omnienergy",
              linkLabel: "Poznaj OmniEnergy",
            },
            {
              title: "Raporty dla kierownictwa",
              icon: "trending",
              body: "Raporty zmianowe, Pareto strat i pulpity z jednego źródła danych. Produkcja, utrzymanie ruchu i controlling patrzą na te same liczby.",
            },
          ],
        },
      ],
    },
    {
      id: "jak-omnimes-zarzadza-produkcja",
      title: "Jak OmniMES zarządza produkcją – od zlecenia do meldunku",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Zlecenie z ERP",
              body: "Zlecenia produkcyjne trafiają z ERP do OmniMES razem z ilością, terminem i wyrobem.",
            },
            {
              title: "Kolejność na maszynach",
              body: "Kierownik przypisuje zlecenia do maszyn i ustala kolejność. Widzi wolne moce i konflikty.",
            },
            {
              title: "Start na stanowisku",
              body: "Operator uruchamia zlecenie na panelu przy maszynie. Od tej chwili wszystkie dane są przypisane do zlecenia.",
            },
            {
              title: "Dane z maszyn",
              body: "Maszyny same raportują sztuki, postoje i zużycie energii. Starsze maszyny podłączamy przez bramki komunikacyjne, bez wymiany sterownika.",
            },
            {
              title: "Rozliczenie w ERP",
              body: "Po zakończeniu meldunek, przyjęcie wyrobu i zużycie materiału wracają do ERP. Plan na kolejny dzień opiera się na rzeczywistych czasach.",
            },
          ],
        },
        {
          type: "cta",
          title: "Zobacz ten przebieg na danych przykładowej fabryki",
          text: "Wersja demonstracyjna OmniMES ma zlecenia, maszyny i raporty – możesz kliknąć wszystko sam.",
          primary: { label: "Otwórz demo", href: "/demo" },
          secondary: { label: "Porozmawiaj z nami", href: "/contact" },
        },
      ],
    },
    {
      id: "wdrozenia",
      title: "Firmy, które zarządzają produkcją z OmniMES",
      blocks: [
        {
          type: "cases",
          items: [
            {
              name: "CHP Group",
              logo: "/images/clients/jasne/chp-group.webp",
              logoW: 302,
              logoH: 120,
              tag: "Obróbka blach",
              body: "Wypalarki blach pod stałą kontrolą: czas pracy, energia i sprężone powietrze. Wycena usług na podstawie rzeczywistego kosztu cięcia.",
              href: "/implementation/chp-group-monitoring-wypalarek-blach",
              linkLabel: "Opis wdrożenia",
            },
            {
              name: "Eldrew",
              logo: "/images/clients/jasne/eldrew.webp",
              logoW: 161,
              logoH: 160,
              tag: "Opakowania drewniane",
              body: "OmniMES w procesach produkcji palet, połączony z maszynami i dopasowany do branży opakowań.",
              href: "/implementation/eldrew-producent-opakowan-drewnianych",
              linkLabel: "Opis wdrożenia",
            },
            {
              name: "Relpol S.A.",
              logo: "/images/clients/jasne/relpol.webp",
              logoW: 280,
              logoH: 120,
              tag: "Pomiary energii",
              body: "Liczniki energii RMM połączone z OmniMES i modułem OmniEnergy – sprzęt i oprogramowanie od jednego dostawcy.",
              href: "/implementation/relpol-partnerstwo-inteligentna-siec-pomiarow-energii",
              linkLabel: "Opis wdrożenia",
            },
          ],
          all: { label: "Wszystkie realizacje", href: "/implementation" },
        },
      ],
    },
    {
      id: "jak-wybrac-system-zarzadzania-produkcja",
      title: "Jak wybrać system zarządzania produkcją?",
      lead: "Kilka pytań, które warto zadać każdemu dostawcy, zanim podpiszesz umowę.",
      blocks: [
        {
          type: "list",
          items: [
            "**Czy połączy się z moim ERP?** Zlecenia i meldunki nie mogą być przepisywane ręcznie.",
            "**Czy podłączy moje maszyny, także starsze?** Wymiana sterowników podnosi koszt i wydłuża wdrożenie.",
            "**Jak szybko zobaczę pierwsze dane?** Dobry system zaczyna od pilotażu na kilku maszynach, a nie od rocznego projektu.",
            "**Chmura czy własny serwer?** Sprawdź, czy dostawca daje wybór i czy obie wersje mają te same funkcje.",
            "**Czy rośnie razem z firmą?** Jakość, utrzymanie ruchu i energia powinny dać się dodać później, bez zmiany systemu.",
            "**Kto go rozwija i wspiera?** Polski producent oznacza wsparcie po polsku i szybszą reakcję na potrzeby zakładu.",
          ],
        },
        {
          type: "p",
          text: "OmniMES działa w chmurze albo na Twoim serwerze, z tymi samymi funkcjami. Starsze maszyny podłączamy przez bramki obsługujące ponad 300 protokołów, a wdrożenie zaczynamy od pilotażu. Szczegóły kosztów opisaliśmy w części [Ile kosztuje system MES](/system-mes).",
        },
      ],
    },
  ],
  faqTitle: "Pytania o system zarządzania produkcją",
  faq: [
    {
      q: "Czy system zarządzania produkcją to to samo co ERP?",
      a: "Nie do końca. ERP zarządza firmą: zamówieniami, magazynem, zakupami i finansami, a produkcję planuje w dniach i tygodniach. Do zarządzania samym wykonaniem produkcji na hali służy system MES. W wielu firmach system zarządzania produkcją to właśnie para ERP i MES.",
    },
    {
      q: "Czym różni się system zarządzania produkcją od systemu MES?",
      a: "System zarządzania produkcją to nazwa ogólna, obejmująca planowanie i wykonanie. System MES (system realizacji produkcji) to jego część odpowiedzialna za wykonanie: prowadzi zlecenia na stanowiskach, zbiera dane z maszyn i rozlicza czas, ilość i jakość.",
    },
    {
      q: "Jaki program do zarządzania produkcją wybrać dla małej firmy?",
      a: "Najlepiej taki, który zaczyna od małego zakresu i szybko daje wynik: monitoring najważniejszych maszyn i zleceń w chmurze, bez zakupu serwera. Kolejne funkcje, takie jak jakość czy utrzymanie ruchu, dodaje się, gdy pierwsze przynoszą efekt.",
    },
    {
      q: "Czy system zarządzania produkcją połączę z moim ERP?",
      a: "OmniMES ma gotowe ustawienia dla SAP Business One, enova365, Comarch Optima i XL, Symfonii i Subiekta oraz bezpośrednie połączenia z Business Central, SAP S/4HANA i Odoo. Inne systemy łączymy przez API.",
    },
    {
      q: "Czy potrzebuję systemu zarządzania produkcją, jeśli mam Excela?",
      a: "Excel wystarcza, dopóki ktoś ma czas ręcznie zbierać dane. Zwykle ten czas kończy się wraz z kolejną maszyną albo zmianą. Wtedy raporty spóźniają się o dzień, krótkie postoje znikają, a różne działy mają różne liczby. System zbiera dane z maszyn automatycznie i pokazuje je na bieżąco.",
    },
    {
      q: "Ile trwa wdrożenie systemu zarządzania produkcją?",
      a: "Pierwsze dane z maszyn widać po kilku dniach od podłączenia, a pilotaż na kilku maszynach trwa zwykle kilka tygodni. Połączenie z ERP, jakość i utrzymanie ruchu wdraża się etapami.",
    },
  ],
  related: {
    title: "Przeczytaj więcej",
    items: [
      { label: "System MES – czym jest system realizacji produkcji", href: "/system-mes" },
      {
        label: "OEE – jak liczyć efektywność produkcji",
        href: "/blog/oee-kluczowy-wskaznik-efektywnosci-produkcji-czym-jest-jak-go-obliczac-i-dlaczego-warto-mierzyc-go-w-czasie-rzeczywistym",
      },
      {
        label: "Od czego zacząć wdrożenie systemu MES?",
        href: "/blog/od-czego-zaczac-wdrozenie-systemu-mes-praktyczny-przewodnik-krok-po-kroku",
      },
      {
        label: "Dlaczego dane z produkcji nie są wiarygodne",
        href: "/blog/dlaczego-dane-z-produkcji-nie-sa-wiarygodne-najczestsze-bledy-w-raportowaniu-i-jak-rozwiazuje-je-mes",
      },
      {
        label: "Zarządzanie partiami produkcyjnymi",
        href: "/blog/zarzadzanie-partiami-produkcyjnymi-w-erze-industry-5-0-strategiczne-podejscie-do-cyfrowej-transformacji-produkcji",
      },
      { label: "Zarządzanie energią w produkcji – OmniEnergy", href: "/omnienergy" },
    ],
  },
  cta: {
    title: "Zarządzaj produkcją na podstawie danych z hali",
    text: "Otwórz wersję demonstracyjną OmniMES z danymi przykładowej fabryki albo porozmawiaj z nami o tym, jak połączyć Twój ERP z maszynami.",
    demo: "Otwórz demo",
    contact: "Kontakt",
    cloud: "Uruchom w chmurze",
  },
}

const en: MesContent = {
  meta: {
    title: "Production Management System – ERP, MES or APS? | OmniMES",
    description:
      "Production management system explained: what it covers, how ERP, MRP, APS and MES differ, which functions the shop floor needs and how OmniMES runs production from order to confirmation.",
    keywords:
      "production management system, production management software, manufacturing management system, shop floor management, production planning, production scheduling, ERP, MRP, APS, MES, MES system, manufacturing execution system, OmniMES",
  },
  breadcrumbHome: "Home",
  breadcrumb: "Production management system",
  hero: {
    badge: "Production management",
    title: "Production management system",
    titleHighlight: "– from the ERP plan to the machine on the shop floor",
    lead: "A production management system is software that helps you plan, run and account for production. It usually has two layers: ERP plans orders and materials, and an MES system runs the orders on the shop floor and collects machine data. OmniMES is the second, most often missing part.",
    ctaDemo: "See the OmniMES demo",
    ctaContact: "Talk to us about deployment",
    facts: [
      "Orders flow from ERP to the machines, and results flow back to ERP",
      "Order progress, downtime and OEE calculated from machine data, with no manual reporting",
    ],
    stats: [
      { value: "ERP + MES", label: "plan and execution in one data flow" },
      { value: "9 ERPs", label: "ready connections: SAP, Comarch, enova365, Odoo and more" },
      { value: "live", label: "order and machine status at any moment of the shift" },
    ],
    image: { src: "/images/system-mes/en/czas-pracy-v3.webp", w: 1800, h: 1069 },
    imageAlt:
      "Machine work time in the OmniMES production management system: share of production, stops and failures for each machine during the day",
  },
  pains: {
    title: "The plan is in ERP. But what happens on the shop floor?",
    items: [
      "Orders are planned, but you only learn how they went from the end-of-shift report.",
      "The shift supervisor walks the floor to check what is finished and what is stopped.",
      "You find out about a customer deadline at risk when it is too late to react.",
      "Production confirmations are typed into ERP by hand, late and with errors.",
      "You do not know which machine is the bottleneck or how long an order really takes.",
    ],
    answer:
      "The missing link is between the plan and the shop floor: a system that manages production execution in real time. In the ISA-95 model, that is the MES system.",
    more: "See what a production management system consists of",
    logosLabel: "Trusted by",
  },
  tocTitle: "Contents",
  sections: [
    {
      id: "what-is-a-production-management-system",
      title: "What is a production management system?",
      blocks: [
        {
          type: "callout",
          title: "One-sentence definition",
          text: "A production management system is software that covers the whole manufacturing cycle: planning orders and materials, running production at workstations, collecting machine data, and accounting for time, quantity, quality and cost.",
        },
        {
          type: "p",
          text: "The term is broad. Some people mean the production module of their ERP, others a scheduling tool, others an [MES system](/system-mes) (manufacturing execution system). Each manages a different part of production, so before choosing, decide which problem you are solving: the plan or the execution.",
        },
      ],
    },
    {
      id: "types-of-production-management-systems",
      title: "Types of production management systems: ERP, MRP, APS and MES",
      lead: "These systems do not compete. They answer different questions and work on different time scales.",
      blocks: [
        {
          type: "table",
          head: ["System", "What it manages", "Time scale", "Typical user"],
          rows: [
            [
              "ERP",
              "orders, inventory, purchasing, costs and company finance",
              "weeks, months",
              "management, sales, finance",
            ],
            [
              "MRP / MRP II",
              "material requirements and production capacity",
              "days, weeks",
              "planner, purchasing",
            ],
            [
              "APS",
              "detailed schedule with machine and staff constraints",
              "hours, days",
              "production planner",
            ],
            [
              "MES",
              "order execution on the shop floor: machines, operators, downtime, quality, batches",
              "minutes, shifts",
              "production manager, supervisor, operator, maintenance",
            ],
          ],
        },
        {
          type: "p",
          text: "MRP and APS can be ERP modules or separate tools. An MES works closer to the machines: it knows the state of each one and which order every produced unit belongs to. For a detailed comparison of MES, ERP and SCADA and their place in the ISA-95 model, see the [MES system](/system-mes) page.",
        },
      ],
    },
    {
      id: "erp-or-mes",
      title: "ERP or MES – which one manages production?",
      blocks: [
        {
          type: "p",
          text: "Both, but at different levels. ERP answers “what, how much and by when to produce”. It knows customer orders, bills of materials and stock levels. It does not see what happens on the shop floor: when a machine stopped, why an order is late, how many units were scrapped.",
        },
        {
          type: "p",
          text: "MES fills this gap. It takes orders from ERP, runs them at workstations and calculates progress, downtime and OEE from machine data. When an order is finished, it sends confirmations, goods receipts and material consumption back to ERP. The ERP plan is then based on shop-floor facts rather than estimates.",
        },
        {
          type: "list",
          items: [
            "**You have ERP but cannot see the shop floor?** You need an MES – ERP stays.",
            "**No ERP and production runs in spreadsheets?** Start with machine and order monitoring in an MES and add ERP later.",
            "**Your schedule drifts away from reality?** MES shows real order and downtime durations to base the next plan on.",
          ],
        },
        {
          type: "p",
          text: "OmniMES has ready settings for SAP Business One, enova365, Comarch Optima and XL, Symfonia and Subiekt, and direct connections to Business Central, SAP S/4HANA and Odoo.",
        },
      ],
    },
    {
      id: "production-management-system-functions",
      title: "Production management system functions",
      lead: "A complete production management system combines planning with execution. This is how the functions split between ERP and OmniMES.",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Order planning",
              icon: "building",
              body: "ERP takes customer orders and creates production orders. OmniMES imports them automatically, with no retyping.",
            },
            {
              title: "Machine schedule",
              icon: "calendar",
              body: "The supervisor sequences orders on machines in OmniMES. The system detects conflicts and checks material availability.",
            },
            {
              title: "Orders at workstations",
              icon: "tablet",
              body: "Operators see their orders on a panel at the machine, start and finish them and enter downtime reasons.",
            },
            {
              title: "Live progress and machine status",
              icon: "gauge",
              body: "Units, downtime and OEE are counted from machine signals. A late order is visible during the shift, not the next day.",
            },
            {
              title: "Confirmations to ERP",
              icon: "database",
              body: "Produced quantities, goods receipts and material consumption go back to ERP automatically, with no manual entry.",
            },
            {
              title: "Quality and batches",
              icon: "badge",
              body: "Checks and scrap are linked to the order, machine and shift, and batch genealogy shows what each product was made from.",
            },
            {
              title: "Maintenance",
              icon: "wrench",
              body: "Failures reported from the floor, inspections by calendar or operating hours, and MTBF and MTTR for every machine.",
            },
            {
              title: "Energy cost per order",
              icon: "zap",
              body: "The OmniEnergy module assigns energy use to the machine, order and unit, so you know the full cost of manufacturing.",
              href: "/omnienergy",
              linkLabel: "Discover OmniEnergy",
            },
            {
              title: "Reports for management",
              icon: "trending",
              body: "Shift reports, loss Pareto and dashboards from one data source. Production, maintenance and controlling see the same numbers.",
            },
          ],
        },
      ],
    },
    {
      id: "how-omnimes-manages-production",
      title: "How OmniMES manages production – from order to confirmation",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Order from ERP",
              body: "Production orders come from ERP to OmniMES with the quantity, due date and product.",
            },
            {
              title: "Machine sequence",
              body: "The supervisor assigns orders to machines and sets the sequence, seeing free capacity and conflicts.",
            },
            {
              title: "Start at the workstation",
              body: "The operator starts the order on the panel at the machine. From then on all data is linked to the order.",
            },
            {
              title: "Machine data",
              body: "Machines report units, downtime and energy use by themselves. Older machines are connected through communication gateways, without replacing the controller.",
            },
            {
              title: "Settlement in ERP",
              body: "When the order is finished, the confirmation, goods receipt and material consumption go back to ERP. The next plan is based on real durations.",
            },
          ],
        },
        {
          type: "cta",
          title: "See this flow on sample factory data",
          text: "The OmniMES demo has orders, machines and reports – click through everything yourself.",
          primary: { label: "Open the demo", href: "/demo" },
          secondary: { label: "Talk to us", href: "/contact" },
        },
      ],
    },
    {
      id: "customers",
      title: "Companies that manage production with OmniMES",
      blocks: [
        {
          type: "cases",
          items: [
            {
              name: "CHP Group",
              logo: "/images/clients/jasne/chp-group.webp",
              logoW: 302,
              logoH: 120,
              tag: "Sheet metal processing",
              body: "Plate cutting machines under constant control: work time, electricity and compressed air. Services are priced on the real cost of cutting.",
              href: "/implementation/chp-group-monitoring-wypalarek-blach",
              linkLabel: "Case study",
            },
            {
              name: "Eldrew",
              logo: "/images/clients/jasne/eldrew.webp",
              logoW: 161,
              logoH: 160,
              tag: "Wooden packaging",
              body: "OmniMES in pallet production processes, connected to the machines and tailored to the packaging industry.",
              href: "/implementation/eldrew-producent-opakowan-drewnianych",
              linkLabel: "Case study",
            },
            {
              name: "Relpol S.A.",
              logo: "/images/clients/jasne/relpol.webp",
              logoW: 280,
              logoH: 120,
              tag: "Energy metering",
              body: "RMM energy meters connected to OmniMES and the OmniEnergy module – hardware and software from one supplier.",
              href: "/implementation/relpol-partnerstwo-inteligentna-siec-pomiarow-energii",
              linkLabel: "Case study",
            },
          ],
          all: { label: "All case studies", href: "/implementation" },
        },
      ],
    },
    {
      id: "how-to-choose-a-production-management-system",
      title: "How to choose a production management system",
      lead: "Questions worth asking every vendor before you sign.",
      blocks: [
        {
          type: "list",
          items: [
            "**Will it connect to my ERP?** Orders and confirmations must not be retyped by hand.",
            "**Will it connect my machines, including older ones?** Replacing controllers raises cost and delays the project.",
            "**How soon will I see the first data?** A good system starts with a pilot on a few machines, not a year-long project.",
            "**Cloud or own server?** Check whether the vendor offers both and whether both have the same functions.",
            "**Will it grow with the company?** Quality, maintenance and energy should be addable later without changing the system.",
            "**Who develops and supports it?** Direct access to the developer means faster answers to your plant's needs.",
          ],
        },
        {
          type: "p",
          text: "OmniMES runs in the cloud or on your own server with the same functions. Older machines connect through gateways supporting over 300 protocols, and every deployment starts with a pilot. Cost factors are described on the [MES system](/system-mes) page.",
        },
      ],
    },
  ],
  faqTitle: "Production management system – FAQ",
  faq: [
    {
      q: "Is a production management system the same as ERP?",
      a: "Not quite. ERP manages the company: orders, inventory, purchasing and finance, and plans production in days and weeks. Managing the actual execution on the shop floor is the job of an MES system. In many companies the production management system is the ERP and MES pair.",
    },
    {
      q: "How does a production management system differ from an MES?",
      a: "Production management system is a general term covering planning and execution. An MES (manufacturing execution system) is the execution part: it runs orders at workstations, collects machine data and accounts for time, quantity and quality.",
    },
    {
      q: "Which production management software suits a small company?",
      a: "One that starts small and pays back quickly: monitoring of the key machines and orders in the cloud, without buying a server. Further functions such as quality or maintenance are added once the first ones deliver results.",
    },
    {
      q: "Can a production management system connect to my ERP?",
      a: "OmniMES has ready settings for SAP Business One, enova365, Comarch Optima and XL, Symfonia and Subiekt, and direct connections to Business Central, SAP S/4HANA and Odoo. Other systems are connected through the API.",
    },
    {
      q: "Do I need a production management system if I use spreadsheets?",
      a: "Spreadsheets work as long as someone has time to collect data by hand. That time usually runs out with the next machine or shift. Reports then lag by a day, short stops disappear and departments have different numbers. A system collects machine data automatically and shows it live.",
    },
    {
      q: "How long does it take to deploy a production management system?",
      a: "The first machine data appears a few days after connection, and a pilot on a few machines usually takes a few weeks. ERP integration, quality and maintenance are rolled out in stages.",
    },
  ],
  related: {
    title: "Read more",
    items: [
      { label: "MES system – what a manufacturing execution system is", href: "/system-mes" },
      {
        label: "Pilot MES implementation – how to start",
        href: "/blog/pilot-mes-implementation-how-to-start-and-why-a-phased-approach-works-best",
      },
      {
        label: "Managing production batches in Industry 5.0",
        href: "/blog/managing-production-batches-in-the-era-of-industry-5-0-a-strategic-approach-to-digital-transformation-in-manufacturing",
      },
      {
        label: "Maximize ROI through OEE and energy management",
        href: "/blog/maximize-roi-through-oee-optimization-and-energy-management-in-mes-ems-systems",
      },
      {
        label: "Cloud or on-premise MES?",
        href: "/blog/cloud-or-on-premise-how-to-choose-the-best-mes-deployment-model",
      },
      { label: "Energy management in production – OmniEnergy", href: "/omnienergy" },
    ],
  },
  cta: {
    title: "Manage production with data from the shop floor",
    text: "Open the OmniMES demo with sample factory data or talk to us about connecting your ERP to your machines.",
    demo: "Open the demo",
    contact: "Contact",
    cloud: "Start in the cloud",
  },
}

export const productionManagementContent: Record<"pl" | "en", MesContent> = { pl, en }
