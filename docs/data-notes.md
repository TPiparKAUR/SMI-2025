# Andmete märkused ja avatud küsimused

Seis 2026-12-17. Allikad: SMI 2025 tulemuste fail, SMI 2025 ettekanne, TÜ MSI
lõpparuanded (2024, 2025), SMI välitööde juhend 2023 ja artikkel
[„Statistiline mets: 20 aastat statistilist metsainventeerimist Eestis“](https://keskkonnaportaal.ee/et/statistiline-mets-20-aastat-statistilist-metsainventeerimist-eestis).

## 1. „Suhteline viga ±%“

**Avalikest allikatest täpset definitsiooni ei leidnud.** Artikkel „Statistiline mets“
ütleb, et tabelites on usalduspiiride asemel suhteline veahinnang; et pindalaliste
tunnuste osakogumite usalduspiirid arvutatakse binoomjaotuse, teiste tunnuste puhul
valdavalt normaaljaotuse alusel; ja et mudelite prognoosivead veahinnangutes ei kajastu.
Usaldusnivood (nt 68% või 95%) artikkel ei nimeta.

**Kuidas leht seda käsitleb:** väärtus on veerus `rel_error_pct` muutmata kujul ja
lehel on silt „suhteline viga ±%“. Lehel ei teisendata seda usaldusvahemikuks ega
standardveaks. Joonistel on vearibad tähistusega „± suhteline viga“, mitte „95% CI“.

**Vaja KAURilt:** kas tegu on standardvea või usaldusvahemiku poollaiusega ja mis
usaldusnivooga.

## 2. Kas aegread on 2025. a meetodiga ümber arvutatud?

**Tõenäoliselt jah, mahunäitajate osas.** Ettekande järgi muutusid 2025. a meetodi
uuendustega „kõik mahtu näitavad hinnangud“ ja ettekande koondjoonis näitab vana ja
uut tagavara aegrida 2000–2025 kõrvuti. Tulemuste faili tagavararida (tabel 25:
2000. a 451,8 mln m³, 2025. a 466,2 mln m³) langeb kokku ettekande tagavarajoonisega.

**Kuidas leht seda käsitleb:** tabelite 25–30 tagavara ja hektaritagavara kannavad
silti `smi_recomputed` („SMI aegrida, arvutatud 2025. a meetodiga“), pindala silti
`smi_estimate`. Vanema meetodiga avaldatud numbreid lehel ei näidata.

**Märkus:** tabelite 11 ja 12 juurdekasv on faili joonealuse märkuse järgi arvutatud
mudeli alusel ilma TÜ matemaatikute täienduseta. Need tabelid lisatakse hiljem eraldi
päritolusildiga.

**Vaja KAURilt:** kinnitus, et aegread 25–30 on tervikuna ümber arvutatud, ja võimalusel
vana meetodi rida metoodika lehe võrdlusjoonise jaoks.

## 3. Andmete litsents

Keskkonnaportaali SMI lehel ega avaandmete failihoidlas litsentsi ei ole. Failihoidla
viitab üldiselt EL avaandmete direktiivile. Seni kasutab leht allikaviidet (vt
[LICENSE-DATA.md](../LICENSE-DATA.md)).

**Vaja KAURilt:** litsents (nt CC BY 4.0) ja eelistatud viitamisrida.

## Parandused allikas

| Leht | Mis | Kuidas käsitletud |
| --- | --- | --- |
| 31, 32 | Vanuseklassi veerg on pealkirjaga „81…100“, naaberveerud „71…80“ ja „91…100“ | Loetakse 81–90, torustik logib hoiatuse |
| 35 | Lahtrites `#DIV/0!`, kus raieliigil puudub raiutud pindala | Puuduv väärtus |
| 24 | Metsasus 54,3% on arvutatud maakondade pindalast (4346,7 tuhat ha), tabelis 1 on metsamaa osakaal 52,1% kogu Eesti pindalast (4533,9 tuhat ha) | Mõlemad on õiged; lehel öeldakse, millest osakaal on arvutatud |

## Tabelid 3 ja 5–23 (2025. a läbilõiked)

Lisatud 20 andmestikku (`pipeline/src/smi_pipeline/datasets_cross.py`). Kõik on päritolult
`smi_estimate`, välja arvatud tabelite 11 ja 12 juurdekasv.

| Küsimus | Kuidas käsitletud |
| --- | --- |
| Juurdekasv (tabelid 11, 12) | Faili joonealuse märkuse järgi arvutatud mudeli alusel ilma TÜ matemaatikute täiendust arvestamata. Päritolusilt `smi_model_increment`; lehel on hoiatus. Ei ole võrreldav aegridade tagavaraga. |
| Tabel 23 „viie aasta keskmine“ | Faili ei nimeta aastaid. `year` = 2024, `period` = `mean_5y`. **Vaja KAURilt:** täpne periood. |
| Tabel 19 surnud puidu osakaalud | Elusate puude osakaalud on elusa tagavara suhtes, surnud puidu osakaalud elusa ja surnud puidu summa suhtes (3,22% = 16106 / (461709 + 38688)). Lehel on ainult elusate osakaalud, surnud puidu osakaalu saab arvutada. |
| Tabel 5 „sh. loodusmets“ | Alamhulk primaarsest metsast; kontrollsummades ei lähe topelt arvesse. |
| Tabel 18 | Metsatüübi rühma „Kokku“ on `site_type = total`; parempoolne paneel (majandatav mets) on veerud 14–25, vasakpoolne 1–12. Allpool olevad kokkuvõtte­tabelid (read 45+) on tuletatud ega ole sisse loetud. |
| Tabel 20 kõdupuit | Antud ainult kogu metsamaa kohta (`deadwood_type = decayed`, `species = total`), valdajate kaupa. |
| Tabelid 7–10, 14–17 | Keskmised (`Keskmine`) kirjutatakse `species = total` / `age_class = total`. Keskmine vanus, boniteet ja täius on keskmised, mitte summad. |
| Täiustatud kontrollid | `validate.py`: liigid/klassid liituvad kokkuvõtteks, RMK + teised valdajad = kõik valdajad (tolerants 0,3 tuh ha / 30 tuh m³ nominaalselt). Muudetud väärtustega on kontrollitud, et need ka tegelikult vea tabavad. |

