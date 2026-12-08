---
title: 'Hala 3D: cały zakład w jednym widoku. Ile jest wart lekki cyfrowy bliźniak dla średniego zakładu'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'hala-3d-caly-zaklad-w-jednym-widoku-ile-jest-wart-lekki-cyfrowy-blizniak-dla-sredniego-zakladu'
description: 'Duzi producenci wydają na cyfrowe bliźniaki setki milionów euro, a w Polsce korzysta z nich 7% firm przemysłowych. Pokazujemy rozwiązanie pośrednie: model 3D hali, na którym MES pokazuje stany maszyn, OEE, zużycie energii i podpowiedzi. Co to daje kierownikowi i zarządowi, ile kosztuje, gdzie są granice i od czego zacząć.'
coverImage: '/images/post-hala-3d/cover-hala-3d-pl-v3.png'
lang: 'pl'
tags: [{"value":"digitalTwin","label":"Digital Twin"},{"value":"smartFactory","label":"Smart Factory"},{"value":"mesSystem","label":"MES System"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-11-30T08:00:00.000Z'
---

Poniedziałek, 6:10. Kierownik zakładu otwiera Monitoring: czternaście kafelków, trzy żółte, jeden czerwony. Wie, że wycinarka plazmowa stoi. Nie wie, czy przez nią stoi też śrutownica, która dostaje od niej blachy, ani czy piec do hartowania nadal grzeje pusty. Żeby to sprawdzić, przechodzi przez trzy ekrany albo przez halę.

Hala 3D w OmniMES pokazuje to w jednym widoku. To trójwymiarowy model hali, w którym każda maszyna ma sygnalizator, obrys na posadzce i tabliczkę w kolorze swojego stanu. Nad maszynami są plakietki z OEE od północy, a nad modelem ranking największych odbiorców energii. Dane pochodzą z tego samego [systemu MES](/pl/system-mes), który zakład już ma. Nie ma osobnego systemu do utrzymania.

W tym tekście piszemy, czym taki widok różni się od pełnego cyfrowego bliźniaka, co daje kierownikowi i zarządowi, ile kosztuje i gdzie są jego granice.

<video controls width="100%" preload="metadata" poster="/images/omnimes-hologram-live.jpg">
  <source src="/videos/omnimes-hologram-live.mp4" type="video/mp4" />
  Twoja przeglądarka nie obsługuje odtwarzania wideo HTML5.
</video>

## Pełny cyfrowy bliźniak: dla tych, którzy budują nowe hale

O cyfrowych bliźniakach najczęściej słychać przy dużych wdrożeniach. BMW zaplanowało zakład w Debreczynie w całości wirtualnie, ponad dwa lata przed startem produkcji, i od 2020 r. zeskanowało ponad 7 mln m² hal (BMW Group, 2023). Planiści BMW pracują dziś na bliźniakach ponad 30 zakładów. Wirtualne sprawdzenie kolizji trwa 3 dni zamiast prawie 4 tygodni, a koncern szacuje, że koszty planowania produkcji spadną nawet o 30% (BMW Group, 2025). Mercedes-Benz zbudował pełny model cyfrowy hali w Kecskemét. Inwestycję w zakładzie w Rastatt, opisaną na tej samej stronie, określa jako „niskie trzycyfrowe miliony euro” (Mercedes-Benz, 2023). PepsiCo z Siemensem podaje 20% wyższą przepustowość zakładu Gatorade po trzech miesiącach (Siemens, 2026).

Te liczby to w większości deklaracje i prognozy samych firm, a nie niezależne pomiary. Pokazują jednak, do czego służy pełny bliźniak: do projektowania i przebudowy hal, walidacji nowych modeli i planowania inwestycji. Wymaga skanów, modeli CAD w wysokiej szczegółowości, symulacji fizyki i zespołu, który to wszystko utrzymuje.

Rynek rośnie szybko. MarketsandMarkets szacuje go na 21,1 mld USD w 2025 r. i 149,8 mld USD w 2030 r. (MarketsandMarkets, 2025). Średnie zakłady są jednak daleko od tych wdrożeń. W badaniu ABB Trends 2026/2027 z cyfrowych bliźniaków korzysta 7% firm przemysłowych w Polsce, a główną barierą inwestycji jest budżet, wskazany przez 50% firm (ITwiz, 2026).

## Czego zakład potrzebuje na co dzień

Badanie Brightly i Siemensa z 2026 r. pokazuje, czego firmy oczekują od bliźniaka. Najczęściej, w 60% odpowiedzi, wskazywana korzyść to łatwiejsza wizualizacja i śledzenie wydajności zasobów. Mniej przestojów wskazało 34% firm. Jako barierę 44% firm podało spójność danych między systemami (Siemens, 2026).

To dobry opis potrzeb średniego zakładu. Kierownik zmiany nie projektuje nowej hali. Chce w kilka sekund wiedzieć, co stoi, od kiedy, czy to blokuje kolejne stanowiska i gdzie ucieka energia. Te dane zwykle już są w MES, tylko rozłożone na kilka ekranów.

Liczy się też czas. Raport Siemensa „True Cost of Downtime 2024” podaje, że duży zakład ma średnio 25 nieplanowanych przestojów i 27 godzin postoju miesięcznie. W 2019 r. było to 42 przestoje i 39 godzin. Największe firmy świata tracą na nieplanowanych przestojach około 11% przychodów (Siemens, 2024). Każda minuta między awarią a reakcją kosztuje.

## Lekki bliźniak: model hali plus dane z MES

Hala 3D nie symuluje fizyki i nie zastępuje projektowania hali w CAD. Robi jedną rzecz: pokazuje dane MES tam, gdzie stoi maszyna.

| | Pełny cyfrowy bliźniak | Hala 3D w MES |
|---|---|---|
| Główne zastosowanie | projekt i przebudowa hali, walidacja wyrobów | codzienne zarządzanie produkcją |
| Model | skan, CAD wysokiej szczegółowości | plik .glb albo bryły z asystentem AI |
| Dane | osobna integracja, często osobny model danych | te same stany, OEE i pomiary co Monitoring |
| Symulacja | fizyka, robotyka, logistyka | przepływ materiału: czasy cyklu i bufory |
| Kto utrzymuje | zespół inżynierów i dostawca | administrator MES |
| Koszt wejścia | od milionów euro w dużych koncernach | funkcja systemu, który zakład już ma |

![Hala 3D w OmniMES: model hali z plakietkami OEE dziś nad maszynami w kolorach progów, wskaźniki W pracy, Postoje, Awarie i OEE hali u góry](/images/post-hala-3d/hala-3d-oee-dzis-pl.webp)

### Co widać w jednym spojrzeniu

- **Wskaźniki hali.** Nad modelem: liczba sygnałów na żywo, maszyny w pracy, postoje, awarie i OEE całej hali za dziś, ważone czasem planowanym.
- **Stan każdej maszyny.** Sygnalizator, obrys na posadzce i tabliczka w kolorze stanu, według tych samych reguł co Monitoring i Planogram. Brak sygnałów oznacza osobny stan „Brak danych”. Maszyna bez danych nie jest pokazywana jako stojąca.
- **OEE dziś.** Plakietka nad maszyną: zielona od 85%, żółta od 60% do 85%, czerwona poniżej 60%. Liczona tak samo jak w module Czas pracy i OEE i odświeżana co 15 minut.
- **Karta maszyny.** Kliknięcie przybliża widok i otwiera kartę: pomiary, OEE z podziałem na dostępność, wydajność i jakość za dziś i wczoraj, liczba awarii i przestojów z 7 dni, MTBF i MTTR.
- **Rekomendacje.** Podpowiedzi z reguł na danych z ostatnich 7 dni: postój dłuższy niż zwykle, maszyna stoi, bo poprzednie stanowisko nie podaje materiału, pomiar poza typowym zakresem, pobór mocy w czasie postoju. Rekomendacje nie przewidują przyszłości, opisują to, co już się dzieje. Każdą da się sprawdzić w danych.

### Energia na modelu

Pasek nad modelem pokazuje największe zużycie mediów: energii elektrycznej, wody, gazu, sprężonego powietrza albo ciepła za ostatnie 24 godziny, 7 albo 30 dni. Widać łączne zużycie i trzech największych odbiorców z udziałem procentowym. Kliknięcie odbiorcy przybliża maszynę.

![Hala 3D: pasek Największe zużycie mediów z trzema największymi odbiorcami energii czynnej za 30 dni i karta pieca hartowniczego z pomiarami, OEE i rekomendacjami](/images/post-hala-3d/hala-3d-media-rekomendacje-pl.webp)

To ma znaczenie praktyczne i formalne. Norma ISO 50001 wymaga wskazania znaczących odbiorców energii (SEU) i ich ciągłego monitorowania, a także ustalenia, kto ma wpływ na ich zużycie (LBNL, 50001 Ready). Dyrektywa (UE) 2023/1791 wymaga od firm zużywających ponad 85 TJ rocznie certyfikowanego systemu zarządzania energią do 11 października 2027 r. (DNV). Ranking odbiorców na modelu hali nie zastąpi audytu energetycznego. Pokazuje jednak co dzień, czy lista SEU z audytu nadal zgadza się z tym, co dzieje się na hali. W badaniu ABB 68% firm przemysłowych w Polsce uznaje ceny energii za zagrożenie dla rentowności (ABB, 2026).

### Symulacja przepływu bez ryzyka dla produkcji

Ten sam model ma tryb symulacji. Pokazuje, jak materiał płynie przez linie: wydajność w sztukach na godzinę, liczbę gotowych wyrobów, produkcję w toku i wąskie gardło. Czas cyklu i pojemność buforów zmienia się przy stanowisku, a wynik widać od razu. Jeden przycisk przelicza całą zmianę.

![Hala 3D w trybie symulacji: wydajność, gotowe wyroby i wąskie gardło u góry, stanowiska z czasem cyklu, obciążeniem i kolejką po prawej](/images/omnimes-hologram-symulacja.jpg)

To nie zastępuje symulacji dyskretnej w specjalistycznym oprogramowaniu. Wystarcza jednak na pytania z codziennych narad: co da drugi bufor przed malarnią, czy skrócenie cyklu na pile cokolwiek zmieni, jeśli wąskim gardłem jest pakowanie.

## Skąd się bierze model hali

Największa obawa przy takich projektach dotyczy modelu: kto go zrobi i ile to potrwa. W OmniMES są dwie drogi.

![Od pliku do hali na żywo w trzech krokach: model z pliku .glb albo od asystenta AI, podpięcie części modelu do maszyn w strukturze OmniMES, widok na żywo ze stanem, OEE, pomiarami i zużyciem mediów](/images/post-hala-3d/hala-3d-kroki-pl-v3.png)

**Plik .glb.** Halę importuje się z pliku glTF 2.0 (do 48 MB) wyeksportowanego z programu CAD, z Blendera albo otrzymanego od producenta maszyn. glTF 2.0 to otwarta norma ISO/IEC 12113:2022, bez opłat licencyjnych, zaprojektowana do szybkiego przesyłania i wczytywania scen 3D (Khronos Group, 2022). Khronos i Alliance for OpenUSD uzgodniły podział ról: OpenUSD do tworzenia scen, glTF do ich dostarczania, także w przeglądarce (Linux Foundation, 2023). Model można też wyeksportować z powrotem do .glb, np. do poprawek w Blenderze.

**Asystent AI.** Gdy zakład nie ma modelu, asystent AI połączony z OmniMES przez MCP składa halę z gotowych brył maszyn i wyposażenia według struktury zakładu.

W obu przypadkach trzeba połączyć części modelu z maszynami w strukturze OmniMES: kliknięciem w model, automatycznie po nazwie albo przez asystenta. Każda zmiana zapisuje wersję modelu, do której można wrócić. Model nie musi być idealny. Ważne, żeby każda maszyna miała w nim swoją część.

## Przykład: ile może być warta szybsza informacja

Poniżej nasz przykład obliczeniowy, a nie wynik wdrożenia. Liczby trzeba podstawić z własnego zakładu.

- Zakład ma 20 nieplanowanych postojów miesięcznie, czyli mniej niż średnia 25 dla dużego zakładu z raportu Siemensa.
- Dzięki widokowi całej hali na monitorze w biurze mistrzów reakcja zaczyna się średnio 5 minut wcześniej.
- Godzina postoju linii kosztuje zakład 4000 zł: utracona marża, nadgodziny i kary za opóźnienia.

20 postojów × 5 minut = 100 minut miesięcznie, czyli około 6 700 zł miesięcznie i 80 tys. zł rocznie. Do tego dochodzi energia. Jeśli ranking odbiorców pokaże piec, który przez weekend utrzymuje temperaturę bez produkcji, sama zmiana procedury wyłączania często daje więcej niż szybsza reakcja na awarie.

Ta kalkulacja jest celowo ostrożna. Nie zakłada, że zakład przestanie mieć awarie. Zakłada tylko, że wcześniej się o nich dowie i szybciej zobaczy ich skutki dla kolejnych stanowisk.

## Bariery i ograniczenia

- **Jakość danych decyduje o wszystkim.** Model 3D pokaże tylko to, co MES dostaje z maszyn. Maszyna bez sygnału stanu nie będzie miała OEE ani rekomendacji. Bez norm wydajności OEE będzie niewiarygodne. Najpierw porządek w danych, potem wizualizacja.
- **Model trzeba utrzymywać.** Przestawienie maszyny albo nowa linia wymaga poprawki modelu. Zwykle to krótka poprawka, a nie projekt, ale ktoś musi o niej pamiętać.
- **Rekomendacje to reguły, nie predykcja.** Opisują bieżące i niedawne zdarzenia. Przewidywanie awarii z wyprzedzeniem wymaga modeli uczonych na miesiącach historii z opisanymi przyczynami.
- **Symulacja jest uproszczona.** Liczy czasy cykli, bufory i przepływ. Nie modeluje fizyki, ergonomii ani ruchu wózków jak specjalistyczne narzędzia do symulacji.
- **Pełny bliźniak ma swoje miejsce.** Przy projektowaniu nowej hali albo przebudowie linii za kilkadziesiąt milionów lekki model nie wystarczy. Może być dobrym pierwszym krokiem i sprawdzianem jakości danych.
- **Widok musi być tam, gdzie zapadają decyzje.** Hala 3D na komputerze kierownika, którego nie ma na hali, nic nie zmieni. Działa na monitorze w biurze mistrzów albo na ekranie przy linii, w trybie pełnoekranowym.

## Od czego zacząć

1. **Sprawdźcie sygnały stanu.** Każda maszyna, która ma się pojawić na modelu, musi wysyłać sygnał pracy i postoju. W OmniMES widać to na Monitoringu.
2. **Wybierzcie jedną halę.** Najlepiej tę z największą liczbą przestojów albo z największym zużyciem energii.
3. **Nie czekajcie na idealny model.** Wystarczy plik .glb, jeśli jest, albo bryły od asystenta AI. Szczegóły architektoniczne nie są potrzebne.
4. **Oznaczcie pomiary zużycia mediów.** Bez tego nie będzie rankingu odbiorców energii.
5. **Postawcie ekran w hali.** Po miesiącu porównajcie czas reakcji na awarie i zużycie energii poza produkcją z miesiącem sprzed wdrożenia.

Jak zbudować model, pokazuje film szkoleniowy [A12 · Hala 3D: jak powstaje model zakładu](https://www.youtube.com/watch?v=H7urL2GmkcU). Codzienną pracę z Halą 3D pokazuje [B2 · Planogram i Hala 3D: zakład w jednym spojrzeniu](https://www.youtube.com/watch?v=WTNAJM9G-GQ). Hala 3D jest częścią OmniMES, a zmiany w kolejnych wersjach są na [liście zmian](/pl/lista-zmian).

## Źródła

- BMW Group, *Virtual production under way in future plant Debrecen*, 21.03.2023 — https://newsroom.bmwgroup.com/global/bmw-group-at-nvidia-gtc-virtual-production-under-way-in-future-plant-debrecen
- BMW Group, *BMW Group scales Virtual Factory*, 11.06.2025 — https://newsroom.bmwgroup.com/global/bmw-group-scales-virtual-factory
- Mercedes-Benz Group, *Digital First* — https://group.mercedes-benz.com/company/production/production-network/digital-first.html
- Siemens, *PepsiCo reimagines supply chain performance through digital twins and AI*, 14.01.2026 — https://blogs.sw.siemens.com/digital-logistics/2026/01/14/pepsico-reimagines-supply-chain-performance-through-digital-twins-and-ai-with-siemens/
- MarketsandMarkets, *Digital Twin Market*, 2025 — https://www.marketsandmarkets.com/PressReleases/digital-twin.asp
- ITwiz, omówienie badania ABB Trends 2026/2027, 8.10.2026 — https://itwiz.pl/?p=75331
- ABB, *ABB Trends* (ulotka), 2026 — https://resources.news.e.abb.com/attachments/published/136188/pl-PL/7262D992786D/ABB_Trends_-_ulotka.pdf
- Siemens i Brightly, *Digital Transformation Report 2026* — https://www.assetmanagement.siemens.com/sites/default/files/file/2026-07/Digital-Transformation-Report-2026-Siemens.pdf
- Siemens, *The True Cost of Downtime 2024* — https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/TCOD-2024_original.pdf
- Khronos Group, *glTF 2.0 released as an ISO/IEC International Standard*, 4.08.2022 — https://www.khronos.org/news/press/khronos-gltf-2.0-released-as-an-iso-iec-international-Standard
- Linux Foundation, *Alliance for OpenUSD unveils roadmap for core USD specification*, 12.12.2023 — https://www.linuxfoundation.org/press/alliance-for-openusd-unveils-roadmap-for-core-usd-specification
- LBNL, *50001 Ready Navigator: Significant energy uses* — https://navigator.canada.lbl.gov/guidance/task/9
- DNV, *EU Directive 2023/1791 on energy efficiency and ISO 50001* — https://www.dnv.com/assurance/Management-Systems/eu-directive-2023-1791-energy-efficiency-iso-50001/
