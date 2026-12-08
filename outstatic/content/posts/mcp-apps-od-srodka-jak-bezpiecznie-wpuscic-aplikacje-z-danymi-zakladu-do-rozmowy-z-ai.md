---
title: 'MCP Apps od środka: jak bezpiecznie wpuścić aplikację z danymi zakładu do rozmowy z AI'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'mcp-apps-od-srodka-jak-bezpiecznie-wpuscic-aplikacje-z-danymi-zakladu-do-rozmowy-z-ai'
description: 'MCP Apps pozwala serwerowi MCP pokazać w rozmowie z asystentem AI interaktywną aplikację: wykres OEE, tablicę zleceń, kartę SPC. Opisujemy, jak to działa na poziomie protokołu, jakie warstwy ochrony daje specyfikacja, a jakie trzeba dołożyć samemu, gdy w ramce są dane produkcyjne. Przykład: OmniMES 5.0.'
coverImage: '/images/post-mcp-apps/cover-mcp-apps-pl-v2.png'
lang: 'pl'
tags: [{"value":"mcp","label":"MCP"},{"value":"agentAi","label":"AGENT AI"},{"value":"AI","label":"AI"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-11-23T08:00:00.000Z'
---

Asystent AI połączony z [systemem MES](/pl/system-mes) przez MCP odpowiada tekstem. Na pytanie „jak wygląda OEE linii cięcia w tym tygodniu” dostajecie akapit z liczbami albo tabelę w Markdownie. Do szybkiej odpowiedzi to wystarcza. Gorzej, gdy trzeba porównać pięć wariantów planu, przejrzeć kartę kontrolną z 200 punktami albo wybrać maszynę z listy i od razu zobaczyć jej przebieg. Wtedy tekst przestaje wystarczać.

MCP Apps rozwiązuje ten problem. Serwer MCP zwraca nie tylko dane, ale też interfejs: dokument HTML, który klient, np. Claude Desktop, wyświetla w ramce w środku rozmowy. W OmniMES 5.0, wydanym wczoraj, każda aplikacja ze Studia aplikacji i każda aplikacja dostarczana z systemem ma własny zasób MCP Apps i własne narzędzie. Poniżej opisujemy, jak to działa od strony protokołu i co zrobiliśmy, żeby aplikacja w ramce nie widziała więcej, niż powinna.

Tekst jest dla zespołów IT i automatyki, które łączą asystentów AI z systemami produkcyjnymi. Wcześniejsze wpisy opisywały [Studio aplikacji od strony użytkownika](/pl/blog/studio-aplikacji-w-omnimes-wlasne-narzedzia-produkcyjne-budowane-rozmowa-z-claude) i [serwer MCP przy sterowniku PLC](/pl/blog/mcp-dotarl-do-sterownikow-jak-podlaczyc-agenta-ai-do-linii-zeby-czytal-dane-a-zmiany-zatwierdzal-czlowiek).

## Skąd się wzięło MCP Apps

Propozycja rozszerzenia (SEP-1865) pojawiła się 21 listopada 2025 r. Przygotowali ją Anthropic, OpenAI i autorzy projektu MCP-UI. Połączyła dwa wcześniejsze podejścia: MCP-UI i Apps SDK od OpenAI (Model Context Protocol, 2025). 26 stycznia 2026 r. MCP Apps stało się pierwszym oficjalnym rozszerzeniem protokołu, z pakietem `@modelcontextprotocol/ext-apps` (Model Context Protocol, 2026).

Obsługa w klientach przyszła szybko:

- Claude ogłosił aplikacje w rozmowie 26 stycznia 2026 r. (Anthropic, 2026),
- VS Code obsługuje MCP Apps w stabilnym wydaniu 1.109 z 4 lutego 2026 r. (Microsoft, 2026),
- ChatGPT jest w pełni zgodny ze specyfikacją od 22 lutego 2026 r. (OpenAI, 2026),
- dokumentacja MCP wymienia też m.in. Goose, Microsoft 365 Copilot i Postmana.

Sam protokół MCP też się zmienił. Wersja specyfikacji z 28 lipca 2026 r. zrobiła z niego protokół bezstanowy (bez `initialize` i nagłówka sesji) i wprowadziła formalne zasady dla rozszerzeń. Od 11 listopada wiadomo, że kolejne wersje będą wychodzić co pół roku, a najbliższa ma datę 30 marca 2027 r. (Model Context Protocol, 2026). Specyfikacja MCP Apps, z której korzystamy, ma wersję 2026-01-26.

## Jak to działa: narzędzie, zasób, ramka

Mechanizm opiera się na trzech elementach.

**1. Narzędzie wskazuje zasób.** Zwykłe narzędzie MCP dostaje w metadanych pole `_meta.ui.resourceUri`, np. `ui://omnimes/aplikacja`. Gdy model wywoła to narzędzie, klient wie, że oprócz wyniku ma pokazać interfejs.

**2. Zasób to dokument HTML.** Serwer udostępnia zasób pod adresem `ui://…` z typem MIME `text/html;profile=mcp-app`. Specyfikacja dopuszcza tylko ten typ. Klient może pobrać zasób wcześniej, jeszcze przed wywołaniem narzędzia, i trzymać go w pamięci podręcznej.

**3. Ramka rozmawia z gospodarzem przez `postMessage`.** Dokument działa w izolowanej ramce. Z klientem (w specyfikacji: gospodarzem) wymienia wiadomości JSON-RPC 2.0. Najpierw `ui/initialize`, w odpowiedzi motyw, język i strefa czasowa. Potem gospodarz przekazuje argumenty i wynik narzędzia, a aplikacja może sama wywołać narzędzie serwera metodą `tools/call`. Ten ostatni kanał zamienia statyczny raport w aplikację: użytkownik zmienia zakres dat, a aplikacja prosi serwer o nowe dane.

![Schemat MCP Apps w OmniMES: rozmowa w Claude Desktop wywołuje narzędzie serwera MCP, gospodarz czyta zasób ui:// i rysuje ramkę, a ramka pobiera dane przez postMessage i narzędzie omnimes_app_call, które przechodzi przez API OmniMES z uprawnieniami użytkownika](/images/post-mcp-apps/mcp-apps-przeplyw-pl-v2.png)

W serwerze w Pythonie (pakiet `mcp` od wersji 1.26) rejestracja wygląda tak. Poniżej uproszczony fragment serwera OmniMES:

```python
APP_URI = "ui://omnimes/aplikacja"

@mcp.resource(APP_URI, name="aplikacja_omnimes",
              mime_type="text/html;profile=mcp-app",
              meta={"ui": {"prefersBorder": False}})
async def runner() -> str:
    # Strona z mostkiem JSON-RPC, stylami i bibliotekami wykresów, bez danych
    return await pobierz_runner_z_api()

@mcp.tool(meta={"ui": {"resourceUri": APP_URI, "visibility": ["model"]}})
async def aplikacja_pokaz(app_id: int) -> CallToolResult:
    """Pokazuje aplikację OmniMES w oknie w czacie."""
    ...

@mcp.tool(meta={"ui": {"visibility": ["app"]}})
async def omnimes_app_call(app_id: int, tool: str, arguments: dict | None = None,
                           cap: str = "") -> CallToolResult:
    """Jedyne narzędzie, które może wywołać aplikacja z ramki."""
    ...
```

Po stronie aplikacji wywołanie danych to zwykła obietnica (Promise). W OmniMES ukrywa ją mały skrypt pośredni, który dokleja obiekt `window.omni`:

```javascript
await omni.ready;                       // ui/initialize zakończone
const oee = await omni.call('omni_mes_oee', { line_id: 2 });   // OEE wg ISO 22400-2
// pod spodem: tools/call → omnimes_app_call → API OmniMES
```

Aplikacji nie interesuje, czy gospodarzem jest Claude Desktop, czy sam OmniMES. Ten sam dokument działa w obu miejscach, bo OmniMES też jest gospodarzem MCP Apps: rysuje ramkę i obsługuje te same wiadomości.

## Pole `visibility`: kto może wywołać narzędzie

To najmniej znana, a dla bezpieczeństwa jedna z ważniejszych części specyfikacji. Narzędzie może być widoczne dla modelu (`model`), dla aplikacji w ramce (`app`) albo dla obu. Gospodarz musi odrzucić `tools/call` z ramki, jeśli narzędzie nie ma `app` na liście.

W OmniMES dla aplikacji widoczne jest jedno narzędzie: `omnimes_app_call`. Pozostałe narzędzia Studia, w tym zapis i nadpisanie aplikacji, są tylko dla modelu. Aplikacja w ramce nie może więc zmienić innej aplikacji ani swojego kodu, nawet jeśli ktoś wstawi do niej złośliwy skrypt.

## Co daje specyfikacja, a co trzeba dołożyć

Specyfikacja MCP Apps ma własny model zagrożeń: złośliwy HTML z serwera, ucieczka z piaskownicy, nieautoryzowane wywołania narzędzi, wyciek danych, wyłudzanie danych logowania (phishing) i nadmierne zużycie zasobów. Wymaga, żeby ramka miała inne pochodzenie (origin) niż gospodarz, żeby gospodarz w przeglądarce stosował ramkę pośrednią i żeby bez deklaracji CSP ramka nie miała dostępu do sieci. Zgodę użytkownika na wywołania z interfejsu specyfikacja zostawia gospodarzowi: może jej wymagać, ale nie musi.

To dobra podstawa, ale w MES za mało. Specyfikacja chroni gospodarza przed aplikacją. Nie rozstrzyga natomiast, czyimi oczami aplikacja patrzy na dane i kto odpowiada za zapis. W OmniMES 5.0 dołożyliśmy więc warstwy po stronie serwera.

![Sześć warstw ochrony w OmniMES między ramką aplikacji a danymi: piaskownica bez allow-same-origin, CSP z connect-src none, ramka pośrednia z frame-src none, widoczność narzędzi, uprawnienia oglądającego i autora, zapis w Claude jako propozycja](/images/post-mcp-apps/mcp-apps-warstwy-pl-v2.png)

### Ramka: piaskownica, CSP i ramka pośrednia

Aplikacja działa w ramce z `sandbox="allow-scripts allow-forms"`, bez `allow-same-origin` i bez `allow-modals`. Nie ma dostępu do ciasteczek, `localStorage` ani strony OmniMES, a bez okien `alert` i `prompt` nie wyłudzi hasła w oknie przeglądarki. CSP dokumentu ma `connect-src 'none'`, a obrazy dopuszcza tylko z `data:` i `blob:`. Nie działają więc `fetch`, XHR, WebSocket ani zewnętrzne skrypty.

W testach znaleźliśmy jedną lukę, której nie zamyka ani CSP dokumentu, ani piaskownica: ramka może przejść na inny adres i dopisać dane do adresu URL. Dlatego aplikacja siedzi w ramce pośredniej z CSP `frame-src 'none'`. Chromium blokuje wtedy nawigację zagnieżdżonej ramki, zanim wyjdzie żądanie. Jeśli aplikacja mimo to spróbuje, gospodarz usuwa ramkę z komunikatem. Kanał WebRTC zostaje poza zasięgiem CSP. Dlatego poufności nie opieramy na samej piaskownicy, tylko na uprawnieniach opisanych niżej.

### Uprawnienia: część wspólna praw oglądającego i autora

Każde wywołanie `omnimes_app_call` przechodzi przez API OmniMES. API sprawdza cztery rzeczy: czy narzędzie jest na liście zadeklarowanej przez aplikację, czy jest w katalogu, czy ma do niego prawo osoba, która aplikację otworzyła, i czy ma je autor aplikacji. Wykonuje się tylko część wspólna.

Drugi warunek wynika z przeglądu bezpieczeństwa. Bez niego autor mógłby udostępnić aplikację komuś z szerszymi uprawnieniami, np. administratorowi, i odczytać dane jego oczami, zapisując wynik we wspólnych danych aplikacji. RBAC dla aplikacji jest zawsze w trybie wymuszania, także u klientów, którzy globalnie mają tryb audytu.

Strona zasobu dostaje podpis `cap` wystawiony dla konkretnego użytkownika i konkretnej wersji aplikacji. Gdy aplikacja zmieni się w trakcie rozmowy, stara ramka dostaje odpowiedź `app_changed` i prośbę o ponowne otwarcie. Nie wykona już narzędzi z listy poprzedniej wersji.

### Zapis: w Claude tylko propozycja

W samym OmniMES zapis z aplikacji wymaga potwierdzenia w oknie, które rysuje OmniMES, a nie aplikacja. W oknie widać autora aplikacji, metodę, ścieżkę i treść zmiany. W Claude Desktop gospodarzem jest Claude i nie mamy tam własnego okna potwierdzenia. Dlatego od wersji 5.0 zapis z aplikacji w Claude staje się propozycją. Trafia na ekran „Do zatwierdzenia” w OmniMES i wykonuje się z uprawnieniami osoby, która ją zatwierdza. Nierozpatrzona propozycja wygasa po 7 dniach, a każdy krok trafia do Dziennika zdarzeń.

Takie podejście zgadza się z zaleceniami z 2026 r. Wytyczne NSA o projektowaniu systemów z MCP z maja 2026 r. zalecają traktować każde zautomatyzowane działanie jako działanie wysokiego ryzyka (według omówienia Reed Smith, 2026). Projekt OWASP MCP Top 10 wymienia m.in. zatrute opisy narzędzi (tool poisoning) i wstrzykiwanie poleceń przez treść danych (OWASP, 2026). Granice muszą więc być w kodzie serwera, a nie w zapytaniu do modelu. Nazwa maszyny w bazie może zawierać tekst, który model potraktuje jak polecenie.

### Token: osobisty, a nie wspólny

Narzędzia Studia działają tylko z osobistym tokenem użytkownika (`oms_…`). W bazie leży wyłącznie jego skrót SHA-256, token ma uprawnienia właściciela i można go odwołać. Wspólny token serwisowy MCP tych narzędzi nie widzi. Każda zmiana ma więc w Dzienniku zdarzeń nazwisko konkretnej osoby, a nie „konto asystenta”.

## Aplikacje dostarczane z systemem: zasób na aplikację

Specyfikacja wiąże jeden zasób z jednym narzędziem. Dlatego w OmniMES 5.0 każda aplikacja dostarczana z systemem ma własną parę: zasób `ui://omnimes/<klucz>` i narzędzie `aplikacja_<klucz>`. Tak działają np. „Planista co-jeśli”, „Kreator mapowania ERP” oraz „Analiza SPC i zdolności procesu”. Listę serwer buduje dynamicznie: dla osobistego tokenu dopisuje tylko aplikacje zainstalowane i dostępne dla tej osoby. Lista odświeża się co 60 sekund.

Aplikacje użytkowników ze Studia korzystają ze wspólnego zasobu `ui://omnimes/aplikacja`. Taki uniwersalny dokument wczytuje kod aplikacji z wyniku narzędzia. Ma w sobie wszystkie biblioteki: Chart.js 3.9.1, vis-timeline 8.5.6 i Cytoscape.js 3.34.4. Każda biblioteka ma w spisie wersję, licencję i skrót SHA-256, z którego korzysta też nasz wykaz składników oprogramowania (SBOM) na potrzeby CRA.

## Ograniczenia, o których warto wiedzieć przed wdrożeniem

- **Rozmiar.** Wynik narzędzia w Claude ma limit około 150 tys. znaków. Dlatego kod aplikacji w OmniMES ma limit 120 KB, a biblioteki dostarcza zasób, nie wynik narzędzia.
- **Różni gospodarze, różne możliwości.** Dokumentacja MCP mówi wprost, że obsługa zależy od klienta. Specyfikacja zaleca, żeby narzędzie zwracało też sensowny wynik tekstowy dla klientów bez MCP Apps. W OmniMES model zawsze dostaje krótki opis tego, co pokazuje aplikacja.
- **Telefon.** W aplikacji mobilnej Claude ramka działa w natywnym WebView. Na Androidzie nie ma dostępu do aparatu, mikrofonu ani lokalizacji. Karta w rozmowie ma ograniczoną wysokość, a wytyczne Claude zalecają w niej najwyżej dwie akcje i kilka danych (Anthropic, 2026). Pełna aplikacja potrzebuje panelu bocznego albo pełnego ekranu.
- **Nowa powierzchnia ataku.** Backslash Security zwraca uwagę na XSS, przechwytywanie kliknięć (clickjacking) i podszywanie się pod okna logowania w środowisku programisty (Backslash Security, 2026). Każda aplikacja w ramce to kod, który trzeba przeglądać. Dlatego aplikacje poziomu „admin” w OmniMES zatwierdza wyłącznie superuser, a zapis kodu z rozmowy zdejmuje ten poziom do ponownego zatwierdzenia.
- **Przemysł dopiero zaczyna.** Serwery MCP mają już m.in. Inductive Automation (moduł dla Ignition, wersja wczesnego dostępu od lutego 2026 r.) i Siemens (WinCC OA MCP Server). Verdantix opisał w maju 2026 r. dziesięciu dostawców oprogramowania przemysłowego, którzy rozwijają MCP. W materiałach, które przejrzeliśmy, nie znaleźliśmy jednak opisu obsługi samego MCP Apps u producentów automatyki. Większość serwerów przemysłowych zwraca dziś dane, nie interfejsy.

## Co z tego wynika dla zespołu IT w zakładzie

1. **Zacznijcie od odczytu.** Aplikacja, która tylko pokazuje dane (OEE, kolejka zleceń, karta SPC), nie wymaga ścieżki zatwierdzania i od razu daje wartość w rozmowie.
2. **Jedno narzędzie dla ramki.** Nie dawajcie aplikacji dostępu do wszystkich narzędzi serwera. Jeden punkt wejścia z listą dozwolonych operacji łatwiej sprawdzić i logować.
3. **Uprawnienia po stronie serwera, nie modelu.** Sprawdzajcie prawa osoby, która ogląda aplikację, i autora. Zapis z rozmowy z AI kierujcie do kolejki zatwierdzeń.
4. **Tokeny osobiste zamiast wspólnego.** Ślad audytowy z nazwiskiem człowieka jest wart więcej niż wygoda jednego klucza dla całego zakładu.
5. **Sprawdźcie gospodarzy, których używacie.** Ta sama aplikacja może inaczej wyglądać w Claude Desktop, w ChatGPT i w VS Code. Testujcie na tym kliencie, którego używa zakład.

W OmniMES 5.0 aplikacje ze Studia otworzycie w Claude Desktop przez rozszerzenie z osobistym tokenem: menu użytkownika → „Połączenie z asystentem AI”. Szczegóły zmian są na [liście zmian](/pl/lista-zmian).

## Źródła

- Model Context Protocol, *MCP Apps: Extending servers with interactive user interfaces*, 21.11.2025 — https://blog.modelcontextprotocol.io/posts/2025-11-21-mcp-apps/
- Model Context Protocol, SEP-1865 *MCP Apps: Interactive User Interfaces for MCP* — https://modelcontextprotocol.io/seps/1865-mcp-apps-interactive-user-interfaces-for-mcp
- Model Context Protocol, *MCP Apps - Bringing UI Capabilities To MCP Clients*, 26.01.2026 — https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/
- Specyfikacja MCP Apps, wersja 2026-01-26 — https://github.com/modelcontextprotocol/ext-apps/blob/main/specification/2026-01-26/apps.mdx
- Model Context Protocol, *MCP Apps overview* — https://modelcontextprotocol.io/extensions/apps/overview
- Anthropic, *Interactive tools in Claude*, 26.01.2026 — https://claude.com/blog/interactive-tools-in-claude
- Anthropic, *MCP Apps design guidelines* — https://claude.com/docs/connectors/building/mcp-apps/design-guidelines
- Microsoft, *Visual Studio Code 1.109*, 4.02.2026 — https://code.visualstudio.com/updates/v1_109
- OpenAI, *Apps SDK changelog* — https://developers.openai.com/apps-sdk/changelog
- Model Context Protocol, specyfikacja 2026-07-28 i lista zmian — https://blog.modelcontextprotocol.io/posts/2026-07-28/ oraz https://modelcontextprotocol.io/specification/2026-07-28/changelog
- Model Context Protocol, *cykl wydań specyfikacji*, 11.11.2026 — https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/
- Model Context Protocol, *Security Best Practices* — https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices
- OWASP, *MCP Top 10* (beta) — https://owasp.org/www-project-mcp-top-10/
- Reed Smith, omówienie wytycznych NSA o MCP, 5.06.2026 — https://www.reedsmith.com/our-insights/blogs/viewpoints/102mvg9/nsa-publishes-security-guidance-on-designing-ai-systems-with-model-context-protoc/
- Backslash Security, *New MCP spec opens new attack surfaces*, 28.05.2026 — https://www.backslash.security/blog/new-mcp-spec-opens-new-attack-surfaces
- Inductive Automation, *MCP Module Early Access*, 13.02.2026 — https://forum.inductiveautomation.com/t/mcp-module-early-access/113966
- Siemens, *Architecture Hub: LLM* — https://www.siemens.com/de-de/content/architecture-hub/llm/
- Verdantix, *10 Industrial Software Vendors Innovating With MCP In 2026*, 7.05.2026 — https://www.verdantix.com/insights/report/market-insight--10-industrial-software-vendors-innovating-with-model-context-protocol-mcp-in-2026
