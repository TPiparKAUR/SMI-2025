# SMI 2025: tulemused ja metoodika

Statistilise metsainventuuri (SMI) 2025 tulemuste ja metoodika interaktiivne veebileht.
Leht: <https://tpiparkaur.github.io/SMI-2025/>

*English summary: an interactive website for the results and methodology of the
Estonian National Forest Inventory (SMI) 2025. A Python pipeline turns the published
result workbook into tidy, provenance-labelled datasets; an Astro site with Observable
Plot charts presents them. Data: Keskkonnaagentuur (Estonian Environment Agency).*

## Mis siin on

| Kaust | Sisu |
| --- | --- |
| `data/source/` | Keskkonnaagentuuri avaldatud „SMI 2025 tulemused“ (xlsx) ja selle kontrollsumma (`sources.yaml`) |
| `data/processed/` | 15 korrastatud andmestikku (Parquet ja CSV), genereeritud |
| `data/metadata/` | Koodiloendid (`codelists.yaml`) ja andmepaketi kirjeldus (`datapackage.json`) |
| `pipeline/` | Python 3.12 andmetorustik: parsimine, kontrollid, eksport |
| `site/` | Astro veebileht; `site/public/data/` on torustiku väljund |
| `docs/` | Arhitektuuriotsused ja [andmete märkused](docs/data-notes.md) (avatud küsimused) |

Repo on avalik. Siia ei panda proovitükkide asukohti ega proovitükitasandi andmeid,
ainult juba avaldatud koondhinnanguid.

## Kuidas käivitada

```bash
# Andmed
cd pipeline
uv sync
uv run smi-pipeline build     # loeb xlsx-i, kontrollib, kirjutab data/processed ja site/public/data
uv run pytest                 # testid, sh avaldatud kontrollnumbrid

# Veebileht
cd ../site
npm ci
npm run dev                   # http://localhost:4321/SMI-2025/
npm run build                 # staatiline väljund kausta site/dist
```

`main` harusse ühendamisel ehitab GitHub Actions andmed ja lehe ning avaldab selle
GitHub Pagesis (`.github/workflows/pages.yml`).

## Andmemudel

Iga andmestik on pikal kujul: üks rida on üks hinnang. Veerud: `indicator`, `unit`,
`year`, tunnused (`owner`, `mgmt_category`, `forest_scope`, `species`, `land_category`,
`harvest_group`, `harvest_type`, `age_class`, `county`), `value`, `rel_error_pct`
(suhteline viga ±%, nagu allikas), `provenance` ja `method_version`.

Päritolusildid:

- `smi_estimate`: SMI statistiline hinnang viie aasta mõõtmiste põhjal;
- `smi_recomputed`: mahunäitaja aegrida, arvutatud 2025. a meetodiga.

Torustik peatub, kui puuliikide summa ei võrdu kogusummaga, majandatav ja
mittemajandatav mets ei anna kokku kogu metsa, maakonnad ei anna kokku Eestit või kui
avaldatud põhinumbrid (metsamaa 2360,2 tuhat ha, tagavara ~466 mln m³, mittemajandatav
mets 20,2%) ei klapi.

## Uue SMI aasta lisamine

1. Lisa uus fail kausta `data/source/` ja kirje `sources.yaml`-i (URL, kuupäev, sha256).
2. Käivita `uv run smi-pipeline build` ja `uv run pytest`; kohanda kontrollnumbreid.
3. Ava PR. CI kontrollib, et genereeritud failid on värsked.

## Litsents ja viitamine

Kood: [MIT](LICENSE). Andmed: Keskkonnaagentuur, vt [LICENSE-DATA.md](LICENSE-DATA.md)
ja [CITATION.cff](CITATION.cff).
