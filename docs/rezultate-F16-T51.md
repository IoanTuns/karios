# F16-T51 · Primul lot comun UI/UX/meniuri

Data: 2026-11-13. Responsabil: Codex. Versiune: 1.0.1. Ramura: `F16-T51-domeniu-operatii`. [D109](decizii/D109-domeniu-operatii-filtre.md) rămâne propusă.

## Implementat

- [x] Angajați: totalul selecției, persoanele vizibile și ascunse de filtre sunt afișate împreună.
- [x] Angajați: verificarea categoriei și a listei complete, cu nume/marcă și persoanele ascunse marcate, înainte de atribuirea în lot.
- [x] Angajați: anularea nu scrie și nu pierde selecția; eroarea apare în dialog, păstrează lista și permite reluarea.
- [x] Planificare: explicație înainte de previzualizare că publicarea nu este restrânsă de filtrele persoanelor sau selecția grilei.
- [x] Planificare: perioada și secțiunea, numărul pozițiilor/persoanelor și persoanele ascunse sunt explicite în previzualizare; rezultatul fiecărei poziții rămâne vizibil.
- [x] Închiderea/redeschiderea lunii: efectul întregii luni este explicit; numărul filtrat este etichetat drept persoane vizibile, nu total afectat.
- [x] Texte ro/en, versiunea aplicației și Wails 1.0.1, manual revizuit ediția 1.75.

Comportamentul backend este păstrat: `SeteazaStareLuna` primește an/lună/stare/motiv și nu primește filtre; publicarea primește pozițiile active din secțiunea și luna alese. Nu s-au modificat calcule, procente, rapoarte sau migrări.

## Verificare

Scenariul nou `node verificari/interfata.mjs --domeniu-operatii` folosește două persoane fictive și două secțiuni de programe. Verifică:

1. Selectarea ambelor persoane și căutarea uneia: total 2, vizibile 1, ascunse 1.
2. Lista completă și categoria în confirmare, fără apel de scriere înainte de confirmare.
3. Anulare fără scriere, eșec de atribuire fără pierderea selecției, apoi reluare cu exact aceleași ID-uri și categoria aleasă.
4. Publicarea tuturor programelor include și persoana ascunsă; schimbarea secțiunii limitează pozițiile la secțiunea aleasă.
5. Închiderea dintr-o grilă cu o singură persoană vizibilă explică domeniul lunar, nu scrie la anulare și trimite anul/luna corecte la confirmare.

Este o probă a interfeței cu punte Wails simulată, nu dovada modificării bazei reale. Backendul este verificat separat prin testele Go existente.

## Dependențe și mediu

Go stabil verificat prin `https://go.dev/VERSION?m=text`: 1.27.4, identic cu toolchain. `npm outdated` reluat cu acces la rețea: fără actualizări. `go list -m -u all` reluat cu acces la rețea: modulele cerute explicit în `go.mod`, directe și indirecte, nu au actualizări semnalate; graful extins include versiuni mai noi pentru dependențe ale uneltelor/upstream care nu sunt fixate ca cerințe ale aplicației. Nu se adaugă cerințe artificiale pentru acestea. Fără modificări de dependențe în acest lot.

Primele încercări în sandbox pentru rețea/cache/baze temporare au eșuat; reluările în afara sandboxului au trecut.

Rezultate finale: build frontend trecut (avertismentele PDF/module externalizate și pachete mari rămân cele existente); `gofmt -l -w .` trecut; `go vet ./...` și `go test ./...` trecute; `npm test`: 56 teste trecute și unul sărit. Edge: `--domeniu-operatii` ro și `--domeniu-operatii --en` (tema întunecată) trecute, plus regresiile `--ux30` și `--pontaj-absente`. Capturi inspectate la 1024×640. În prima captură, simularea folosea o stare de publicare inexistentă; corectată în `NOUA`, apoi proba și capturile reluate cu succes. Nu s-au modificat testele de referință.

Artefacte locale finale: `verificare-ui-2026-11-13T11-28-07-096Z` (ro), `verificare-ui-2026-11-13T11-29-09-373Z` (en/dark), `verificare-ui-2026-11-13T11-26-30-077Z` (UX30), `verificare-ui-2026-11-13T11-28-05-307Z` (Pontaj–Absențe), toate în `build/bin/`. Proba operatorului în WebView2 și pe date operaționale nu a fost făcută.

Build desktop complet din commitul `d1dc0d2`, prin `build.ps1`, cu Wails CLI 2.17.1: `build/bin/pontix-1.0.1-20261113-133120-391d46cedf144966912dd3c73694ec9d/pontix.exe`. Alături sunt manualele MD/HTML/PDF 1.0.1, ediția 1.75, cu același commit; arhiva `.zip` este lângă director. Scriptul a verificat produsul/versiunea executabilului și a generat manifestul cu sumele fișierelor. Pachet local pentru probă, fără publicare.

Primul build complet a folosit CLI-ul global 2.17.0. Încercarea de compilare locală a CLI-ului prin `go build -mod=readonly` a fost refuzată din cauza sumelor unor dependențe ale uneltei, nefolosite de aplicație. Fără schimbări în go.mod/go.sum, buildul final a fost refăcut cu o funcție PowerShell temporară `function wails { & go run github.com/wailsapp/wails/v2/cmd/wails@v2.17.1 @args }`, urmată de `./build.ps1`. Nu s-a instalat sau schimbat CLI-ul global. Arborele Git a rămas curat după build.

## Ce urmează, din planul comun

| Lot | Stare | Următorul pas |
| --- | --- | --- |
| 1. Domeniul selecției/publicării/închiderii | gata | Proba operatorului și integrare numai cu aprobarea omului. |
| 2. Filtre Absențe și criterii ale regulilor | gata, F16-T52, 1.0.3 | [Rezultate și verificări](rezultate-F16-T52.md); proba operatorului. |
| 3. Compactarea Planificării | gata, F16-T53, 1.0.4 | [Cinci persoane la 1024×640, zece la 1440×900](rezultate-F16-T53.md); proba operatorului. |
| 4. Continuitatea între ecrane | gata, F16-T54, 1.0.5 | [Perioadă comună, corecturi și reverificare](rezultate-F16-T54.md); proba operatorului și limitele rămase. |
| 5. Meniuri și filtre consecvente | gata, F16-T55, 1.0.6 | [Setări, meniuri, resetări și căutare](rezultate-F16-T55.md); limitele detaliate și proba operatorului. |
| 6. Lizibilitate și învățare | parțial, F16-T56, 1.0.7 | [Probe automate și remedieri](rezultate-F16-T56.md); [DPI Windows și operator](proba-lizibilitate-operator.md) rămân de făcut în F16-T57. |

F16-T51 nu a rezolvat aglomerarea Planificării; aceasta a fost tratată ulterior în F16-T53, conform tabelului. Resetarea globală a filtrelor și restul recomandărilor încă deschise nu sunt marcate ca rezolvate.
