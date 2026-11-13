# F16-T52 · Lotul 2: filtre Absențe și criteriile regulilor

Data: 2026-11-13. Responsabil: Codex. Ramura: `F16-T52-filtre-absente-criterii`. Aplicația: 1.0.3, manual ediția 1.77. [D110](decizii/D110-filtre-locale-absente-criterii.md) rămâne propusă.

## Realizat

- [x] Filtrele persoană/categorie/aprobare/căutare sunt lângă evidența Pe zile/Pe cereri, fără aparența unui efect global.
- [x] Rezumat explicit cu anul, filtrele, starea înregistrărilor și numărul zilelor afișate.
- [x] Resetarea evidenței golește cele patru criterii și revine la Active; nu schimbă anul sau celelalte vederi.
- [x] Sumarul are persoană și resetare proprii. Filtrarea evidenței nu restrânge soldurile anuale; logica soldurilor nu a fost modificată.
- [x] Gantt-ul declară filtrele locale, domeniul indicatorilor anuali și numărul persoanelor afișate. Resetarea golește compartimentul/suprapunerile și păstrează scara.
- [x] În Toate secțiunile, controalele sunt lângă conținutul afectat. În vederile individuale nu sunt afișate filtrele evidenței pentru Sumar/Gantt.
- [x] Formularul nou folosește persoana din vederea relevantă; un filtru ascuns din evidență nu precompletează un formular deschis din Gantt. Deschiderea cu persoană/perioadă din Pontaj aduce utilizatorul la evidență.
- [x] Regulile condiționate folosesc „Cui se aplică regula”, nu denumirea de filtre pentru afișare.
- [x] Eliminarea criteriilor este explicată ca extindere posibilă; lipsa criteriilor înseamnă lipsa restricțiilor profesionale, cu celelalte condiții ale regulii păstrate.
- [x] Numărul persoanelor corespunzătoare este rezumat al listei curente, fără a fi prezentat ca rezultat de calcul. Editarea cere în continuare salvarea configurației.
- [x] Textele ro/en, manualul și marcajele celor trei analize actualizate.

Nu s-au modificat procente, factori, interpretări salariale, motorul `internal/calcul`, rapoarte sau migrări. Filtrul Active/Inactive/Toate al regulilor rămâne filtru de afișare; criteriile din interior rămân configurație salvată.

## Probe și rezultate

Scenariu nou: `node verificari/interfata.mjs --filtre-absente-criterii`, reluat și cu `--en` în tema întunecată. Punte Wails simulată, două persoane de probă în compartimente distincte, CO/CM, aprobări diferite și o înregistrare inactivă.

- Combinația persoană/categorie/aprobare/text produce o singură zi și o singură cerere; combinația contradictorie produce zero rânduri.
- Sumarul este identic înainte/după filtrarea evidenței. Selectorul Sumarului restrânge numai Sumarul. Compartimentul și suprapunerile restrâng numai Gantt-ul.
- Resetările sunt independente, starea evidenței revine la Active și scara Gantt-ului se păstrează. Filtrarea nu apelează salvarea absențelor.
- Criteriul Conducere arată 1 din 12 persoane; eliminarea lui arată 12 din 12, fără salvare implicită. Confirmarea configurației păstrează factorul/sursa/coloana și toate celelalte opțiuni.
- Build frontend trecut; avertismentele existente ale dependenței PDF și pachetelor mari rămân.
- `npm test`: 56 teste trecute, unul sărit. `gofmt -l -w .`, `go vet ./...` și `go test ./...`: trecute.
- Regresii Edge: `--ux30`, `--pontaj-absente`, `--nomenclatoare` trecute.

Capturi finale ro: `build/bin/verificare-ui-2026-11-13T12-44-46-068Z`; en/dark: `build/bin/verificare-ui-2026-11-13T12-44-43-576Z`. Celelalte probe: `verificare-ui-2026-11-13T12-40-55-188Z` (UX30), `verificare-ui-2026-11-13T12-42-16-113Z` (Pontaj–Absențe), `verificare-ui-2026-11-13T12-42-18-293Z` (nomenclatoare). Artefacte locale, negarantate în alte clone.

În lucru, un build npm pornit din rădăcină a eșuat fiindcă package.json este în frontend; reluat corect. O probă UI pornită înaintea terminării rebuildului nu a găsit dist/index.html; reluată după finalizare, cu succes. Separatorul nume/marcă din selectorul nou a fost verificat și corectat în UTF-8 după editarea prin pipeline PowerShell.

Nu s-au folosit date reale. Nu s-a făcut probă cu operatorul în WebView2, la DPI Windows sau cu cititor de ecran. Probele Edge verifică interfața, iar testele Go existente verifică separat backendul.

## Dependențe

Verificări repetate conform D007: Go stabil 1.27.4, npm fără actualizări. Modulul declarat SQLite WASM a trecut de la 6.6.35401 la 6.7.35401 în commitul separat `c0fee12` (aplicație 1.0.2); gofmt, go vet și toate testele Go au trecut înaintea commitului. Celelalte versiuni mai noi din graful extins sunt dependențe upstream/de unelte, fără a fi adăugate artificial ca cerințe ale aplicației. Nu s-au introdus biblioteci noi.

## Predare

Continuare realizată: [lotul 3, Planificare compactă în 1.0.4](rezultate-F16-T53.md). Următorul lot comun este continuitatea între ecrane.

Build desktop complet din commitul `4fca17e`, prin `build.ps1` cu Wails CLI 2.17.1 (`go run github.com/wailsapp/wails/v2/cmd/wails@v2.17.1`, fără instalare globală): `build/bin/pontix-1.0.3-20261113-144706-25fc7d1987654f659c8ae777e3caf907/pontix.exe`. Manualele MD/HTML/PDF sunt generate pentru 1.0.3, ediția 1.77 și același commit; ZIP alături. Scriptul a verificat versiunea produsului și a scris manifestul cu sumele fișierelor. Arborele Git a rămas curat după build.

Lotul 2 este implementat și verificat automat. Lotul 3 a fost realizat ulterior în F16-T53. Rămân proba operatorului și lotul 4: continuitatea între ecrane. Resetarea globală a tuturor filtrelor aplicației și restul recomandărilor vizuale nu sunt marcate ca rezolvate.
