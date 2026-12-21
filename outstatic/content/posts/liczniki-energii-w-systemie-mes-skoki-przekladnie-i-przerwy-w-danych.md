---
title: 'Liczniki energii w systemie MES: skoki, przekładnie i przerwy w danych. Skąd się biorą fałszywe kilowatogodziny'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'liczniki-energii-w-systemie-mes-skoki-przekladnie-i-przerwy-w-danych'
description: 'Przekładnik wpisany jako 400:5 zamiast 800:5 zaniża zużycie o połowę (TESCO, 2018), a przerwa w odczytach wraca jako jeden wielki skok. Pokazujemy, jak system MES powinien sprawdzać dane z liczników energii, zanim trafią do kosztów zleceń, EnPI i raportów, i od czego zacząć porządek.'
coverImage: '/images/post-liczniki-energii/cover-liczniki-energii-pl.png'
lang: 'pl'
tags: [{"value":"omniEnergy","label":"OmniEnergy"},{"value":"ems","label":"EMS"},{"value":"mesSystem","label":"MES System"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-12-21T08:00:00.000Z'
---

Bramka przy sprężarkowni traci łączność o 23:40 i odzyskuje ją o 5:50. Licznik energii przez cały ten czas liczy dalej, więc pierwszy odczyt po powrocie jest wyższy o zużycie z sześciu godzin. Jeśli program przypisze całą różnicę do godziny 5:00–6:00, raport pokaże noc bez zużycia i poranny szczyt mocy, którego nigdy nie było. Energetyk zacznie szukać przyczyny szczytu, a koszt nocnej zmiany spadnie do zera.

To nie jest awaria licznika. Licznik działał poprawnie, a błąd powstał w miejscu, w którym odczyty zamieniają się w kilowatogodziny przypisane do maszyny, zmiany i zlecenia. W tym tekście pokazujemy, jak [system MES](/pl/system-mes) powinien traktować dane z liczników energii, skąd biorą się fałszywe kilowatogodziny i od czego zacząć porządkowanie, zanim te liczby posłużą do decyzji inwestycyjnych.

## Dlaczego dane z liczników energii trafiają do systemu MES

System realizacji produkcji (MES, ang. manufacturing execution system) zbiera dane z maszyn w czasie rzeczywistym i wiąże je ze zleceniami, zmianami i operatorami. Kiedy dołączymy do niego liczniki energii, odpowiada na pytania, na które sama faktura od sprzedawcy nie odpowie: ile energii zużyło konkretne zlecenie, która linia ma najgorszy wskaźnik kWh na sztukę, ile kosztuje postój z włączonymi napędami. W anglojęzycznych ofertach to samo narzędzie występuje jako „MES system”. Szerszą całością jest [system zarządzania produkcją](/pl/system-mes#system-zarzadzania-produkcja), w którym ERP planuje zasoby i rozlicza koszty, APS układa harmonogram, a MES dostarcza fakty z hali. Dane z liczników przechodzą przez MES dalej, do kosztów w ERP i do wskaźników EnPI w systemie zarządzania energią.

Każda błędna kilowatogodzina ma więc cenę. Według Eurostatu odbiorcy inni niż gospodarstwa domowe, zużywający od 500 do 1999 MWh rocznie, płacili w Polsce w pierwszym półroczu 2026 r. średnio 0,2070 EUR/kWh bez VAT i podatków podlegających zwrotowi. Średnia w Unii wynosiła 0,1800 EUR/kWh. W tym samym okresie niepodlegające zwrotowi podatki i opłaty stanowiły w Polsce 39,0% ceny energii dla tej grupy odbiorców, najwięcej w UE (Eurostat, 2026).

![Ceny energii elektrycznej dla odbiorców innych niż gospodarstwa domowe, zużycie 500–1999 MWh rocznie, EUR/kWh bez VAT: Polska 0,1995 w I półroczu 2025, 0,1935 w II półroczu 2025 i 0,2070 w I półroczu 2026; średnia UE 0,1903, 0,1837 i 0,1800 (Eurostat)](/images/post-liczniki-energii/ceny-energii-przemysl-pl.png)

Przy takich cenach różnica kilkuset megawatogodzin między tym, co pokazuje system, a tym, co naprawdę zużył wydział, to dziesiątki tysięcy euro źle przypisanych kosztów.

## Energetyka sieciowa przerobiła to dawno: reguły VEE

Operatorzy sieci rozliczają klientów z odczytów liczników od dziesięcioleci i dawno spisali, jak sprawdzać dane, zanim trafią na fakturę. Taki zbiór reguł nazywa się VEE (ang. validation, editing and estimation, czyli sprawdzanie, edycja i szacowanie). Dobrym przykładem są reguły dla danych interwałowych przygotowane w Kalifornii dla firm obsługujących dane pomiarowe na rynku energii, publikowane przez California Public Utilities Commission (CPUC).

Reguły CPUC dzielą dane na cztery kategorie: surowe (nie przeszły sprawdzenia), poprawne (przeszły wszystkie kontrole), zweryfikowane (nie przeszły którejś kontroli, ale człowiek potwierdził, że oddają faktyczne zużycie) i szacowane (wyliczone według reguł, bo surowe dane nie były poprawne). Wymagane kontrole to m.in.:

- **kontrola czasu**: zegar licznika może odbiegać od wzorca najwyżej o 3 minuty, inaczej trzeba go skorygować;
- **kontrola sumy**: suma interwałów musi zgadzać się z przyrostem rejestru licznika w tym samym okresie, z tolerancją do dwóch mnożników licznika, gdzie mnożnik to iloczyn przekładni przekładnika prądowego i napięciowego;
- **kontrola skoku**: w każdej dobie porównuje się najwyższy i trzeci najwyższy szczyt; jeśli różnica przekracza 1,8-krotność trzeciego szczytu, interwał nie przechodzi kontroli;
- **kontrola przepełnienia impulsów i trybu testowego**: interwały z przepełnieniem trzeba oszacować, a licznik skierować do sprawdzenia.

Szacowanie też ma reguły. Lukę do dwóch godzin wypełnia się interpolacją liniową. Dłuższą lukę uzupełnia się średnią z podobnych dni (najlepiej trzech takich samych dni tygodnia), z danych nie starszych niż 90 dni. Interwałów już oszacowanych nie wolno używać do kolejnych szacunków. Przy każdym oszacowanym interwale zapisuje się, którą metodą go wyliczono (CPUC, *CA Interval VEE Rules*).

Najważniejsza lekcja z tych reguł nie dotyczy konkretnych progów, tylko zasady: żadna wartość nie zmienia się po cichu. Każdy odczyt ma stan, a każda poprawka zostawia ślad.

## Cztery źródła fałszywych kilowatogodzin w systemie MES

### 1. Przekładnia w złym miejscu albo wcale

Licznik półpośredni mierzy prąd przez przekładnik, więc jego odczyt trzeba pomnożyć przez przekładnię. Materiał szkoleniowy firmy TESCO dla Mississippi Electric Meter School (2018) podaje proste przykłady: przekładnik dwuzakresowy wpisany w systemie rozliczeniowym jako 400:5 zamiast 800:5 daje rachunek o połowę niższy od faktycznego, a odwrotna pomyłka daje rachunek podwójny. Jeden z trzech przekładników podłączony odwrotnie zaniża rachunek do jednej trzeciej, a przerwany przewód do jednego przekładnika daje dwie trzecie faktycznego zużycia (TESCO, 2018).

W zakładzie dochodzi trzecia możliwość: przekładnię ustawiono w liczniku, w bramce i jeszcze raz w systemie, więc mnoży się dwa razy. Albo nie ustawiono jej nigdzie, bo każdy myślał, że zrobił to ktoś inny. Przekładnia musi mieć jedno miejsce w konfiguracji sygnału i być stosowana tak samo na każdym ekranie i w każdym raporcie.

### 2. Przerwa w odczytach wraca jako skok

Licznik energii jest licznikiem narastającym. Po przerwie w transmisji pierwszy nowy odczyt zawiera całe zużycie z czasu przerwy. Jeśli system liczy zużycie jako różnicę kolejnych odczytów i przypisuje ją do interwału, w którym przyszedł nowy odczyt, dostajemy dokładnie scenariusz ze sprężarkowni: zero w nocy i fałszywy szczyt rano. Różnica jest prawdziwa, ale jej rozkład w czasie nie jest znany. System może ją rozdzielić na okres przerwy i oznaczyć jako szacunek albo zostawić do decyzji człowieka. Nie może udawać, że to zużycie z jednej godziny.

### 3. Skok, który nie jest zużyciem

Wymiana licznika, zerowanie rejestru, przepełnienie, tryb testowy albo błąd transmisji dają przyrost, który nie ma nic wspólnego z pracą maszyny. W regułach VEE wyłapuje je kontrola skoku. W zakładzie podobną rolę pełni próg wynikający z historii samego licznika: przyrost ponad próg nie wchodzi do zużycia, tylko czeka na przegląd. Bez takiej kontroli jeden błędny odczyt potrafi podnieść miesięczne zużycie wydziału o rząd wielkości i zepsuć linię bazową na rok.

### 4. Ostatnia wartość przedłużana bez końca

Specyfikacja Sparkplug B (Eclipse Foundation, wersja 3.0 z 2022 r.) opisuje, co ma się stać, gdy węzeł brzegowy, np. bramka zbierająca dane z liczników, traci połączenie. Węzeł zostawia u brokera MQTT komunikat NDEATH (tzw. Will Message), który broker publikuje po wykryciu zerwanego połączenia. Aplikacja odbierająca dane ma wtedy oznaczyć wszystkie wartości z tego węzła jako nieaktualne (STALE). Czas zdarzenia NDEATH bierze się z chwili odbioru, bo broker może je wysłać z opóźnieniem. Specyfikacja przewiduje też dane dosyłane później z bufora bramki: mają flagę `is_historical` i nie powinny być traktowane jako wartość bieżąca (Eclipse Sparkplug 3.0).

W praktyce nie każdy nadawca zachowuje się zgodnie ze specyfikacją. Mostek albo bramka bez połączenia może zniknąć bez NDEATH. Jeśli system tego nie wykryje sam, ostatni stan maszyny i ostatnia moc trwają w raportach bez końca. Dane dosłane z bufora muszą z kolei trafić na swoje miejsce w czasie, a nie do chwili, w której przyszły.

### Przykład: ile kosztuje jedna zła przekładnia

Przykład obliczeniowy, nie dane z konkretnego zakładu. Sprężarkownia zużywa naprawdę 400 MWh rocznie. Jej licznik ma przekładnik 800:5, a w systemie wpisano 400:5, więc raporty pokazują 200 MWh. Przy cenie 0,2070 EUR/kWh (średnia dla Polski z Eurostatu za I półrocze 2026 r.) 200 MWh to 41 400 EUR rocznie kosztu, którego system nie przypisze do sprężonego powietrza. Wskaźnik kWh na metr sześcienny wygląda o połowę lepiej, niż jest, a projekt odzysku ciepła ze sprężarek przegrywa w porównaniu z innymi inwestycjami, bo jego potencjał oszczędności wydaje się dwa razy mniejszy.

## Jak system MES powinien liczyć energię z liczników

Z reguł VEE i specyfikacji Sparkplug wynika kilka zasad, które da się sprawdzić w każdym systemie, także w tym, którego używasz dziś:

1. **Znaczenie sygnału tylko z jawnej konfiguracji.** To, czy sygnał jest licznikiem narastającym, czy mocą chwilową, w jakiej jest jednostce i jaką ma przekładnię, ustawia człowiek. System nie zgaduje tego z nazwy sygnału ani z wyglądu wykresu.
2. **Brak odczytu to brak danych, nie 0 kWh.** Zero oznacza, że maszyna nie pobierała energii. Brak danych oznacza, że nie wiemy. Raport musi te stany rozróżniać.
3. **Skok i para odczytów po przerwie mają stan „do przeglądu”.** Nie wchodzą po cichu do zużycia ani do produkcji.
4. **Zużycie z przerwy jest rozdzielane na okresy i oznaczone.** Suma się zgadza, a czytelnik raportu wie, która część jest szacunkiem.
5. **Dane dosłane z bufora trafiają na swoje miejsce w czasie.** Przerwę w danych system rozpoznaje sam, także bez komunikatu NDEATH.
6. **Korekta licznika zostawia ślad.** Zapisane wcześniej raporty i migawki wskaźników, których dotyczy korekta, można przeliczyć, a te o nieznanej aktualności są oznaczone.

W OmniMES te zasady weszły do wydanych wersji 5.5 i 5.6, opisanych na [liście zmian](/pl/lista-zmian). Skok licznika ponad próg, para odczytów po przerwie i praca po długim postoju mają stan „do przeglądu”. Przekładnia jest brana z sygnału na wszystkich ekranach, zużycie z przerwy między odczytami jest rozdzielane na okresy, a brak odczytu jest pokazywany jako brak danych. Próbki dosłane z bufora bramki trafiają na swoje miejsce w czasie, a przerwa w danych jest rozpoznawana także wtedy, gdy nadawca zniknął bez NDEATH. W wersji 5.6 przycisk „Przelicz ponownie” pojawia się przy znaczniku korekty licznika, a migawka zapisana bez informacji o regułach liczenia ma stan „Aktualność nieznana”.

## Kto mierzy energię na wydziałach i czego się nauczył

Problem z danymi nie zaczyna się od oprogramowania. Mannington Mills, producent wykładzin i podłóg, zainstalował w 1995 r. w zakładzie w Salem (New Jersey) 40 mierników Schneider Electric POWERLOGIC Series 2000 Circuit Monitor. System służył tylko do podziału kosztów w budżecie i należał do działu księgowości. Nikt nie monitorował podliczników ani nie aktualizował oprogramowania, więc liczniki przestały być sprawne. Przegląd w 2008 r. wykazał niesprawne elementy sterujące w czterech podlicznikach. Zakład wprowadził regularne ręczne odczyty kontrolne, cotygodniowe raporty z serwera do wyłapywania usterek, plan konserwacji zapobiegawczej i roczne wsparcie dystrybutora. Nowe liczniki z serii 3000 miały kosztować ok. 1000 USD za sztukę (U.S. DOE, Energy Matters, 2010).

Badacze Prakash Rao, Michael R. Muller i Garan Gunn ujęli to w artykule z 2017 r. w *CIRP Journal of Manufacturing Science and Technology*: przy rosnącej liczbie podliczników samo zbieranie danych nie jest wyzwaniem, wyzwaniem jest zbieranie danych, z których wynikają konkretne działania. Autorzy proponują ocenę opomiarowania z tymczasowymi podlicznikami przed instalacją stałych, żeby nie zbierać zbędnych danych (Rao i in., 2017).

Energetyka sieciowa zbudowała reguły VEE, bo od odczytów zależą rozliczenia. Zakład przemysłowy ma ten sam interes, tylko rozlicza się wewnętrznie: między wydziałami, zleceniami i projektami oszczędności.

## Bariery i ograniczenia

- **Szacunek pozostaje szacunkiem.** Rozdzielenie zużycia z przerwy na godziny daje poprawną sumę, ale profil w czasie przerwy jest przybliżeniem. Do rozliczeń ze sprzedawcą energii liczy się licznik rozliczeniowy, nie podlicznik w systemie MES.
- **Progi dają fałszywe alarmy.** Rozruch po długim postoju albo nowa maszyna na wydziale wyglądają jak skok. Ktoś musi przeglądać oznaczone odczyty, a to zajmuje czas, którego w dziale utrzymania ruchu zwykle brakuje.
- **Dokumentacja przekładni rozjeżdża się z rzeczywistością.** Po modernizacji rozdzielni przekładniki bywają wymieniane bez aktualizacji konfiguracji. Materiał TESCO zaleca sprawdzanie na obiekcie m.in. mnożnika i numeru seryjnego licznika, bo błędy w tych danych wpływają na zmierzone wartości (TESCO, 2018). Żaden system nie zastąpi takiej kontroli.
- **Starsze liczniki nie mają znaczników czasu.** Przy odpytywaniu po Modbusie czas odczytu nadaje bramka. Jeśli jej zegar odbiega od wzorca, przesuwa się cały profil.
- **Przeliczenie wstecz zmienia raporty już wysłane.** Poprawna liczba w marcu oznacza inną liczbę w raporcie, który zarząd dostał w lutym. Trzeba to pokazać wprost, a nie podmieniać po cichu.

## Od czego zacząć

1. **Spis liczników.** Dla każdego licznika: rodzaj sygnału (licznik czy moc), jednostka, przekładnia i miejsce, w którym jest stosowana (licznik, bramka czy system).
2. **Kontrola sumy.** Porównaj sumę podliczników z licznikiem głównym w tym samym okresie. Duża i stała różnica często wskazuje na przekładnię, nieopomiarowany odbiór albo licznik policzony dwa razy.
3. **Przegląd przerw i skoków za ostatni miesiąc.** Ile było przerw w danych, jak długich i jak system policzył zużycie po każdej z nich.
4. **Zasada korekt.** Ustal, kto zatwierdza korektę licznika i gdzie zostaje ślad po zmianie.
5. **Dopiero potem koszty i EnPI.** Energia na zlecenie i wskaźniki efektywności mają sens dopiero na danych, które przeszły te kroki.

Jeśli chcesz zobaczyć, jak OmniMES oznacza przerwy, skoki i korekty liczników na danych demonstracyjnych, umów bezpłatną prezentację.

## Źródła

- Eurostat, *Electricity price statistics* (dane z października 2026, I półrocze 2026) — https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Electricity_price_statistics
- Eurostat, arkusz danych do artykułu (tabela 1 i rysunek 6) — https://ec.europa.eu/eurostat/statistics-explained/images/e/ef/Statistic_Explained_figures_for_Elec_2026_S1_V_1.xlsx
- California Public Utilities Commission, *CA Interval VEE Rules* — https://files.cpuc.ca.gov/wkgrp/wk-group/dai/pswg3/intervalvee.doc
- California Public Utilities Commission, *Appendix C-VEE: Validation, Editing and Estimation (VEE) Technical Methods* — https://files.cpuc.ca.gov/wkgrp/wk-group/dai/pswg/APDXCVEE.DOC
- T. Lawton, TESCO – The Eastern Specialty Company, *Transformer Rated Metering*, Mississippi Electric Meter School, 10.10.2018 — https://www.slideshare.net/tescometering/transformer-rated-metering
- Eclipse Foundation, *Sparkplug 3.0.0 Specification* — https://sparkplug.eclipse.org/specification/version/3.0/documents/sparkplug-specification-3.0.0.pdf (źródło tekstu: https://github.com/eclipse-sparkplug/sparkplug)
- U.S. Department of Energy, Industrial Technologies Program, *Mannington Mills tackles sub-metering system issues*, Energy Matters, zima 2010 (przedruk Reliable Plant) — https://reliableplant.com/Articles/Print/28146?id=28146
- P. Rao, M. R. Muller, G. Gunn, *Conducting a metering assessment to identify submetering needs at a manufacturing facility*, CIRP Journal of Manufacturing Science and Technology 18 (2017) — https://eta-publications.lbl.gov/publications/conducting-metering-assessment
- OmniMES, *Lista zmian* (wersje 5.5 i 5.6) — https://www.omnimes.com/pl/lista-zmian
