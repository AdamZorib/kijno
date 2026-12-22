# Kijno · Marienhof

Kronika osady w gminie Czarne, powiat człuchowski. Wydanie z 21 grudnia 2026 r.

## Czytanie

Po rozpakowaniu otwórz `index.html`. Liczba pozycji bibliograficznych wynosi 109. Kronika zawiera reprodukcje w czytelni (53), dwie mapy z punktami i niemieckie streszczenie. Wybierz przypis, żeby przejść do opisu źródła. Przy powiększaniu skanu można sprawdzić, co znajduje się w sąsiednich wierszach.

Osobną opowieść „Cztery domy” otwiera plik `opowiesc.html`. Prolog, 28 rozdziałów i epilog liczą łącznie około 6230 słów tekstu głównego. Przy tempie 200 słów na minutę lektura zajmuje około 31 min. To wydanie tekstowe bez nagrania audio.

Obie strony, ilustracje i kroje pisma działają lokalnie. Odsyłacze do bibliotek, archiwów i sąsiednich kronik wymagają internetu.

## Publikacja na GitHub Pages

Rozpakuj ZIP. Do głównego katalogu repozytorium `kijno` skopiuj **zawartość** katalogu wydania, łącznie z ukrytym plikiem `.nojekyll`. Plik `index.html` ma leżeć bezpośrednio w katalogu publikacji. Strona działa bez kompilacji. Po włączeniu Pages dla głównego katalogu gałęzi publikacyjnej sprawdź stronę główną, powiększanie mapy i przypis w opowieści.

Jako nazwę repozytorium przyjęto `kijno`. Jeżeli używasz innej, podmień ją w poleceniu poniżej. Witryna używa ścieżek względnych.

### Polecenie dla Claude Code

> Przygotuj publikację tej kroniki w repozytorium adamzorib/kijno. Sprawdź bieżący katalog, zdalny adres i lokalne zmiany. Zachowaj pliki niezwiązane z kroniką. Przenieś zawartość rozpakowanego folderu wydania do katalogu głównego repozytorium, zachowując ścieżki względne, podkatalogi i .nojekyll. Uruchom python3 narzedzia/sprawdz.py. Po udanym teście sprawdź różnice, wykonaj commit i wypchnij zmiany. Sprawdź konfigurację Pages oraz działanie obu stron po wdrożeniu.

## Późniejsze poprawki

Edytuj teksty w `index.html` i `opowiesc.html`. Po zmianie faktów sprawdź oba teksty. Kopie redakcyjne `Kronika.md` oraz `Zrodla.csv` powstają z głównej kroniki. Eksport zastępuje te dwie kopie. W katalogu głównym uruchom kolejno

```sh
python3 narzedzia/eksport.py
python3 narzedzia/sprawdz.py
```

Skrypty korzystają ze standardowej biblioteki Pythona 3. Kontrola sprawdza m.in. pliki lokalne, wewnętrzne odsyłacze, spis rozdziałów, ilustracje oraz spójność kopii. Dostępność serwisów zewnętrznych może się zmieniać.

## Jak korzystać z dokumentów

- Na stronie głównej wybierz „Spis z 1885”. Otwórz skan strony 159. Przycisk „Pokaż całą gminę” przenosi z przypisu dotyczącego Kijna do głównego wiersza Falkenwalde. Wróć do osady przyciskiem „Wróć do Kijna”.
- W czytelni znajdują się całe strony źródeł oraz wycinki map. Wybrane fragmenty w kronice można otworzyć w szerszym kontekście. Skróty bibliograficzne rozwijają się po wybraniu numeru przypisu.
- Dwie mapy z punktami wykorzystują arkusz Hammerstein 2367, Meßtischblatt, 1∶25 000, z poprawkami z 1935 roku. Obok zamieszczono wycinki egzemplarza z datą 1910 na marginesie oraz wydania z 1941 roku. Archiwum Map WIG, skany UW, AMPG i Berkeley. Punkty orientacyjne odnoszą się do dawnego rysunku mapy.
- Dokumenty dotyczące Sokola, Mokrzenicy i Sierpowa dają tło regionalne. Nie ustalono daty założenia Marienhof. Najstarszy znany zapis to wiersz 193 w podręczniku Jacobsona z 1868 r., następny to przypis do spisu z 1885 r. Liczebność całej dawnej gminy ma inny zakres. Ost-Dok 3 i akta szkolne wskazano za inwentarzami.
- Wymagają dalszych poszukiwań m.in. plan mieszkań, nazwiska pierwszych powojennych rodzin, powiązanie PGR Sokole I z późniejszym zakładem i zakres budowy planowanej fermy. Przed wykorzystaniem danych z cyfrowych tekstów gazet w dalszych badaniach porównaj je z oryginalnym drukiem.
- Okładka w pliku `assets/krajobraz.webp` jest nową ilustracją wygenerowaną przy użyciu AI. Architektura, postać i szczegóły otoczenia są wyobrażone. Przy publikacji zachowaj tę informację i nie podpisuj ilustracji jako fotografii archiwalnej.
- Zostaw przy obrazach podpisy, odnośniki i oznaczenia źródeł. Dokumenty pochodzą z różnych zbiorów, a poszczególne materiały mają odrębne warunki wykorzystania. Licencje krojów pisma znajdują się w katalogu `assets`.

## Uzupełnienia z 21 grudnia 2026 r.

Nowe reprodukcje są fragmentami druków. Przypis pod każdą reprodukcją prowadzi do całego dokumentu. Przy relacjach osobistych podano autora i okoliczności powstania. Tropy archiwalne opisane w inwentarzach wymagają sprawdzenia w samych aktach.

- [Gmina wiejska Cierznie, 27/800/0](https://www.szukajwarchiwach.gov.pl/zespol/-/zespol/76966)
- [Starostwo Powiatowe w Człuchowie, 27/794/0](https://www.szukajwarchiwach.gov.pl/zespol/-/zespol/76960)
- [Klementyna Dominas, wspomnienia w „Gryfie”, nr 7/1988](https://bibliotekacyfrowa.eu/Content/84/PDF/gryf8807_001.pdf#page=27)
- [Wojciech Prussak, Ewa Prussak, Objaśnienia do Mapy hydrogeologicznej Polski 1∶50 000, arkusz Okonek (0199), PIG, Warszawa 2004](https://bazadata.pgi.gov.pl/data/hydro/mhp/gupw/txt/mhpgupw0199objasnienia.pdf#page=33)
- [„Głos Słupski”, nr 34, 3 II 1970 r.](https://bibliotekacyfrowa.eu/Content/70210/PDF/75014.pdf#page=4)
- [„Głos Słupski”, nr 288, 15 X 1971 r.](https://bibliotekacyfrowa.eu/Content/71321/PDF/77404-0001.pdf#page=6)
- [„Głos Słupski”, nr 273, 29 IX 1972 r.](https://bibliotekacyfrowa.eu/Content/72013/PDF/77897.pdf#page=6)
- [Archiwum Państwowe w Koszalinie, Zjednoczenie Państwowych Przedsiębiorstw Gospodarki Rolnej, 26/136/0](https://www.szukajwarchiwach.gov.pl/de/zespol/-/zespol/77682?_Zespol_cur=7&_Zespol_delta=60&_Zespol_javax.portlet.action=zmienWidok&_Zespol_nameofjsp=jednostki&_Zespol_resetCur=false)
- [Archiwum Państwowe w Koszalinie, 26/136/0/26/1084](https://www.szukajwarchiwach.gov.pl/en/jednostka/-/jednostka/10819472)
- [„Głos Pomorza”, 15 IX 1988 r.](https://bibliotekacyfrowa.eu/Content/5596/Image001.pdf#page=6)
- [„Głos Czarnego”, 26 X 1994 r.](https://bibliotekacyfrowa.eu/Content/27362/29327-0001.pdf#page=7)
- [„Głos Czarnego”, 18 I 1995 r.](https://bibliotekacyfrowa.eu/Content/29314/29436-0001.pdf#page=7)
- [„Głos Czarnego”, 5 VII 1995 r.](https://bibliotekacyfrowa.eu/Content/29495/29578-0001.pdf#page=6)
- [„Głos Pomorza”, 20 XII 1999 r.](https://bibliotekacyfrowa.eu/Content/14732/8477-0001.pdf#page=8)
- [„Dziennik Człuchowski”, 6 XII 2002 r.](https://bibliotekacyfrowa.eu/Content/67440/PDF/74157.pdf#page=18)
- [Uchwała Rady Miejskiej w Czarnem nr XII/79/07 z 21 XI 2007 r.](https://www.uw.gda.pl/du/2008/Nr_34_08.pdf#page=51)
- [Burmistrz, zarządzenie nr 0050.11.2015 z 16 I 2015 r.](https://bip.czarne.pl/pobierz/572)
- [Burmistrz, zarządzenie nr 0050.3.2019 z 7 I 2019 r.](https://bip.czarne.pl/pobierz/6520)
- [Burmistrz, zarządzenie nr 0050.74.2024 z 10 VI 2024 r.](https://bip.czarne.pl/pobierz/11743)
