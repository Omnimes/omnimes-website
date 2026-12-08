---
title: 'OEE w systemie MES: liczba, na której można podejmować decyzje. Skąd biorą się zawyżone wskaźniki i jak je naprawić'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'oee-na-ktorym-mozna-podejmowac-decyzje-skad-biora-sie-zawyzone-wskazniki-i-jak-je-naprawic'
description: 'W badaniu 884 maszyn z 23 firm 79% maszyn miało wydajność równą dokładnie 100%, bo tyle wynosiła wartość domyślna w systemie pomiarowym. Opisujemy pięć źródeł zawyżonego OEE, ile kosztuje decyzja podjęta na złej liczbie i jakie zasady liczenia w systemie MES sprawiają, że wskaźnik da się obronić przed zarządem.'
coverImage: '/images/post-oee-zaufanie/cover-oee-zaufanie-pl-v2.png'
lang: 'pl'
tags: [{"value":"OEE","label":"OEE"},{"value":"productionEfficiency","label":"Production efficiency"},{"value":"mesSystem","label":"MES System"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-12-07T08:00:00.000Z'
---

Zarząd porównuje dwie linie. Pierwsza ma OEE 82%, druga 64%. Decyzja wydaje się prosta: modernizujemy drugą. Po kilku tygodniach okazuje się, że pierwsza linia nie ma zapisanego czasu cyklu, więc jej wydajność zawsze wynosi 100%, a każdy brak danych z maszyny liczy się jako praca. Druga linia po prostu mierzy uczciwiej.

To nie jest wymyślony problem. W tym tekście pokazujemy, skąd biorą się zawyżone wskaźniki OEE, co mówią o tym badania i jakie zasady liczenia sprawiają, że liczbę z [systemu MES](/pl/system-mes) można pokazać zarządowi bez zastrzeżeń.

## Co mówi norma ISO 22400, a co trafia do raportu z systemu MES

OEE to iloczyn trzech współczynników: dostępności, wydajności i jakości. Wzory z normy ISO 22400-2 przytacza m.in. specyfikacja OPC UA dla obrabiarek (OPC Foundation, 2024):

- **Dostępność** = rzeczywisty czas produkcji (APT) ÷ planowany czas zajętości (PBT),
- **Wydajność** = planowany czas na sztukę (PRI) × wyprodukowana ilość (PQ) ÷ APT,
- **Jakość** = dobra ilość (GQ) ÷ wyprodukowana ilość (PQ).

Ta sama specyfikacja zaznacza, że wartości planowane, czyli czas zajętości i czas na sztukę, zwykle pochodzą z MES albo ERP, a nie z maszyny (OPC Foundation, 2024). To ważne zdanie. Maszyna powie, kiedy pracowała i ile sztuk policzyła. Nie powie, ile miała pracować ani ile sztuk powinna zrobić. Te dwie liczby wpisuje człowiek, a jeśli ich nie wpisze, system musi coś założyć. Dlatego o wiarygodności OEE decyduje system realizacji produkcji (MES), a nie sam sterownik. Jak MES dzieli zadania z ERP i APS w szerszym [systemie zarządzania produkcją](/pl/system-mes#system-zarzadzania-produkcja), opisujemy na osobnej stronie.

Za punkt odniesienia uchodzi 85%. Ten próg pochodzi od Seiichiego Nakajimy, twórcy TPM, który w książce z 1984 r. podał 90% dostępności, 95% wydajności i 99% jakości jako poziom światowy. Vorne, autor serwisu OEE.com, przypomina, że te liczby powstały w Japonii lat 70. w przemyśle motoryzacyjnym, a większość zakładów ma dziś OEE bliżej 60% (OEE.com). Evocon, który zbiera dane z ponad 3500 maszyn w ponad 50 krajach, podaje średnie na poziomie 55–60% i szacuje, że 85% osiąga około 6% firm (Evocon, 2024).

Jeśli więc linia pokazuje 90% OEE, pierwsze pytanie nie powinno brzmieć „jak to utrzymać”, tylko „z czego to policzono”.

## Badanie 884 maszyn: liczby, które wyglądały za dobrze

Najlepszą ilustracją problemu jest badanie zespołu z Chalmers University of Technology. Autorzy przeanalizowali surowe dane z automatycznego pomiaru OEE w 23 firmach, łącznie z 884 maszyn (Hedman i in., 2016). Średnie OEE wyszło 65%, mediana 70%. Najlepiej wypadła branża spożywcza (74%), najsłabiej pozostała zautomatyzowana produkcja dyskretna (59%).

Ciekawsze jest to, co kryło się pod średnią:

- **702 z 884 maszyn (79%) miało wydajność równą dokładnie 100%.** Żadna z firm nie zapisała prędkości nominalnej maszyn, więc wydajności nie dało się policzyć z czasu cyklu.
- **796 z 884 maszyn (90%) miało jakość równą dokładnie 100%.** Dane o dobrych sztukach na maszynę nie były dostępne.
- **Wartość 100% była wartością domyślną** w systemie pomiarowym. Autorzy piszą wprost, że nie jest prawdopodobne, by tak duża część maszyn pracowała z pełną sprawnością.
- **Straty bez przyczyny stanowiły około 19% czasu planowanej produkcji**, czyli ponad połowę całego zarejestrowanego czasu strat. Kategorii strat brakowało albo miały tak słabe opisy, że nie dało się ich przypisać.

![Badanie 884 maszyn z 23 firm: 79% maszyn miało wydajność równą 100%, 90% jakość równą 100%, a straty bez przyczyny stanowiły ponad połowę zarejestrowanego czasu strat](/images/post-oee-zaufanie/badanie-884-maszyn-pl-v2.png)

Wniosek autorów jest istotny dla zarządu. Operatorzy i technicy na hali mogą wiedzieć, co kryje się za stratą bez opisu. Dla osób wyżej w organizacji, które ustalają priorytety i decydują o inwestycjach, duża część potencjału poprawy pozostaje ukryta, gdy przyczyny strat nie są przekazywane dalej (Hedman i in., 2016).

## Pięć źródeł zawyżonego OEE

### 1. Wartość domyślna zamiast pomiaru

Brak normy czasu cyklu to najczęstszy powód wydajności 100%. Jeśli system nie zna planowanego czasu na sztukę, a mimo to pokazuje wydajność, to musiał coś przyjąć. Zwykle przyjmuje 100%. To samo dotyczy jakości: brak meldunku braków oznacza w raporcie zero braków. OEE wygląda wtedy jak dostępność, bo pozostałe dwa czynniki są równe jedności.

### 2. Brak danych liczony jako praca albo jako zero

Bramka komunikacyjna traci połączenie, sterownik się restartuje, sieć w hali ma przerwę. System, który przedłuża ostatni znany stan, pokaże maszynę „w pracy” przez cały czas przerwy. System, który wstawia zero, pokaże przestój albo zerową produkcję. Oba wyniki są błędne. Jedyna uczciwa odpowiedź brzmi: w tym czasie nie wiemy, co działo się z maszyną, a wynik za dobę jest niepełny.

### 3. Znaczenie stanu zgadywane z wyglądu

Maszyny raportują stany na wiele sposobów: kody, słowa, wartości logiczne. Ktoś musi przypisać każdemu stanowi kategorię: praca, przestój nieplanowany, awaria, postój planowany. Pokusa jest duża, żeby zrobić to automatycznie, np. po kolorze w konfiguracji ekranu albo po nazwie. Kolor wybiera się jednak dla czytelności, nie dla rozliczeń. Zielony sygnał licznika energii nie oznacza, że maszyna pracuje. Kategoria stanu musi być ustawiona jawnie przez człowieka i tylko z tego pola może korzystać OEE.

### 4. Normy czasu cyklu niższe niż rzeczywistość

Evocon przy budowie swojego zestawienia usunął wszystkie wyniki wydajności powyżej 100% i uznał je za błędy obliczeń. Jako przyczynę podaje zaniżone idealne czasy cyklu (Evocon, 2024). Wydajność 112% nie jest sukcesem zmiany. Oznacza, że norma jest źle wpisana, a OEE takiej maszyny nie nadaje się do porównań. Obcięcie wyniku do 100% ukrywa problem równie skutecznie jak jego pominięcie.

### 5. Straty bez przyczyny i źle ustawiony czas planowany

Jeśli połowa strat ma opis „inne” albo nie ma go wcale, Pareto strat pokaże tylko część obrazu. Drugim, mniej widocznym problemem jest mianownik. Czas planowany wynika z kalendarza zmian. Jeśli maszyna ma przypisany kalendarz pracy przez całą dobę, a zakład pracuje na dwie zmiany, dostępność spadnie i OEE będzie zaniżone. Jeśli kalendarza nie ma wcale, wynik zależy od tego, co system przyjmie za czas planowany. W obu przypadkach liczba wynika z ustawień, a nie z pracy linii.

## Ile kosztuje decyzja na złej liczbie

Siemens w raporcie „The True Cost of Downtime 2024” szacuje, że nieplanowane przestoje kosztują 500 największych firm świata 11% przychodów, czyli około 1,4 bln USD rocznie. Godzina postoju w dużym zakładzie motoryzacyjnym kosztuje 2,3 mln USD, a w branży dóbr szybkozbywalnych 36 tys. USD. Duży zakład ma średnio 25 nieplanowanych przestojów i 27 godzin postoju miesięcznie (Siemens, 2024). Przy takich kwotach wskaźnik, który przesuwa uwagę na niewłaściwą linię, kosztuje więcej niż sam system pomiarowy.

Problem zaufania do danych jest szerszy niż OEE. W badaniu Dun & Bradstreet wśród 2000 menedżerów łańcucha dostaw i zakupów z pięciu krajów tylko 36% firm produkcyjnych uważa, że może podejmować świadome decyzje na danych, które ma. 44% miało nieudane projekty AI z powodu złej jakości danych (Dun & Bradstreet, 2025). Manufacturing Leadership Council podaje, że tylko 39% firm ma proces sprawdzania dokładności i jakości danych, a 79% korzysta także z danych wpisywanych ręcznie (MLC, 2025).

### Przykład: o ile wartości domyślne zawyżają OEE

Poniżej nasz przykład obliczeniowy, a nie wynik z konkretnego zakładu.

| | Dane pełne | Brak normy cyklu i meldunku braków |
|---|---|---|
| Dostępność | 80% | 80% |
| Wydajność | 85% | 100% (wartość domyślna) |
| Jakość | 97% | 100% (wartość domyślna) |
| **OEE** | **66%** | **80%** |

Różnica wynosi 14 punktów procentowych. Linia z niepełnymi danymi wygląda na bliską poziomowi światowemu, a ta sama linia policzona uczciwie mieści się w typowym przedziale. Jeśli zarząd porównuje dwie linie, z których tylko jedna ma normy, porównuje dwie różne miary.

## Zasady liczenia OEE w systemie MES, dzięki którym liczbę da się obronić

Po przeglądzie sposobu liczenia przyjęliśmy w OmniMES prostą regułę: liczba w systemie jest prawdziwa albo jej nie ma. W wersjach 5.4.x przekłada się to na konkretne zachowania systemu:

| Sytuacja | Co robi OmniMES |
|---|---|
| Z maszyny nie przychodzą dane dłużej niż ustawiony „Maks. czas ciszy” | stan „Brak danych”, a nie przedłużony ostatni stan; OEE oznaczone jako „OEE niepełne” |
| Błąd odczytu telemetrii | wynik „nieznany”, bez zer w podsumowaniach; przeliczenie, gdy dane wrócą |
| Własny typ zdarzenia bez ustawionej kategorii stanu | status nie liczy się ani jako praca, ani jako przestój, dopóki administrator nie wybierze kategorii; kolor służy tylko do wyglądu |
| OEE powyżej 100% | osobny poziom „powyżej 100% — sprawdź dane” z podpowiedzią przyczyny, zamiast zielonego „dobry” |
| Maszyna z kalendarzem zmian | dostępność i OEE liczone według ISO 22400 z czasu planowanego |
| Wartości sygnału stanu bez przypisanego statusu | widoczne w diagnostyce „Wartości sygnałów”, z przyciskiem „Dodaj status” |

OEE, dostępność, czas pracy i MTBF liczą się w OmniMES w jednym miejscu. Ekrany, raporty i asystent AI połączony przez MCP pokazują te same wartości. Zmiany w kolejnych wersjach są opisane na [liście zmian](/pl/lista-zmian).

Konsekwencja jest niewygodna: po wprowadzeniu takich zasad OEE części maszyn spada, a część dni nie ma wyniku. To jednak dobra wiadomość. Spadek pokazuje, gdzie brakowało norm i sygnałów, a puste dni pokazują, gdzie trzeba poprawić łączność.

## Bariery i ograniczenia

- **Uczciwe OEE na początku wygląda gorzej.** Trzeba to wyjaśnić zarządowi przed zmianą, a nie po niej. Inaczej spadek wskaźnika zostanie odczytany jako pogorszenie pracy linii.
- **Normy czasu cyklu wymagają pracy technologów.** Dla zakładu z setkami indeksów to tygodnie uzupełniania danych. Warto zacząć od wąskich gardeł i wyrobów o największym wolumenie.
- **Automatyczny pomiar nie usuwa strat bez przyczyny.** Badanie z Chalmers dotyczyło właśnie automatycznego pomiaru. Czas przestoju mierzy maszyna, ale przyczynę zwykle wskazuje człowiek. Bez krótkiej, jasnej listy przyczyn i panelu operatora na stanowisku Pareto zostanie puste.
- **Średnia firmowa ukrywa rozrzut.** Hedman i współautorzy zwracają uwagę, że rozkład OEE był niesymetryczny, a średnia odbiegała od mediany. Porównujcie maszyny o podobnym charakterze, a nie średnią zakładu z progiem 85%.
- **OEE to nie wszystko.** Andersson i Bellgran na podstawie dwuletniego studium przypadku w branży motoryzacyjnej argumentują, że wartość OEE ma znaczenie przede wszystkim jako narzędzie poprawy, w połączeniu z miarami produktywności (Andersson i Bellgran, 2015).
- **Brak danych też trzeba umieć czytać.** Dzień oznaczony jako „OEE niepełne” nie jest awarią systemu. To informacja, że infrastruktura komunikacyjna wymaga uwagi.

## Od czego zacząć

1. **Policzcie maszyny z wydajnością równą dokładnie 100%.** Jeśli to większość parku, problemem jest brak norm, a nie wyjątkowo dobra praca.
2. **Sprawdźcie kalendarze zmian.** Każda maszyna w raporcie OEE powinna mieć czas planowany zgodny z rzeczywistym planem pracy.
3. **Przejrzyjcie listę przyczyn przestojów.** Ile czasu strat ma opis „inne” albo nie ma opisu? Lista powinna być krótka i zrozumiała dla operatora.
4. **Ustalcie, co system robi przy braku danych.** Zapytajcie dostawcę systemu MES wprost: czy przerwa w łączności liczy się jako praca, przestój czy brak danych?
5. **Wybierzcie jedną linię pilotażową.** Uzupełnijcie normy, kalendarz i przyczyny, a po miesiącu porównajcie OEE i jego składniki z poprzednim okresem.
6. **Pokazujcie zarządowi składniki, nie tylko wynik.** Dostępność, wydajność i jakość osobno, z liczbą dni z danymi niepełnymi.

Opis ekranu Czas pracy i OEE jest w [dokumentacji OmniMES](https://docs.omnimes.com). Jeśli chcecie sprawdzić, jak wasze dane wyglądają po takim przeglądzie, zacznijcie od bezpłatnej prezentacji. Kolejne kroki to pilotaż na kilku maszynach, a potem wycena i plan wdrożenia.

## Źródła

- Hedman R., Subramaniyan M., Almström P., *Analysis of Critical Factors for Automatic Measurement of OEE*, Procedia CIRP 57 (2016), s. 128–133, DOI 10.1016/j.procir.2016.11.023 — https://research.chalmers.se/en/publication/246913
- OPC Foundation, *OPC 40501-1 UA for Machine Tools, Annex C: KPI Calculation*, wersja 1.02.0, 2024 — https://reference.opcfoundation.org/specs/OPC-40501-1/annex-c
- Vorne Industries, *World-Class OEE* — https://oee.com/world-class-oee
- Evocon, *World-Class OEE: Industry Benchmarks from More Than 50 Countries*, 2024 — https://evocon.com/articles/world-class-oee-industry-benchmarks-from-more-than-50-countries/
- Siemens, *The True Cost of Downtime 2024* — https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/TCOD-2024_original.pdf
- Dun & Bradstreet, *Manufacturing Pulse Survey 2025: Risk Reset* — https://www.dnb.co.uk/content/dam/web/int/posts/pdf/DnB-Manufacturing-Pulse-Survey-2025_Final.pdf
- Manufacturing Leadership Council, *Survey: Manufacturers See Data, Lack Strategy*, 30.09.2025 — https://manufacturingleadershipcouncil.com/survey-october/
- Andersson C., Bellgran M., *On the complexity of using performance measures*, Journal of Manufacturing Systems 35 (2015), s. 144–154 — https://lup.lub.lu.se/record/7422418
