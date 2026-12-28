---
title: 'Integracja ERP z systemem MES: jednostki, przyrosty i terminy. Gdzie giną sztuki między planem a halą'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'integracja-erp-z-systemem-mes-jednostki-przyrosty-i-terminy'
description: 'ERP ma 41,3% firm produkcyjnych w Polsce, a w całej UE 57,6% (Eurostat, 2025). Sam ERP nie wie jednak, co dzieje się na hali. Pokazujemy, jak połączyć go z systemem MES, żeby zgadzały się jednostki, ilości i terminy zleceń, i od czego zacząć.'
coverImage: '/images/post-integracja-erp-mes/cover-integracja-erp-mes-pl.png'
lang: 'pl'
tags: [{"value":"mesSystem","label":"MES System"},{"value":"productionEfficiency","label":"Production efficiency"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-12-28T08:00:00.000Z'
---

Planista zwalnia w ERP zlecenie na 500 opakowań. Program na hali odczytuje samą liczbę, bez jednostki, i pokazuje operatorowi 500 sztuk. Linia kończy pracę przed południem, zlecenie dostaje status „zakończone”, a magazyn wyrobów gotowych czeka na 5500 sztuk, których nikt nie wyprodukował. W opakowaniu jest 12 sztuk, więc zlecenie opiewało na 6000.

Żaden z dwóch systemów się tu nie zepsuł. Błąd powstał na styku, w umowie o tym, co znaczy przesłana liczba. W tym tekście pokazujemy, jak połączyć ERP z halą przez [system MES](/pl/system-mes), gdzie najczęściej rozjeżdżają się ilości i terminy oraz jak sprawdzić integrację, zanim zacznie księgować produkcję.

## Co robi ERP, a co system MES

ERP planuje zasoby, prowadzi zamówienia i rozlicza koszty. System realizacji produkcji (MES, ang. manufacturing execution system) prowadzi zlecenie przez maszyny i zmiany oraz zapisuje, co się naprawdę wydarzyło: ile powstało sztuk dobrych i braków, ile trwała praca i ile postoje. W anglojęzycznych ofertach to samo narzędzie występuje jako „MES system”. Oba programy razem z harmonogramowaniem (APS) tworzą [system zarządzania produkcją](/pl/system-mes#system-zarzadzania-produkcja), w którym każdy element odpowiada za inny fragment prawdy o zleceniu.

Podział ról opisuje norma ISA-95, znana też jako IEC 62264. MES pracuje na poziomie 3, a ERP na poziomie 4. OPC Foundation w opisie tej normy zwraca uwagę na różnicę, o której łatwo zapomnieć: oba poziomy inaczej rozumieją „czas rzeczywisty”. Na poziomie 3 to informacja dostępna kilka sekund po zdarzeniu na hali. Na poziomie 4 wystarczy informacja raz dziennie albo w ciągu kilku godzin od końca zmiany (OPC Foundation, OPC 10030).

Integracja musi więc pogodzić dwa rytmy pracy. Nie polega na przesyłaniu do ERP każdego impulsu z maszyny, tylko na uzgodnieniu, które fakty z hali stają się zapisem księgowym i kiedy.

## Ile firm produkcyjnych ma ERP

Według Eurostatu w 2025 r. z oprogramowania ERP korzystało 41,3% firm z przetwórstwa przemysłowego w Polsce, a w całej Unii 57,6%. Dane dotyczą firm, w których pracuje co najmniej 10 osób. Różnica jest największa w metalach i wyrobach z metalu: 37,8% wobec 59,6%.

![Odsetek firm z co najmniej 10 pracującymi, które używają ERP, 2025 r.: przetwórstwo ogółem Polska 41,3%, UE 57,6%; żywność, napoje i tytoń 37,2% i 45,1%; guma, tworzywa i minerały niemetaliczne 46,9% i 62,6%; metale i wyroby 37,8% i 59,6%; maszyny i urządzenia 56,9% i 74,0%; pojazdy i transport 53,2% i 68,3% (Eurostat)](/images/post-integracja-erp-mes/erp-w-przemysle-2025-pl.png)

Wielkość firmy zmienia ten obraz całkowicie. Wśród dużych firm w Polsce (co najmniej 250 osób, wszystkie badane branże) ERP ma 94,1%, więcej niż średnio w UE (88,7%). Wśród małych, od 10 do 49 osób, tylko 31,9% (Eurostat, 2025).

Wynikają z tego dwa różne zadania. Duży zakład ma już ERP i musi połączyć go z halą. Mała firma często zaczyna od arkusza albo prostego programu handlowego i potrzebuje integracji, która przyjmie zwykły plik.

## Cztery miejsca, w których giną sztuki

### 1. Jednostka, której nikt nie przesłał

ERP liczy w opakowaniach, paletach albo tonach. Maszyna liczy w cyklach i sztukach. Przelicznik musi istnieć i musi być zapisany w jednym miejscu.

Standardowy format wymiany nie rozwiązuje tego za nas. B2MML, czyli zapis normy ISA-95 w XML utrzymywany przez MESA International, ma typ `QuantityValueType` z liczbą i jednostką miary. W schemacie pole `UnitOfMeasure` ma jednak `minOccurs="0"`, a więc jest nieobowiązkowe. Komunikat z ilością bez jednostki przejdzie walidację i będzie formalnie poprawny (MESA International, schemat B2MML-Common).

Kłopot dotyczy też systemów od jednego dostawcy. SAP opisuje w bazie wiedzy przypadek, w którym jednostka miary nie przelicza się przy przekazaniu zlecenia planowanego do SAP Manufacturing Execution, a system zgłasza niezgodną ilość składnika po obu stronach (SAP, nota 3618252). To i tak dobry wariant, bo błąd widać. Gorszy jest ten, w którym nieznana jednostka po cichu dostaje przelicznik 1.

Najbardziej pouczający przykład pochodzi spoza fabryk. Sondę Mars Climate Orbiter utracono we wrześniu 1999 r., bo jeden program podawał impuls silników w funtosekundach, a drugi oczekiwał niutonosekund. Wpływ silników na trajektorię był przez to zaniżony 4,45 raza. Specyfikacja interfejsu określała właściwą jednostkę, ale jej nie dotrzymano, a kontrole w projekcie tego nie wychwyciły (NASA, 1999).

### 2. Suma wzięta za przyrost

Linia melduje trzy razy w ciągu zmiany: 400, 900 i 1500 sztuk. To stan narastający, więc powstało 1500 sztuk. Jeśli ERP potraktuje każdy meldunek jako nowe przyjęcie, zaksięguje 400 + 900 + 1500, czyli 2800. Odwrotna pomyłka daje wynik zaniżony: przy przyrostach 400, 500 i 600 odczytanych jako stan w ERP zostanie tylko 600.

Oba sposoby meldowania są poprawne, dopóki nadawca i odbiorca rozumieją je tak samo. Meldunek powinien więc mówić wprost, co zawiera, a najlepiej podawać obie liczby: stan i przyrost. Wtedy ERP księguje przyrost, a stanem sprawdza, czy niczego nie zgubił.

Osobna decyzja dotyczy etapów. Detal, który przechodzi cięcie, spawanie i malowanie, nie może trafić na magazyn wyrobów gotowych trzy razy. Przyrost wyrobu powinien powstawać tylko na ostatnim etapie marszruty.

### 3. Ten sam meldunek dwa razy

Sieć w zakładzie bywa zawodna. System wysyła meldunek, ERP go księguje, ale potwierdzenie nie wraca. Nadawca próbuje ponownie i ta sama partia trafia do magazynu drugi raz.

To znana własność komunikacji między systemami, a nie rzadka awaria. Specyfikacja MQTT 5.0 opisuje tryb „co najmniej raz” wprost: wiadomość na pewno dotrze, ale mogą wystąpić duplikaty (OASIS, 2019). Gregor Hohpe i Bobby Woolf nazwali rozwiązanie „idempotentnym odbiorcą”: ten sam komunikat ma dać ten sam skutek, niezależnie od tego, czy przyjdzie raz, czy kilka razy. Najprostszy sposób to rozpoznawanie powtórzeń, na przykład po stałym identyfikatorze (Enterprise Integration Patterns).

### 4. Godzina, która zależy od strefy

MES pyta ERP co kilka minut: „pokaż zlecenia zmienione od ostatniego pobrania”. Jeśli jeden system zapisuje czas lokalny, a drugi UTC, zapytanie wybiega zimą o godzinę w przyszłość, a latem o dwie. Przy pobieraniu częstszym niż co godzinę nie przychodzi wtedy żadna zmiana, a w dzienniku widać same poprawne, puste odpowiedzi.

Podobnie działa granica sekundy. Dwie zmiany zapisane w tej samej sekundzie łatwo potraktować jak jedną. Taki błąd poprawiliśmy w OmniMES 5.6: zmiana prognozy zlecenia zapisana w tej samej sekundzie co meldunek o opóźnieniu nie jest już pomijana.

## Ile kosztuje błąd: przykład i dwa przypadki

Przykład obliczeniowy, nie dane z konkretnego zakładu. Zlecenie z ERP opiewa na 500 opakowań po 12 sztuk. MES przyjmuje je poprawnie, produkuje 6000 sztuk i melduje „6000” bez jednostki. ERP księguje 6000 opakowań, czyli 72 000 sztuk. Planowanie materiałowe widzi pełny magazyn i wstrzymuje następne zlecenie, dział sprzedaży obiecuje towar, którego nie ma, a różnica wychodzi przy inwentaryzacji.

Że zapisy w systemie odbiegają od półki, pokazało badanie Nicole DeHoratius i Anantha Ramana. Autorzy sprawdzili niemal 370 000 zapisów magazynowych z 37 sklepów jednej sieci i 65% z nich było niezgodnych ze stanem faktycznym (*Management Science*, 2008). To handel, a nie produkcja, więc samego odsetka nie wolno przenosić na fabrykę. Wniosek jest jednak ten sam: stan w systemie bez sprawdzania rozjeżdża się z rzeczywistością.

Drugi przypadek dotyczy samego ERP. Revlon uruchomił w lutym 2018 r. nowy system ERP w Stanach Zjednoczonych. W zakładzie w Oxford w Karolinie Północnej zakłóciło to produkcję i wysyłki. Spółka oszacowała, że nie zrealizowała dostaw o wartości ok. 64 mln USD sprzedaży netto, a dodatkowe koszty wyniosły 53,6 mln USD. Na koniec 2018 r. zakład pracował już na poziomie sprzed zmiany (Revlon, raport 10-K za 2018 r.). Raport nie obwinia integracji z halą, ale pokazuje, ile kosztuje przełączenie systemu, od którego zależą zlecenia i wysyłki.

## Kto to robi: średni zakład i rolety na wymiar

Dobry polski przykład opisał dr inż. Janusz Mleczko z Akademii Techniczno-Humanistycznej w Bielsku-Białej w czasopiśmie „Pomiary Automatyka Robotyka” (2/2011). Średniej wielkości producent rolet zewnętrznych wykonuje je na wymiar, w wielu konfiguracjach. Zamówienie wpływa przez portal dla odbiorców, a ERP tworzy strukturę i marszrutę wyrobu. MES przekazuje dane na linię.

Ciekawy jest powrót informacji. Maszyna może sama zgłosić wykonanie pancerza rolety, ale zgłoszenie potwierdza pracownik na ekranie dotykowym, żeby wychwycić niezgodności. Dopiero potem drukuje się etykieta z numerem pozycji zamówienia, a status w zamówieniu się zmienia. Autor zaznacza, że rozwiązanie działało w produkcji prototypowej, i nie podaje zmierzonych oszczędności.

Ten układ nadal ma sens: maszyna dostarcza liczbę, człowiek potwierdza jej znaczenie, a ERP dostaje fakt, a nie domysł.

## Jak system MES powinien rozmawiać z ERP

Z opisanych przypadków wynika siedem zasad, o które warto zapytać każdego dostawcę:

1. **Nieznana jednostka zatrzymuje pozycję.** System zgłasza błąd zamiast przyjąć przelicznik 1.
2. **Zlecenie pamięta przelicznik, z którym przyszło.** Zmiana w konfiguracji nie przelicza wstecz zleceń w toku.
3. **Meldunek podaje stan, przyrost i jednostkę ERP.**
4. **Każdy meldunek ma stały identyfikator.** Ponowienie nie tworzy drugiego dokumentu.
5. **Korekta to różnica, nie nadpisanie.** Zostaje po niej ślad: kto, kiedy, z jakiej wartości na jaką.
6. **Czas zmian porównuje się w jednej strefie**, z zapasem na zmiany zapisane tuż przed pobraniem.
7. **ERP dostaje też prognozę terminu.** Handlowiec dowiaduje się o opóźnieniu, zanim minie termin.

Tak działają integracje ERP w wydanych wersjach OmniMES, opisanych na [liście zmian](/pl/lista-zmian). Od wersji 5.5 meldunki niosą przyrost ilości z jednostką ERP, jednostki i przeliczniki są jawne zamiast zgadywanych, a pobieranie zleceń porównuje czas w UTC. Pozycja z jednostką spoza listy jest odrzucana i trafia do zestawienia jednostek bez przelicznika. Pobieranie cofa się o 10 minut przed ostatni udany odczyt, a pozycje, które przyszły drugi raz bez zmian, pomija. Korekta meldunku wysyła do ERP różnicę, a meldunek o opóźnieniu powstaje, gdy prognoza końca przekroczy plan o ustawiony próg, domyślnie 30 minut.

Zlecenia mogą przychodzić przez API, przez cykliczne pobieranie albo z pliku CSV, JSON lub XML. To ostatnie ma znaczenie dla mniejszych firm, których program nie udostępnia API. Szczegóły są w [dokumentacji integracji ERP](https://docs.omnimes.com/doc/integracje-erp-Yg031JBlxD).

## Bariery i ograniczenia

- **Integracja nie naprawi danych podstawowych.** Jeśli kartoteka ma stare normy czasu i nieaktualne struktury wyrobów, system szybciej prześle błędne liczby.
- **Każdy ERP jest trochę inny.** Zakłady mają własne pola, statusy i dodatki. Gotowy szablon mapowania skraca pracę, ale trzeba go sprawdzić na prawdziwych zleceniach. Dlatego nie podajemy tu „typowego” czasu wdrożenia.
- **Zapis w obie strony wymaga decyzji o właścicielu danych.** Gdy ilość w zwolnionym zleceniu mogą zmienić planista w ERP i mistrz na hali, ktoś musi mieć pierwszeństwo.
- **Automatyczne księgowanie przyspiesza też błędy.** Źle ustawiony licznik sztuk trafi do magazynu w kilka minut, a nie po zmianie. Na początku potrzebny jest człowiek, który przegląda meldunki przed zaksięgowaniem.
- **Połączenie zwiększa powierzchnię ataku.** Konto techniczne w ERP powinno mieć tylko potrzebne uprawnienia, a klucz dostępu da się wymienić bez zatrzymywania hali.
- **Nie każda firma potrzebuje pełnej integracji.** Przy kilku zleceniach tygodniowo import pliku raz dziennie może wystarczyć.

## Od czego zacząć

1. **Lista jednostek.** Wypisz jednostki używane w zleceniach z ostatnich 30 dni i dopisz przelicznik do sztuk. Te, przy których ludzie się spierają, wyjaśnij najpierw.
2. **Właściciel każdej danej.** Dla ilości, terminu, statusu i braków zapisz, który system ma rację, gdy się różnią.
3. **Jeden wyrób, jedna linia, jeden kierunek.** Najpierw zlecenia z ERP do MES. Meldunki przez pierwsze dni tylko porównuj z dotychczasowym raportem zmiany, bez księgowania.
4. **Test na złośliwych przypadkach.** Wyślij ten sam meldunek dwa razy, zlecenie w nieznanej jednostce, korektę w dół i zmianę zapisaną tuż przed pobraniem. Odłącz sieć w trakcie wysyłki.
5. **Uzgodnienie co tydzień.** Porównaj sumę sztuk dobrych w MES z przyjęciami w ERP dla zakończonych zleceń. Różnica ma wynosić zero albo mieć nazwaną przyczynę.
6. **Dopiero potem księgowanie automatyczne** i kolejne linie.

Punkt piąty jest najważniejszy, bo jako jedyny pokazuje, czy reszta działa. Jeśli różnica pojawia się co tydzień i nikt nie umie jej wyjaśnić, na rozszerzanie integracji jest za wcześnie.

Chcesz zobaczyć, jak zlecenie z ERP przechodzi przez halę i wraca jako meldunek z jednostką, przyrostem i prognozą terminu? Umów bezpłatną prezentację OmniMES na danych demonstracyjnych.

## Źródła

- Eurostat, *Integration of internal processes by NACE Rev. 2 activity* (zbiór isoc_eb_iipn2, wskaźnik E_ERP1, aktualizacja 10.12.2026) — https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_iipn2/default/table?lang=en
- Eurostat, *Integration of internal processes by size class of enterprise* (zbiór isoc_eb_iip) — https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_iip/default/table?lang=en
- Eurostat, *Larger enterprises used more e-business apps in 2025*, 20.05.2026 — https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260520-1
- OPC Foundation, *OPC 10030: ISA-95 Common Object Model*, rozdz. 4.2 — https://reference.opcfoundation.org/specs/OPC-10030/4.2
- MESA International, *B2MML-BatchML*, schemat B2MML-Common.xsd — https://github.com/MESAInternational/B2MML-BatchML
- SAP, nota 3618252, *UOM not converting when planned order transferred to MES* (publiczny podgląd) — https://userapps.support.sap.com/sap/support/knowledge/en/3618252
- NASA, *Mars Climate Orbiter Mishap Investigation Board Phase I Report*, 1999 — https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf
- OASIS, *MQTT Version 5.0* — https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html
- G. Hohpe, B. Woolf, *Enterprise Integration Patterns: Idempotent Receiver* — https://www.enterpriseintegrationpatterns.com/patterns/messaging/IdempotentReceiver.html
- N. DeHoratius, A. Raman, *Inventory Record Inaccuracy: An Empirical Analysis*, Management Science 54(4), 2008 — https://ideas.repec.org/a/inm/ormnsc/v54y2008i4p627-641.html
- Revlon, *Form 10-K* za 2018 r. — https://www.sec.gov/Archives/edgar/data/887921/000088792119000004/rev201810-k.htm
- J. Mleczko, *Sterowanie bezodpadową produkcją wyrobów konfigurowalnych – studium przypadku integracji ERP i MES*, Pomiary Automatyka Robotyka 2/2011 — https://par.pl/content/download/14074/170951/file/07.pdf
- OmniMES, *Lista zmian* (wersje 5.0, 5.5 i 5.6) — https://www.omnimes.com/pl/lista-zmian
- OmniMES, *Integracje ERP* (dokumentacja) — https://docs.omnimes.com/doc/integracje-erp-Yg031JBlxD
