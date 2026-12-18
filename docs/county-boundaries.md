# Maakonnapiirid (kaardi alus)

Fail: `site/public/data/counties_3301.geojson` (15 maakonda, atribuudid `MKOOD`, `MNIMI`, `id`).

| Väli | Väärtus |
|---|---|
| Allikas | Maa- ja Ruumiamet, haldus- ja asustusjaotus (EHAK), maakonnad, SHP. Lehekülg: https://geoportaal.maaruum.ee/eng/Spatial-Data/Administrative-and-Settlement-Division-p312.html |
| Allalaadimine | https://s3.pilw.io/rp-kemit-kataster/EHAK/maakond_shp.zip (alla laaditud 2026-12-18, faili ekspordikuupäev 2026-11-01) |
| Lähte-SHA-256 | `8c48fabe4e04006641cd82347b12f82561282aa0d10c79df251ed42a08926e46` |
| Litsents | Lehe sõnul: haldus- ja asustusüksuste andmete kasutus ei ole piiratud; tuleb viidata allikale ja kuupäevale. Näide viitest: „Haldus- ja asustusüksused, Maa- ja Ruumiamet 01.01.2026“. Sama ameti avaandmete litsents (01.01.2025, ETAK) lubab kasutada ja edasi levitada ka kaubanduslikult, viitega litsentsiandja nimele, andmestikule ja kuupäevale. Täpset litsentsinime sellel lehel ei ole; kui Keskkonnaagentuur nõuab ametlikku viidet, kontrolli enne avaldamist. |
| CRS | EPSG:3301 (L-EST97, Lambert konformne koonus), kinnitatud lähte-`.prj` failist. Eeldusest (4326 vahetusformaat) kõrvale kaldutud teadlikult: kaart joonistatakse otse L-EST97 meetrites, ilma projektsiooniteegita; fail **ei ole** WGS84 GeoJSON (RFC 7946 mõttes). |
| Lihtsustus | Visvalingam 1,5 % (`keep-shapes`), koordinaatide täpsus 10 m. Ainult visualiseerimiseks, ei sobi pindala ega piirianalüüsiks. |

## Taastamine

```bash
curl -O https://s3.pilw.io/rp-kemit-kataster/EHAK/maakond_shp.zip && unzip maakond_shp.zip
npx mapshaper@0.8.23 maakond.shp -simplify visvalingam 1.5% keep-shapes \
  -filter-fields MKOOD,MNIMI -each 'id=MKOOD' \
  -o counties_3301.geojson format=geojson precision=10
```

Maakondade koodid seotakse `codelists.yaml` nimedega (`county`); ehitus katkeb, kui vasteid pole 15.
Kaart: `site/src/components/CountyMap.astro` (avalehel); andmed `counties_2025` (SMI 2025 tabel 24).
