# F12 · Închiderea lunii și jurnalul de modificări

Etapă: V1.1 · Stare: de făcut · Depinde de: F06, F08, F15

## Scop

O lună închisă nu se mai poate modifica și calculul ei rămâne înghețat. Orice modificare și orice redeschidere se văd în jurnal.

## Taskuri

| ID | Task | Stare | Responsabil | Note |
| --- | --- | --- | --- | --- |
| F12-T09 | Exclude mărcile din PDF și Excel de pontaj doar prin selecția operatorului | gata | Codex | D128, Pontix 1.0.32 din `0114398`. Suitele și pachetul Windows sunt verificate. Pasul următor: I168. |
| F12-T08 | Folosește valorile din Pontaj în raportul detaliat al lunii închise | gata | Codex | D127, Pontix 1.0.31 din `55d820c`. Regresia și pachetul cu manuale sunt verificate. Pasul următor: I167 și I168. |
| F12-T07 | Build curat 1.0.30 și verifică valorile comune din Pontaj, PDF și Excel | gata | Codex | Bază: `1a5793a`. Arhivă și manuale verificate. Trei diferențe reproduse pe date fictive. Pas următor: confirmarea regulii privind garda planificată, apoi I166–I168. |
| F12-T01 | Închiderea și redeschiderea lunii; înghețarea pontajului și planificării împotriva modificărilor | gata | Antigravity | Implementat în 0.51.0: migrarea 0019 `stare_luni`, protecție în `SalveazaSchita` și `SalveazaPlanificare` (`pontaj.luna_inchisa`), banner vizual în `Pontaj.tsx` și buton de închidere/redeschidere cu confirmare. |
| F12-T02 | Ecranul jurnalului de modificări | gata | Claude | 0.65.0: ecran în Setări, filtre, diferențe pe câmpuri, export CSV. Vine din F06-T04 (tabelul complet) |
| F12-T03 | „Cine” în jurnal = contul din aplicație | gata | Claude | Vine din F15-T08 |
| F12-T04 | Amprenta lunii închise: calculată la închidere, tipărită în subsolul rapoartelor, verificată în pontaj | gata | Claude | [D044](../decizii/D044-jurnal-audit-sigilat.md) punctul 6. 0.60.0: `stare_luni.amprenta`, subsolul rapoartelor lunare (pontaj v4, detaliat v3, fișă v4, gărzi v2), afișare în bannerul lunii închise. Rămas: proba vizuală în PDF și în aplicația pornită 2026-10-30: neverificată manual proba vizuală a amprentei în PDF. |
| F12-T05 | Motivul scris de utilizator la închiderea și redeschiderea lunii, în locul textelor fixe din cod | gata | Claude | 0.66.0: dialog în Pontaj, motiv obligatoriu și în backend, avertizare despre amprentă la redeschidere |
| F12-T06 | „Verifică luna”: constatările lunii înainte de închidere | gata | Claude | 2026-11-13, la cererea lui Ioan Tuns (lista 0.93), 0.93.4, ramura F12-T06-verifica-luna. Pontaj › Mai multe › **Verifică luna**: valorile necalculate pe motiv (cu mărcile), programele cu pauză nestabilită, absențele în așteptare, anul fără sărbători, angajații activi fără înregistrări, luna deja închisă; cele mai grave primele; avertisment pentru modificările nesalvate. Nu schimbă nimic. Serviciul `VerificaLuna`, App, dialog. Teste: datebaza (pauză, necalculat primul, fără înregistrări), Edge implicit (dialog, nesalvate). |

## Proba de concordanță 1.0.30

Octombrie 2026, numai date fictive. Proba folosește scenariul `dateGarziDetaliat`, o gardă de 24 h înregistrată în schiță pe 17 octombrie și un sold inițial de 90 de minute pentru `DEMO-R01`. A închis luna, a verificat amprenta și refuzul editării, apoi a citit grila, foaia **Pontaj Lunar** din registrul XLSX și PDF-ul **Pontaj detaliat**. Au fost randate și extrase ambele variante de PDF, cu font de test. Opțiunea de afișare a zerourilor golește celulele cu zero și păstrează celelalte valori. Pentru `DEMO-R01`, grila și PDF-ul arată `CO=2`, `L Început=1,5 h` și `L FIN=−136,5 h`. Excel confirmă `CO=2` și nu include coloanele de sold.

| Caz de regresie | Rezultat observat pe `1a5793a` |
| --- | --- |
| Marcă de gardă cu două ture de 24 h, una numai în Planificare și alta în schiță | Pentru `GARDA-R01`, grila arată `T=24 h`, PDF-ul arată `T=48 h`, iar Excel arată `24 h` la ore lucrate. Verificarea unui raport de efectiv trebuie să distingă garda doar planificată de cea înregistrată în schiță. |
| Marcă inactivă cu pontaj în luna verificată | `DEMO-R02` apare în PDF cu `T=7 h`. Foaia Excel omite marca. După stabilirea domeniului dorit, ambele exporturi trebuie comparate pentru aceeași populație. |
| Valoare neaplicabilă pe marca de gardă și valori zero reale | `ZNL` pentru `GARDA-R01` este gol în grilă și PDF, dar `0` în Excel. Pentru `DEMO-R01`, orele de gardă sunt de asemenea neaplicabile și apar `0` în Excel. Verificarea formatului trebuie să distingă zero de valoarea neaplicabilă. |

Șabloanele de probă, cele două PDF-uri, textul extras și registrul fictiv sunt în `build/bin/F12-T07-proba/`. Pentru reluare în checkout-ul `1a5793a`, copiază `proba_concordanta_f12_test.go.txt` ca `internal/rapoarte/proba_concordanta_f12_test.go` și `probaConcordantaF12.test.ts` în `frontend/src/`, setează `PONTIX_PROBA_F12` la calea absolută a directorului de probă și rulează `go test ./internal/rapoarte -run '^TestProbaConcordantaF12$' -count=1 -v`, apoi `npm test --prefix frontend -- src/probaConcordantaF12.test.ts`.
