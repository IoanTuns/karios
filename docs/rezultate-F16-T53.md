# F16-T53 · Lotul 3: Planificare compactă

Data: 2026-11-13. Responsabil: Codex. Ramura: `F16-T53-planificare-compacta`. Versiune: 1.0.4, manual ediția 1.78. [D111](decizii/D111-planificare-compacta.md) rămâne propusă.

## Realizat

- [x] Perioada, salvarea și publicarea rămân la vedere într-o bară compactă.
- [x] Filtre într-un panou retractabil, cu număr și rezumat al valorilor active în afara panoului. Resetarea păstrează anul/luna și secțiunea de programe.
- [x] Editarea selecției într-un panou lângă grilă, cu persoanele și perioada vizate; aceleași programe, absențe, adăugare program și anulare/refacere.
- [x] Escape închide panoul și restabilește focusul; clicul în exterior îl închide. Panoul și meniul Mai multe nu rămân deschise simultan.
- [x] Mai multe grupează rapoarte, verificări, navigare/reîncărcare și afișare. Densitățile Compact/Normal/Aerisit păstrează lățimile de 44/52/62 px ale zilelor.
- [x] Grila lunară ocupă spațiul disponibil al ferestrei, cu derulare internă, antet și nume fixe. Celelalte vederi păstrează derularea paginii.
- [x] Paddingul generic al celulelor și spațiile din nume/categorie sunt eliminate selectiv, fără micșorarea fonturilor. Antetul pe ecrane mici urmează forma compactă a Pontajului.
- [x] Selecția și inspecția sunt lângă grilă; data inspecției folosește formatterul comun.
- [x] Corectat defectul găsit de proba de tastatură: focusul mutat de Shift+Săgeată nu mai restrânge selecția la o celulă.
- [x] Explicația scurtă a domeniului publicării rămâne vizibilă; dialogul păstrează domeniul complet din F16-T51.
- [x] Texte ro/en, manual și marcaje în cele trei analize.

Nu s-au modificat calcule, rapoarte, migrări sau domeniul operațiilor backend.

## Măsurători finale

Scenariul `node verificari/interfata.mjs --planificare-compacta` folosește date fictive, zece persoane active cu categorii afișate și două programe în plan (G24/S7). Densitate Normal, mărire 100%, panouri închise, fără alerte de eroare. Aceleași rezultate în ro și en/dark:

| Fereastră | Înălțimea paginii | Grilă sus/jos | Antet grilă | Rând normal cu categorie | Persoane complet vizibile |
| --- | --- | --- | --- | --- | --- |
| 1024×640 | 640 px | 323 / 604 px | 48 px | 41 px | 5 |
| 1440×900 | 900 px | 368 / 864 px | 48 px | 41 px | 10 |

Fără derulare orizontală a paginii. Tabelul derulează pe ambele axe în propriul container. În auditul 1.0.0, la 1024×640 primul angajat nu se vedea, antetul grilei începea la aproximativ 581 px, iar pagina avea 1387 px.

Ținta de cinci persoane privește starea obișnuită măsurată, cu cel puțin cinci rezultate. Panourile deschise suprapun grila; texte lungi, alerte, alte măriri sau DPI Windows pot reduce spațiul disponibil. Alertele existente nu sunt ascunse pentru a obține măsurătoarea.

## Probe

- Scenariu nou ro/en-dark: geometrie la două rezoluții, antet/nume fixe după derulare, cele trei densități, filtre și valori active, resetare fără schimbarea perioadei/secțiunii, Escape/focus, clic exterior, selecție extinsă cu tastatură, aplicare program la două persoane, anulare/refacere, salvare și previzualizarea întregului plan.
- Regresii: UX30, domeniul operațiilor F16-T51 și programe multiple trecute.
- Build frontend trecut, cu avertismentele existente despre dependența PDF și pachete JavaScript mari.
- `npm test`: 56 teste trecute, unul sărit. `gofmt -l -w .`, `go vet ./...`, `go test ./...`: trecute.
- Probe cu punte Wails simulată, nu cu date operaționale; backendul este verificat separat de testele Go. Proba operatorului în WebView2/DPI Windows rămâne de făcut.

Capturi și măsurători ro: `build/bin/verificare-ui-2026-11-13T13-08-43-117Z`; en/dark: `build/bin/verificare-ui-2026-11-13T13-06-15-783Z`. Regresii: `verificare-ui-2026-11-13T13-01-54-572Z` (UX30), `verificare-ui-2026-11-13T13-07-04-887Z` (domeniu), `verificare-ui-2026-11-13T13-07-05-694Z` (programe multiple). Artefacte locale, negarantate în alte clone.

Prima probă cu categorii afișate a arătat numai trei rânduri, deși cazul fără categorii arăta șase; spațiile din celulele de nume au fost corectate. Proba de antet a fost ajustată să măsoare celula fixată efectiv, nu părintele thead. Proba tastaturii a identificat defectul real de focus/selecție, corectat în componentă; nu s-au relaxat aserțiunile sau schimbat testele de referință.

## Dependențe și predare

Build desktop complet din commitul `4ba3585`, prin `build.ps1`: `build/bin/pontix-1.0.4-20261113-151135-c7196fca7e8b427a9b51bc9a738de81e/pontix.exe`. Manualele MD/HTML/PDF sunt generate pentru 1.0.4, ediția 1.78, cu același commit. ZIP alături. Versiunea produsului și manualele au fost verificate de script; manifestul conține sumele fișierelor. Arborele Git a rămas curat după build. Fără push, merge sau publicare.

Verificate din nou Go stabil (`go.dev/VERSION?m=text`: 1.27.4), modulele prin `go list -m -u all` și npm prin `npm outdated`: fără actualizări pentru cerințele declarate ale aplicației. Versiunile mai noi din graful extins al uneltelor/upstream nu sunt adăugate artificial ca cerințe ale proiectului. Wails CLI pentru build este fixat la 2.17.1 prin `go run`, fără instalare globală.

Lotul 3 este realizat și verificat automat. Urmează proba operatorului și lotul 4: continuitatea între ecrane (perioadă, sincronizare și acces la corecturi din verificări). Resetarea globală în toate ecranele, simplificarea generală a Setărilor și restul recomandărilor vizuale rămân deschise.
