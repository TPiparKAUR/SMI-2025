# Persoona: SMI metoodika ja aruandluse juht

Seis 2026-12-18. Analüüs põhineb haru `main` (PR #1) sisul ja avatud PR-ide 2, 3, 4 kirjeldusel
(lood, inglise keel, ristlõiketabelid). Saiti ei muudetud. Persoona on rollipõhine üldistus,
mitte konkreetne inimene; kõik „ta ootab“ väited on hüpoteesid, mida tuleb päris rolliomanikuga
kinnitada (vt peatükk 8).

## 1. Kokkuvõte

Leht on **andmete avaldamise ja kommunikatsiooni** poolest tugev (puhas andmepakett, päritolusildid,
kontrollsummad, avatud kood), kuid metoodikajuhi jaoks **ei ole veel usaldusväärne ametlik viide**.
Kolm suurimat lünka:

1. **Ebakindlus ei ole kasutatav.** „Suhteline viga ±%“ on defineerimata (standardviga või
   usaldusvahemiku poollaius, mis nivool). IPCC meetodil (Approach 1) ja rahvusvahelises
   aruandluses on see otsustav. Seni ei saa lehe numbreid ebakindlusarvutusse panna.
2. **Aegridade järjepidevus ei ole dokumenteeritud.** Metoodikaleht väidab kindlalt, et aegread on
   2025. a meetodiga ümber arvutatud; `docs/data-notes.md` ütleb, et see on tõenäoline, aga
   kinnitamata. Vana ja uut rida kõrvuti ei ole, versioonihistooriat ei ole.
3. **Seos aruandlusega puudub.** Lehel ei ole definitsioonide vastavustabelit (SMI mõisted ↔
   FRA / Forest Europe / LULUCF / JFSQ), maakasutuse muutuste maatriksit (LULUCF-i põhisisend) ega
   selgitust, mis on SMI hinnang ja mis on teistest allikatest arvutatud näitaja.

Lisaks: leht asub isikliku GitHubi konto all (`tpiparkaur.github.io`), mitte KAURi
domeenis, ja puudub versioon, DOI, kontakt ja veaparanduste kord. Ametliku viitena see ei toimi.

## 2. Persoona profiil

**Roll.** Juhib SMI metoodikat ja sellest tulenevat aruandlust: FRA (FAO Global Forest
Resources Assessment), Forest Europe (riigi andmed „State of Europe's Forests“ jaoks),
LULUCF (kasvuhoonegaaside inventuur, ELi määrus 2018/841 ja selle muudatus 2023/839) ning JFSQ
(Eurostat/FAO/UNECE/ITTO ühine metsasektori küsimustik). Tellib ja võtab vastu TÜ MSI
metoodikaarendused (2023–24, 2025), vastutab metoodikamuudatuste ja ümberarvutuste eest.

**Taust.** Metsandus- ja statistikakoolitus, tunneb valikuuringute teooriat (hinnangud,
dispersioon, mudelipõhine vs disainipõhine), IPCC juhiseid ja aruandluse tähtaegu. Loeb
Excelit, PDF-e ja vajadusel R-i. Ei vaja saidilt „õppetundi“, vaid täpseid, viidatavaid ja
võrreldavaid numbreid.

**Töö kontekst.** Aruandlusel on kindlad tähtajad ja ülevaatused (EL, UNFCCC ekspertülevaatus,
FAO riiklikud korrespondendid). Iga lahknevus ametlikult esitatud numbri ja avaliku numbri vahel
tuleb selgitada. Vastab ka kolleegide, ajakirjanike ja teadlaste päringutele.

**Tüüpilised kasutusolukorrad.**

| # | Olukord | Mida ta saidilt tahab |
|---|---|---|
| U1 | Aruandluseks andmete kontroll | Täpne tabel ühikute, aastate, definitsioonide ja veaga, mida saab võrrelda esitatuga |
| U2 | Päring „miks erineb number varem avaldatust?“ | Üks viidatav lehekülg: mis muutus, millal, kui palju |
| U3 | Metoodikamuudatuse tutvustus (nt 2025) | Ametlik kirjeldus, mõju aegreale, viited aruannetele |
| U4 | Teadlane või ametkond küsib andmeid | Püsiv, versioonitud, litsentsitud allalaadimine ja viitamisrida |
| U5 | Ekspertülevaatus (UNFCCC/EL) | Jälgitavus: allikas → töötlus → number, ebakindlus, QA/QC |
| U6 | Avalik kommunikatsioon (pressiteade, lood) | Tekst, mis ei ületa andmete toetatavat (viga, muutuse olulisus) |

## 3. Motivatsioon ja vajadused

**Motivatsioon.** (a) Kaitsta SMI metoodilist usaldusväärsust ja aegrea järjepidevust;
(b) vältida mitut „tõde“ (avalik leht vs aruandlus); (c) vähendada korduvaid päringuid
(isetegevus: „vaata lehelt“); (d) näidata, et Eesti andmed vastavad rahvusvahelistele
nõuetele (FAIR, läbipaistvus, järjepidevus); (e) säästa aega aastasel uuendamisel.

**Vajadused (N) ja hirmud (H).**

- N1 Defineeritud ebakindlus kõigil hinnangutel (tüüp, nivoo, mida see hõlmab ja mida mitte).
- N2 Selge jaotus: SMI hinnang / ümberarvutatud aegrida / mudelipõhine / teisest allikast.
- N3 Aegridade järjepidevus: ümberarvutuse ulatus, vana ja uue rea võrdlus, versioonid.
- N4 Definitsioonide vastavus: mets, metsamaa, majandatav (FAWS), puistu, vanuseklass,
  raiemaht vs JFSQ raiutud puit.
- N5 LULUCF-i sisendid: maakasutuse muutuste maatriks, mullatüüp, tagavara/juurdekasv/suremus.
- N6 Jälgitavus ja reprodutseeritavus: versioonitud failid, kontrollsummad, QC, andmesõnastik.
- N7 Viidatavus: püsiv URL/DOI, viitamisrida, versioon, litsents.
- N8 Institutsionaalne autoriteet: KAURi nimi, kontakt, ülevaatuse ja vastutuse märge.
- N9 Keel: eesti ja inglise terminid aruandluse kasutuses.
- H1 Avalik number, mida KAUR ei saa kaitsta (vale tõlgendus, vale märgis).
- H2 Lehe tekst ütleb rohkem, kui andmed lubavad (nt „stabiliseerunud“ ilma veata).
- H3 Isiklik/kolmanda poole veebileht muutub de facto ametlikuks allikaks ilma haldamiseta.
- H4 Aastane uuendamine sõltub ühest inimesest.

## 4. Uurimisküsimused (RQ) ja kas sait vastab

Küsimused tuletatud vajadustest. Hinnang: **Jah** (vastab täielikult), **Osaliselt**,
**Ei** (puudub), **?** (vajab kontrolli).

| RQ | Küsimus | Vajadus | Hinnang | Kus / mis puudub |
|---|---|---|---|---|
| RQ1 | Mida tähendab „suhteline viga ±%“ (SE või CI poollaius, nivoo, mida hõlmab)? | N1 | **Ei** | Metoodika §5 ütleb ausalt, et ei tea. Avatud küsimus KAURile. Mudelivead jäävad välja (märgitud). |
| RQ2 | Kuidas viga arvutati (hinnang, dispersioonihinnang, binoom/normaal)? | N1, N6 | **Osaliselt** | Üks lause metoodikas, allikaks populaarteaduslik artikkel; valemeid, hinnanguid, valimidisaini ei ole. |
| RQ3 | Kas kahe aasta erinevus on statistiliselt oluline? | N1, H2 | **Osaliselt** | §3 hoiatab kattuva viieaastase akna eest, kuid erinevuse viga/kovariatsiooni ei anna; avalehe pealkiri on veata väide. |
| RQ4 | Kas aegread on 2025. a meetodiga tervikuna ümber arvutatud ja millised mitte? | N3 | **Osaliselt** | Metoodika §4 väidab; data-notes: kinnitamata. Raied 1999–2024 ja pindalad ei ole selgelt kaetud. |
| RQ5 | Kui palju erineb uus aegrida vanast (aasta kaupa)? | N3, U2 | **Ei** | Vana rida lehel ei ole (data-notes soovib seda KAURilt). Ainult hinnangu muutuste tabel (RMSE jne). |
| RQ6 | Millised versioonid on avaldatud, mis muutus ja millal? | N3, N7 | **Ei** | CHANGELOG kirjeldab lehe/torustiku, mitte andmeversioone; „SMI 2024“ avaldatud andmeid ei ole. |
| RQ7 | Kuidas SMI mõisted vastavad FRA/Forest Europe/LULUCF/JFSQ mõistetele? | N4 | **Osaliselt** | Ainult FAWS/FNAWS lause (§6, allikata). Metsa definitsiooni kriteeriume (min. pindala, liitus, kõrgus), puistu/metsamaa seost ja raie vs „removals“ ei ole. |
| RQ8 | Kas SMI annab LULUCF-i maakasutuse muutuste maatriksi? | N5 | **Ei** | Tabelid 1, 2: maakatte hetkeseis. Muutuste maatriks (7 kategooriat × mullatüüp, TÜ 2024 aruanne: 14 tabelit) lehel puudub. |
| RQ9 | Kas juurdekasv, suremus, raie ja netojuurdekasv on kättesaadavad (Forest Europe, FRA)? | N5 | **Ei** (PR #4 ei kata tabeleid 11, 12) | Tabelid 11, 12 ootavad (data-notes); suremus ja netojuurdekasv puuduvad. |
| RQ10 | Surnud puit ja elurikkuse näitajad (Forest Europe)? | N5 | **Osaliselt** | Lood (PR #2) ja tabelid 3, 5–23 (PR #4) on avatud; main-is puuduvad. |
| RQ11 | Mis on SMI hinnang ja mis teisest allikast (süsinik, JFSQ raiumaht)? | N2, N4 | **Osaliselt** | Päritolusildid `smi_estimate`/`smi_recomputed` on olemas; „mudelipõhine“, „teine allikas“ sildid puuduvad; süsinikku SMI ei avalda, lehel pole selgitust. |
| RQ12 | Kas andmeid saab masinloetavalt ja stabiilselt kasutada? | N6, N7 | **Jah, osaliselt** | CSV/JSON/Parquet, datapackage.json, SHA-256. Puudu: versioonitud URL-id, semver, veerukirjeldus väljaspool ristkasutust, uurija CSV veergude kontroll (**?**: kas viga on mukanaas). |
| RQ13 | Kuidas viidata (andmed, versioon, tabel)? | N7 | **Osaliselt** | Viitamisrida on; puudub DOI, versioon, kuupäev, kasutamiskuupäeva muster; CITATION.cff litsents „MIT“ vastuolus andmelitsentsi avatud küsimusega. |
| RQ14 | Mis on andmelitsents ja kes selle eest vastutab? | N7, H1 | **Ei** | LICENSE-DATA: litsentsi ei ole kinnitatud. |
| RQ15 | Kuidas tagada, et number ühtib esitatud aruandlusega? | H1 | **Ei** | Puudub „vastavus aruandega“ märge (kontrollitud X vastu, kuupäev). Torustik kontrollib sisemisi summasid ja kolme kontrollnumbrit; seda ei näidata lehel. |
| RQ16 | Kes vastutab, kuidas anda tagasisidet, kuidas parandatakse vead? | N8, H3 | **Ei** | Lehel kontakti, errata-korda ega ülevaatuse märget ei ole; leht on isikliku konto all. |
| RQ17 | Kas leht on kasutatav inglise keeles aruandluse tarbeks? | N9 | **Osaliselt** | PR #3 (/en/) on avatud, tõlge vajab KAURi ülevaatust; tabelid/lood ei pruugi kaetud olla. |
| RQ18 | Kuidas uuendada järgmisel aastal (H4)? | H4 | **Jah, osaliselt** | ADR 0001 kirjeldab sammud; CI olemas; puudub uuendusjuhend ja rollid. |

## 5. Lünkanalüüs

### 5.1 Ebakindlus (RQ1–3)
IPCC 2006 juhised (Vol. 1, ptk 3) eeldavad ebakindluse esitamist 95% usaldusvahemikuna ja
Approach 1 vajab iga näitaja poollaiust protsendina keskmisest. Kui „suhteline viga“ on
standardviga, tuleb see enne kasutamist korrutada ligikaudu 1,96-ga (normaalhinnangu korral);
kui poollaius, mitte. Lehel ei tohi seda ise teisendada (hetkel ei teisenda, see on õige), kuid
**ilma definitsioonita on veerg `rel_error_pct` aruandluses kasutu**. Muud probleemid:
- Mudelite prognoosivead on väljas (leht märgib), seega „viga“ alahindab täisebakindlust.
  Mitmene imputeerimine võimaldaks selle kaasata (Rubini reeglid), kuid avaldatud tabelid seda
  ei näita.
- Kattuvate viieaastaste akende tõttu on järjestikuste aastate hinnangud korreleeritud.
  Muutuse olulisus nõuab kovariatsiooni; lehel ei ole juhist ega arvutust.
- Väide „Täpsustus on Keskkonnaagentuurilt küsitud“ (metoodika §5) võib olla tegelikkuse
  vastane (data-notes: „Vaja KAURilt“). **Kontrollida või eemaldada**, sest see on faktiväide
  ametkonna nimel.
- Avalehe pealkiri „tagavara on stabiliseerunud“ on trendiväide; ilma veata ei ole see
  metoodiliselt kaitstav (H2).

### 5.2 Aegrea järjepidevus (RQ4–6)
IPCC 2006 Vol. 1 ptk 5 nõuab ümberarvutuste järjepidevat aegrida, ümberarvutuse põhjendust ja
mõju dokumenteerimist. Sait:
- väidab ümberarvutust (§4) ja märgib `smi_recomputed`; sildid on õigusega ettevaatlikud, kuid
  kommunikatsioon (§4) ja märkus (data-notes) on vastuolus;
- ei näita kunagi vana (enne 2025) rida; võrdlus oleks metoodikajuhi peamine tõendusmaterjal;
- ei esita versioonihistooriat (2024 vs 2025 hinnangud sama aasta kohta);
- raied (tabelid 33–35) lõpevad 2024, aga tagavara 2025; seos ja metoodika vastavus pole selgitatud;
- TÜ lõpparuanded on nimetatud, kuid mitte lingitud (PDF-id ei ole avalikud või URL puudub).

### 5.3 Definitsioonid ja vastavus aruandlusele (RQ7, RQ11, RQ15)
- Lehel puudub metsa definitsioon (kriteeriumid) ja selle võrdlus FRA omaga, samuti
  metsamaa/metsa pindala erinevuse selgitus (tabel 24 märkus on data-notes’is, mitte lehel).
- FAWS/FNAWS vastavus on esitatud arvamusena. Kontrollida Forest Europe ja FRA
  hetkeversiooni definitsioonide vastu ja viidata täpselt.
- JFSQ raiumaht tuleb tavaliselt teistest allikatest kui SMI raiehinnang; ilma selgituseta
  eeldab lugeja ekslikult, et SMI = JFSQ. Märgised vajavad: „SMI hinnang raiemahule“.
- Süsinikuvaru muutuse arvutab LULUCF-i inventuur (NIR) SMI andmetest ja kordajatest, SMI ise
  süsinikku ei avalda. Metoodika §4 tabelis „täpsem süsiniku sidumise hinnang“ võib lugejas
  tekitada vale mulje.

### 5.4 Puuduvad andmed (RQ8–10)
Lehel on tabelid 1, 2, 4, 24 ja 25–35. Aruandluse mõttes on puudu: maakasutuse muutuste
maatriks, juurdekasv (11, 12), suremus, netojuurdekasv, surnud puit, puuliigid/vanus/boniteet
(3, 5–23, PR #4 ootel). Enne lisamist tuleb otsustada, mis on avalik (andmeomaniku õigus,
GDPR ei kehti koondtabelitele, aga proovitükkide asukohad jäävad suletuks).

### 5.5 Viidatavus, institutsionaalne autoriteet, hooldus (RQ12–18)
- Puudub versioon, DOI (Zenodo-GitHubi integratsioon annaks DOI-d iga väljalaske kohta),
  avaldamiskuupäev lehel, kontakt, errata-kord.
- Domeen on isiklik; organisatsiooni vaikimisi hoidla on GitLab (gitlab.sise.envir.ee).
  Autoriteedi ja jätkusuutlikkuse risk (H3, H4). Otsus on KAURi IT-poliitika küsimus.
- CITATION.cff: `license: MIT` andmestiku kohta on eksitav, kuni andmelitsents on otsustamata.
- Tugevused: avatud kood, kontrollnumbrite testid, kontrollsumma, päritolusildid,
  maakasutuse GDPR-vastavus (asukohti ei avaldata), datapackage.json.
- Juurdepääsetavus ja inglise keel on olemas või teel (PR #3), kuid tõlget ei ole ametkond
  üle vaadanud.

## 6. Prioriseeritud tegevuskava

Prioriteet: **P0** enne ametlikku levitamist; **P1** esimene väljalase; **P2** järgmine
kvartal; **P3** hea oleks. „Vastutaja“: **KAUR** (sisu, otsus), **Dev** (kood), **Mõlemad**.

| # | Tegevus | Prio | Vastutaja | Sulgeb |
|---|---|---|---|---|
| 1 | Kinnita „suhteline viga ±%“ definitsioon (SE või CI poollaius, nivoo). Kirjuta see andmesõnastikku, metoodikalehele ja `datapackage.json`-i veeru kirjeldusse; lisa väli `rel_error_type`. | P0 | KAUR → Dev | RQ1, RQ2 |
| 2 | Kontrolli/eemalda väide „täpsustus on küsitud“ (metoodika §5). | P0 | KAUR | RQ1, H1 |
| 3 | Kinnita aegridade ümberarvutuse ulatus (tabelid 25–35) ja sünkrooni metoodika §4 ning data-notes sõnastus. | P0 | KAUR | RQ4 |
| 4 | Otsusta andmelitsents ja parandada `CITATION.cff` ning `LICENSE-DATA.md`. | P0 | KAUR | RQ13, RQ14 |
| 5 | Lisa lehele kontakt, vastutaja ja „andmed kinnitatud: kuupäev, versioon“ ning errata-lehekülg. | P0 | Mõlemad | RQ16, N8 |
| 6 | Pehmenda trendiväiteid (avaleht, lood): lisa veapiirid või sõnasta „muutus jääb vea piiresse“ kus kohane. | P0 | Dev (+KAUR) | RQ3, H2 |
| 7 | Lisa lehele „Aruandlusseosed“: tabel SMI näitaja ↔ FRA/Forest Europe/LULUCF/JFSQ muutuja, definitsioon, viide, märge, kus erineb. Kinnita viited originaaldokumentidest. | P1 | KAUR | RQ7, RQ11 |
| 8 | Lisa vana (enne 2025) ja uue aegrea võrdlus (tagavara, hektaritagavara) koos selgitusega. Eeldab KAURi andmeid. | P1 | KAUR → Dev | RQ5 |
| 9 | Andmeversioonid: semver, `CHANGELOG` eraldi andmetele, versioonitud URL-id (`/data/v2025.1/`), Zenodo DOI. | P1 | Dev | RQ6, RQ13 |
| 10 | Metoodika: lisa hinnangu- ja dispersioonihinnangute kirjeldus (valimidisain, hinnang, binoom/normaal, mitmene imputeerimine), lingi TÜ aruanded, kui avalikustatavad. | P1 | KAUR (+TÜ) | RQ2 |
| 11 | Päritolusildid laiendada: `smi_model`, `external_source`; kuva silt iga tabeli juures ja lisa seletus süsiniku/JFSQ kohta. | P1 | Dev | RQ11 |
| 12 | Lisa „Kvaliteedikontroll“ lehekülg: torustiku kontrollid, kontrollnumbrid, viimane käivitus, vastavus aruandega (kui KAUR kinnitab). | P1 | Dev | RQ15 |
| 13 | Lisa tabelid 11, 12 (juurdekasv) ja mudeli-päritolu silt, kui avaldatud; suremus ja netojuurdekasv, kui KAUR avalikustab. | P1 | Mõlemad | RQ9 |
| 14 | Maakasutuse muutuste maatriks (LULUCF): otsusta avalikustamine; kui jah, lisa andmestik ja selgitus (7 kategooriat, vigade ja kooskõlastamise märkus). | P2 | KAUR | RQ8 |
| 15 | Muutuse olulisuse tööriist uurijas (erinevus ± viga) nii kui andmed lubavad (vajab vea tüüpi ja kovariatsiooni käsitlust, vt 1). | P2 | Dev | RQ3 |
| 16 | Uuendusjuhend ja rollid (RACI), ajakava aastaseks uuenduseks; testitud „järgmise aasta“ proovikäivitus. | P2 | Mõlemad | RQ18, H4 |
| 17 | Hoidla ja domeeni otsus: KAURi GitLab + envir.ee domeen või ametlik viide GitHubi lehele. | P2 | KAUR IT | RQ16, H3 |
| 18 | Ingliskeelne sisu ülevaatus KAURi aruandluse terminoloogia järgi; hoia sõnastik. | P2 | KAUR | RQ17 |
| 19 | Uurija CSV: lisa vea- ja päritolu veerud ning metaandmed päisesse (kontrollida praegust väljundit). | P2 | Dev | RQ12 |
| 20 | Sisuliste muutuste kinnitusprotsess (PR-ülevaatus KAURi poolt enne `main`-i). | P3 | KAUR | H1 |

## 7. Kirjandus ja normid

Märkus: DOI-d ja bibliograafilised andmed on kirjutatud mälu põhjal; selle keskkonna võrk ei
luba Crossrefi, seega **ei ole masinaga kontrollitud**. Kontrolli enne avaldamist.

- IPCC (2006). *2006 IPCC Guidelines for National Greenhouse Gas Inventories*, Vol. 1 ptk 3
  (Uncertainties), ptk 5 (Time series consistency), ptk 6 (QA/QC); Vol. 4 (AFOLU).
  IPCC (2019). *2019 Refinement to the 2006 IPCC Guidelines*.
- Euroopa Parlamendi ja nõukogu määrus (EL) 2018/841 (LULUCF) ja selle muudatus (EL) 2023/839;
  määrus (EL) 2018/1999 (energialiidu juhtimine).
- Tomppo, E., Gschwantner, T., Lawrence, M., McRoberts, R.E. (toim.) (2010). *National Forest
  Inventories: Pathways for Common Reporting*. Springer. DOI 10.1007/978-90-481-3233-1.
- Vidal, C., Alberdi, I., Hernández, L., Redmond, J. (toim.) (2016). *National Forest
  Inventories: Assessment of Wood Availability and Use*. Springer. DOI 10.1007/978-3-319-44015-6.
- McRoberts, R.E., Tomppo, E.O., Næsset, E. (2010). Advances and emerging issues in national
  forest inventories. *Scandinavian Journal of Forest Research* 25(4): 368–381.
- Särndal, C.-E., Swensson, B., Wretman, J. (1992). *Model Assisted Survey Sampling*. Springer.
- Rubin, D.B. (1987). *Multiple Imputation for Nonresponse in Surveys*. Wiley.
- Wilkinson, M.D. et al. (2016). The FAIR Guiding Principles for scientific data management and
  stewardship. *Scientific Data* 3: 160018.
- Data Citation Synthesis Group (2014). *Joint Declaration of Data Citation Principles*. FORCE11.
- Sandve, G.K. et al. (2013). Ten simple rules for reproducible computational research.
  *PLoS Computational Biology* 9(10): e1003285.
- Spiegelhalter, D., Pearson, M., Short, I. (2011). Visualizing uncertainty about the future.
  *Science* 333: 1393–1401.
- van der Bles, A.M. et al. (2019). Communicating uncertainty about facts, numbers and science.
  *Royal Society Open Science* 6: 181870. Ja van der Bles et al. (2020), *PNAS* 117(14): 7672–7683.
- FAO FRA, Forest Europe (SoEF) ja Eurostat/FAO JFSQ juhendid: **kasuta kehtivat versiooni
  originaalallikast**; neid ei ole siin tsiteeritud, sest täpseid definitsioone ei ole kontrollitud.

## 8. Eeldused ja avatud küsimused

- Persoona ootused on hüpoteesid; soovitus: 30-minutiline intervjuu ja „think-aloud“ test
  ülesannetega U1–U6 päris rolliomanikuga.
- Ei kontrollinud: live-lehe praegust olekut (analüüs põhineb repo `main`-il), uurija CSV
  väljundi veerge, PR 2–4 lõplikku sisu, FRA/Forest Europe/JFSQ praeguseid definitsioone.
- Ei tea: kas TÜ lõpparuanded on avalikud, kas maakasutuse muutuste tabelid on
  avalikustatavad, kas aruandluses kasutatud arvud on identsed tulemuste failiga.
