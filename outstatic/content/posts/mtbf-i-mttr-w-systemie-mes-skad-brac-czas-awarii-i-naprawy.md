---
title: 'MTBF i MTTR w systemie MES: skąd brać czas awarii i naprawy, żeby utrzymanie ruchu planowało na faktach'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'mtbf-i-mttr-w-systemie-mes-skad-brac-czas-awarii-i-naprawy'
description: 'Duży zakład traci średnio 27 godzin miesięcznie na nieplanowane przestoje, a pojedynczy przestój trwa dziś dłużej niż w 2019 r. (Siemens, 2024). Pokazujemy, jak system MES liczy MTBF i MTTR z sygnału stanu maszyny i zgłoszeń utrzymania ruchu, w których miejscach te wskaźniki się rozjeżdżają i od czego zacząć porządkowanie danych.'
coverImage: '/images/post-mtbf-mttr/cover-mtbf-mttr-pl.png'
lang: 'pl'
tags: [{"value":"maintenance","label":"Maintenance"},{"value":"productionEfficiency","label":"Production efficiency"},{"value":"mesSystem","label":"MES System"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-12-14T08:00:00.000Z'
---

Awaria wtryskarki zaczyna się o 22:10. Technik usuwa ją przed północą, ale zlecenie zamyka rano, po odprawie. Jeśli program podstawi jako koniec awarii chwilę zamknięcia zlecenia, naprawa trwała w raporcie dziewięć godzin zamiast niespełna dwóch. Na koniec miesiąca kierownik utrzymania ruchu widzi rosnący MTTR i prosi o dodatkowy etat, choć zespół pracuje szybciej niż pół roku temu.

MTBF i MTTR to dwa najprostsze wskaźniki niezawodności. Właśnie dlatego łatwo je policzyć źle. W tym tekście pokazujemy, skąd [system MES](/pl/system-mes) powinien brać czas awarii i naprawy, gdzie wyniki się rozjeżdżają i jak uporządkować dane, zanim posłużą do planowania przeglądów i budżetu.

## Co mierzą MTBF i MTTR w systemie MES

**MTBF** (średni czas między awariami) mówi, jak długo maszyna pracuje, zanim znowu się zepsuje. IBM podaje wzór: łączny czas pracy podzielony przez liczbę awarii w tym czasie. W przykładzie z tej samej strony maszyna pracuje 8 godzin dziennie przez 5 dni w tygodniu, czyli 2080 godzin w roku, i ma 4 awarie, więc MTBF wynosi 520 godzin (IBM, MTBF). Wskaźnik dotyczy urządzeń naprawialnych. Dla elementów wymienianych po awarii stosuje się MTTF, średni czas do awarii.

**MTTR** (średni czas naprawy) to łączny czas napraw podzielony przez ich liczbę. Według IBM obejmuje okres od wystąpienia awarii do chwili, gdy urządzenie znów jest w pełni sprawne, razem z wykryciem usterki i diagnozą (IBM, MTTR). Ta sama strona zadaje pytanie, które w zakładzie wraca co miesiąc: czy zegar startuje, gdy technik zaczyna pracę, czy dopiero gdy zna przyczynę? IBM zaznacza, że wybór punktów początku i końca wpływa na dokładność wskaźnika.

Dwa wnioski praktyczne:

- MTBF zależy od czasu pracy maszyny, a nie od czasu kalendarzowego. Maszyna, która stała dwa tygodnie bez zleceń, nie „zarobiła” w tym czasie godzin bez awarii.
- MTTR zależy od tego, kto i kiedy wpisuje początek oraz koniec awarii. Jeśli robi to człowiek po fakcie, wskaźnik mierzy dyscyplinę zapisu, a nie szybkość naprawy.

System realizacji produkcji (MES) ma tu przewagę nad samym programem do obsługi utrzymania ruchu (CMMS). Widzi sygnał stanu maszyny, więc wie, kiedy przestała pracować i kiedy ruszyła. W anglojęzycznych ofertach i wyszukiwarkach to samo narzędzie występuje jako „MES system”. Niezależnie od nazwy chodzi o jedno: łączyć zapis technika z tym, co mówi maszyna.

## Przestojów jest mniej, ale każdy trwa dłużej

Siemens od 2019 r. pyta duże firmy przemysłowe o koszty nieplanowanych przestojów. Raport z 2024 r. opiera się na 181 wywiadach z pracownikami utrzymania ruchu, inżynierii i IT, przeprowadzonych od kwietnia 2019 r. do marca 2023 r. (Siemens, 2024). Najważniejsze liczby:

- 500 największych firm świata traci na nieplanowanych przestojach około 1,4 bln dolarów rocznie, czyli 11% przychodów;
- przeciętny duży zakład ma 25 nieplanowanych przestojów w miesiącu, wobec 42 w 2019 r.;
- traci na nich 27 godzin w miesiącu, wobec 39 w 2019 r.;
- w motoryzacji godzina przestoju kosztuje 2,3 mln dolarów;
- prawie połowa ankietowanych firm ma zespół utrzymania predykcyjnego, dwa razy więcej niż w 2019 r., a dziewięć na dziesięć zbiera jakieś dane o stanie maszyn.

![Nieplanowane przestoje w dużym zakładzie według Siemensa: 42 przestoje w miesiącu w 2019 r. i 25 w 2023 r., 39 i 27 godzin przestoju w miesiącu, średnio 0,93 i 1,08 godziny na jeden przestój (wyliczenie OmniMES)](/images/post-mtbf-mttr/przestoje-2019-2023-pl.png)

W tym samym raporcie jest zdanie łatwe do przeoczenia: przeciętny zakład potrzebuje więcej czasu, żeby znów ruszyć. Z danych raportu wychodzi to wprost. W 2019 r. na jeden przestój przypadało średnio 0,93 godziny (39 ÷ 42), a w ostatnim badaniu 1,08 godziny (27 ÷ 25). To nasze wyliczenie, a nie liczba podana przez Siemensa. Pokazuje jednak kierunek: częstość awarii spada, a czas naprawy rośnie. Zakład, który patrzy tylko na łączne godziny przestoju, tego nie zauważy. Zobaczy to dopiero, gdy osobno śledzi MTBF i MTTR.

## Ile prac utrzymania ruchu w ogóle trafia do systemu

Wskaźnik jest tak dobry jak zapisy, z których powstaje. Badania firmy Limble, dostawcy oprogramowania CMMS, pokazują, jak z tym jest w praktyce:

- w ankiecie z października 2026 r. (686 osób z utrzymania ruchu i produkcji w USA) 82% badanych miało system CMMS, ale tylko 39% twierdziło, że cały zespół używa go regularnie, a 71% pytało kolegę o informację, którą system już zawierał (Manufacturing Dive, 2026);
- kierownicy szacowali, że ich zespoły wykonują średnio 54% zaplanowanych przeglądów, a 47% z nich notowało ponad 10 godzin nieplanowanych przestojów w typowym miesiącu (tamże);
- we wcześniejszym badaniu ponad 200 organizacji tylko w 12% co najmniej 90% prac było konsekwentnie rejestrowanych. Firmy z dobrą dyscypliną zapisu miały 36% prac nieplanowanych, a firmy ze słabą 56% (Facilities Dive, 2026).

Badacze ABB, którzy przeanalizowali sześć przypadków z własnej firmy, piszą wprost, że dane w CMMS mają zwykle szereg problemów z jakością, które bez korekty zniekształcają wyniki analiz niezawodności (Gitzel i in., 2018). Jako jedno z głównych źródeł błędów wskazują awarie przypisane do miejsca w instalacji, a nie do konkretnego urządzenia, które w tym czasie bywa wymieniane albo przenoszone. Takie zapisy, razem z pracami, których nikt nie zarejestrował, trafiają potem do MTBF i MTTR.

## Pięć miejsc, w których MTBF i MTTR się rozjeżdżają

Poniższe błędy znamy z przeglądu liczenia we własnym systemie. Poprawki weszły do OmniMES w wersjach 5.4 i 5.5, opisanych na [liście zmian](/pl/lista-zmian). Podobne pułapki warto sprawdzić w każdym narzędziu, które liczy te wskaźniki.

### 1. Koniec awarii wpisywany jako „teraz”

Formularz zamknięcia zlecenia podpowiada bieżącą godzinę. Technik zamyka zlecenie rano, a MTTR rośnie o całą noc. Lepiej, gdy system podpowiada chwilę, od której maszyna znów pracuje według sygnału stanu, a człowiek ją zatwierdza.

### 2. Zgłoszenie otwarte, a maszyna już pracuje

Zgłoszenie bywa zamykane dopiero po uzupełnieniu części i opisu. Jeśli w tym czasie sygnał pokazuje produkcję, ten okres nie jest awarią. Wliczony do MTTR zawyża go, a do dostępności — zaniża.

### 3. Czas naprawy ucinany po cichu

Program, który dla bezpieczeństwa obcina długie przestoje do stałej wartości, na przykład 12 godzin, ukrywa najdroższe awarie. MTTR wygląda lepiej, a największe problemy znikają z raportu.

### 4. MTBF zakładu liczony tylko z maszyn, które miały awarię

Gdy łączny czas pracy obejmuje tylko maszyny z awariami, MTBF całego wydziału wychodzi za niski. Maszyny pracujące bez usterek też wnoszą godziny pracy. Ich pominięcie karze zakład za to, że część parku jest niezawodna.

### 5. Motogodziny bez sygnału stanu

Przegląd „co 500 motogodzin” wymaga licznika godzin pracy. Jeśli maszyna nie ma przypisanego sygnału stanu, a system liczy dla niej 0 godzin albo bierze czas z kalendarza, przegląd nie ruszy na czas albo ruszy za wcześnie. Taki brak powinien być widoczny jako brak danych, a nie jako zero.

Do tej listy dochodzi pułapka opisana szerzej we [wpisie o OEE](/pl/blog/oee-na-ktorym-mozna-podejmowac-decyzje-skad-biora-sie-zawyzone-wskazniki-i-jak-je-naprawic): system nie może zgadywać, który stan jest awarią, na podstawie koloru czy nazwy statusu. O kategorii stanu (praca, awaria, postój planowany) decyduje pole ustawione przez człowieka w konfiguracji.

### Przykład: o ile jeden zapis zmienia MTTR

Przykład obliczeniowy, nie dane z konkretnego zakładu. Maszyna ma w miesiącu trzy awarie. Według sygnału stanu naprawy trwały 1,5 godziny, 2 godziny i 0,5 godziny. MTTR wynosi więc 4 ÷ 3, czyli około 1,3 godziny. Jedno zlecenie zamknięte rano z końcem „teraz” zamienia 1,5 godziny w 9 godzin. MTTR rośnie do 11,5 ÷ 3, czyli około 3,8 godziny, prawie trzy razy więcej. Jeden zapis decyduje o wyniku całego miesiąca.

## Dwa źródła danych: zgłoszenie i sygnał maszyny

Sygnał stanu i zgłoszenie technika nie konkurują ze sobą. Każde odpowiada na inne pytanie:

| Pytanie | Lepsze źródło |
|---|---|
| Kiedy maszyna stanęła i kiedy ruszyła? | sygnał stanu maszyny |
| Czy to była awaria, czy postój planowany? | kategoria stanu z konfiguracji, potwierdzona w zgłoszeniu |
| Co się zepsuło i dlaczego? | zgłoszenie i zlecenie serwisowe |
| Jakie części zużyto i ile trwała praca technika? | zlecenie serwisowe |

W OmniMES moduł Utrzymanie ruchu (od wersji 5.0) łączy oba źródła. Operator zgłasza awarię z panelu operatora, ze zdjęciem i powiązaniem z przestojem. Technik prowadzi zlecenie: status, przydział, czas pracy, części z kartoteki z rozchodem z magazynu, przyczynę i wykonane działania. MTBF i MTTR można policzyć ze zgłoszeń albo z telemetrii, a przełącznik źródła jest w Analizie. Od wersji 5.4 okno zamknięcia zgłoszenia podpowiada chwilę „Maszyna sprawna od” według sygnału stanu, a czas, w którym sygnał pokazuje pracę, nie jest liczony jako awaria. Od wersji 5.5 motogodziny, MTBF i MTTR liczą się z sygnału stanu i zgłoszeń wszystkich maszyn, a koniec awarii nie podstawia się sam jako „teraz”.

Dane o awariach nie kończą się na dziale utrzymania ruchu. Czas przestoju trafia do OEE i harmonogramu, a zużyte części i godziny technika do kosztów w ERP. MES jest jedną z warstw szerszego [systemu zarządzania produkcją](/pl/system-mes#system-zarzadzania-produkcja), obok ERP i planowania (APS). Jeśli czas awarii w MES jest wpisany na oko, ten błąd przechodzi dalej do planu i do budżetu.

## Przeglądy według motogodzin zamiast kalendarza

Przewodnik po dobrych praktykach eksploatacji, przygotowany dla federalnego programu zarządzania energią Departamentu Energii USA (FEMP), wyróżnia trzy podejścia. Utrzymanie reaktywne naprawia po awarii. Utrzymanie zapobiegawcze wykonuje czynności według harmonogramu. Utrzymanie predykcyjne opiera decyzję na faktycznym stanie maszyny, a nie na stałym terminie (PNNL, FEMP).

Według przewodnika dobrze prowadzone przeglądy zapobiegawcze dają średnio 12–18% oszczędności wobec samego utrzymania reaktywnego. Program predykcyjny może dać kolejne 8–12% wobec samych przeglądów zapobiegawczych. Tabela wzorcowa z tego samego źródła podaje, że w typowym zakładzie prace reaktywne stanowią 40–60%, a w najlepszych poniżej 10% (PNNL, FEMP).

Między przeglądem kalendarzowym a predykcyjnym jest krok pośredni, dostępny w każdym zakładzie z sygnałem stanu: przegląd według motogodzin. Maszyna, która w danym miesiącu pracowała na jedną zmianę, nie potrzebuje serwisu tak samo często jak ta, która pracowała na trzy. Warunek jest jeden: licznik motogodzin musi pochodzić z sygnału, a nie z kalendarza.

## Bariery i ograniczenia

- **Nie każda maszyna ma sygnał stanu.** Starsze urządzenia trzeba doposażyć. Czasem wystarczy próg pomiaru analogowego, na przykład prądu silnika, ale ktoś musi go dobrać i sprawdzić na hali.
- **Sygnał mówi kiedy, a nie dlaczego.** Przyczyny awarii, zużytych części i wykonanych czynności maszyna nie poda. Bez zgłoszeń technika MTBF i MTTR nie wskażą, co poprawić.
- **Mała liczba awarii daje niestabilną średnią.** IBM zwraca uwagę, że przy bardzo częstych przeglądach awarii może być za mało, by rzetelnie policzyć MTBF. Dla maszyny z dwiema awariami w roku ważniejsza jest historia zdarzeń niż sama średnia.
- **Czujniki stanu technicznego kosztują.** Badacze ABB zauważają, że wymagania co do dokładności i niezawodności czujników do monitorowania stanu często podnoszą koszt, dlatego analiza danych o awariach wciąż ma sens (Gitzel i in., 2018).
- **Liczby o oszczędnościach trzeba czytać z dystansem.** Siemens szacuje, że utrzymanie predykcyjne obniża koszty utrzymania ruchu o 40%, ale opiera to na wdrożeniach własnego oprogramowania Senseye. Badania Limble prowadzi dostawca CMMS, a próbki dotyczą głównie firm z USA i dużych zakładów.
- **Uczciwszy MTTR na początku może wyglądać gorzej.** Gdy do statystyki trafiają długie awarie, które wcześniej były ucinane, średnia rośnie. Warto uprzedzić o tym zarząd przed zmianą.

## Od czego zacząć

1. **Porównajcie dziesięć ostatnich zleceń z sygnałem stanu.** Sprawdźcie, o ile koniec awarii w zleceniu różni się od chwili, gdy maszyna ruszyła. To pokaże skalę problemu w jeden dzień.
2. **Ustalcie definicję awarii.** Zapiszcie, które kategorie stanu liczą się jako awaria, a które jako postój planowany, i przypiszcie je w konfiguracji każdego sygnału.
3. **Sprawdźcie, czy każda maszyna ma sygnał stanu.** Maszyny bez sygnału oznaczcie jako „brak danych”, zamiast liczyć dla nich zero motogodzin.
4. **Liczcie MTBF wydziału ze wszystkich maszyn.** Także tych, które w okresie nie miały awarii.
5. **Przenieście przeglądy maszyn o zmiennym obciążeniu na motogodziny.** Zacznijcie od kilku maszyn, które pracują raz na jedną, raz na trzy zmiany.
6. **Pokazujcie MTBF i MTTR osobno.** Łączne godziny przestoju ukrywają to, co pokazał raport Siemensa: awarii może być mniej, a każda trwać dłużej.

Opis modułu Utrzymanie ruchu jest w [dokumentacji OmniMES](https://docs.omnimes.com). Jeśli chcecie zobaczyć, jak zgłoszenia i sygnał stanu wyglądają na jednym ekranie, zacznijcie od bezpłatnej prezentacji.

## Źródła

- Siemens, *The True Cost of Downtime 2024* — https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/TCOD-2024_original.pdf
- IBM, *What is mean time between failure (MTBF)?* — https://www.ibm.com/think/topics/mtbf
- IBM, *What is mean time to repair (MTTR)?* — https://www.ibm.com/think/topics/mttr
- PNNL dla U.S. Department of Energy FEMP, *O&M Best Practices: Maintenance Approaches* — https://www.pnnl.gov/projects/om-best-practices/maintenance-approaches
- Manufacturing Dive, *Teams often miss preventive maintenance, raising costs and risks: Limble*, 8.10.2026 — https://www.manufacturingdive.com/news/maintenance-teams-downtime-AI-limble/832416
- Facilities Dive, *Maintenance performance requires discipline in data management: Limble*, 26.02.2026 — https://www.facilitiesdive.com/news/maintenance-performance-requires-discipline-in-data-management-limble/813229/
- Gitzel R., Subbiah S., Ganz C., *A Data Quality Dashboard for CMMS Data*, ICORES 2018, s. 170–177, DOI 10.5220/0006552501700177 — https://www.scitepress.org/papers/2018/65525/65525.pdf
- OmniMES, *Lista zmian* (wersje 5.0, 5.4 i 5.5) — https://www.omnimes.com/pl/lista-zmian
