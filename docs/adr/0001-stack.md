# ADR 0001: Staatiline sait, Pythoni andmetorustik, Astro + Observable Plot

- Staatus: vastu võetud, 2026-12-17

## Kontekst

SMI tulemused avaldatakse kord aastas Exceli failina. Andmemaht on väike (15
andmestikku, umbes 14 000 rida). Leht peab olema interaktiivne, kiire, ligipääsetav ja
GitHub Pagesis tasuta majutatav. Repo on avalik.

## Otsus

1. **Andmed:** Python 3.12 torustik (`pipeline/`) teeb Exceli failist pika kujuga tabelid
   (Parquet, CSV, JSON), kontrollib summasid ja avaldatud kontrollnumbreid ning peatub
   vea korral. Sõltuvused: openpyxl (Exceli lugemine), polars (tabelid), PyYAML
   (koodiloendid).
2. **Sait:** Astro (staatiline väljund, sisu Markdownis) ja Observable Plot (joonised)
   TypeScriptis (`site/`). Filtrid töötavad brauseris, serverit ei ole.
3. **Avaldamine:** GitHub Actions ehitab saidi ja avaldab GitHub Pagesisse `main`
   harust.

## Kaalutud alternatiivid

- **Observable Framework**: sobiv, kuid arenduse tulevik on ebaselge.
- **Quarto**: sobiks R/Python meeskonnale, kuid disainivabadus on väiksem.

## Tagajärjed

- Uue SMI aasta lisamine: uus fail `data/source/`, kontrollsumma `sources.yaml`-i,
  torustiku käivitus, ülevaadatud PR.
- Pika kuju tõttu on ühikud veerus `unit`, mitte väärtusveeru nimes.
