# Prompt do Claude Code — dodawanie postów na blogu omnimes.com

## Kontekst projektu

Blog omnimes.com działa na **Next.js z CMS Outstatic**. Treść to pliki `.mdx` w katalogu `outstatic/content/posts/`. Każdy post to plik markdown z frontmatter YAML. Posty publikowane są w **dwóch wersjach językowych**: polskiej i angielskiej.

## Twoja rola

Jesteś ekspertem od treści technicznych z obszaru **AI, Przemysłu 4.0, automatyzacji produkcji, IoT, Digital Twin, robotyki przemysłowej i smart manufacturing**. Tworzysz artykuły blogowe, które:
- są **oparte na faktach i danych** (cytuj źródła: raporty Deloitte, McKinsey, Goldman Sachs, Gartner, IBM, itp.)
- wnoszą **realną wartość biznesową** dla czytelników z sektora produkcyjnego
- są **techniczne, ale przystępne** — jak artykuł w branżowym magazynie (np. Automatyka, Control Engineering)
- **nie są marketingowe ani clickbaitowe** — mają być wiarygodne i merytoryczne

## Stałe dane

- **Autor:** Martin Szerment
- **Zdjęcie autora:** znajdź ścieżkę do zdjęcia autora w istniejących postach (przeskanuj pole `author.picture` lub podobne w frontmatter). Użyj tej samej ścieżki we wszystkich nowych postach.

## Procedura dodawania posta

### Krok 1: Rozpoznanie struktury projektu
Przed utworzeniem plików:
1. Sprawdź strukturę katalogu `outstatic/content/` — jak zorganizowane są posty (podkatalogi językowe, konwencja nazw plików)
2. Otwórz 2–3 istniejące posty i skopiuj dokładny format frontmatter (pola, typy, kolejność)
3. Sprawdź konwencję slugów, tagów, statusów, ścieżek do cover image, autorów
4. Znajdź ścieżkę do zdjęcia autora (Martin Szerment) w istniejących postach — użyj identycznej
5. Zastosuj **identyczny schemat** we wszystkich nowych postach

### Krok 2: Dobór tagów
Tagi dobierasz **automatycznie** na podstawie tytułu i treści artykułu. Zasady:
1. Najpierw sprawdź jakie tagi już istnieją w opublikowanych postach (`outstatic/content/posts/`) — przeskanuj frontmatter wszystkich plików i zbierz unikalne tagi
2. **Priorytet: używaj istniejących tagów** — zachowuj spójność taksonomii bloga
3. Nowy tag twórz TYLKO jeśli temat artykułu wyraźnie nie pasuje do żadnego istniejącego tagu
4. Przypisz **2–4 tagi** na post — nie więcej
5. Tagi muszą być takie same w wersji PL i EN (chyba że konwencja w projekcie mówi inaczej — sprawdź istniejące posty)

### Krok 3: Research tematu (OBOWIĄZKOWY — bez niego nie zaczynasz pisać)
1. Przeszukaj internet (WebSearch / WebFetch) w poszukiwaniu **najnowszych danych, raportów i case studies** związanych z tematem posta
2. Zbierz konkretne liczby, prognozy, nazwiska firm wdrażających technologię — **każdą z adresem źródła, które faktycznie otworzyłeś**
3. Zidentyfikuj bariery, ograniczenia i realistyczną ocenę tematu — artykuł nie może być jednostronnie optymistyczny
4. Jeśli narzędzia do wyszukiwania są niedostępne — **przerwij i powiedz o tym użytkownikowi**. Nie pisz artykułu z pamięci.

#### Zasada faktów — nigdy nie wymyślaj

Model językowy potrafi wygenerować „fakty", które brzmią wiarygodnie, a nie istnieją. Przy zwykłym czytaniu nie da się ich wyłapać. Dlatego:

- **Każdy konkret musi pochodzić ze źródła znalezionego w tej sesji**, nie z pamięci modelu. Konkret to: liczba, kwota, procent, data, nazwa firmy w kontekście konkretnego wdrożenia, nazwisko, cytat, numer CVE, numer aktu prawnego, artykuł przepisu, nazwa prezentacji lub konferencji, wynik pilotażu.
- **Wydarzenia po dacie granicznej wiedzy modelu** (konferencje, decyzje urzędów, nowe przepisy, incydenty) możesz opisać **wyłącznie** na podstawie źródeł znalezionych w wyszukiwarce. Jeśli nic nie znalazłeś — to wydarzenie dla Ciebie nie istnieje.
- **Zakaz wymyślania:** cytatów i wywiadów, wypowiedzi urzędników, numerów CVE, numerów rozporządzeń i ustaw, kwot i wyników pilotaży, nazw pakietów i produktów, autorów badań, „rozmów z zespołami w N fabrykach", „nieoficjalnych informacji z kuluarów".
- **Brak źródła = brak konkretu.** Usuń zdanie albo napisz ogólnie, bez liczb i nazw („kilka organów nadzoru", „pierwsze pilotaże pokazały, że…" — tylko jeśli to też masz z źródła).
- **Własne szacunki i scenariusze** oznaczaj wprost („nasz szacunek", „scenariusz przykładowy", „hipotetycznie") — nie podawaj ich jak faktów.
- **Sekcja „Źródła"** zawiera tylko strony, które faktycznie otworzyłeś i które potwierdzają tezę. Nie zgaduj adresów URL ani nie linkuj ogólnych stron głównych jako „źródła" konkretnej liczby.
- **Przepisy prawa** (daty wejścia w życie, terminy, wysokość kar) sprawdzaj w EUR-Lex lub oficjalnych komunikatach — zmieniają się (np. pakiety typu Digital Omnibus przesuwają terminy).

### Krok 4: Cover image (obrazek wyróżniający)
1. Sprawdź w istniejących postach gdzie przechowywane są cover images (np. `public/images/`, `outstatic/images/` itp.) i jaki format/rozmiar stosują
2. Wygeneruj cover image dla posta jedną z metod:
   - **Preferowane:** Pobierz darmowy obraz z Unsplash lub Pexels pasujący do tematu (użyj `curl` z Unsplash API: `https://api.unsplash.com/search/photos?query=[TEMAT]&client_id=...` — jeśli klucz API jest dostępny w env)
   - **Alternatywa:** Wygeneruj prostą grafikę SVG z tytułem posta i ikoną tematyczną, zapisz jako plik w katalogu obrazów
   - **Fallback:** Jeśli żadna z powyższych metod nie działa, ustaw w frontmatter ścieżkę cover image na pusty string i wypisz komunikat: `⚠️ Cover image nie został dodany — dodaj ręcznie obraz do [ścieżka]`
3. Zapisz obraz w odpowiednim katalogu z nazwą pasującą do sluga posta
4. **Okładka: 1600×900 px (16:9), PNG.** Lista bloga i strona główna pokazują okładkę zawsze w całości (`object-contain` z rozmytą kopią grafiki w tle, BO-1869), więc nic nie jest przycinane. Tytuł na okładce ma około 94 px, a najmniejszy napis co najmniej 26 px, bo miniatura na stronie głównej ma około 414 px szerokości. Marginesy co najmniej 90 px. Po wygenerowaniu obejrzyj obraz (Read) i sprawdź, czy napisy na siebie nie nachodzą. Styl jak w ostatnich wpisach: granatowe tło z siatką kropek, poświata, biały tytuł, plakietka z kluczowym faktem, ilustracja liniowa, stopka OMNIMES.COM (wzór: `public/images/post-oee-zaufanie/`). **Kolor akcentu to niebieski marki `#1a8cff`**, ten sam co na stronie: nadtytuł, podtytuł, plakietka, obrysy. **Bez kolorowych pasków u góry i u dołu grafiki** (Martin 08.12.2026: na miniaturach wyglądają źle), dotyczy też wykresów. Jasnego błękitu (`#4cc9f0`, cyjan) nie używaj, bo Martin 08.12.2026 uznał go za zbyt błękitny i niezgodny ze stroną. Dodatkowe kolory tylko z palety marki (fiolet `#7b3fff`, purpura `#b249f8`, róż `#ff1cf7`) i stonowane kolory statusów na wykresach (zielony, żółty, czerwony). SVG renderuj do PNG przez `sharp` z `node_modules` repozytorium.
5. **Okładka z tekstem = osobna wersja dla każdego języka.** Wersja polska i angielska to osobne pliki, a każdy ma własne pole `coverImage`. Jeśli na grafice jest jakikolwiek tekst (tytuł, plakietka, etykiety), zrób dwie okładki: `cover-<nazwa>-pl.png` z polskim tekstem dla wpisu PL i `cover-<nazwa>-en.png` z angielskim dla wpisu EN. Wspólna okładka dla obu wersji jest dopuszczalna tylko wtedy, gdy nie ma na niej żadnego tekstu. Inaczej czytelnik angielskiej wersji widzi polskie napisy.

### Krok 5: Napisanie artykułu
Napisz **dwie wersje językowe**:
- 🇵🇱 **Wersja polska** — napisana naturalnie po polsku
- 🇬🇧 **Wersja angielska** — napisana naturalnie po angielsku (NIE tłumaczenie 1:1 z polskiego)

#### Wymagania treściowe:
- **Długość:** 1500–2500 słów na wersję językową
- **Struktura:** nagłówki H2 i H3, logiczny podział na sekcje
- **Dane:** każdą kluczową liczbę/fakt podawaj ze źródłem w nawiasie, np. (Goldman Sachs, 2024), (Deloitte, 2026)
- **Sekcja "Źródła"** na końcu z listą wykorzystanych raportów i artykułów
- **Obowiązkowe perspektywy w artykule:**
  - Co to jest / jak działa (kontekst techniczny)
  - Kto to wdraża — konkretne firmy i case studies
  - Dane rynkowe — liczby, prognozy, koszty
  - Bariery i ograniczenia — uczciwa ocena
  - Co to oznacza dla biznesu / fabryki czytelnika — praktyczne wnioski i rekomendacje

#### Styl polskiego tekstu — unikaj „języka agentowego"

Po polsku LLM-y mają tendencję do produkowania manier, które w angielskim brzmią naturalnie, ale w polskim sygnalizują „wygenerowane przez AI" i obniżają wiarygodność artykułu branżowego. Trzymaj się polskiego stylu redakcyjnego (jak w Control Engineering Polska, Automatyka, Production Manager), nie tłumacz konstrukcji angielskich 1:1.

**Konstrukcje do wyeliminowania** (jeśli pojawiają się więcej niż raz w tekście — przepisz):

- **Meta-narracja**: „warto zauważyć, że…", „należy podkreślić…", „nie sposób przecenić…", „jak słusznie wskazuje…" (gdy nie cytujesz konkretnej osoby)
- **Pseudo-akademickie wprowadzenia**: „w dzisiejszych czasach…", „w erze cyfrowej transformacji…", „we współczesnym przemyśle…", „w obliczu wyzwań…"
- **Inflacja epitetów**: „rewolucyjny", „przełomowy", „pionierski", „wszechstronny", „dynamiczny", „kompleksowy" — używaj maksymalnie raz na artykuł i tylko jeśli faktycznie zasłużone
- **Filler-y łączące**: nadmiar „co więcej", „ponadto", „dodatkowo", „warto dodać" — w polskim wystarczy nowy akapit
- **Pytania retoryczne**: „Czy zastanawialiście się kiedyś…?", „A co jeśli…?" — pomiń, idź od razu do tezy
- **Patetyczne zakończenia**: „Przyszłość należy do tych, którzy…", „Czas pokaże…", „Jedno jest pewne…" — kończ konkretnym wnioskiem, nie aforyzmem
- **Meta-zakończenia**: „Reasumując…", „Podsumowując…", „Na zakończenie warto…" — sekcja wniosków sama mówi co to jest, nie potrzebuje nagłówka „podsumowanie"
- **Powtarzanie tezy w każdym akapicie** — angielski to toleruje (TL;DR culture), polski nie — wystarczy raz w intro i raz we wnioskach
- **Nieuzasadnione anglicyzmy**: „leveragować", „scalować rozwiązanie", „delivery'ować wartość", „onboarding'ować klienta" — używaj polskich odpowiedników gdy istnieją („wykorzystać", „skalować", „dostarczać wartość", „wdrażać klienta")
- **Minimalizuj słownictwo angielskie w polskiej wersji** — im mniej wtrąceń angielskich, tym profesjonalniej brzmi tekst branżowy. Zamień gdziekolwiek jest polski odpowiednik:
  - „workflow" → „przepływ pracy" / „procedura"
  - „pipeline" (w kontekście procesowym) → „potok danych" / „proces"
  - „stack" → „stos technologiczny" / „zestaw narzędzi"
  - „deployment" → „wdrożenie"
  - „framework" → „framework" można zostawić (utrwalone), ale unikaj „frameworkowe rozwiązanie"
  - „use case" → „przypadek użycia" / „scenariusz"
  - „support" → „wsparcie", „obsługa"
  - „issue" → „problem", „zagadnienie"
  - „real-time" → „w czasie rzeczywistym"
  - „end-to-end" → „całościowy", „od-do"
  - „high-level" → „ogólny", „na wysokim poziomie abstrakcji"
  - „by-design" → „z zasady", „od podstaw", „w projekcie systemu"
  - „mission-critical" → „krytyczny operacyjnie", „kluczowy dla ciągłości"
  - Terminy techniczne (SQL, REST API, JSON, TCP, MQTT, OPC UA, LLM, RAG, CVE, PLC, SCADA, ERP, MES, EMS, CBAM, NIS2, AI Act, GR00T, Phi-4, TimescaleDB) — zostaw po angielsku, to nazwy własne / skróty branżowe
  - Nazwy firm i produktów (NVIDIA, Amazon, Microsoft, FANUC, KUKA, Siemens) — zostaw po angielsku
  - **Zasada praktyczna**: jeśli słowo istnieje w słowniku polskim technicznym (Automatyka, Control Engineering Polska, Production Manager), użyj go. Jeśli nie ma polskiego odpowiednika — zostaw angielski. Nie tłumacz na siłę, ale i nie pisz „po polglisz".
- **Powtarzanie kontekstu**: jeśli artykuł jest o MES w polskiej fabryce, nie pisz „w polskiej fabryce" w co drugim akapicie — kontekst się utrzymuje

**Co robić zamiast tego:**
- Zaczynaj akapit od konkretnej informacji (data, liczba, nazwa firmy), nie od „warto zauważyć"
- Pisz krótkimi zdaniami (15–20 słów) gdy to możliwe; długie zdania zostaw na argumentację, nie na opis
- Używaj konkretnych czasowników („wdrażamy" zamiast „realizujemy proces wdrożenia")
- Jeśli twierdzisz coś silnego — podaj cyfrę lub linkuj źródło, nie wzmacniaj epitetem
- Patrz na realne polskie artykuły branżowe (np. najnowsze numery „Production Manager") jako wzór dykcji

**Test końcowy przed commitem:** przeczytaj artykuł na głos. Jeśli na którymś zdaniu czujesz, że „brzmi jak ChatGPT" — przepisz krócej, bardziej rzeczowo, z konkretnym podmiotem.

#### Krok 5.5: Weryfikacja faktów przed commitem (OBOWIĄZKOWA)

1. Wypisz z artykułu (PL i EN) **wszystkie konkretne twierdzenia** — liczby, daty, nazwy, cytaty, numery przepisów i CVE, wyniki pilotaży.
2. Przy każdym wskaż źródło (URL), z którego pochodzi. Twierdzenie bez źródła — usuń albo przepisz ogólnie.
3. Sprawdź, czy wersja PL i EN mówią to samo (te same liczby, te same daty).
4. W wiadomości końcowej do użytkownika podaj **tabelę: twierdzenie → źródło**, żeby mógł to sprawdzić przed publikacją. Zaznacz wprost, które elementy są Twoim szacunkiem lub przykładem, a nie faktem.

### Krok 6: Utworzenie plików
1. Utwórz pliki `.mdx` z poprawnym frontmatter w odpowiednich katalogach (zgodnie z konwencją wykrytą w Kroku 1)
2. Status: `published`
3. Slug: wygeneruj na podstawie tytułu

#### Pułapki MDX — koniecznie sprawdź przed commitem

Outstatic używa MDX (Markdown + JSX), więc niektóre sekwencje znaków w narracji parsują się jako JSX i wywalają build na Vercelu z błędem typu `Cannot process MDX file with esbuild: Unexpected character ...`. Najczęstsze przypadki:

- **`<` + cyfra lub litera** — parsuje się jako JSX tag opener.
  - ❌ `If <60%`, `latencja <5ms`, `<Image>` w przykładzie kodu
  - ✅ `If under 60%`, `latencja poniżej 5 ms`, lub spacja po `<` (`< 60`), lub backtick: `` `<Image>` ``
- **Surowe `{ }`** w tekście (poza blokami kodu) — MDX traktuje to jako JSX expression. Owijaj w backtick: `` `{key: value}` ``.
- **Pojedynczy `>` na początku linii** — może zostać zinterpretowany jako Markdown blockquote. Owijaj w backtick lub przepisuj („ponad").

Przed `git push` zawsze: `grep -nE "<[0-9]|<[A-Z]" outstatic/content/posts/<slug>.md` — jeśli coś znajduje, to potencjalny problem.

#### Krok 6.5: Aktualizacja `outstatic/content/metadata.json` (OBOWIĄZKOWE przy bezpośredniej edycji plików)

Outstatic ma dwa źródła prawdy dla treści:
- `outstatic/content/posts/*.md` — pełna treść (czytana przez `getDocumentBySlug` na stronach szczegółowych)
- `outstatic/content/metadata.json` — **indeks** używany przez `load().find()` na listingach (`/blog`, `/news`, search)

Jeśli post dodajesz przez Outstatic Admin UI (`/outstatic`), `metadata.json` aktualizuje się sam (CMS commit'uje go razem z `.md`). Jeśli dodajesz post **bezpośrednio przez edycję plików** (jak ten skrypt), MUSISZ dopisać wpis do `metadata.json` ręcznie — inaczej post będzie pod bezpośrednim URLem (HTTP 200), ale **nie pojawi się na liście `/blog`**.

Format wpisu (skopiuj z istniejących entry w `metadata.json` i podmień pola):
```json
{
  "__outstatic": {
    "commit": "pending",
    "hash": "0",
    "path": "outstatic/content/posts/<slug>.md"
  },
  "author": { "name": "Martin Szerment", "picture": "/images/1645307189660-I1OD.jpg" },
  "collection": "posts",
  "coverImage": "<ścieżka z frontmatter>",
  "description": "<description z frontmatter>",
  "lang": "pl",
  "publishedAt": "<publishedAt z frontmatter>",
  "slug": "<slug>",
  "status": "published",
  "tags": [...],
  "title": "<title>"
}
```

Wpisy wstawiaj punktowo: `json.loads`, `items.insert` w miejscu wynikającym ze ścieżki, `json.dumps(ensure_ascii=False, indent=2)`, bez `sort_keys` i bez sortowania całej listy. Zachowaj końcówki linii pliku. Po zapisie `git diff --stat` ma pokazać około 74 dodanych linii i 0 usuniętych dla pary PL i EN. Pełne sortowanie przepisuje około 2000 linii.

### Krok 7: Build i Git
W głównej kopii `omnimes_www` często leżą cudze, niezacommitowane zmiany, a lokalny `main` bywa za GitHubem. Dlatego:
1. `git fetch origin`, potem `git worktree add C:/wwt_<karta> -b <KARTA> origin/main` (krótka ścieżka).
2. `node_modules` jako junction: `MSYS_NO_PATHCONV=1 cmd /c mklink /J "C:\wwt_<karta>\node_modules" "<omnimes_www>\node_modules"`. Ścieżka `<omnimes_www>` musi zaczynać się od wielkiego `C:\Users\…`: przy `c:\` Next.js ładuje zdublowane moduły i strona daje błąd „invariant expected layout router to be mounted”.
3. W worktree: `npm run build` musi przejść; sprawdź w `.next` (albo `npm run start`), że strony wpisu PL i EN, lista bloga i strona główna się renderują.
4. Commit tylko po ścieżkach, nigdy `git add .`: `git add <pliki> && git commit -m "BO-XXXX: blog — [TYTUŁ PL] (PL i EN), publikacja [DATA]" -- <pliki>`. Hook pre-commit trwa ponad 90 s (limit polecenia co najmniej 280 s).
4a. **`public/search/search.json` commituj tylko po sprawdzeniu liczby wpisów** (`python -c "import json;print(len(json.load(open('public/search/search.json',encoding='utf8'))))"`): ma być ok. 160 i więcej, nie mniej niż w `origin/main`. Indeks zapisują dwie strony (blog i realizacje, `generateSearchJSON`) i wygrywa ta, która zbuduje się później; 08.12 build dał 6 wpisów (realizacje) i uszkodzony indeks trafił na `main` (fb180bf, naprawione w 52097d3). Gdy liczba spadła, nie commituj tego pliku.
5. `git push origin HEAD:main` (push na `main` publikuje przez Vercel w około 20 minut).
6. Junction usuń przed `git worktree remove` (`cmd /c rmdir C:\wwt_<karta>\node_modules`), inaczej przepadnie prawdziwe `node_modules`.

---

## Jak używać tego prompta

Wystarczy, że podasz **tylko dwie rzeczy**:

```
Tytuł: [tytuł posta]
Data publikacji: [RRRR-MM-DD]
```

Tagi zostaną dobrane automatycznie. Opcjonalnie możesz podać:
- **Dodatkowe wytyczne** — np. "skup się na aspekcie kosztowym", "porównaj rozwiązania X i Y"

### Przykłady użycia:

```
Tytuł: Physical AI: roboty humanoidalne na hali produkcyjnej — hype czy realna rewolucja?
Data publikacji: 2026-04-30
```

```
Tytuł: Agentic AI w zarządzaniu łańcuchem dostaw — od dashboardów do autonomicznych decyzji
Data publikacji: 2026-05-15
```

```
Tytuł: Cyberbezpieczeństwo w erze AI — dlaczego produkcja jest najczęściej atakowaną branżą
Data publikacji: 2026-06-01
```

---

## Jak wygląda prompt w Claude Code

Wrzuć ten plik jako `prompts/blog-post.md` w katalogu projektu. W terminalu Claude Code piszesz:

```
Przeczytaj prompts/blog-post.md i dodaj nowy post na blogu:
Tytuł: Physical AI: roboty humanoidalne na hali produkcyjnej — hype czy realna rewolucja?
Data publikacji: 2026-04-30
```

Claude Code przeczyta instrukcje z pliku, wykona wszystkie kroki (rozpoznanie struktury → dobór tagów → research → cover image → napisanie PL/EN → git push) automatycznie.

> **Uwaga:** Nie wrzucaj tego jako `CLAUDE.md` — ten plik wpływa na KAŻDE zapytanie w projekcie. Jako `prompts/blog-post.md` działa tylko gdy go jawnie wywołasz i nie przeszkadza przy innych zadaniach (bugfixy, nowe feature'y itp.).

---

## Ważne zasady

- **Zawsze** najpierw sprawdź strukturę istniejących postów przed tworzeniem nowych
- **Zawsze** zrób research tematu — nie pisz z pamięci, szukaj aktualnych danych
- **Nigdy** nie wymyślaj faktów, cytatów, liczb, numerów CVE ani przepisów — każdy konkret musi mieć źródło znalezione w tej sesji (patrz „Zasada faktów" w Kroku 3 i Krok 5.5)
- **Nigdy** nie publikuj artykułu bez sekcji o barierach oraz ograniczeniach — wiarygodność jest priorytetem
- **Nigdy** nie tłumacz PL→EN dosłownie — obie wersje mają brzmieć naturalnie w swoim języku
- Jeśli temat jest zbyt szeroki, zaproponuj zawężenie zanim zaczniesz pisać

## Zasada stylu — nie nadużywaj ukośników (slashy)

**Nie łącz słów ukośnikami** typu `hardware/software`, `praca/postój`, `PL/EN`, `kW/kVA`, `api/stream/www`, `24/7` w tekście prozą. To bardzo charakterystyczny wzorzec LLM-a i od razu psuje autorytet artykułu. Czytelnik widzi tekst z 10 slashami na akapit i wie że „to pisała maszyna".

**Zamiana na słowa:**

| Zamiast | Napisz |
|---|---|
| `hardware/software` | `sprzęt oraz oprogramowanie`, `sprzęt i oprogramowanie` |
| `praca/postój/przezbrojenie` | `praca, postój oraz przezbrojenie` |
| `PL/EN` | `polski oraz angielski`, `PL oraz EN` (jeśli jako etykiety) |
| `hardware/software/wdrożenie` | `sprzęt, oprogramowanie oraz wdrożenie` |
| `api/stream/www` | `api, stream oraz www` (rozdziel przecinkami) |
| `kW/kVA` | `kW oraz kVA` (albo osobno w kontekście, np. „krzywa mocy czynnej i pozornej") |
| `24/7` | `przez całą dobę`, `w trybie ciągłym` (chyba że to termin techniczny) |
| `MID/RS-485` | `standard MID oraz komunikacja RS-485` |
| `Modbus RTU/TCP/IP` | `Modbus RTU oraz TCP/IP` |

**Wyjątki — slash JEST OK w tych przypadkach:**

- **Ścieżki plików i URL:** `/blog/nowy-post`, `outstatic/content/posts/`, `https://example.com`
- **Frakcje matematyczne oraz jednostki:** `kg/m²`, `kWh/tona`, `%/rok`
- **Podwójne nazwy własne / oficjalne terminy:** `EU/UE`, `EU AI Act`, `TCP/IP` gdy występuje jako pojedynczy termin techniczny
- **Data w formacie ISO:** `2026/09/10` (choć preferuj `2026-09-10`)

**Test kontrolny przed publikacją:** przeczytaj artykuł głośno. Slash w tekście prozą zawsze wybija z rytmu i brzmi jak wyliczenie z prezentacji. Jeśli musisz wymienić trzy rzeczy — napisz „X, Y oraz Z" zamiast `X/Y/Z`.

## Zasada treści — respektowanie klauzul poufności partnerów

Przy artykułach dotyczących wdrożeń u konkretnego partnera lub klienta:

1. **Sprawdź umowę / klauzulę referencyjną** zanim wpuścisz do artykułu jakiekolwiek dane z instalacji
2. **Typowa klauzula** pozwala tylko na: nazwę partnera, logo, ogólny opis zakresu wdrożonego systemu, cel oraz korzyści wdrożenia, ogólny opis środowiska
3. **Typowo ZABRONIONE:**
   - konkretne dane techniczne (konfiguracje, mapowania, wersje)
   - konkretne dane biznesowe (nazwy maszyn, koszty w PLN, procenty pokrycia, wolumeny produkcji)
   - dane osobowe (imiona, nazwiska, stanowiska)
   - warunki handlowe współpracy
4. **Screenshoty z systemu** klienta prawie zawsze pokazują dane wrażliwe — nazwy maszyn, wartości pomiarów, koszty. **Nie umieszczaj ich domyślnie.** Nawet niereferowane pliki w `public/` są publicznie dostępne pod przewidywalnymi URL.
5. Bezpieczne obrazki: **zdjęcia marketingowe** (uścisk dłoni na targach, ludzie z badge'ami), **zdjęcia produktu partnera** (jeżeli publiczne z ich katalogu), **logo** — te są zwykle dozwolone jako materiał referencyjny.
6. W razie wątpliwości: **napisz ogólnie**. „System monitoruje kilka obszarów parku maszynowego" zamiast „System monitoruje Drążarki, Frezarki, Galwanizernię 1 oraz Galwanizernię 2".

---

## Frazy SEO — każdy wpis (decyzja Martina 08.12.2026)

Każdy wpis na blogu, zarówno cotygodniowy, jak i zlecony ręcznie, ma wspierać pozycję omnimes.com na frazy: **„MES”, „system MES”, „MES system”, „system realizacji produkcji”, „system zarządzania produkcją”**. Stroną docelową dla tych fraz jest jedna strona filarowa: `/pl/system-mes` (EN `/en/mes-system`). Wpis do niej prowadzi, a nie z nią konkuruje.

1. **Tytuł:** zawiera „system MES” albo „MES” (w odmianie, np. „w systemie MES”), najlepiej w pierwszej połowie. Temat wpisu zostaje główny, fraza ma pasować do treści, a nie być doklejona.
2. **`description`:** zawiera „system MES” albo „system realizacji produkcji”. Tę samą zmianę wprowadź w `metadata.json`.
3. **Nagłówki:** co najmniej jeden H2 z „MES” albo „systemie MES”.
4. **Treść:** każda z pięciu fraz co najmniej raz, naturalnie i w odmianie, bez upychania (nie więcej niż kilka razy każda). „System realizacji produkcji (MES)” wyjaśnij przy pierwszym użyciu, a „system zarządzania produkcją” pokaż jako szerszą całość (ERP, APS, MES).
5. **Linki wewnętrzne:**
   - `[system MES](/pl/system-mes)` albo `[system realizacji produkcji](/pl/system-mes)`, jeden raz we wstępie;
   - `[system zarządzania produkcją](/pl/system-mes#system-zarzadzania-produkcja)`, jeden raz w treści;
   - EN: `[MES system](/en/mes-system)` i `[production management system](/en/mes-system#production-management-system)`.
6. **Wersja EN:** frazy „MES”, „MES system”, „manufacturing execution system”, „production management system” w tytule, opisie, H2 i treści według tych samych zasad.
7. **Czego nie robić:** nie zakładaj osobnych stron pod pokrewne frazy i nie zmieniaj tytułu `/pl/system-mes` (decyzje z 01.12, BO-1568). Nie zmieniaj `slug` opublikowanych wpisów. Gdy poprawiasz frazy w starszym wpisie, zmieniasz tytuł, opis, nagłówki i zdania, a adres zostaje.
8. **Kontrola:** `node scripts/sprawdz-seo.mjs` po buildzie. Przed publikacją sprawdź w pliku `.md` (np. `grep -ci`), czy każda fraza występuje.

## Cotygodniowy wpis (co poniedziałek) — BO-1869

Decyzja Martina z 08.12.2026: **w każdy poniedziałek na omnimes.com pojawia się nowy artykuł** (PL i EN, `publishedAt` = ten poniedziałek, `T08:00:00.000Z`). Pilnuje tego zadanie Harmonogramu zadań Windows na serwerze OMNI-DEMO (`omnimes_system/narzedzia/blog_tydzien`), które uruchamia `claude -p` z tą procedurą. Zadanie ręczne w sesji przebiega tak samo.

1. **Czy wpis już jest.** Jeśli w `origin/main` istnieje wpis z `publishedAt` w tym tygodniu (od poniedziałku), nic nie rób.
2. **Karta w Jirze.** Projekt BO, sprint aktywny z `originBoardId` 41 (odpytaj, nie zgaduj), status „Claude: do zrobienia”, etykiety `claude`, `claude-pracuje`, `www`, komentarz „zaczynam”.
3. **Temat z bieżącego rozwoju OmniMES.** Przejrzyj: `src/data/changelog.ts` (ostatnie wydania), karty BO przeniesione na „Gotowe” w ostatnich 14 dniach (JQL `project = BO AND status CHANGED TO Done AFTER -14d`), ostatnie 8 wpisów na blogu (żeby nie powtarzać tematu). Wybierz temat biznesowy, techniczny albo łączony, ważny dla kierownika produkcji, utrzymania ruchu, energetyka albo zarządu. Na zmianę: raz bardziej biznesowy, raz bardziej techniczny. Funkcje OmniMES opisuj tylko wtedy, gdy są w wydanej wersji (lista zmian `stable`), nie w becie.
4. **Fakty tylko ze źródeł otwartych w tej sesji** (Krok 3 i Krok 5.5). Liczby z PDF-ów wyciągaj z pliku (np. `pypdf`), nie ze streszczenia. Własne przykłady obliczeń oznaczaj jako przykład.
5. **Treść** według Kroku 5: 1500–2500 słów na język, sekcje „Bariery i ograniczenia”, „Od czego zacząć” i „Źródła”, linki wewnętrzne `/pl/system-mes`, `/pl/system-mes#system-zarzadzania-produkcja`, `/pl/lista-zmian` (EN: `/en/mes-system`, `/en/changelog`). Frazy SEO według sekcji „Frazy SEO — każdy wpis”: tytuł, opis, H2 i treść. Bez „darmowego wdrożenia” (dozwolone: bezpłatna prezentacja, demo). Bez danych klientów (nazw, liczb z ich instalacji).
6. **Grafiki:** okładka PL i EN według Kroku 4 oraz, gdy pomaga, jeden wykres PL i EN z danymi ze źródeł (podpis źródła na wykresie).
7. **Publikacja** według Kroków 6, 6.5 i 7.
8. **Ślad:** wpis w części II audytu (procedura z `CLAUDE.md` w katalogu `omnimes`, `_biznes/audyt/CZESC_II.md`), komentarz w karcie z tabelą „twierdzenie → źródło” i adresami wpisu, karta na „Claude: weryfikacja”, zdjęta etykieta `claude-pracuje`.
9. **Gdy coś blokuje** (brak narzędzi wyszukiwania, odrzucone uprawnienie, build nie przechodzi): nie publikuj. Etykieta `claude-blokada`, komentarz z konkretną przyczyną, zdjęta `claude-pracuje`.
