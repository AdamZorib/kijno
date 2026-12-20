# Kijno · Marienhof

Kronika osady w gminie Czarne, powiat człuchowski. Wydanie z 20 grudnia 2026 r.

## Czytanie

Po rozpakowaniu otwórz `index.html`. Kronika zawiera 55 pozycji bibliograficznych, 39 reprodukcji w czytelni, dwie mapy z punktami i niemieckie streszczenie. Wybierz przypis, żeby przejść do opisu źródła. Przy powiększaniu skanu można sprawdzić, co znajduje się w sąsiednich wierszach.

Osobną opowieść „Cztery domy” otwiera plik `opowiesc.html`. Prolog, 25 rozdziałów i epilog liczą łącznie 6069 słów tekstu głównego. Przy tempie 180–200 słów na minutę lektura zajmuje 30–34 minuty. To wydanie tekstowe bez nagrania audio.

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
- Dokumenty dotyczące Sokola, Mokrzenicy i Sierpowa dają tło regionalne. Nie ustalono daty założenia Marienhof. W sprawdzonym materiale wyodrębniono Kijno w przypisie do spisu z 1885 r. Liczebność całej dawnej gminy ma inny zakres. Ost-Dok 3 i akta szkolne wskazano za inwentarzami.
- Wymagają dalszych poszukiwań m.in. plan mieszkań, nazwiska pierwszych powojennych rodzin, powiązanie PGR Sokole I z późniejszym zakładem i zakres budowy planowanej fermy. Przed wykorzystaniem danych z cyfrowych tekstów gazet w dalszych badaniach porównaj je z oryginalnym drukiem.
- Okładka w pliku `assets/krajobraz.webp` jest nową ilustracją wygenerowaną przy użyciu AI. Architektura, postać i szczegóły otoczenia są wyobrażone. Przy publikacji zachowaj tę informację i nie podpisuj ilustracji jako fotografii archiwalnej.
- Zostaw przy obrazach podpisy, odnośniki i oznaczenia źródeł. Dokumenty pochodzą z różnych zbiorów, a poszczególne materiały mają odrębne warunki wykorzystania. Licencje krojów pisma znajdują się w katalogu `assets`.
