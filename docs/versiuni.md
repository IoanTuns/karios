# Versiuni

Istoricul versiunilor aplicației, cea mai nouă prima ([D009](decizii/D009-versionare.md)). Fiecare commit care schimbă codul crește versiunea din `internal/versiune/versiune.go` și adaugă aici o secțiune `## X.Y.Z · AAAA-LL-ZZ`.

Pe lângă versiunea aplicației, fiecare raport și fiecare schimbare a bazei de date au versiunea lor; ele se trec în secțiunea versiunii aplicației care le aduce.

## 1.0.44 · 2026-12-29

- F09-T54 (I184, D136): codul formularului / ediția apare ca coloană dedicată în **Setări › Definire rapoarte** și lângă denumirea fiecărui model în selectorul **Rapoarte**; poziția codului în subsol (`Stânga`, `Centru`, `Dreapta`, implicit `Dreapta`) este configurabilă per model fără migrare BD. Raport flexibil v33 (`raport-flexibil-v33.json`).

## 1.0.43 · 2026-12-29

F16-T81. Import nativ al imaginilor PNG și JPEG în model și redare în antet și subsol. Raport flexibil 32.

## 1.0.42 · 2026-12-28

- F16-T80. Contractul se aplică în pontaj, planificare, sold, import și rapoarte. Migrarea 0045 urmează migrărilor 0043 și 0044 din main. Versiuni rapoarte Pontaj 26, Detaliat 31, Fișă 25, Absențe 18, Gărzi 18 și Flexibil 31.
- F16-T78 și F16-T79. Previzualizare cu derulare orizontală și distribuirea automată a coloanelor. Versiunile intermediare 1.0.37–1.0.41 de pe ramura Codex sunt reunite aici.

## 1.0.40 · 2026-12-07

- F09-T53: antet și subsol în trei zone, plus cod formular / ediție pentru rapoarte și tipizate (migrarea 0044). Tipizatele au previzualizare din editor și recapitularea lotului cu avertizare pentru coduri lipsă. Salvarea și tipărirea folosesc PDF-ul previzualizat, verificat la numărul de pagini.

## 1.0.39 · 2026-12-07

- F16-T77: aliniate tipurile Wails generate pentru `tipizate.Sablon` / `tipizate.Fisa` (`models.ts`, `App.d.ts`, `App.js`) și conversia `createFrom(...)` în `Tipizate.tsx` pentru buildul de producție Windows (`build.ps1`).

## 1.0.38 · 2026-12-07

- F16-T77 (I179, I180, I181): îmbunătățiri UI/UX/GUI/CX în **Tipizate lunare** și **Definire tipizate** (rezumat filtre active și indicare pagini selectate ascunse cu resetare rapidă, stare de generare PDF, blocare `ocupat` și afișarea erorilor în dialogul de previzualizare, eliminare emoji din butoane, sumar live + confirmare la Import JSON, dialog nativ `SaveFileDialog` la Export JSON, miniatură siglă + sumă `%` coloane, buton **Deschide PDF-ul salvat** și **Încarcă model de pornire**) și înlocuirea tuturor dialogurilor native `window.confirm` rămase în aplicație (11 ecrane + `Parasire`) cu `<DialogConfirmare>` unitar, plus protecție la modificări nesalvate în **Definire tipizate**.

## 1.0.37 · 2026-12-06

- F09-T49 (I178, D131, migrare BD `0043_tipizate_lunare.sql`): adăugat ecranul separat **Tipizate lunare** în meniul principal și fila **Setări › Definire tipizate** (CRUD șabloane și fișe, antet grafic, import/export JSON). Operatorul poate alege luna/anul, marcarea weekendurilor și sărbătorilor legale, filtrarea după compartiment sau șablon și numărul de copii per pagină (`0..50`), generând un singur PDF combinat A4 (previzualizare pe tot ecranul, salvare sau deschidere directă pentru tipărire).

## 1.0.36 · 2026-12-06

- F16-T76 (I168, I177): exportul Excel al registrului de pontaj (`v1.7.0`, referințe RO/EN noi) păstrează diferența dintre `0` și valoare neaplicabilă (`—`, de ex. ZNL pe marca de gardă și ore de gardă pe contract obișnuit) în ambele foi și afișează pe rândul A3 linia de proveniență (perioadă, sursă, model, starea lunii). Înlocuit `window.confirm` cu `<DialogConfirmare>` în `FormularAngajat` și actualizată fișa de probă operator (`proba-lizibilitate-operator.md`).

## 1.0.35 · 2026-12-06

- F16-T75: coloanele de selecție, nume și marcă din Angajați rămân alăturate la derularea orizontală și în ferestre înguste.

## 1.0.34 · 2026-12-06

- F16-T74: registrul Excel se exportă după salvarea reușită a editărilor din Pontaj. Dialogul afișează perioada și numărul mărcilor incluse. În Rapoarte, exportul are o etichetă proprie, iar o marcă selectată și exclusă manual poate fi reinclusă direct.

## 1.0.33 - 2026-12-06

- Setări și arhitectură frontend (F16-T68–F16-T72): extragerea `Setari.tsx` în modul `lazy()` și modularizarea stilurilor de Setări în `styles/setari.css`; redenumire inline pentru Secții și Departamente (`RedenumesteSectie`, `RedenumesteDepartament`) cu jurnal de audit și teste Go; înlocuirea `window.confirm` cu `<DialogConfirmare>` în `SetariLimba`, `Nomenclatoare`, `ReguliPontaj` și `CategoriiProgram`; căutare rapidă în Setări („Găsește o setare…”), sincronizarea selectorului de limbă din bara laterală cu `Limbi()` și ascunderea butonului Panou lunar în ecranele de Setări.

## 1.0.32 - 2026-12-06

- Excludere manuală a mărcilor din PDF și Excel de pontaj. Mărcile inactive sunt eligibile implicit. Pontaj lunar v25, Pontaj detaliat v30, raport flexibil v29 și registru Excel v1.6.0.

## 1.0.31 - 2026-12-06

- Pontaj detaliat pentru lunile închise folosește valorile din grila Pontaj. Gărzile prezente doar în Planificare sunt vizibile în Grafic gărzi. Pontaj detaliat v29 și raport flexibil v28.

## 1.0.30 - 2026-12-05

- Setări (F16-T65, F16-T66, F16-T67): sub-filele *Limbă*, *Export salarizare* și *Despre* ocupă toată lățimea disponibilă, tabelele din *Export* și *Limbă* au derulare orizontală sigură, iar grila *Setări* trece pe o coloană pe ferestre înguste. Ierarhie vizuală distinctă între filele principale și sub-filele din *General*, `<ConfigurareGhidata>` mutat în *Normă și structură*, etichete ARIA distincte și `aria-label` pe butoanele `↑`/`↓`. Montare la cerere pentru *Copii de siguranță*, *Limbă*, *Export salarizare* și *Despre*, protecție pentru modificări nesalvate în *Export*, *Normă* și *Nomenclatoare*, și sincronizare a selectorului de secție la adăugarea primei secții.

## 1.0.29 - 2026-12-05

- Asistent AI: previzualizarea ștergerilor de ture, confirmarea planului cu domeniul complet, starea anulată în conversație și reluarea editabilă a cererilor eșuate sau oprite.

## 1.0.28 - 2026-12-05

- Rapoarte: afișarea zerourilor și coloana Nr. crt. pe model, editarea directă a titlului PDF cu câmpuri pentru lună și semnalizarea coloanelor care s-au schimbat. Raport flexibil v27.

## 1.0.27 - 2026-12-05

- Actualizări de întreținere pentru SQLite, criptografie, traduceri, compilarea frontend și dependențele tranzitive compatibile.

## 1.0.26 - 2026-11-26

- Actualizări de întreținere ale dependențelor tranzitive Go și npm.

## 1.0.25 - 2026-11-26

- Actualizări de întreținere pentru SQLite, Goose și dependențele frontend.

## 1.0.24 - 2026-11-26

- Rapoarte: selecție multiplă în filtrele profesionale, confirmare cu deschiderea fișierului salvat și previzualizare pe toată fereastra.

## 1.0.23 - 2026-11-24

F09-T43, actualizare separată de dependențe. @types/react 19.3.0 → 19.3.1. Manual revizuit pentru această versiune.

## 1.0.22 - 2026-11-24

F09-T43. Rapoartele flexibile afișează intervalele cerut și efectiv, semnalează sărbătorile lipsă lângă marginile extinse și deschid calendarul din previzualizare. Confirmarea importului arată datele lipsă. Celulele cu data vizibilă din luna vecină sunt marcate în raport și export. Previzualizarea afișează timpii etapelor de generare. Raport flexibil 26, manual 1.95.

## 1.0.21 - 2026-11-24

F07-T45. Calendarul arată câte date din lista națională sunt prezente și câte lipsesc. Acțiunea indică numărul de date care se pot adăuga, iar o listă completă are mesaj propriu. Manual 1.94.

## 1.0.20 - 2026-11-24

F07-T44. Butonul de completare a sărbătorilor legale, dialogul și nota calendarului afișează anul selectat. Manual 1.93.

## 1.0.19 - 2026-11-24

F09-T41. Extinderea raportului include zilele libere consecutive imediat înainte sau după lună, inclusiv când prima sau ultima zi din lună este lucrătoare. Cu bifa de final activă și sărbătorile configurate, raportul pentru decembrie 2026 include 1–3 ianuarie 2027. Raport flexibil 25, manual 1.92.

## 1.0.18 - 2026-11-24

F09-T39, actualizare de dependențe. Go: Echo 4.16.5 → 4.16.6, go-sqlite3 0.37.0 → 0.38.0, mscfb 1.0.9 → 1.0.10, stringprep 1.0.4 → 1.0.5 și x/net 0.62.0 → 0.63.0. Frontend: i18next 27.1.2 → 27.2.7, react-i18next 18.0.1 → 18.0.3 și Vitest 5.1.0 → 5.1.1. Go-retry rămâne la 0.5.0 din cauza incompatibilității cu Goose 3.30.1. Manualul a fost revizuit pentru această versiune.

## 1.0.17 - 2026-11-24

F09-T39. Modelele rapoartelor flexibile au bife independente pentru grupurile de zile libere de la începutul și finalul lunii. Modelele existente moștenesc opțiunea comună pentru fiecare margine. Parametrii SQL se extind după bife, iar totalurile rămân aferente lunii selectate. Raport flexibil 24, manual 1.91.

## 1.0.15 - 2026-11-15

F16-T64. Căutarea Angajatului filtrează acum și evidența Pe zile/Pe cereri, nu doar selectorul. Fără potriviri, tabelul nu mai rămâne complet. Selectorul și evidența folosesc același rezultat; numele apropiate pentru o literă lipsă/greșită sunt marcate distinct, numai în absența rezultatelor exacte. Mărcile nu sunt aproximate. Căutarea activă apare în rezumat, se combină cu celelalte filtre și golește selecția de rânduri ca acestea. Manual ediția 1.89, ro/en; fără schimbări ale datelor/calculului.

## 1.0.14 - 2026-11-15

F16-T64, commit separat de dependențe: Echo v4.16.4 → v4.16.5 și i18next 27.1.1 → 27.1.2, versiuni patch stabile identificate la verificarea D007. Go stabil rămâne 1.27.4. Manual revizuit, fără modificări de conținut. Remedierea filtrării urmează separat.

## 1.0.13 - 2026-11-13

F16-T62. După anularea reușită a absențelor, retragerea pozițiilor din Planificare sau anularea unei operații AI, persoanele și zilele cunoscute au legături către celula din Pontaj. Navigarea filtrează persoana, selectează/focalizează ziua și păstrează protecția editărilor nesalvate. Legăturile nu restaurează automat programe. Paginare pentru loturi mari, ținte duplicate eliminate. Manual ediția 1.87, ro/en; fără schimbarea anulărilor sau calculelor din backend.

## 1.0.12 - 2026-11-13

F16-T61. Asistentul AI separă persoanele afectate de filtrele tabelului de previzualizare. Rezumatul arată afișate/total și domeniul complet al aplicării/exportului; excepțiile explică pozițiile identice. Resetare locală, fără schimbarea planului. Manual ediția 1.86, ro/en.

## 1.0.11 - 2026-11-13

F16-T63. Selectorul Angajat din evidența Absențelor are căutare după nume/marcă fără diacritice, cu termeni în orice ordine. Tastarea restrânge opțiunile, alegerea rămâne explicită; persoana selectată se păstrează chiar fără potrivire. Număr de rezultate, golire/Escape și resetare locală. Manual ediția 1.85, ro/en; fără modificări ale datelor/calculului.

## 1.0.10 - 2026-11-13

F16-T60. Generarea rapoartelor grupează separat Model și limbă, Date și persoane (inclusiv criteriile profesionale) și Paginare. Se păstrează parametrii, blocarea copiei editate și documentele/orele generate. Manual ediția 1.84, ro/en.

## 1.0.9 - 2026-11-13

F16-T59. Schimburi afișează lista și filtrele înaintea administrării. Clasificările și precompletarea sunt separate într-o zonă expandabilă, cu explicația operațiilor de scriere. Handler-ele, filtrele și datele sunt păstrate. Manual ediția 1.83, ro/en.

## 1.0.8 - 2026-11-13

F16-T58, UX100-05. Pontaj → Mai multe → Afișare permite Ore sau Ore și cod program, cu preferință locală și implicit numeric. În modul opțional, orele rămân în câmp, iar codurile configurate apar dedesubt; orele manuale și absențele nu primesc coduri inventate. Rapoartele, exporturile, totalurile, copierea și datele salvate nu folosesc preferința de afișare. Texte ro/en, manual ediția 1.82. Fără schimbări de calcul, conținut al rapoartelor sau bază de date.

## 1.0.7 - 2026-11-13

F16-T56, partea automată a lotului 6. Legendele și informațiile de operare folosesc minimum 12 px; legăturile și butonul de sumar au suprafețe de minimum 24 px. Butonul sumarului și navigarea Setări folosesc culorile temei, iar focusul folosește accentul temei. Butonul de sumar are etichetă accesibilă; simbolul decorativ al propunerilor AI nu este citit separat. Poziționarea butonului păstrează grila compactă. Probe distincte de densitate emulată și zoom al aplicației; fișă separată pentru DPI Windows și operator, încă de făcut în F16-T57. Manual ediția 1.81; fără schimbări de calcul, rapoarte sau bază de date.

## 1.0.6 - 2026-11-13

F16-T55, lotul 5. Setări are o singură navigare secundară, încadrată pe rânduri. Pontaj grupează comenzile Mai multe și arată valorile filtrelor în afara panoului; resetarea include criteriile profesionale și starea persoanelor. Angajați, Rapoarte, Schimburi, Categorii de program și Jurnal au rezumat/resetare locală explicită. Perioada, selecția de atribuire și editările nesalvate se păstrează; Rapoarte păstrează și modelul/limba/paginarea, Jurnalul păstrează luna. Căutarea din Planificare ignoră diacriticele, iar sumarul nu mai afișează o persoană ascunsă de filtre. Texte ro/en, manual ediția 1.80. Fără schimbări de calcul, rapoarte sau bază de date.

## 1.0.5 - 2026-11-13

F16-T54. Luna de lucru este păstrată între Pontaj, Planificare și Rapoarte și afișată în antet. Verificarea lunii deschide persoana sau configurația relevantă, cu revenire și recitirea rezultatelor salvate. Navigarea aplică destinația numai după confirmarea modificărilor nesalvate; copia editabilă a raportului permite salvarea și reluarea după eroare. Evidența Absențelor poate fi filtrată pe lună. Explicații locale pentru sincronizare, anulare, redeschidere și regenerarea documentelor. Texte ro/en, manual ediția 1.79. Fără schimbări de calcul, conținut al rapoartelor sau bază de date.

## 1.0.4 - 2026-11-13

F16-T53. Planificarea folosește spațiul ferestrei pentru grila lunară: perioadă/salvare/publicare vizibile, filtre și editarea selecției în panouri retractabile, rezumat al filtrelor active și comenzi Mai multe grupate. Antetul și numele rămân fixe la derularea în grilă. Densitatea normală elimină spațiile verticale inutile fără micșorarea fonturilor. Shift+Săgeată păstrează selecția extinsă când se mută focusul. Manual ediția 1.78; fără modificări de calcul, rapoarte sau bază de date.

## 1.0.3 - 2026-11-13

F16-T52. Filtrele din Concedii și absențe au domeniu local explicit: evidența Pe zile/Pe cereri are filtre, rezumat și resetare proprii; Sumarul anual are selector separat de persoană, iar Gantt-ul explică filtrele locale și permite resetarea lor fără schimbarea scării. Căutarea sau aprobarea din evidență nu schimbă soldurile anuale. În Configurare pontaj, criteriile profesionale apar drept „Cui se aplică regula”, cu domeniu, numărul persoanelor corespunzătoare și explicația extinderii la eliminarea criteriilor. Fără schimbări de calcul, rapoarte sau bază de date. Texte ro/en și manual ediția 1.77.

## 1.0.2 - 2026-11-13

F16-T52, commit separat de dependențe: modulul `github.com/ncruces/go-sqlite3-wasm/v6` actualizat de la 6.6.35401 la 6.7.35401, conform verificării D007. Go 1.27.4 și pachetele npm declarate nu au actualizări semnalate. Manual revizuit, fără schimbări de conținut.

## 1.0.1 - 2026-11-13

F16-T51. Selecțiile Angajaților arată persoanele vizibile și ascunse de filtre; atribuirea categoriei în lot cere verificarea listei complete și confirmare. Publicarea Planificării explică domeniul întregii secțiuni de programe și afișează perioada și persoanele ascunse în previzualizare. Închiderea și redeschiderea lunii precizează efectul asupra întregii luni, independent de filtre. Textele sunt disponibile în română și engleză. Manual ediția 1.75. Fără modificări de calcul, rapoarte sau bază de date.

## 1.0.0 - 2026-11-13

F05-T29. **Pontix 1.0**, prima versiune pentru folosire curentă ([D009](decizii/D009-versionare.md)): proba de acceptanță (F05-T07) trecută pe 0.93.4, pe un PC curat, de pe stick USB și la actualizarea de la o versiune veche cu date. Codul este cel din 0.93.4; se schimbă doar versiunea și notele pentru utilizatori din pachet (ce face aplicația și limitele cunoscute). Fără migrări noi, fără schimbări de rapoarte.

## 0.93.4 - 2026-11-13

F12-T06. Pontaj › Mai multe › **Verifică luna** adună constatările lunii înainte de închidere: valori necalculate, programe cu pauză nestabilită, absențe în așteptare, calendar fără sărbători, angajați fără înregistrări.

## 0.93.3 - 2026-11-13

F04-T12 (I133). Programele cu modul pauzei ales se pot planifica și precompleta (norma se compară cu orele fără pauză), iar creditul absențelor „după program” scade pauza.

## 0.93.2 - 2026-11-13

F09-T37. În rapoartele SQL, tabelul de date `pontaj_detaliat` are coloana `total_OS` (ore suplimentare), care se poate adăuga în Pontaj detaliat din editorul vizual. Rapoartele flexibile 23.

## 0.93.1 - 2026-11-13

F08-T18. Coloanele care nu se aplică unui rând (regulă nedefinită, ZNL/OS la gărzi, TOCN/OS fără normă zilnică) apar goale; „—” rămâne doar pentru valorile care nu se pot calcula. Pontaj detaliat 28, exportul Excel 1.5.0.

## 0.93.0 - 2026-11-13

Începutul seriei 0.93 (finisare înainte de versiunea 1). F11-T23: regulile de planificare se pot șterge, cu confirmare și jurnal.

## 0.92.112 - 2026-11-12

F10-T03 ([D108](decizii/D108-export-salarizare-configurabil.md), propusă). Exportul pentru salarizare: modele configurabile (CSV sau Excel, coloane, separatori, zecimale, ore zecimal sau ore:minute), editate în Setări › General › Export salarizare; exportul din Pontaj › Mai multe. Doar ore și zile, câte un rând pe marcă. Migrarea 0042.

## 0.92.111 - 2026-11-12

F04-T05 ([D107](decizii/D107-ore-suplimentare-pauza-znl.md)). Pauza se configurează pe fiecare program: nu se scade, din total, la o oră fixă sau la mijlocul turei. Programele vechi cu pauză rămân necalculate până se alege modul. Migrarea 0041.

## 0.92.110 - 2026-11-12

F04-T04 ([D107](decizii/D107-ore-suplimentare-pauza-znl.md)). Coloana nouă **OS** (ore suplimentare): orele lucrate în fiecare zi peste norma zilnică; în weekend și în zilele libere toate orele; fără ore suplimentare la gărzi. Apare în grila Pontaj, în rapoartele SQL (`pontaj_totaluri.os`) și se configurează în Configurare pontaj. Rapoarte cu versiune nouă: Pontaj 24, Pontaj detaliat 27, Fișa individuală 24, rapoartele flexibile 22.

## 0.92.109 - 2026-11-12

F04-T11 ([D107](decizii/D107-ore-suplimentare-pauza-znl.md)). Zilele din calendar au un tip: sărbătoare legală sau zi liberă adăugată. O opțiune nouă în Configurare pontaj alege dacă zilele libere adăugate intră în ZNL (implicit da, ca până acum). Migrarea 0040.

## 0.92.108 - 2026-11-12

F03-T11 ([D106](decizii/D106-import-traduceri.md), propusă). Textele aplicației se pot corecta și se pot adăuga limbi noi din folderul `karios/traduceri`: în **Setări › General › Limbă** se scrie fișierul de lucru, se verifică și se importă în baza criptată (doar administratorul). Migrarea 0039.

## 0.92.107 - 2026-11-12

F04-T10 (I131, D105). Tabelele de tarif nefolosite (`categorii_ore`, `seturi_reguli`, `reguli_interval`) și codul lor au fost șterse; migrarea 0038. Fără schimbări pentru utilizator.

## 0.92.106 - 2026-11-12

F10-T07 (I132). În exportul Excel al pontajului, coloana de gardă are antetul „Ore gardă 200%”, ca în aplicație (înainte „Ore Noapte / Gardă” și „Ore Gărzi”). Versiunea exportului 1.4.0.

## 0.92.105 - 2026-11-12

F08-T17 (I066). Salvarea pontajului scrie celulele și jurnalul în loturi: o lună întreagă pentru 300 de angajați se salvează în circa 1,5 s în loc de 2,5–3 s. Auditul și jurnalul pe celulă rămân la fel.

## 0.92.104 - 2026-11-12

F02-T33 (I020). Generarea legăturilor Wails nu mai pregătește folderul de date și nu mai deschide baza. Fără schimbări pentru utilizator.

## 0.92.103 - 2026-11-12

F02-T31. goose 3.30.0 → 3.30.1 și interpolate 0.0.2 → 0.2.0 (noua versiune de goose o cere). Fără schimbări pentru utilizator.

## 0.92.102 - 2026-11-12

F02-T30. `frontend/wailsjs/go/models.ts` în forma lăsată de `build.ps1` (fără spații la sfârșit de rând), ca build-ul să nu mai modifice fișiere urmărite. Fără schimbări pentru utilizator.

## 0.92.101 - 2026-11-12

F14-T21. Dependențe indirecte actualizate: go-sqlite3-wasm 6.6.35401, echo 4.16.4, tiff 1.0.8. interpolate rămâne la 0.0.2 (0.2.0 nu e compatibilă cu goose 3.30). Fără schimbări pentru utilizator.

## 0.92.100 - 2026-11-12

F02-T30. Legăturile dintre interfață și Go (`frontend/wailsjs`) sunt exact ieșirea generatorului Wails, deci un build nu mai lasă fișiere modificate. Fără schimbări pentru utilizator.

## 0.92.99 - 2026-11-12

F09-T06. Rapoartele flexibile au și ele un test cu fișier de referință (versiunea 21), ca toate rapoartele standard. Fără schimbări pentru utilizator.

## 0.92.98 - 2026-11-12

F10-T06 (I130). Exportul Excel al pontajului are textele în cataloagele de traduceri și folosește limba implicită a rapoartelor; în engleză sunt traduse titlurile, foile, lunile și antetele. Versiunea exportului 1.3.0 (în română, conținut identic cu 1.2.0).

## 0.92.97 - 2026-11-12

F09-T02 ([D104](decizii/D104-pagina-pe-sectie.md), propusă). În **Rapoarte**, bifa nouă **O pagină nouă pentru fiecare secție** generează raportul pe secții (angajații fără secție la final) și unește PDF-urile, fiecare secție începând pe pagină nouă. Versiunile rapoartelor nu se schimbă.

## 0.92.96 - 2026-11-12

F10-T05. Exportul Excel al pontajului are un test cu fișier de referință (versiunea exportului 1.2.0, neschimbată): o schimbare nevăzută a conținutului nu mai trece de teste. Fără schimbări pentru utilizator.

## 0.92.95 - 2026-11-12

F03-T05, F03-T08 ([D103](decizii/D103-limba-retinuta-local.md), propusă). Limba interfeței se păstrează la următoarea pornire. În **Setări › General**, fila nouă **Limbă** alege limba interfeței și limba implicită a rapoartelor („La fel ca interfața”, română, engleză) și arată textele netraduse din fiecare limbă. Alegerile stau în `karios/webview`, ca tema.

## 0.92.94 - 2026-11-12

F04-T08, actualizarea dependențelor (D007): Go 1.27.3 → 1.27.4; goose 3.29.0 → 3.30.0, golang.org/x/crypto 0.58.0 → 0.59.0, x/image 0.47.0 → 0.48.0, x/sys 0.49.0 → 0.50.0, x/text 0.43.0 → 0.44.0 (indirect: x/sync 0.25.0, yaml 3.0.6); i18next 27.0.1 → 27.1.1, vite 8.3.6 → 8.3.8. Fără schimbări de funcționalitate.

## 0.92.93 - 2026-11-12

F04-T08 ([D102](decizii/D102-schimbarea-orei-configurabila.md), propusă). În **Setări › Configurare pontaj**, opțiunea nouă **Turele din nopțile cu schimbarea orei** alege între durata din program (implicit, ca până acum) și orele efective: o tură 19–07 are atunci 13 ore în noaptea din octombrie și 11 ore în cea din martie. Opțiunea nu se poate schimba cât timp e închisă o lună cu schimbarea orei. Cu orele efective, legenda rapoartelor o spune. Rapoarte cu versiune nouă: Pontaj 23, Pontaj detaliat 26, Fișa individuală 23, rapoartele flexibile 21 (conținut neschimbat cu opțiunea implicită).

## 0.92.92 - 2026-11-09

F07-T43 (I010, D101). În fișa angajatului, secțiunea **Istoric normă și concediu** păstrează schimbările normei zilnice și ale dreptului la concediu, cu data de la care sunt valabile. Norma se aplică pe zile (Ore lucrătoare, L FIN, precompletare), dreptul la concediu se calculează proporțional pe an, iar lunile închise nu se pot modifica. Migrarea 0037. Rapoarte cu versiune nouă: Pontaj detaliat 25, Fișa individuală 22, rapoartele flexibile 20 (tabelul istoric_contract în SQL).

## 0.92.91 - 2026-11-09

F11-T22. În Pontaj, **Precompletează zile lucrătoare** cu un program normal (de exemplu Z7) completează din nou zilele lucrătoare goale. Din 0.92.31 aplicația refuza greșit cu mesajul că programul se planifică în Planificare. Gărzile, nopțile și programele de după-amiază rămân doar în Planificare.

## 0.92.90 - 2026-11-09

F16-T47. În Pontaj, Escape pe un panou deschis din meniul „Mai multe” (de exemplu Ajutor) readuce focusul pe meniu; înainte focusul se pierdea, iar navigarea cu tastatura trebuia reluată de la începutul paginii.

## 0.92.89 - 2026-11-09

F16-T46. Grila Pontajului încape din nou în fereastră și derulează în interior, cu antetul zilelor vizibil; din 0.88.13 (panoul asistentului AI) se derula toată pagina.

## 0.92.88 - 2026-11-09

F16-T45. În Concedii și absențe, la „Toate secțiunile”, Gantt-ul anual derulează în chenarul lui; la lățimea minimă a ferestrei (1024 px) pagina nu mai are bară de derulare orizontală.

## 0.92.87 - 2026-11-09

F02-T27. Dependențe actualizate: go-sqlite3 0.37.0 (repară o corupere de date în modul WAL al bazei criptate), i18next 27.0.1, react-i18next 18.0.1, @vitejs/plugin-react 6.3.0. Fără schimbări vizibile pentru utilizator.

## 0.92.86 - 2026-11-09

F09-T36 (I127, D099 propusă). Culorile programelor și în rapoartele SQL: coloana `culoare` în tabelele `programe`, `planificare`, `garzi`, `garzi_zile`, iar în formularul raportului **Fundal din coloana** și **Colorează coloanele** (gol = tot rândul). Coloana de culoare nu se afișează; culorile de weekend și absență rămân. Un `SELECT *` din aceste tabele primește o coloană în plus. Rapoarte flexibile 19.

## 0.92.85 - 2026-11-09

F08-T16 (I124). Pontajul are și el legenda „Culori programe”, lângă celelalte marcaje ale grilei, cu programele care apar în luna afișată. Culorile din grila Pontaj sunt acum verificate automat în Edge.

## 0.92.84 - 2026-11-09

F09-T35 (I125). În editorul vizual, „Adaugă fontul” găsește fontul Windows și dacă numele e scris cu alte majuscule (`arial` → `Arial`); în șablon intră numele corect din listă.

## 0.92.83 - 2026-11-09

F09-T34 (I126). Rapoartele SQL spun exact ce coloană trebuie corectată: coloana ascunsă care nu există în rezultat („rand”), coloana calculată cu același nume ca o coloană SQL, aliasul invalid (de ex. cu spații sau diacritice) sau repetat, toate coloanele ascunse. Mesajul general despre aliasuri a dispărut. Conținutul rapoartelor nu se schimbă, deci versiunile rapoartelor rămân aceleași.

## 0.92.82 - 2026-11-09

F16-T43, completare la F16-T42. Legenda rapoartelor flexibile s-a schimbat la F16-T42 („contractuală”, „lună”), dar versiunea raportului rămăsese aceeași: Rapoarte flexibile 18 (D009). Diacritica „prioritate maximă” în avertismentul de publicare din Planificare, găsită în ciorna necomisă din worktree-ul karios-antigravity. Manualul nu are schimbări de conținut; revizuit pentru 0.92.82.

## 0.92.81 - 2026-11-09

F16-T42 (I123). Corectarea diacriticelor rămase în textele din ro.json (legende rapoarte, solduri și efecte absențe) și extinderea listei de verificare a diacriticelor (`faraDiacriticeInterzise`). Rapoarte cu versiune nouă conform D009: Pontaj lunar 22, Pontaj detaliat 24, Fișă individuală 21, Evidența absențelor 17, Grafic gărzi 17 (verificat: în referințe diferă doar diacriticele și numărul versiunii de raport).

## 0.92.80 - 2026-11-09

F08-T15 (D098, propusa), defect raportat de Ioan Tuns: zilele FMP apareau la CVE in Pontaj, iar raportul Pontaj detaliat nu arata sumarul. Configuratia salvata inainte sa existe tipul FMP se completeaza la citire (CVE exclude tipurile cu coloana proprie, coloana FMP numara FMP, OL include creditele FMP). In rapoartele standard, coloanele vechi neconfigurate arata coloanele D092: CEV→CVE, CFS→CFP, Form. prof.→FMP, Deleg.→DLG (codurile SQL raman aceleasi). Unitatea CVE apare „Zile”. Rapoarte cu versiune noua: Pontaj detaliat 23, flexibile 17. Manual 1.74.

## 0.92.79 - 2026-11-08

F07-T42 (D097), cerere Ioan Tuns: culoare pe fiecare program (tura, garda), aleasa in Setări › Programe sau implicita dupa tip (Normal albastru, Tură piersică, Noapte lavandă, Gardă roz). Culoarea apare ca fundal in grila Planificare (cu legenda „Culori programe” si mostre pe programele speciale), in grila Pontaj si in rapoartele PDF; absentele si zilele libere isi pastreaza marcajul. Migrarea 0036 (`tipuri_schimb.culoare`). Rapoarte cu versiune noua: Pontaj lunar 21, Pontaj detaliat 22, Fisa individuala 20, Grafic garzi 16, flexibile 16 (verificat: in referinte difera doar culorile celulelor cu program). Manual 1.73.

## 0.92.78 - 2026-11-08

F16-T39 (I122). Planificare compactă pe un rând și optimizare înălțime ecran:
- Alinierea acțiunilor primare din bara de navigare a perioadei pe un singur rând: selector an/lună, comutator moduri grilă, insigne compacte pentru etape și butoane primare (Salvează planul, Previzualizează publicarea).
- Meniu derulant „Mai multe ▾” (`details.meniu-mai-multe`) în bara filtrelor pentru acțiunile secundare: Raport gărzi, Reguli pontaj (cu indicator vizual al alertelor active), Deschide în Pontaj, Reîncarcă și comutatorul de densitate al grilei (S / M / L).
- Compactarea contoarelor de etape (`.ui28-etapes`) în insigne inline de stare (badge chips) subtile cu culori semantice (nesalvate, de publicat, publicate) pentru economisirea spațiului vertical.
- Reducerea spațierilor verticale pe antet (`continut-planificare .antet`), filtre și paleta de selecție rapidă, permițând vizualizarea primelor rânduri ale grilei la rezoluția 1024×640 fără derulare forțată.
- Închidere automată la apăsarea tastei Escape sau la selectarea unei opțiuni din meniul secundar.

## 0.92.77 - 2026-11-07

F09-T33, defect raportat de Ioan Tuns („fonturile nu funcționează”): in editorul vizual, listele derulante din panoul elementului (Font, Aliniere text, Aliniere verticala) se deschideau sub dialogul modal, deci nu se vedeau si nu se puteau alege; fontul adaugat din Windows nu putea fi folosit. Acum listele se deschid in dialog. Manualul revizuit fara modificari de continut.

## 0.92.76 - 2026-11-07

F09-T32, corectie: la potrivirea paginii (0.92.75) se scaleaza doar zona dintre marginile laterale, nu toata latimea; inainte, la trecerea din peisaj in portret, tabelul ajungea in margine (X 4,14 in loc de 10), semnalat cu rosu de editor (captura Ioan Tuns). Elementele asezate in margine pastreaza distanta fata de marginea paginii. Modelele salvate cu 0.92.75 dupa o schimbare de orientare pot avea tabelul in margine: se corecteaza din editor (X = marginea). Manualul revizuit fara modificari de continut.

## 0.92.75 - 2026-11-07

F09-T32 (D096, propusa), defect raportat de Ioan Tuns: un raport din editorul vizual setat Portret iesea peisaj, pentru ca pagina venea din sablon, nu din Setări de pagină. Acum formatul si orientarea din Setări de pagină potrivesc sablonul (elementele se intind pe noua latime, subsolul ramane jos); la deschiderea unui model nepotrivit, potrivirea se face automat, cu un mesaj. Manual 1.71.

## 0.92.74 - 2026-11-07

F09-T31, defect raportat de Ioan Tuns: „Model nou” in Definire rapoarte copia primul model din lista (de ex. SQL-ul, antetul si coloanele ascunse ale Evidenței absențelor). Acum modelul nou porneste gol: raport SQL personalizat, fara SQL, antet, subsol sau coloane ascunse, A4 peisaj. Copierea unui model existent ramane la „Duplică”. Manualul revizuit fara modificari de continut.

## 0.92.73 - 2026-11-07

F09-T30 (D095), regula ceruta de Ioan Tuns: unde persoana nu are ore, zilele libere intregi (weekend, sarbatori) sunt goale si marcate distinct (hasura in grila Pontaj, cu legenda; culoarea ZI_LIBERA in PDF), chiar daca intra intr-un interval de absenta; in zilele lucratoare absenta arata codul (CO, CM…) in loc de 0. Rapoarte cu versiune noua: Pontaj lunar 20, Pontaj detaliat 21, Fisa individuala 19, Evidenta absentelor 16, flexibile 15 (verificat: in referinte difera doar celulele de absenta si culoarea zilelor libere fara ore). Manual 1.70.

## 0.92.72 - 2026-11-07

F09-T29 (D094, propusa), cerere Ioan Tuns: antetul si subsolul rapoartelor din editorul vizual (pdfme) se pot edita. Butonul „Editează antetul” aduce pe pagina elementele care se repeta pe fiecare pagina (zonele antetului, titlul, subsolul, numarul paginii): se muta, se modifica sau se sterg, iar elementele adaugate atunci se repeta si ele. „Gata cu antetul”, verificarea sau inchiderea editorului le pun la loc, cu marginile recalculate si tabelul coborat sub antet. Variabila noua `{data_curenta}` (data generarii, fara ora). Rapoartele existente nu se schimba. Manual 1.69.

## 0.92.71 - 2026-11-07

F08-T14 (D093), regula ceruta de Ioan Tuns pentru randurile marcii de garda: ZNL nu se calculeaza („—”, cu motivul afisat), Ore gardă 200% = orele de garda din weekend si sarbatori legale, Ore lucrătoare = total ore − ore gardă 200%. Regulile au intaietate fata de Configurare pontaj pe aceste randuri; celelalte randuri raman neschimbate. Rapoarte cu versiune noua, pentru ca valorile se schimba pe randurile de garda: Pontaj detaliat 20, Pontaj lunar 19, rapoartele flexibile 14 (verificat: in referinta cu marci de garda difera exact cele 3 celule ale randului de garda). Manual 1.68.

## 0.92.70 - 2026-11-07

F16-T38. Ergonomie grilă pontaj, navigare rapidă și securizare închidere lună:
- Navigare rapidă de la tastatură (Numpad workflow): Enter și NumpadEnter coboară vertical pe aceeași zi la următorul salariat (`r + 1, z`), Shift+Enter urcă vertical (`r - 1, z`), iar Tab și Shift+Tab navighează orizontal pe zile cu trecere automată la următorul salariat la capăt de lună.
- Introducere directă ore din tastatura numerică: tastarea cifrelor (ex: 8, 12, 10, 0) pe celula focalizată aplică direct valoarea pe celulă fără deschiderea de dialoguri și fără salt forțat la ziua următoare, permițând completarea rapidă pe coloană pentru o zi întreagă.
- Afișarea instantanee a orelor lucrate (`OL`) în bara de inspecție a celulei active, eliminând derularea orizontală până la capătul grilei pentru verificarea normei.
- Securizarea și izolarea acțiunii „Închide luna”: buton dedicat cu accent de protecție (`buton-sigilare`) și dialog de sinteză cu numărul de salariați și avertizare la celule modificate nesalvate înainte de blocare.

## 0.92.69 - 2026-11-07

F16-T37 R9 (UX59-10, UX59-11). Randul „Persoane înregistrate” din Pontaj apare doar cand luna are persoane programate. Filtrul de stare are aceeasi eticheta („Stare angajați”) in Pontaj si Planificare; in Planificare, starea si filtrele profesionale stau pe un rand, iar selectia e un text discret. Inca 8 texte romanesti fara diacritice corectate (de ex. „Adaugă program pe zi”, „Concediu / absență pe selecție”). Manualul revizuit fara modificari de continut.

## 0.92.68 - 2026-11-07

F16-T37 R8 (UX59-09). Asistentul AI: luna de lucru sta pe acelasi rand cu navigarea (explicatia in titlu), iar conversatia ocupa restul ecranului: 334 px la 1024×640 (inainte ~130) si 576 px la 1440×900. Cand lipsesc fisierele motorului, pasii de instalare sunt afisati direct, cu un buton spre ghidul asistentului. Datele din propunerile asistentului au formatul comun („1 feb. 2027”). Manualul revizuit fara modificari de continut.

## 0.92.67 - 2026-11-07

F16-T37 R6 (UX59-08). Setări › General are file: Normă și structură, Nomenclatoare, Copii de siguranță, Despre (fila aleasa se retine local). Pagina scade de la 2416 la 1332 px la 1024×640. „Verificarea configurării” se deschide singura si arata cate puncte sunt de verificat cand exista. Inca 6 texte romanesti fara diacritice corectate, iar testul de diacritice le cunoaste. Manual 1.67.

## 0.92.66 - 2026-11-07

F16-T37 R3 (UX59-03). Comutatorul „Zile / Totaluri” din bara Pontajului: vederea Totaluri ascunde zilele, iar OL, CO, CM, CFP, CVE, DLG si FMP apar toate langa nume, fara derulare orizontala, la 1024 px si peste. Alegerea se retine local. Scenariul Edge verifica cele 7 coloane in cadrul grilei. Manual 1.66.

## 0.92.65 - 2026-11-07

F16-T37 R2 (UX59-02, UX59-07). Pontajul are deasupra grilei doar perioada cu Salvează schița si Închide luna, apoi un singur rand: cautare, Filtre, Completare si „Mai multe ▾” (Precompletează zile lucrătoare, După categorii, Export Excel, Asistent AI, Densitate, Ajutor). Starea angajatilor si filtrele profesionale au trecut in panoul Filtre, iar numarul de pe buton le include. Selectia se arata in bara de inspectie. La 1024×640 se vad acum 5–6 randuri de angajati fara derularea paginii (inainte niciunul complet); scenariul Edge verifica minimum 5. Meniul se inchide dupa o actiune si la Escape. Manual 1.65.

## 0.92.64 - 2026-11-07

F16-T37 R1 (UX59-01). Antet compact pe toate ecranele: in stanga traseul, titlul si descrierea; in dreapta, pe un rand, actiunile ecranului, Activitățile lunii, Cum să faci si marirea. Masurat la 1024×640: antetul se termina la 56–145 px (inainte, continutul incepea la 250–270 px). Manualul revizuit fara modificari de continut.

## 0.92.63 - 2026-11-07

F16-T37 R7 (UX59-12). Butoanele dezactivate spun de ce, in titlul afisat la trecerea mouse-ului: Salvează schița (nu sunt modificari / luna e inchisa), Precompletează zile lucrătoare (lipsesc angajatii afisati / alegeti programul), Export Excel din Rapoarte (generati intai raportul / copia are modificari nesalvate), Previzualizează și publică din Planificare (nimic de publicat), Trimite din Asistentul AI (scrieti o comanda / asistentul lucreaza). Manualul revizuit fara modificari de continut.

## 0.92.62 - 2026-11-07

F16-T37 R5 (UX59-05, UX59-06). Banda de selectie din Pontaj si Planificare arata numele persoanelor si perioada in limba interfetei („Selecție: Marin Daria (DEMO-001) · 1 oct. 2026”), nu „mărci” si date AAAA-LL-ZZ; bara de inspectie arata „joi, 1 oct. 2026”. Datele din evidenta absentelor, listele Planificarii, verificarea si anularea din asistentul AI trec prin acelasi formatter (functia comuna dataAfisata). Densitatea grilei se numeste „Densitate” (nu „Zoom”), iar marirea paginii „Mărire interfață”. Manual 1.64.

## 0.92.61 - 2026-11-07

F16-T37 R4 (analiza UX 0.92.59, UX59-04). Diacriticele din interfata: 204 texte romanesti corectate (de ex. „Precompletează zile lucrătoare”, „Selecție”, „Păstrează”). Corecturile s-au facut automat doar pentru cuvintele gresite in orice context (forma corecta exista in catalog si diferenta nu e doar articolul final -a/-ă) si pentru verbele in „-ează”, plus o lista scurta verificata manual; formele articulate valide („luna”, „norma”, „data”) au ramas. Test nou in internal/i18n care semnaleaza cuvintele fara diacritice (pe catalogul vechi: 367). Rapoartele care afiseaza aceste texte in legenda au versiune noua, doar textul s-a schimbat: Pontaj lunar 18, Pontaj detaliat 19, Fisa individuala 18, Evidenta absentelor 15, Grafic garzi 15. Manualul revizuit fara modificari de continut.

## 0.92.60 - 2026-11-07

F09-T28, defect raportat de utilizator. In Definire rapoarte, dezactivarea (sau reactivarea) unui model SQL cerea „Previzualizeaza modelul modificat inainte de salvare”, iar previzualizarea fisei individuale esua cu „Alege un angajat valid pentru fisa individuala”, deci modelul nu se putea dezactiva. Acum schimbarea doar a starii Activ nu mai cere previzualizare, iar editorul are un selector de angajat la previzualizare cand SQL-ul foloseste fisa_individuala (implicit primul angajat activ). Manual 1.63.

## 0.92.59 - 2026-11-07

F08-T13 (D092). SQL-ul rapoartelor are tabelul nou pontaj_totaluri (angajat_id, angajat, marca, ol, co, cm, cfp, cve, dlg, fmp, tzln, tocn), cu totalurile Pontajului. TZLN si TOCN au aceleasi valori ca total_zile_cf_contract si total_ore_cf_contract din tabelul lunar. Fiind separat, tabelul nu apare in niciun raport existent (SELECT * FROM lunar ramane neschimbat); TOCN se foloseste doar cand SQL-ul il cere explicit. Manual 1.62.

## 0.92.58 - 2026-11-07

F08-T12 (D092). Migrarea 0035 redenumeste codurile de absenta CEV → CVE, CFS → CFP, DEPL → DLG si FP → FMP, cu tot cu zilele inregistrate; tipul isi pastreaza denumirea, categoria, efectul si starea. Se aplica doar cand codul vechi exista si cel nou nu; daca exista ambele, nu se amesteca nimic. Reducerea normei lunare si soldurile recunosc si codurile noi; listele de tipuri din modelele de raport se traduc la citire. Interogarile SQL scrise de mana care contin codurile vechi trebuie actualizate manual. Baza de date: migrarea 0035. Manual 1.61.

## 0.92.57 - 2026-11-07

F08-T11 (D092). Grila Pontaj pastreaza doar coloanele OL, CO, CM, CFP, CVE, DLG si FMP (numele complet in titlul coloanei). Calculul are coloane noi: OL (orele salvate plus orele creditate ale formarii profesionale, fara delegatii), CFP, CVE (orice alta absenta in afara de CO, CM, CFP, DLG, FMP), DLG, FMP, TZLN (zilele lunii fara weekend si fara sarbatorile din timpul saptamanii) si TOCN (TZLN × norma zilnica, fixa pe luna, ascunsa). Coloanele vechi raman in calcul pentru rapoartele standard, export si solduri; rapoartele de referinta nu se schimba. O configuratie salvata primeste coloanele noi la citire, doar cu codurile de absenta existente; fara ele, coloana ramane neconfigurata cu motivul afisat. Configurare pontaj are sursele noi. Manual 1.60.

## 0.92.56 - 2026-11-07

F09-T27, defect raportat de utilizator. In Definire rapoarte, editorul afla coloanele SQL printr-o previzualizare in modul vechi „tabel”, al carui motor a fost sters in F09-T23; serverul raspundea „Acest model nu a putut fi trecut pe editorul vizual”, iar „Actualizeaza tabelul din SQL”, „Sablon nou din coloanele SQL”, crearea automata a sablonului si incarcarea schemei nu functionau. Operatie noua ColoaneModelRaport (coloanele si schema, fara PDF), folosita de editor. Tabelele adaptive (pontixTitluri: modelele standard si cele convertite), pe care Go le potriveste singur cu SQL-ul la generare, nu mai sunt semnalate ca nepotrivite. Puntea simulata a scenariilor Edge refuza acum modul vechi, ca backendul real. Manualul revizuit fara modificari de continut.

## 0.92.55 - 2026-11-07

F14-T36 (D091). Folderul motorului si al modelelor AI iese din karios/ si sta la acelasi nivel cu el, langa pontix.exe: karios/ pentru date, ai/ pentru LLM. La pornire, un karios/ai existent se muta in ai/ printr-o redenumire (fara copierea modelelor); daca nu se poate, aplicatia il foloseste pe cel vechi si reincearca la pornirea urmatoare; cand exista ambele, se foloseste ai/. build.ps1 pune llama-server.exe in ai/. Manual 1.59.

## 0.92.54 - 2026-11-06

F06-T13 (I066, etapa a doua): salvarea pontajului in bloc. In aceeasi tranzactie, instructiunile SQL se pregatesc o singura data si se refolosesc (adaptorul txPregatit in modificaTx, doar pentru Exec si QueryRow); validarea programelor multiple afla o singura data pe lot ce angajati au celule cu mai multe programe, in loc sa parcurga toate ciornele lunii pentru fiecare celula. Masurat pe 300 de angajati, o luna de 6.300 de celule: 3,2 s → 1,7 s fara audit si 5,0 s → 2,2 s cu trigger-ele auditului. Fara schimbari de comportament; manualul revizuit fara modificari de continut.

## 0.92.53 - 2026-11-06

F05-T23 (I052). Filele din Setari stau pe un singur rand, compacte, cu derulare orizontala cand nu incap; submeniul lateral ramane (D034). In Configurare pontaj, codurile unei reguli se aleg doar prin butoanele rapide (folosibile cu tastatura, cu numele complet in eticheta accesibila si in tooltip); lista cu selectie multipla, care dubla aceleasi coduri si cerea Ctrl+clic, a fost scoasa. F05-T22 (I051) inchis ca acoperit de F09-T25 (lista de variabile si coloane SQL in editorul pdfme, previzualizare PDF reala). Manual 1.58.

## 0.92.52 - 2026-11-06

F05-T21 (I050). Concedii si absente se deschide pe „Zile inregistrate” (sau pe ultima fila aleasa, retinuta local), nu pe toate sectiunile, deci zilele nu mai cer derularea prin Gantt si soldurile anuale. In evidenta zilelor, comutatorul „Pe zile / Pe cereri” arata cate un rand pe cerere (document sau numar de inregistrare; fara cerere, intervale de zile apropiate cu acelasi cod si aceeasi stare), cu perioada, numarul de zile, starea si „Selecteaza zilele”, care pregateste editarea sau anularea in lot din bara existenta. Titlul cronologiei Gantt trece prin cataloagele de traduceri (era scris direct in cod). Manual 1.57.

## 0.92.51 - 2026-11-06

F16-T35. Configurare pontaj (I119): ultima coloana a tabelului de reguli (bifa „Numai absente aprobate”) nu mai e fixata la dreapta, deci nu mai acopera coloana Factor si eroarea de sub ea la 1024 px. Proba asistentului „sabloane” (I120) numara si comutatorul „Arata doar selectati” adaugat in F14-T32; acum numara doar persoanele si trece (24/24). Fara alte schimbari de functionalitate; manualul revizuit fara modificari de continut.

## 0.92.50 - 2026-11-06

F14-T35 (D049, I077–I080), planul asistentului AI. Starea planului e afisata mereu (in editare, pregatit, trebuie verificat din nou, aplicat, anulat) si apare si in lista planurilor. Lipsurile sunt enumerate si fiecare duce la campul ei; perioada gresita e marcata langa data vinovata (format, ordine, peste un an). La confirmarea unui plan expirat, cererea ramane, iar „Actualizeaza previzualizarea” primeste focus; la revenirea intr-un plan care avea previzualizare, aceasta nu se reia din memorie si se cere o noua verificare. Rezumatul e pe contoare, cu lunile scrise cu nume; datele din tabel si lunile din filtre, din sumar si din butoanele de deschidere a pontajului sunt formatate; un avertisment scris apare cand se inlocuiesc celule. In optiunile motorului apare consumul ultimei cereri raportat de motor (campul usage), sau mentiunea ca nu a fost raportat. Manual 1.56.

## 0.92.49 - 2026-11-06

F05-T20 (I049). In Pontaj, fiecare total necalculat („—”) spune de ce: regula coloanei neconfigurata, cod care nu e program si nici ore, program cu pauza (regula pauzei lipseste, F04-T05), absenta creditata fara ore stabilite, program fara ora de inceput sau cu durata in afara limitelor; mesajul numeste codul si locul unde se corecteaza. Deasupra grilei, un sumar pliabil grupeaza motivele lunii. Calculul (internal/calcul) adauga motiv si motiv_cod pe ValoarePontaj, fara nicio schimbare de suma. In Configurare pontaj, factorul in afara limitelor si sursa fara coduri sunt oprite inainte de salvare si marcate sub camp, cu focus pe primul camp gresit; serverul intoarce coduri distincte cu coloana si campul (pontaj.regula_factor, _fara_coduri, _coduri, _sursa) in locul mesajului generic. Manual 1.55.

## 0.92.48 - 2026-11-06

F14-T34 (I118): asistentul AI gaseste angajatul si cand numele sau marca sunt lipite de punctuatie („Ce program are Pop Ana?”, „(M1)”, „Pop Ana: Z7.”). Inainte, numele nu intra in contextul trimis modelului, iar planificarea ratata selectia cand urma un punct. Cratima si apostroful raman parte din marci si nume. Manualul revizuit fara modificari de continut.

## 0.92.47 - 2026-11-06

Actualizarea dependentelor (AGENTS.md §6): `github.com/xuri/excelize/v2` v2.11.0 → v2.11.1 (patch, aceeasi licenta BSD-3-Clause). Versiunea ceruta de excelize trage si `github.com/xuri/efp` v0.0.2 → v0.0.3-0.20260924042702-217b81952dec (pseudo-versiune, nu lansare; o impune go.mod-ul excelize). Go 1.27.3 si pachetele npm erau deja la zi. Fara schimbari de functionalitate; manualul revizuit fara modificari de continut.

## 0.92.46 - 2026-11-06

F07-T41 si F14-T33 (D089). Importul angajatilor are coloana optionala Prefix (si in sablonul CSV/XLSX): valoarea se potriveste cu Setari › Prefixe dupa denumirea RO sau EN, fara diferente de majuscule, spatii sau punct; un prefix necunoscut sau inactiv face randul invalid, cu mesaj tradus, si nu se creeaza automat; un prefix inactiv e acceptat doar la angajatul care il are deja; celula goala pastreaza prefixul existent la actualizare. Asistentul AI primeste prefixul angajatilor: il afiseaza in liste, confirmari si cereri de concediu, iar „Dr. Ana” se cauta ca „Ana”. Scenariul Edge --ajutor verifica dialogul de parasire (F16-T34, fara schimbare de cod). Manual 1.54.

## 0.92.45 - 2026-11-06

F05-T11 (D002 punctul 6): karios/pontix.lock ramane blocat cat ruleaza aplicatia (LockFileEx pe Windows, flock in rest) si retine calculatorul, utilizatorul si ora pornirii. A doua instanta pornita pe acelasi folder deschide datele doar in citire: nu scrie nimic la pornire (fara migrari, copii, restaurare, trecere sau contor in seif), refuza scrierile obisnuite cu un mesaj propriu si afiseaza un banner cu cine are aplicatia deschisa; autentificarea ramane posibila. Daca baza trebuie actualizata sau abia se creeaza, a doua instanta asteapta prima. Conversia rapoartelor nu ruleaza in doar citire. Manual 1.53.

## 0.92.44 - 2026-11-06

F06-T06 (D009 punctul 3): migrarea 0034 adauga tabelul istoric_migrari; fiecare migrare aplicata se noteaza cu versiunea aplicatiei si momentul. O versiune mai veche a aplicatiei refuza, cu mesaj tradus, o baza migrata de o versiune mai noua, inainte de backup si de orice schimbare. Testele cu numar fix de migrari crescute cu 1. Manual 1.52.

## 0.92.43 - 2026-11-06

F09-T26: in sabloanele pdfme antetul (cele trei zone) si titlul se repeta pe fiecare pagina, ca in rapoartele standard vechi, iar tabelul continuat incepe sub ele. Se aplica sablonului de pornire, modelelor predefinite (migrarea 0033 regenerata, inca neadusa in main), modelelor convertite si imaginilor din antetul lor. La Markdown si Pozitionare libera se repeta doar antetul. Curatenie dupa conversie: sters din formular blocul de coloane al surselor standard, inaccesibil dupa F09-T23; ghidul marcheaza ca istorice aspectele vechi. Testele pdfme incarca pdfme o data, inainte (I116). Raport flexibil 13. Manual 1.51.

## 0.92.42 - 2026-11-06

F09-T23 (D087 punctul 7): toate rapoartele folosesc editorul vizual. La primul acces la rapoarte dupa autentificare, modelele vechi se convertesc automat (o data pe sesiune, reluat la eroare): modelele standard trec pe SQL pe tabelele calculate, cu sablon clasic si aceleasi valori, titluri si antete; Tabel primeste un sablon care urmeaza coloanele SQL; Markdown si Pozitionare libera se convertesc aproximativ (texte, aldin, tabel; elementele repetate pe rand devin tabel), cu note in anuntul din interfata. Fiecare model convertit are revizie noua, iar definitia veche ramane in Jurnal modificari. Motorul vechi a fost sters: desenarea maroto a rapoartelor standard si desenarea gofpdf a celor flexibile; gofpdf ramane doar pentru anexa. Dependente scoase: maroto 2.4.4, go-tree 1.1.0, barcode 1.1.0. Modelele noi folosesc doar surse SQL si editorul vizual; „Verifica raportul” creeaza singur sablonul daca lipseste. Validarea in Go a incadrarii in pagina a disparut odata cu motorul vechi (pdfme continua textul lung pe randurile urmatoare); limitele de lungime raman. Raport flexibil 12. Manual 1.50.

## 0.92.41 - 2026-11-06

F09-T23 pasul 3: codul de conversie a modelelor vechi in SQL + pdfme (conversie.go): modelele standard primesc SQL pe tabelul calculat si sablon clasic; Tabel primeste sablon care urmeaza coloanele; Markdown devine texte (aldin prin Markdown in rand) si tabel; Pozitionare libera devine texte la aceleasi coordonate, iar elementele repetate devin tabel; imaginile din antet/subsol devin imagini pdfme. Rapoartele pe un tabel standard folosesc variabilele raportului standard (perioada „octombrie 2026”, luna ca nume, persoana aleasa). Conversia nu este inca pornita din aplicatie.

## 0.92.40 - 2026-11-06

F09-T23 pasii 1-2: constructorul de sabloane pdfme exista si in Go (pdfme_sablon.go, pe proprietatile implicite pdfme 6.2.8 din pdfme_baza.json) si reproduce exact sabloanele modelelor predefinite. Tabelul marcat pontixTitluri se adapteaza la generare la coloanele curente ale SQL-ului (latimi pastrate, coloane noi cu latimea medie). Fara schimbari vizibile pentru modelele existente. Manual revizuit, editia 1.49 neschimbata.

## 0.92.39 - 2026-11-06

F09-T21 faza 2 (D090): cinci modele predefinite noi, „... (editor vizual)”, pentru pontaj lunar, pontaj detaliat, fisa individuala, evidenta absentelor si grafic garzi, cu SQL pe tabelele calculate si sablon pdfme in aspectul clasic (migrarea 0033, generata reproductibil din modelele initiale). Valorile, titlurile si culorile sunt identice cu modelele vechi (testat RO/EN). In PDF-ul pdfme: titlurile coloanelor vin din raport in limba lui, culorile de weekend/sarbatoare/absenta si randurile de grup apar ca in raportul vechi, iar zilele 29-31 inexistente in luna se ascund cu latimile redistribuite. Tabelele calculate au mereu z01-z31. Sablonul de pornire foloseste spatiere mica la tabelele cu multe coloane si centreaza zilele; un fundal deschis peste text alb trece textul pe negru. Fisa individuala din SQL cere angajatul la generare. Modelele vechi raman pana la F09-T23. Raport flexibil 11. Manual 1.49.

## 0.92.38 - 2026-11-06

F09-T21 faza 1 (D090 propusa): rapoartele standard sunt disponibile ca tabele calculate in SQL-ul rapoartelor flexibile: pontaj_lunar, pontaj_detaliat, fisa_individuala, absente_anuale, grafic_garzi. Calculul este cel al motorului vechi (extras in pregatesteStandard, fara schimbari); zilele sunt coloanele z01-z31. Cu coloana rand in rezultat, raportul preia titlurile, culorile de weekend/absenta, grupurile si legenda coloanelor alese. Echivalenta verificata pe toate cele cinci rapoarte. Rapoartele standard existente sunt neschimbate; raport flexibil 10. Manual 1.48.

## 0.92.37 - 2026-11-06

F09-T22: stil pe rand si pe celula in tabelul rapoartelor cu editor vizual. Boldul pentru weekend si sarbatori, celulele editate in copia raportului (D085) si stilurile generale ale corpului si capului de tabel se aplica acum si in PDF-ul pdfme. Go trimite stilurile separat de randuri (intrarea pontix_stiluri); la generare, interfata deseneaza tabelul cu aceleasi inaltimi, fundaluri alternante, chenare si impartire pe pagini ca pdfme, plus stilurile cerute. Variantele aldin/cursiv ale fonturilor Windows se incarca la cerere. Tabelele fara stiluri se deseneaza neschimbat. Raport flexibil 9. Manual 1.47.

## 0.92.36 - 2026-11-06

F09-T25: remediile analizei UI a editorului vizual (UIR-01..11). Editorul se deschide intr-un spatiu de lucru separat, marit, cu file Pagina/Previzualizare PDF, campuri copiabile, fonturi Windows, actualizarea tabelului si verificarea in aceeasi bara. In modul vizual formularul ascunde stilurile si boldul pe zile (fara efect in pdfme) si explica unde apar textele de antet/subsol. Alegerea aspectului vizual creeaza singura sablonul din SQL, ascunde implicit angajat_id si da capete lizibile. Tabelul tine minte coloanele SQL si se poate actualiza pastrand titlurile, latimile si restul paginii. Editorul este tradus integral in romana (126 de etichete pdfme, tipuri si nume de elemente). Zoom potrivit latimii si panou de proprietati deschis de la 1280 px. Fara schimbari Go, ale calculului sau ale rapoartelor; versiunile rapoartelor raman. Manual 1.46.

## 0.92.35 - 2026-11-06

F07-T40 (D089): prefixul (titulatura) angajatului. Nomenclator nou Prefixe in Setari, cu lista de pornire Dr., Biol., Chim., Farm., As., Ing., Ec., Psih. (RO/EN editabile); prefix optional in fisa angajatului, cu jurnal. Afisat inaintea numelui in rapoarte, liste si selectoare, nu in grilele Pontaj si Planificare. Marca de garda fara prefix propriu il afiseaza pe al marcii principale. Instantaneul SQL al rapoartelor are coloana prefix in tabelul angajati. Migrare 0032_prefixe. Rapoarte: pontaj 17, detaliat 18, individual 17, absente 14, garzi 14, flexibil 8 (referintele difera doar prin versiune; datele de test nu au prefix). Manual 1.45.

## 0.92.34 - 2026-11-05

F09-T24 (D088): fonturile instalate in Windows (folderul sistemului si fonturile utilizatorului) pot fi folosite in editorul pdfme. Lista contine doar fonturile a caror licenta permite includerea in PDF (fsType), fara fonturi bitmap; datele unui font se incarca la cerere, dupa nume. Fonturile din colectii .ttc se extrag ca fisiere separate. La generare se incarca fonturile folosite de sablon; cele lipsa pe calculatorul curent se inlocuiesc cu Go, cu avertisment. Pachet nou internal/fonturi, fara biblioteca noua. Raport flexibil 7. Manual 1.44.

## 0.92.33 - 2026-11-05

F09-T20 (D087): editor vizual pdfme 6.2.8 pentru rapoartele SQL, aspect nou „Editor vizual (pdfme)”. Sablonul (JSON) se salveaza in model; PDF-ul se genereaza in aplicatie cu pdfme si fonturile Go, apoi Go il verifica cu pdfcpu si adauga anexa cu explicatiile si istoricul tehnic. Sablon de pornire din coloanele SQL, cu antet in trei zone, titlu, tabel cu antet repetat si numarul paginii. pdfme se incarca la cerere, in bucati separate. Raport flexibil 6; celelalte rapoarte si calculul neschimbate. Manual 1.43.

## 0.92.32 - 2026-11-05

F09-T20: actualizari patch stabile npm: i18next 26.7.1 -> 26.7.2, react-i18next 17.1.12 -> 17.1.13, vite 8.3.5 -> 8.3.6; versiuni exacte si lockfile. Go si modulele directe la zi (excelize ramane 2.11.0, motivul de la 0.92.26). Fara schimbare a rapoartelor sau a calculului. Manual revizuit 1.42.

## 0.92.30 - 2026-11-04

F09-T19: stiluri bold/italic/marime/aliniere si etichete de coloane persistate in modele. Editarea textelor/celulelor copiei generate, PDF/Excel actualizate impreuna, token nou si jurnal inainte/dupa; sursa nu se modifica. Evidentiere optionala weekend/sarbatori pe data completa si extinderea grupurilor de zile libere la ambele margini ale lunii, fara schimbarea totalurilor lunare. Rapoarte: pontaj15, detaliat16, individual15, absente12, garzi12, flexibil4. Manual1.40.

## 0.92.29 - 2026-11-03

F09-T18: antetul PDF flexibil TABEL/Markdown respecta cele trei zone stanga/centru/dreapta pe acelasi rand, cu text impachetat si spatiu rezervat. Imagini ancorate in zonele lor si texte subsol aliniate. Antetul se repeta pe anexa, care incepe dupa el. Raport flexibil3; celelalte versiuni/calculul neschimbate. Manual1.39.

## 0.92.28 - 2026-11-03

F09-T18: react-i18next17.1.11 ->17.1.12, patch stabil, versiune exacta si lockfile. Manual revizuit1.38, fara schimbare de flux sau calcul.

## 0.92.27 - 2026-11-02

F09-T15: afisare optionala a explicatiilor de calcul si semnificatiei coloanelor per model, PDF/Excel. Modelele noi pornesc fara explicatii; cele existente pastreaza optiunea pana la editare. Istoricul tehnic ramane separat. Rapoarte: pontaj14, detaliat15, individual14, absente11, garzi11, flexibil2. Manual1.37.

## 0.92.26 - 2026-11-02

F09-T15: Wails 2.17.0 -> 2.17.1, patch stabil. Excelize ramane 2.11.0: versiunea 2.11.1 impune efp prerelease, incompatibil cu regula versiunilor stabile. Fara schimbare a rapoartelor. Manual revizuit 1.36.

## 0.92.21 - 2026-10-31

F16-T32: modul de calcul si istoricul tehnic de generare/revizii sunt intr-o anexa finala PDF, nu repetate in subsolul tabelului. Numerotare continua, fara trunchierea explicatiilor. Rapoarte: pontaj 11, detaliat 12, individual 11, absente 8, garzi 8. Manual 1.32.

## 0.92.20 - 2026-10-31

F16-T31: cele sase recomandari UX: erori traduse/selectie coerenta in rapoarte, verificari cu liste filtrate si eligibilitate explicata, simulare inainte/dupa pentru absente, selectie vizibila si salvare la navigarea grilelor, panou lunar si filtre eliminabile/accesibile. Manual 1.31. Fara schimbari de calcul, migrari sau versiuni de raport. Excel ramane amanat.

## 0.92.19 - 2026-10-31

F16-T29: remedierea auditului UI28: identitate Garda consecventa, formulare grupate, filtre avansate, repere fixe in tabele, explicatii pentru programe excluse, stari de publicare si efectele absentelor, ajutor de configurare si salvare Excel verificata. Manual 1.30.

## 0.92.18 - 2026-10-31

F07-T27: ore lucratoare dupa norma si concedii aprobate, sold L Inceput/L Fin reportat lunar, initializare ore si CO in formularul angajatului. Migrare 0028; raport detaliat v10.

## 0.92.17 - 2026-10-31

F11-T20: prioritatea include pontajele efective, retrase logic din calcul la publicare/concediu/medical, cu audit integral. Medicalul afecteaza toate marcile asociate si intreaga tura intersectata.

## 0.92.16 - 2026-10-31

F11-T20: publicarea planificarii inlocuieste implicit programele si orele din schita Pontaj; concediile si medicalul raman prioritare. Reviziile si previzualizarea sunt pastrate.

## 0.92.15 - 2026-10-31

F07-T37: administratorul poate sterge definitiv configurari inactive/nefolosite, cu confirmare, revizie si verificarea referintelor. Datele operationale si jurnalul se pastreaza. Manual 1.26.

## 0.92.14 - 2026-10-31

F16-T27: filtre Active/Inactive/Toate, implicit Active, in listele cu stare: nomenclatoare, programe, categorii, absente/tipuri, conturi, modele, reguli, Pontaj si Planificare. Angajatii pornesc implicit pe activi. Manual 1.25.

## 0.92.13 - 2026-10-31

F07-T36: data unei absente poate fi schimbata atomic; zilele anulate pot fi afisate si reactivate. Stergere explicita prin anulare cu istoric si stare editabila. Actiuni directe activare/dezactivare tip absenta. Manual 1.24.

## 0.92.12 - 2026-10-31

F07-T35: General/anterior migrat la regim Normal. Tipuri si regimuri configurabile, cu referinte stabile in programe si comportament explicit folosit de motorul existent. Manual 1.23. Migrare 0027.

## 0.92.11 - 2026-10-31

F16-T26: orele sunt afisate unitar in format 24h (00-23), inclusiv jurnal, restaurare, audit, conturi si ultima modificare Pontaj, in romana si engleza. Manual 1.22.

## 0.92.10 - 2026-10-31

F07-T34: concediul medical poate fi corectat explicit in alt tip, cu verificarea reviziei. Anularea individuala si in lot pastreaza jurnalul. Prioritatea ramane pentru suprascrierile fara revizie. Manual 1.21.

## 0.92.9 - 2026-10-31

F07-T33: concedii numai in zile lucratoare, medical > alte concedii > program. Medicalul anuleaza intreaga tura suprapusa, inclusiv pe marcile asociate. Protectie la reintroducerea programelor si tranzactie cu jurnal; manual 1.20.

## 0.92.8 · 2026-10-31

F07-T32: in Completare Pontaj se poate alege concediu/alt tip de absenta pentru selectia exacta, inclusiv peste programul din schita. Salvare atomica si formular comun cu aprobari/documente; se pastreaza modificarile din afara selectiei. Manual 1.19.

## 0.92.7 · 2026-10-31

F07-T31: filtrele AI pentru program normal exclud sarbatorile legale din calendar, inclusiv intre ani. Modificarea calendarului invalideaza planul AI previzualizat. Weekendul ramane filtru S-D; nu include automat sarbatori din timpul saptamanii. Citirea calendarului complet pentru Pontaj si import este corectata. Pontaj/detaliat/fisa v9, manual 1.18. Fara procente sau compensari noi.

## 0.92.6 · 2026-10-31

F07-T30: nume marcat automat pentru marcile de garda legate de o persoana principala, in interfata si exporturi, fara modificarea identitatii salvate. Rapoarte pontaj/detaliat/fisa v8, absente/garzi v6; Excel clasic 1.1.0. Manual 1.17.

## 0.92.5 · 2026-10-31

F16-T25: zoom global 75-200%, butoane minus/plus si resetare 100%, Ctrl+-/Ctrl++/Ctrl+0 si memorare locala. Dimensiunile dialogurilor se raporteaza la ecranul disponibil. Manual 1.16.

## 0.92.4 · 2026-10-31

F07-T29: denumirea Departament devine Compartiment in interfata romana, ajutor, rapoarte si manual. Datele existente si cheile API raman compatibile. Rapoarte pontaj/detaliat/fisa v7, absente/garzi v5; manual 1.15.

## 0.92.3 · 2026-10-31

F09-T12: Ore norma eliminata din raportul detaliat, legenda pentru coloanele vizibile in subsolul PDF si Excel, cu surse/factori/coduri/aprobari/reguli conditionate reale. Rapoarte pontaj/detaliat/fisa v6, absente/garzi v4. Manual 1.14. Fara schimbarea formulelor de calcul.

## 0.92.2 ? 2026-10-31

F07-T27: motor de baza pentru norma datorata a contractelor zilnice: calendar lucrator minus CO/CEV/CFS/CM aprobate, fara dubla scadere si fara libere compensatorii presupuse. Calcul pur si teste, inca neconectat coloanelor de raport; T si soldurile asteapta clarificari.

## 0.92.1 ? 2026-10-31

F07-T25: salvarea neutra a marcii de garda pastreaza functia mostenita, inclusiv dezactivata, fara asociere proprie accidentala. Test dedicat. Manual 1.12.

## 0.92.0 ? 2026-10-31

F07-T25: grupuri profesionale si pozitii, contracte configurabile, filtre profesionale si reguli conditionate. Sursa ORE_SCHIMBURI_ZNL cu factor total explicit; fara calcule lei sau conversie zile compensatorii presupuse. Migrare 0026; pontaj/detaliat/fisa v5, garzi/absente v3. Manual 1.11.

## 0.91.1 ? 2026-10-31

F16-T24: dimensiuni initiale si minime adaptate zonei utile Windows si scalarii DPI; maxim initial 1280x800. Fara modificari de baza sau rapoarte. Manual 1.10.

## 0.91.0 ? 2026-10-31

F09-T11: marca de garda legata explicit de angajatul principal; pontaj detaliat v4 cu randuri distincte si planificare GARZI ca sursa pentru zilele lipsa din Pontaj. Migrare 0025. Manual 1.9.

## 0.90.0 · 2026-10-31

F07-T24: categorii configurabile in Schimburi cu programe asociate, nomenclator de functii in Setari, selectie functie la angajat si afisare in Pontaj. Migrare 0024 pastreaza categoriile LAB/CUSTOM si preia functiile existente; editare/dezactivare cu revizie si jurnal. Functia este asocierea curenta, nu istoric contractual. Manual 1.8.

## 0.89.4 · 2026-10-31

F16-T23: dialogurile nu se mai redeschid la fiecare tastare; focusul si cursorul sunt pastrate. Marirea/restaurarea este disponibila implicit in dialoguri, iar controalele S/M/L nu se comprima. Importul recunoaste coloanele oficiale Zile_Concediu_An si Norma_Ore_Zi din sabloanele CSV/XLSX. Manual 1.7.

## 0.89.3 · 2026-10-30

F14-T32: rafinări ergonomice în planul Asistentului AI (I075, I076):
- Filtru rapid „Doar excepții” în tabelul de previzualizare a planului propus de asistent, permițând izolarea imediată a celulelor ocupate, blocate sau identice.
- Contor distinct pentru persoanele efectiv afectate de modificări în rezumatul planului (`ai.plan_rezumat`).
- Comutator „Arată doar selectați” în selecția nominală a persoanelor din editorul de plan, facilitând verificarea rapidă a persoanelor alese dintr-un efectiv mare.

Baza de date și rapoarte: nicio schimbare.

## 0.89.2 · 2026-10-30

F16-T22: internaționalizare panou de eroare și formatare defensivă a datelor în interfață:
- Textele din panoul de captare a erorilor componentelor (`ErrorBoundary.tsx`) au fost mutate în cataloagele i18n (`ro.json` și `en.json`) conform Regulii 8 și deciziei D004 (I095).
- Funcție helper defensivă `formateazaDataSigura` în `formatare.ts` cu teste unitare complete (16/16 teste frontend trecute): protejează împotriva valorilor vide, nule sau invalide care aruncau anterior `RangeError` (I094); aplicată în `Jurnal.tsx`, `Restaurare.tsx` și `Planificare.tsx`.

Baza de date și rapoarte: nicio schimbare.

## 0.89.1 · 2026-10-30

F02-T22: buildul genereaza automat pachet ZIP pe lista explicita, cu verificarea hashurilor, instructiuni de actualizare, note pentru utilizatori si checklist operator. Verificari traduceri RO/EN, parametri, chei statice si ancore manual/ajutor; manual editia 1.5. Fara modificarea datelor sau regulilor de calcul.

## 0.89.0 · 2026-10-30

Butonul „Raportează o problemă” (F16-T15, I093).

- Din meniul lateral se deschide un formular: problemă sau părere, descriere, pașii (opțional) și, la alegere, ultimele 40 de linii din jurnalul de diagnoză.
- Aplicația pregătește raportul în Markdown: textul utilizatorului, versiunea și commit-ul, sistemul, ecranul curent, momentul și numărul de erori. Descrierea, pașii și jurnalul trec prin `diagnoza.Curata` (textele dintre ghilimele, numerele lungi, emailurile). Utilizatorul vede raportul și îl poate modifica înainte de trimitere.
- „Salvează fișierul” îl scrie în `karios/rapoarte-probleme/raport-AAAALLZZ-HHMMSS.md`, pentru trimitere pe email. „Deschide pe GitHub” deschide în browser pagina de issue nou din repo-ul public, completată cu titlul și raportul (scurtat la 6.000 de caractere; textul complet rămâne în fișier). Trimiterea o face utilizatorul, cu contul lui; aplicația nu are niciun token GitHub.
- Pachet nou `internal/raportare`, cu teste; 29 de chei i18n.

Baza de date și rapoarte: nicio schimbare.

## 0.88.15 · 2026-10-30

F16-T21: protectie la navigarea AI din Pontaj, anul cererii de concediu respectat, indicator neutru pentru persoanele cu inregistrari in lista filtrata. Ghiduri disponibile fara model, configurare pliabila, drawer adaptat ecranelor mici, cautare coerenta in ajutor, versiune diferita explicita si meniu contextual prin Shift+F10 cu focus. Manual editia 1.4.

## 0.88.14 · 2026-10-30

F02-T21: ghiduri locale «Cum să faci» pe toate ecranele și la acces, catalog comun de 21 articole RO/EN, căutare fără diacritice, pași, rezultat și probleme frecvente. Întrebările de utilizare din AI sunt rezolvate determinist înainte de citirea datelor sau pornirea modelului, cu articol și versiune și legături către ghid. Navigarea păstrează protecția modificărilor nesalvate și a conturilor. Manualele ediția 1.3 includ articolele din același catalog și ancore stabile. Fără reguli noi de salarizare sau modificări ale datelor.

## 0.88.13 · 2026-10-30

F16-T17..T19: pachet de optimizări ergonomice și UI/UX pentru grila de Pontaj:
- Meniu contextual desktop la clic dreapta pe celulă sau pe selecția de celule, cu acces rapid la atribuirea schimburilor frecvente, ștergere/eliberare, comenzi de copiere/lipire și salt direct la ecranul de Concedii și absențe.
- Copiere și lipire avansată din clipboard (Ctrl+C / Ctrl+V): suport pentru matrice tabelară compatibilă cu Excel, interpretarea atât a orelor zecimale cât și a codurilor de schimb (G24, 12, etc.), respectând protecția celulelor cu absențe aprobate și oferind notificări tip toast.
- Mini-hartă vizuală de acoperire pe zile (Heatmap acoperire / deficit în antetul grilei): afișează numărul de angajați prezenți pe fiecare zi, evidențiind deficitele din zilele lucrătoare și acoperirea din weekend/sărbători legale.
- Panou lateral retractabil (Drawer) pentru Asistentul AI integrat direct în ecranul de Pontaj: permite conversația cu asistentul și aplicarea modificărilor pe grilă fără părăsirea contextului de lucru.

## 0.88.12 · 2026-10-30

Tema întunecată corectă pe toate ecranele (F16-T16, restul UI-2).

- Ecranele „Deblochează datele” și „Cheia de recuperare” rămâneau luminoase: tema se aplica doar în interiorul aplicației, după autentificare. Acum se aplică înainte de primul ecran (`aplicaTemaInitiala`, `main.tsx`).
- Suprafețele, textele și accentele componentelor sunt tokenuri pe `:root`, redefinite în tema întunecată: fondurile albe scrise direct, butoanele secundare și filele, meniul lateral și Setările (care își redefinesc accentul albastru), etichetele de contract și de aprobare, cipurile, conversația asistentului, mesajele de eroare, panoul de eroare al componentelor (stilurile inline mutate în CSS), comutatorul de mod din Planificare și starea jurnalului.
- Tema luminoasă rămâne aceeași, cu o excepție: legăturile discrete trec de la `#718078` la `#5f6e67`, ca să aibă 4,5:1.
- Verificare nouă `verificari/contrast-ecrane.mjs`: toate ecranele din meniu, toate secțiunile din Setări și ecranele de deblocare și de cheie de recuperare, pe ambele teme. Înainte: 132 de probleme (texte sub prag și suprafețe luminoase în tema întunecată). După: niciuna. `verificari/contrast-grila.mjs` trece în continuare.

Baza de date și rapoarte: nicio schimbare.

## 0.88.11 · 2026-10-30

F02-T18: build.ps1 regenerează manualele românești Markdown, HTML cu căutare și PDF și le salvează lângă executabil, cu versiunea în nume, ediție, data buildului și commit. Manifestul include versiunea și hashurile manualelor; livrarea este completă numai după generarea tuturor documentelor. Manualul ediția 1.1 include sincronizarea Pontaj și formatarea automată a cheii. Versiunea revizuită editorial este verificată înainte de compilare. Fără biblioteci noi sau modificări ale datelor aplicației.

## 0.88.10 · 2026-10-30

F05-T28: câmpurile de confirmare și deblocare cu cheia de recuperare adaugă automat cratime între grupurile de câte cinci caractere și transformă literele în majuscule. Corectarea în mijloc păstrează poziția cursorului. Confirmarea păstrează retastarea obligatorie, fără lipire. Formatul și validarea cheii din seif rămân cele existente.

## 0.88.9 ? 2026-10-30

F07-T21: actualizare separat? i18next 26.5.11 ? 26.5.12, versiune patch stabil? fixat? exact ?n manifest ?i lockfile; f?r? biblioteci noi. Include sincronizarea Pontaj ? Planificare din 0.88.8.

## 0.88.8 · 2026-10-30

F07-T21: programele speciale introduse manual în Pontaj sunt sincronizate cu Planificarea la salvare, în aceeași tranzacție. Revenirea la normal sau gol retrage poziția corespunzătoare programului anterior. Un plan independent divergent nu este suprascris. Validările de absențe, categorii, revizii, luni închise și suprapuneri folosesc lotul final; jurnalul păstrează autorul real. Pentru o celulă specială deja salvată, „Actualizează planificarea” repară explicit legătura, fără schimbarea orelor. Fără migrare sau modificări de calcul și rapoarte. D051 propusă.

## 0.88.7 · 2026-10-30

Formatterele de dată refolosite (F16-T14, PERF-2).

- `formatData` (`frontend/src/formatare.ts`) păstrează câte un `Intl.DateTimeFormat` pentru fiecare limbă și set de opțiuni; cele 14 locuri care creau unul la fiecare randare îl folosesc. Antetele grilelor de pontaj și planificare creau câte unul pentru fiecare zi la fiecare pas de selecție.
- Măsurat cu `verificari/masurare-grila.mjs`: pas de selecție la 50 de angajați ~27 ms → ~11–17 ms; la 300 de angajați ~61–70 ms → 27–53 ms (trei rulări, procesorul încărcat de alte programe). Afișarea grilei nu se schimbă măsurabil (2,2–3,1 s la 300).
- Sărbătorile din grila de pontaj erau deja memorate din F06-T12.

Baza de date și rapoarte: nicio schimbare.

## 0.88.6 · 2026-10-30

Tema urmează setarea din Windows (F16-T13, UI-1).

- La prima pornire, tema interfeței e cea a aplicațiilor din Windows (`prefers-color-scheme`), nu mereu cea luminoasă, și se schimbă odată cu ea cât timp utilizatorul nu a ales alta.
- Comutatorul de temă salvează alegerea; de atunci tema rămâne cea aleasă. Înainte, tema se salva la fiecare pornire, deci prima valoare (luminoasă) devenea permanentă.
- Funcția `temaInitiala` (`frontend/src/tema.ts`) are 3 teste Vitest.

Baza de date și rapoarte: nicio schimbare.

## 0.88.5 · 2026-10-30

Contrastul grilelor de pontaj și planificare, pe ambele teme (F16-T12, UI-3; UI-2 pentru grile).

- În tema întunecată, regula generală pentru câmpuri făcea opace celulele grilei: weekendul, sărbătorile, selecția și avertismentele nu se mai vedeau. Absențele păstrau fondul luminos, dar cu text verde deschis (1,29:1). Celula cu avertisment avea fond luminos și text deschis. Stările planificării (publicată, modificată, nepublicată) primeau toate același verde.
- Culorile stărilor din grile sunt acum tokenuri pe `:root`, redefinite în `[data-theme="dark"]`; suprascrierile punctuale ale grilelor din tema întunecată au dispărut.
- Tema luminoasă: textul discret (`--discret`, în toată aplicația) trece de la `#657773` la `#566663`, iar „modificată” din planificare de la `#8c661d` la `#765515`, ca să aibă cel puțin 4,5:1 și pe weekend, sărbătoare și selecție.
- Verificare nouă `verificari/contrast-grila.mjs` (Edge headless, date fictive): citește culorile calculate ale fiecărei celule din grila de pontaj pe ambele teme. Rezultat: toate stările au cel puțin 4,5:1 (înainte: 8 stări sub prag în tema întunecată, 4 în cea luminoasă).

Baza de date și rapoarte: nicio schimbare.

## 0.88.4 · 2026-10-30

Jurnalul de diagnoză fără date personale, cu panicile metodelor înregistrate (F16-T11, SEC-7 și SEC-8).

- Orice intrare din `karios/jurnale/` trece prin `diagnoza.Curata`: textele dintre ghilimele devin „…”, șirurile de cel puțin 6 cifre (CNP, telefon) devin `#`, adresele de email dispar, iar o intrare are cel mult 4.000 de caractere. Tipul erorii, sursa, datele calendaristice și locul din cod rămân.
- Erorile și panicile metodelor apelate din interfață, pe care Wails le prindea și le scria doar în jurnalul lui, împreună cu argumentele apelului, ajung acum în jurnalul de diagnoză cu numele metodei și fără argumente.

Baza de date și rapoarte: nicio schimbare.

## 0.88.3 · 2026-10-30

Aplicația pornește doar motorul AI livrat cu ea (F14-T31, SEC-5, [D056](decizii/D056-motorul-ai-verificat.md), propusă).

- Înainte de lansare, suma SHA-256 a `karios/ai/llama-server.exe` se compară cu lista din aplicație. Un binar necunoscut nu pornește, iar asistentul afișează `ai.server_necunoscut`. Lista conține binarul livrat cu 0.87.2.
- `build.ps1 -CuCompilareAI` compilează motorul înaintea aplicației și îi pune suma în executabil (`-ldflags -X pontix/internal/ai.HashServerCompilat=…`).

Baza de date și rapoarte: nicio schimbare.

## 0.88.2 · 2026-10-30

Ștergerile simple și mesajele de politețe primesc răspuns din cod (F14-T30).

- „Șterge garda lui Pop Ana din 15”, „Anulează tura lui Ion Dan de pe 20 octombrie”, „Șterge programul lui Rus Ema între 10 și 12 octombrie”: propunerea de ștergere apare imediat, cu aceeași confirmare ca la propunerile modelului. Persoana se recunoaște și cu greșeli de tastare (ca la concediu); fără persoană, fără zi clară, pentru un grup sau pentru concedii, mesajul merge mai departe la model.
- Mesajele care sunt doar o mulțumire, un salut sau o confirmare („Mulțumesc!”, „Salut”, „Ok”) primesc răspuns imediat; înainte, modelul avea nevoie de peste 2 minute pentru „Mulțumesc!”.
- Setul de comenzi reale are 39 de comenzi (înainte 30), inclusiv cazuri care nu trebuie tratate ca ștergeri.

Baza de date și rapoarte: nicio schimbare.

## 0.88.1 · 2026-10-30

Asistentul AI răspunde mai repede (F14-T29).

- Măsurat pe calculatorul de dezvoltare (i5-8265U, 4 nuclee): la fiecare cerere, serverul citea din nou ~2.500 de tokeni de prompt (104 s), iar generarea răspunsului lua doar ~9 s. Datele variabile stăteau în promptul de sistem, înaintea instrucțiunilor și uneltelor, deci cache-ul serverului nu se putea folosi.
- Promptul de sistem are acum doar instrucțiunile fixe; datele de lucru (anul, luna, schimburile, personalul, absențele, turele) vin într-un mesaj de sistem separat, chiar înaintea ultimei cereri. Începutul cererii e identic de la un mesaj la altul și serverul îl reia din cache (`cache_prompt`).
- La pornirea motorului AI, instrucțiunile și uneltele se încarcă în cache în fundal, înaintea primei întrebări.
- Limita de generare scade de la 1.024 la 512 tokeni, iar așteptarea clientului crește de la 180 s la 300 s (prima întrebare poate aștepta încălzirea).
- Evaluarea (`TestEvaluareModele`, Qwen2.5-3B): 8/8 corecte, ca înainte; comenzile după prima: 19–33 s (înainte 69–124 s); prima comandă, cu încălzirea: 165 s.

Baza de date și rapoarte: nicio schimbare.

## 0.88.0 · 2026-10-30

Copia seifului lângă backup-uri (F05-T27, [D055](decizii/D055-seiful-in-backup.md)).

- La fiecare salvare a seifului (parolă, cheie de recuperare, copie Windows, contorul jurnalului) se scrie aceeași copie și în `karios/backup/seif`; la fiecare pornire deblocată oglinda se rescrie.
- Dacă `karios/seif` lipsește sau e deteriorat, pornirea îl reface din oglindă; seiful stricat se păstrează ca `seif.deteriorat`, iar refacerea intră în jurnalul de audit (`seif_refacut`).
- Oglinda conține doar copiile criptate ale cheii de date, deci nu deschide nimic fără parolă, cheia de recuperare sau utilizatorul Windows potrivit. Nu apare în lista de backup-uri și nu intră în rotația lor.

Baza de date și rapoarte: nicio schimbare.

## 0.87.2 · 2026-10-30

Grila de pontaj mai rapidă la secții mari (F06-T12, PERF-1).

- Fiecare rând al grilei e o componentă memorată (`RandPontaj`), cu handler-ele celulelor într-un obiect stabil. Un pas de selecție (tragere cu mouse-ul, săgeți) redesenează doar rândurile care intră sau ies din selecție, nu toate celulele.
- Lista zilelor, zilele de weekend și sărbătorile sunt memorate; înainte, lista de rânduri (cu filtrele ei) se recalcula la orice randare.
- Măsurat cu `verificari/masurare-grila.mjs` (Edge headless, date fictive): 50 de angajați — afișare 1,2 s → 0,7 s, pas de selecție ~210 ms → ~27 ms; 300 de angajați — afișare 3,7 s → 2,1 s, pas de selecție ~1,1 s → ~61–70 ms.

Comportamentul grilei nu se schimbă. Baza de date și rapoarte: nicio schimbare.

## 0.87.1 · 2026-10-30

Evaluarea modelelor locale ale asistentului (F14-T03).

- Test nou `TestEvaluareModele` (`internal/ai/evaluare_model_test.go`): pornește `llama-server` cu fiecare model dat în `PONTIX_EVAL_MODELE` și verifică 8 comenzi care ajung la model (ștergeri, planificări, un mesaj fără acțiune), cu timpul fiecărui răspuns. Fără variabilele `PONTIX_EVAL_SERVER` și `PONTIX_EVAL_MODELE` testul e sărit, deci nu încetinește `go test ./...` și CI.
- Rezultat pe calculatorul de dezvoltare (CPU): Qwen2.5-3B Q4_K_M (modelul livrat) 8/8 corecte, ~95 s pe comandă; Qwen3-4B Q4_K_M 0/8, toate peste limita de 180 s. Modelul livrat rămâne Qwen2.5-3B.

Baza de date și rapoarte: nicio schimbare.

## 0.87.0 · 2026-10-30

Cheile datelor fără secret în cod, cu cheie de recuperare (F15-T10 … F15-T13, [D054](decizii/D054-chei-fara-cod-recuperare.md)).

- Seiful nu mai folosește cheia din cod. Cheia de date se deschide automat cu copia W (DPAPI, legată de utilizatorul Windows curent), cu parola sau răspunsurile unui cont (copiile P/R) sau cu cheia de recuperare (copia K, 25 de caractere).
- La prima pornire a versiunii, datele existente trec automat pe o cheie de date nouă: baza și backup-urile se recriptează, sigiliile auditului și amprentele lunilor închise se refac, iar perechile amprentă veche → nouă intră în jurnal (`trecere_d054`). Copia A (cheia publică) se șterge. O trecere întreruptă se termină la pornirea următoare.
- Conturile create înainte de trecere au copii vechi (P0/R0), refăcute pe cheia nouă la prima autentificare.
- Ecran nou „Deblochează datele” când seiful nu are copia acestui utilizator Windows (alt calculator, alt cont, Windows reinstalat): nume + parolă sau cheia de recuperare. După deblocare se adaugă copia W, iar pornirile următoare nu mai cer nimic.
- Cheia de recuperare e obligatorie: după autentificare, administratorul o vede, o notează și o retastează (lipirea e oprită); ceilalți utilizatori așteaptă confirmarea unui administrator. „Contul meu” permite administratorului să genereze o cheie nouă (cea veche nu mai funcționează).

Baza de date: nicio migrare; fișierul bazei se recriptează o dată, la trecere. Rapoarte: nicio schimbare.

## 0.86.2 · 2026-10-30

Salvarea pontajului în bloc cu mai puține interogări (F06-T11, I066).

- `SalveazaSchita` citește o singură dată pe lună absențele active și valorile existente, iar programele permise o dată pe categorie, în loc de câteva interogări pentru fiecare celulă. Validările, conflictele de revizie și jurnalul rămân identice.
- Măsurat pe 300 de angajați (o lună de 6.300 de celule): fără audit 3,48 s → 2,85 s; cu trigger-ele auditului, diferența se pierde în variația măsurării (6,1–6,9 s). Costul rămas e al auditului (HMAC pe fiecare rând scris și în jurnal).

Baza de date și rapoarte: nicio schimbare.

## 0.86.1 · 2026-10-30

Teste automate pentru interfață (F02-T16, [D053](decizii/D053-teste-interfata-vitest.md)).

- Vitest 5.0.5 (MIT) ca dependență de dezvoltare; `npm test` rulează testele, iar CI le rulează după build.
- Funcțiile pure mutate în module testabile: `parola.ts` (regula parolei), `repetari.ts` (propunerile repetate ale asistentului), `jurnalDiferente.ts` (diferențele din jurnal). Primele 8 teste le acoperă.

Baza de date și rapoarte: nicio schimbare.

## 0.86.0 · 2026-10-30

Detectarea înlocuirii bazei cu o copie mai veche (F06-T09, D044 punctul 7).

- Seiful păstrează ultimul număr din jurnalul de modificări văzut de aplicație, autentificat cu cheia de audit. Se scrie la pornire, la închidere și după confirmarea unui incident.
- La pornire, o bază cu mai puține intrări în jurnal decât contorul (o copie mai veche, chiar cu sigilii valide) sau un contor falsificat dă incident de audit, cu mesaj dedicat în banner (`copie_veche`).
- Restaurarea cerută din aplicație (F05-T25) nu dă incident: e notată în jurnal, iar contorul se rescrie după ea.

Baza de date și rapoarte: nicio schimbare de schemă. Seiful primește câmpul opțional `secventa`.

## 0.85.2 · 2026-10-29

Întrebări despre o zi anume, cu răspuns din cod (F14-T28).

- „Cine lipsește pe 15 octombrie?”, „Cine lucrează pe 15?”, „Ce avem pe 15 octombrie?” primesc lista exactă a absenților și/sau a celor programați în acea zi, fără model.
- Pentru o zi din afara lunii de lucru, asistentul spune că poate răspunde doar pentru luna de lucru și cum o schimbi, în loc să ghicească.
- Setul de comenzi reale: întrebarea „Cine lipsește pe 15 octombrie?” trece de la model la răspunsul din cod.

Baza de date și rapoarte: nicio schimbare.

## 0.85.1 · 2026-10-29

O singură poartă pentru mesajele asistentului și setul de comenzi reale (F14-T27, F14-T01).

- `ai.Ruteaza` alege calea fiecărui mesaj într-o ordine fixă: cerere de concediu → planificare ghidată → întrebare la care răspunde codul → model. Înainte, aceeași sinteză rula și în aplicație, și în clientul modelului, iar căile se puteau contrazice.
- Setul de comenzi reale (`internal/ai/testdata/comenzi.json`, 30 de comenzi, inclusiv toate eșecurile din capturile Ioan Tuns) verifică ruta aleasă la fiecare `go test`. Fiecare eșec nou raportat se adaugă acolo.

Baza de date și rapoarte: nicio schimbare.

## 0.85.0 · 2026-10-29

Cererile de concediu din asistentul AI (F14-T26, [D052](decizii/D052-concedii-din-asistent.md)).

- „X merge în concediu …” e recunoscut ca cerere (nu ca întrebare) înaintea celorlalte căi. Angajatul se identifică după marcă sau nume complet, cu toleranță la greșeli („Maria Daria” → Marin Daria); intervalul, din zilele și luna din mesaj; tipul CO, sau CM la „medical”.
- Cardul are butonul „Deschide formularul de concediu”: ecranul Concedii și absențe se deschide cu formularul nou precompletat (angajat, tip, interval). Numărul de înregistrare e obligatoriu pentru aceste cereri; starea rămâne „în așteptare”. Salvarea trece prin validările obișnuite.
- Comenzile incomplete primesc o întrebare (ce angajat, ce zile), nu lista concediilor.
- Lista concediilor răspunde doar la întrebări și nu mai afirmă că „tot personalul este activ și la dispoziție”.

Baza de date și rapoarte: nicio schimbare.

## 0.84.0 · 2026-10-29

F14-T25: instrumentele asistentului cerute de utilizator.

- Anularea ultimei operații AI prin instantanee persistente, verificare și confirmare tranzacțională, cu refuz integral la conflicte sau luni închise; audit păstrat.
- Explicații pentru selecție, rezumate pe luni și persoane, căutare și filtre în detalii și selecția nominală.
- Confirmarea anului preluat din context, validarea perioadei și șabloane locale încărcate în editor.
- Verificare consultativă a pontajului existent, modelul efectiv pornit/context configurat și export CSV local verificat de backend.

Migrarea 0023 adaugă operațiile și șabloanele AI. Exportul CSV al planului are formatul propriu 1.0.0, inclus în fișier. Nu se schimbă regulile salariale sau versiunile rapoartelor existente. D050 propusă; probele și limitele sunt în documentația F14-T25.

## 0.83.0 · 2026-10-29

F14-T24, I072–I074: primul lot după review-ul UI al asistentului.

- Planul activ are zonă proprie pe lățimea utilă, cu etape Interpretare / Verificare / Rezultat, context vizibil și acțiuni în afara conținutului derulabil. Istoricul conversației rămâne disponibil separat.
- Editarea intenției păstrează poziția și focusul. Derularea automată a istoricului se face doar pentru mesaje noi când utilizatorul urmărește capătul, fără deplasarea paginii.
- În rezultatul salvat se afișează valoarea finală și stările Salvat / Păstrat / Neaplicat / Deja identic. Celulele excluse sau păstrate nu sunt prezentate ca valori propuse aplicate.

Verificarea tokenului, clarificările și confirmarea explicită rămân active. Fără schimbări ale bazei de date, calculelor sau rapoartelor. Îmbunătățirile P2 din review rămân în backlog.

## 0.82.1 · 2026-10-29

F14-T22: actualizare separată a dependențelor folosite de aplicație: `go-sqlite3` 0.35.6 → 0.36.0, `go-sqlite3-wasm/v6` 6.3.35401 → 6.4.35401, `mscfb` 1.0.7 → 1.0.9, `efp` 0.0.1 → 0.0.2 și `x/net` 0.61.0 → 0.62.0. Go 1.27.3 și pachetele npm sunt deja la versiunile stabile raportate la verificare. Fără schimbarea schemei bazei de date, rapoartelor sau comportamentului interacțiunii AI din 0.82.0.

## 0.82.0 · 2026-10-29

F14-T22: interacțiune ghidată a asistentului AI, D048 propusă.

- Interpretarea apare într-un formular editabil: persoane, grup, program și interval, inclusiv între luni și ani.
- Zilele și comportamentul pentru celulele ocupate se aleg explicit când lipsesc. Selecțiile disponibile: toți activii, secție, departament, categorie, persoane nominalizate și filtrul fără pontaj pe lună.
- Previzualizarea arată persoanele, lunile, valorile vechi/noi și excluderile. Confirmarea verifică amprenta datelor și salvează tranzacțional întregul plan; scrierea este recitită înainte de commit.
- Contextele modelului sunt limitate și separate pe planificare, absențe, pontaj sau ajutor; analizele deterministe folosesc datele complete. Cererea curentă nu se trunchiază.
- 40 de comenzi RO/EN de regresie și teste pentru date schimbate, selecții, absențe, celule ocupate și rollback între luni. Cardurile vechi trec prin revizuire înainte de aplicare.

Baza de date și rapoartele nu își schimbă schema sau versiunea. Nu au fost adăugate biblioteci. Calitatea modelului real și consumul pe calculator cu 8 GB rămân de măsurat separat.

## 0.81.2 · 2026-10-29

F14-T20: contextul motorului AI crește de la 8192 la 32768 tokenuri. La depășire, clientul reîncearcă fără schimburile cele mai vechi, păstrând ultima cerere și datele aplicației. Fără modificări ale bazei de date sau rapoartelor.

## 0.81.1 · 2026-10-29

Corecturi pe ecranele contului (F15-T09).

- Crearea primului administrator citește parolele direct din formular la trimitere: completarea automată a WebView2 poate scrie în câmp fără să actualizeze starea, iar formularul raporta „Parolele nu coincid” cu parole identice. Câmpurile de parolă și cele de autentificare ascultă și de `onInput`.
- Buton „Arată / Ascunde” lângă fiecare parolă.
- Chenarul întrebărilor de recuperare rămâne în lățimea cardului (`fieldset` avea lățimea minimă a conținutului), iar textul de ajutor e mai mic.

Baza de date și rapoarte: nicio schimbare.

## 0.81.0 · 2026-10-29

Propunerile repetate tratate după starea lor (F14-T19).

- Se omit doar propunerile identice cu unele încă neconfirmate din conversație (se confirmă cardul de mai sus); mesajul spune asta.
- O propunere identică cu una deja aplicată se arată, cu nota „O propunere identică a fost deja aplicată mai sus. Confirmă doar dacă vrei să o aplici din nou.” Utilizatorul nu mai rămâne fără răspuns când cere explicit reaplicarea.

Baza de date și rapoarte: nicio schimbare.

## 0.80.0 · 2026-10-29

Detectarea răspunsurilor care pretind o planificare fără nicio acțiune (F14-T18).

- Dacă modelul răspunde fără nicio propunere, dar textul afirmă că a planificat, aplicat sau salvat ceva (de ex. „Planificare interval Z7 … (deja aplicat)”), răspunsul se înlocuiește cu un mesaj cinstit: nu s-a modificat nimic, cu sugestii de reformulare.
- Verificarea rulează după încercarea existentă de a construi propunerea din text.

Baza de date și rapoarte: nicio schimbare.

## 0.79.0 · 2026-10-29

Istoricul trimis modelului fără text de imitat (F14-T17).

- Mesajele asistentului cu propuneri ajung la model doar cu textul lor (sau „(propuneri afișate utilizatorului)”), fără descrierea propunerilor.
- Propunerile din conversație, cu starea „[aplicată]” sau „[neconfirmată]”, se trimit separat (`CerereInterogareAI.actiuni`) și apar în promptul de sistem ca listă informativă.
- Promptul cere explicit să nu se scrie în text că s-a planificat sau aplicat ceva; modificările se fac doar prin unelte.

Baza de date și rapoarte: nicio schimbare.

## 0.78.0 · 2026-10-29

Filtrul „fără pontaj” și completarea doar a celulelor goale (F14-T16).

- „toți angajații fără pontaj …” (și „secția X fără pontaj”) restrânge grupul la angajații care nu au nimic completat în pontajul lunii vizate. Dacă toți au deja pontaj, asistentul o spune în loc să propună.
- Propunerile de grup completează implicit doar zilele goale: valorile deja existente în pontaj nu se suprascriu (`doar_goale`), iar concediile și absențele se sar ca înainte.

Baza de date și rapoarte: nicio schimbare.

## 0.77.0 · 2026-10-29

Comenzile asistentului recunoscute și cu greșeli de tastare (F14-T15).

- Înainte de recunoaștere, fiecare cuvânt fără cifre se compară cu un vocabular (luni, zile ale săptămânii, „toți”, „angajat”, „secția”, „categoria”, „weekend”, „fără”, „pontaj”… și numele secțiilor și categoriilor) prin distanța Damerau-Levenshtein, scrisă în cod. Prag: până la 4 litere exact, 5–7 o greșeală, de la 8 două; la egalitate între cuvinte diferite nu se corectează nimic, iar între formele aceluiași cuvânt se ia cea mai scurtă.
- Grupul „toți” se recunoaște după cuantificator + substantiv în orice formă („toti angajati”, „tot personalul”). „mai” e lună doar în context clar („în mai”, „luna mai”, „mai 2026”).
- Codurile de schimb și orele rămân exacte. Mesajul trimis modelului rămâne cel original.
- Cardul propunerii de grup arată „Am înțeles: …” și corecturile („octombie” → octombrie).

Baza de date și rapoarte: nicio schimbare.

## 0.76.2 · 2026-10-29

Măsurare pe o bază mare (F06-T10).

- Test de măsurare la cerere (`PONTIX_MASURARE=1 go test -run MasurareBazaMare -v ./internal/datebaza/`) pe 300 de angajați și un an de pontaj (78.300 de celule).
- Rezultate pe calculatorul de dezvoltare: prima sigilare 0,44 s; verificarea la pornire 0,45 s; amprenta unei luni 0,06 s; citirea pontajului unei luni 0,17 s; salvarea unei luni întregi (6.300 de celule) 2,4 s fără audit și 4,6 s cu trigger-ele auditului; verificarea după salvare 0,74 s.
- Concluzie: verificarea la pornire nu e o problemă; salvarea în bloc a unei luni întregi e lentă, iar trigger-ele aproape îi dublează durata (idee I066).

Baza de date și rapoarte: nicio schimbare.

## 0.76.1 · 2026-10-29

Legăturile Wails regenerate cu generatorul (F02-T15).

- `frontend/wailsjs` vine din nou din `wails generate module`, nu din editări manuale. Repară importul `conturi` care lipsea din `App.d.ts`; restul diferențelor sunt ordinea claselor și spațiile.
- Tipul evenimentului `ai:sarcina_terminata` (`RezultatSarcinaAI`) e definit în `asistentSesiune.ts`, fiindcă generatorul include doar tipurile din semnăturile metodelor.
- Ghidul de build descrie regenerarea.

Baza de date și rapoarte: nicio schimbare.

## 0.76.0 · 2026-10-29

Ultima modificare a celulei în bara de inspecție a pontajului (F08-T10).

- Pentru celula activă, bara de inspecție arată cine și când a modificat-o ultima dată, din jurnalul de modificări (cont, „utilizator local” sau „asistent AI, confirmat de …”). Se recitește după salvare.
- `datebaza.UltimaModificare` și `App.UltimaModificareCelula`; traducerea autorului e comună cu ecranul jurnalului (`frontend/src/autorJurnal.ts`).

Baza de date și rapoarte: nicio schimbare.

## 0.75.0 · 2026-10-29

Textele din interfață mutate în cataloage (F03-T10, UI-4 din review).

- Aproximativ 190 de chei noi în `ro.json` și `en.json`: bara laterală și tema, notificările, zoom-ul grilelor, tooltip-urile celulelor, ecranele goale din Pontaj și Planificare, cardul „Despre” și dialogul cu detaliile de dezvoltare (inclusiv raportul copiat), dialogul regulilor din planificare, comparația plan/realizat, harta concediilor, etichetele din cardurile asistentului AI.
- Valorile descriptive din detaliile de dezvoltare vin din Go în limba interfeței (`DetaliiDezvoltare(limba)`); dialogurile native (salvarea exportului Excel, închiderea cu modificări nesalvate) folosesc limba interfeței, trimisă cu `SeteazaLimbaInterfata`.
- Erorile la aplicarea propunerilor AI au coduri proprii (`ai.interval_invalid`, `ai.data_invalida`, `ai.tip_necunoscut`, `ai.fara_zile`) în locul textelor românești din `detalii`.
- Jurnalul de diagnoză: `diagnoza.UltimeleLinii` întoarce o eroare, iar mesajul pentru utilizator îl alege aplicația.

Rămâne în română: conținutul generat de asistentul AI (răspunsurile calculate din cod și cele ale modelului), care urmează limba asistentului.

Baza de date și rapoarte: nicio schimbare.

## 0.74.0 · 2026-10-29

Managerul motorului AI creat o singură dată (F14-T14, SEC-6 din review).

- `asiguratManagerAI` folosește `sync.Once`: pornirea automată din fundal și apelurile din interfață nu mai pot crea două managere și două procese `llama-server`, dintre care unul rămânea pornit după închidere.
- La închiderea aplicației se oprește procesul managerului unic.

Baza de date și rapoarte: nicio schimbare.

## 0.73.0 · 2026-10-29

Identificarea exactă a angajatului la aplicarea propunerilor AI (F14-T13, SEC-4 din review).

- La aplicare, angajatul se găsește doar după marca exactă (cu sau fără cratime) sau după numele complet („Nume Prenume” ori „Prenume Nume”), fără diacritice și majuscule. Potrivirile parțiale (de ex. „Ana” în „Ioana”) nu mai sunt acceptate.
- Mai mulți candidați dau eroarea `ai.angajat_ambiguu`, cu lista lor; niciunul dă `ai.angajat_negasit`. Angajații inactivi nu se iau în calcul.

Baza de date și rapoarte: nicio schimbare.

## 0.72.0 · 2026-10-29

Serverul AI local protejat (F14-T12, SEC-2 și SEC-3 din review).

- `llama-server` pornește pe un port liber ales la fiecare pornire și cu o cheie API aleatoare (`--api-key`), trimisă de client în antetul `Authorization`. Alte procese locale nu mai pot folosi motorul.
- Aplicația consideră activ doar procesul lansat de ea (urmărit până la oprire); un alt program care răspunde la `/health` pe portul 28491 nu mai primește datele angajaților. Starea motorului din ecranul asistentului și din detaliile de dezvoltare vine din procesul propriu.
- Numele modelului cerut la pornire se acceptă doar dacă e un fișier `.gguf` din folderul AI, fără căi.

Baza de date și rapoarte: nicio schimbare.

## 0.71.0 · 2026-10-29

Backup automat zilnic (F05-T26).

- La prima pornire din zi (UTC) se face o copie criptată `pontix-AAAA-LL-ZZ-hhmmss-zilnic-v….db`, dacă în acea zi nu există deja o copie automată (de ex. cea dinaintea unei migrări).
- Copiile zilnice intră în aceeași rotație cu backup-urile dinaintea migrărilor: se păstrează ultimele 7 automate; cele manuale nu se ating.
- Nu se face copie pentru o bază creată chiar la această pornire și nici peste o bază cu incident de audit, ca rotația să nu împingă afară copiile bune.

Baza de date și rapoarte: nicio schimbare.

## 0.70.0 · 2026-10-29

Restaurarea unui backup din aplicație (F05-T25).

- Setări → Backup arată copiile din `karios/backup/` (automate și manuale). Administratorul alege o copie; aplicația îi verifică sigiliile pe o copie temporară (D044) și refuză o copie modificată în afara aplicației.
- Restaurarea se programează și se aplică la următoarea pornire, cu baza închisă: baza curentă se salvează ca backup `pontix-manual-inainte-de-restaurare-…` (nu intră în rotația celor 7), copia îi ia locul, iar restaurarea se notează în jurnalul bazei restaurate și se resigilează.
- Programarea se poate anula; butonul „Închide aplicația acum” grăbește repornirea.
- Numele backup-ului se acceptă doar ca nume de fișier din `backup/`, fără căi.

Baza de date și rapoarte: nicio schimbare.

## 0.69.0 · 2026-10-29

Avertizare la închiderea ferestrei cu modificări nesalvate (F05-T24, UX-1 din review).

- `beforeunload` nu oprea închiderea ferestrei Wails, deci X-ul pierdea modificările. Acum `OnBeforeClose` întreabă, cu un dialog nativ în limba interfeței, dacă fereastra se închide fără salvare; implicit rămâi în aplicație.
- Pontajul, editorul de rapoarte și configurarea regulilor își raportează modificările nesalvate prin `frontend/src/modificariNesalvate.ts`.

Baza de date și rapoarte: nicio schimbare.

## 0.68.0 · 2026-10-29

Conturi și acces (F15, [D008](decizii/D008-criptarea-datelor.md) punctul 3, [D045](decizii/D045-conturi-detalii.md)).

- **Primul administrator:** la prima pornire fără conturi (inclusiv o bază existentă), aplicația cere crearea contului de administrator; datele rămân.
- **Autentificare:** nume și parolă; parola deschide copia `P:<id>` din seif (Argon2id), fără hash în bază. Parola: minim 8 caractere, cu literă și cifră.
- **Auto-login** pentru ultimul cont pe același utilizator Windows (SID) și calculator; „Ieșire din cont” îl oprește până la următoarea autentificare cu parolă.
- **Recuperare:** 3 întrebări alese dintr-o listă de 10; răspunsurile normalizate deschid copia `R:<id>`. Administratorul poate reseta parola oricărui cont.
- **Blocare progresivă:** de la a 5-a încercare greșită consecutivă: 1, 5, 30, apoi 120 de minute; fiecare încercare, reușită sau nu, intră în jurnal.
- **Roluri:** administratorul gestionează conturile (Setări → Conturi) și confirmă incidentele de audit; operatorul face restul. Ultimul administrator activ nu poate fi retrogradat sau dezactivat.
- **Contul meu:** schimbarea parolei și a întrebărilor; numele contului și ieșirea apar în bara laterală.
- **Jurnal:** autorul modificărilor devine numele contului (`ana`, `ana/asistent_ai`); închiderea lunii notează numele afișat.
- Până la autentificare, orice scriere în bază e refuzată de trigger-ele auditului, mai puțin operațiile de autentificare.

Baza de date: migrarea `0022_conturi` (tabelele `conturi` și `sesiune_locala`). Rapoarte: nicio schimbare.

## 0.67.0 · 2026-10-29

Autorul modificărilor aplicate de asistentul AI (F14-T11).

- Autorul din jurnal vine acum din context (`datebaza.CuActor`, `Actor`); implicit `local`, iar ce aplică asistentul după confirmare se notează `local/asistent_ai`. Codul stocat nu depinde de limbă; ecranul jurnalului îl afișează „asistent AI, confirmat de utilizator local”.
- Definițiile rapoartelor folosesc același autor din context.
- Când vin conturile (F15), `local` se înlocuiește cu numele contului, fără schimbarea formatului.

Baza de date și rapoarte: nicio schimbare.

## 0.66.0 · 2026-10-29

Motivul închiderii și al redeschiderii lunii (F12-T05).

- `window.confirm` și textele fixe din cod („Închidere lună salarizare”, „Redeschidere utilizator”, mesajele de succes) sunt înlocuite cu un dialog în care utilizatorul scrie motivul; la închidere e precompletat „Transmis la salarizare”, la redeschidere e gol.
- La redeschiderea unei luni închise, dialogul spune că amprenta tipărită nu va mai corespunde după modificări.
- `SeteazaStareLuna` refuză un motiv gol (`pontaj.motiv_obligatoriu`); motivul intră în jurnal.

Baza de date și rapoarte: nicio schimbare.

## 0.65.0 · 2026-10-29

Ecranul jurnalului de modificări (F12-T02), în Setări.

- Filtre: zona (tabelul), angajatul (inclusiv zilele lui din pontaj și absențe), luna vizată, căutare în valori; paginare câte 100, cele mai noi primele.
- Fiecare intrare arată când, cine, zona, rândul (angajatul și ziua, unde e cazul) și doar câmpurile schimbate, „înainte → după”; câmpurile tehnice (revizie, momente) se ascund.
- Starea sigiliului (verificat la pornire sau incident) apare deasupra listei.
- Export CSV (separator „;”, UTF-8 cu BOM, pentru Excel) al intrărilor filtrate, în folderul ales.

Baza de date și rapoarte: nicio schimbare.

## 0.64.0 · 2026-10-29

Luna din context și confirmare doar prin buton în asistentul AI (F14-T10, UX-2 și UX-3 din review).

- Luna de lucru a asistentului se preia din pontaj (ultima lună deschisă) sau, în lipsă, din planificare ori din data curentă; se vede și se poate schimba în antetul asistentului și rămâne în sesiune.
- La aplicare, luna se ia din datele propunerii, nu din ecran; un interval peste sfârșitul lunii se salvează pe fiecare lună.
- „da”, „ok”, „sigur” etc. nu mai aplică propunerile: asistentul răspunde local că se confirmă cu butonul de pe card.

Baza de date și rapoarte: nicio schimbare.

## 0.63.0 · 2026-10-29

Listări din cod și fără propuneri repetate în asistentul AI (F14-T09).

- „Listează / câți / ce angajați”, cu „secția X” sau „categoria Y” opțional, și „ce schimburi există” primesc răspuns calculat direct, fără model: angajații activi grupați pe secții (marcă, funcție, categorie), respectiv schimburile active.
- Propunerile identice (același tip și aceiași parametri) cu unele deja afișate sau aplicate în conversație nu se mai arată; mesajul spune câte au fost omise.
- În istoricul trimis modelului, propunerile apar ca „deja aplicată” sau „propusă, neconfirmată”, iar promptul cere să nu repropună ce e deja aplicat.

Baza de date și rapoarte: nicio schimbare.

## 0.62.0 · 2026-10-29

Propuneri de grup în asistentul AI (F14-T08).

- Comenzile pentru „toți angajații”, „secția X” sau „categoria Y” cu un schimb (cod sau interval, de ex. „de la 7 la 14”) pe o lună întreagă sunt recunoscute direct din cod (`ai.AnalizeazaComandaGrup`), fără model: o singură propunere `planifica_grup` cu lista persoanelor.
- Implicit doar zile lucrătoare (L–V); „toate zilele / inclusiv weekend” și „weekend” schimbă filtrul. Comenzile pentru o zi anume și intervalele ambigue rămân la model.
- La aplicare, angajații se identifică doar după marca exactă, zilele cu concediu sau absență activă se sar, iar pontajul se salvează într-o singură operație pentru tot grupul.
- Cardul propunerii arată numărul de persoane și lista lor (pliabilă).
- `AplicaPropunereAI`: calculul zilelor și salvarea extrase în `zileDinInterval` și `salveazaPropunere`, folosite de ambele tipuri de propuneri.

Baza de date și rapoarte: nicio schimbare.

## 0.61.0 · 2026-10-29

Asistentul AI lucrează în fundal (F14-T07).

- `PornesteSarcinaAI` întoarce imediat; răspunsul vine prin evenimentul Wails `ai:sarcina_terminata`. O singură sarcină o dată (`ai.sarcina_activa`); `OpresteSarcinaAI` întrerupe cererea către motor; `SarcinaAIActiva` permite reluarea după reîncărcarea interfeței.
- Conversația și sarcina în curs stau în `frontend/src/asistentSesiune.ts`, în afara ecranului: schimbarea ecranului nu mai pierde răspunsul. Pe alt ecran apare un toast, iar iconița asistentului din bara laterală are un semnal (în lucru / răspuns necitit).
- Buton „Oprește” lângă indicatorul de lucru. Propunerile nu se aplică singure.

Baza de date și rapoarte: nicio schimbare.

## 0.60.1 · 2026-10-28

Actualizarea dependențelor (AGENTS.md §6, F06-T08): `github.com/pdfcpu/pdfcpu` v0.16.3 → v0.16.4 (patch, aceeași licență Apache-2.0). `go mod tidy` a trecut `github.com/xuri/excelize/v2` v2.11.0 la dependență directă, cum e folosită de `internal/exportexcel`; versiunea nu se schimbă. Go 1.27.3 și pachetele npm erau deja la ultima versiune stabilă.

## 0.60.0 · 2026-10-28

Trasabilitate: orice modificare a datelor făcută în afara aplicației este detectată (F06-T04, F06-T08, F12-T04, [D044](decizii/D044-jurnal-audit-sigilat.md)).

- **Sigiliul tabelelor (`internal/audit`):** pentru fiecare tabel și pentru schemă, suma modulo 2^256 a HMAC-urilor rândurilor, cu cheia de audit derivată din cheia de date. Trigger-ele TEMP create de aplicație pe fiecare conexiune țin sigiliul la zi în aceeași tranzacție cu scrierea; funcțiile SQL sunt `DIRECTONLY`.
- **Lanțul jurnalului:** fiecare rând din `jurnal_modificari` are `mac` = HMAC(mac anterior ‖ rând).
- **Pornirea:** baza se verifică înainte de migrări; după migrări se resigilează doar o bază intactă, cu migrarea notată în jurnal. Prima sigilare se face o singură dată, la aplicarea migrării 0021.
- **Incident:** banner permanent cu tabelele afectate și primul rând rupt din jurnal; scrierile sunt refuzate (`audit.editare_blocata`) până la confirmarea cu motiv, notată în jurnal. Incidentul se scrie și în jurnalul de diagnoză, doar cu numele tabelelor.
- **Închiderea lunii și regulile configurabile** scriu acum în tranzacție și în jurnal (înainte scriau în afara tranzacției).
- **Amprenta lunii închise:** calculată la închidere din pontaj, absențe și planificare, păstrată în `stare_luni.amprenta`, afișată în bannerul lunii și în subsolul rapoartelor lunare, cu avertisment dacă datele s-au schimbat după închidere.

Baza de date: migrarea `0021_audit_sigilii` (tabelul `sigilii`, coloanele `jurnal_modificari.mac` și `stare_luni.amprenta`).

Rapoarte: pontaj lunar v3 → v4, pontaj detaliat v2 → v3, fișă individuală v3 → v4, grafic gărzi v1 → v2 (amprenta în subsol pentru lunile închise). Absențele anuale rămân la v2.

## 0.59.0 · 2026-10-28

Pachet complet de rafinare UX/UI (F16-T04..T10, prioritățile 1, 2 și 3):

- **Prioritatea 1 · Eficiență imediată & vizibilitate grilă:**
  * **Bară laterală pliabilă (Compact / Icon-only Sidebar, F16-T04):** Adăugat comutator toggle `[◀] / [▶]` în antetul meniului lateral care restrânge bara la 64px (doar pictogramele cu tooltips native). Eliberează peste 140px lățime direct pentru grilele de pontaj și planificare pe laptopuri. Starea este persistată în `localStorage`.
  * **Control de densitate & Zoom pentru grilă (F16-T05):** Comutator rapid `[S (44px)] [M (52px)] [L (62px)]` în bara de unelte a ecranelor de Pontaj și Planificare, permițând densitate maximă pe ecrane mici sau lizibilitate mărită pe monitoare de rezoluție înaltă.
  * **Tooltips rapide la hover (F16-T06):** La trecerea cursorului peste orice celulă, se afișează instant un rezumat clar: nume angajat, marcă, data, zi de weekend/sărbătoare, cod schimb cu denumire completă și ore, plus eventuale avertismente sau concedii.
- **Prioritatea 2 · Notificări unificate & scurtături universale:**
  * **Sistem unificat Toast Notifications (`Toast.tsx`, F16-T07):** Notificări neintruzive animate în colțul din dreapta-jos pentru confirmări de salvare (`succes`), copiere în clipboard (`info`), avertismente de gardă (`avertisment`) și erori (`eroare`).
  * **Scurtături de tastatură universale (F16-T08):** Închiderea oricărui dialog modal prin tasta `Escape`; confirmare și trimitere rapidă a formularelor prin `Ctrl + Enter`.
- **Prioritatea 3 · Confort vizual & ghid de start:**
  * **Suport Dark Mode / Temă Nocturnă (F16-T09):** Temă întunecată dedicată gărzilor de noapte cu paletă medicală odihnitoare (`[data-theme="dark"]`), comutator `☀️ Zi / 🌙 Noapte` în subsolul barei laterale și persistență a preferinței.
  * **Ghid vizual pe ecrane goale (Onboarding Empty State, F16-T10):** Înlocuirea textelor simple de lipsă date din Pontaj și Planificare cu carduri interactive ghidate, oferind butoane de reîmprospătare sau resetare rapidă a filtrelor.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.58.0 · 2026-10-28

Sistem de diagnoză locală, captare robustă a erorilor și profilare a timpilor de interogare (D043, F16).

- **Pachet backend dedicat (`internal/diagnoza`):**
  * Salvare persistentă a erorilor în fișiere de log rotative locale (`karios/jurnale/pontix-AAAA-LL.log`, max 5 MB).
  * Protecție strictă GDPR: jurnalele conțin exclusiv date tehnice (timestamp, nivel, modul, eroare, stack trace), fără PII sau date medicale.
  * Captare panici Go (`RecupereazaPanic`) cu stivă de execuție completă pentru a preveni crash-ul executabilului.
  * Măsurare a timpilor de execuție a interogărilor (`Cronometreaza`), semnalizare slow queries (>50ms) și calcul statistici (minim, mediu, maxim).
- **Captare globală a erorilor frontend (`ErrorBoundary.tsx`, `main.tsx`):**
  * Componentă React `ErrorBoundary` înfășurând fiecare ecran principal pentru recuperare graceful fără blocarea întregii aplicații.
  * Ascultători globali `window.addEventListener('error')` și `window.addEventListener('unhandledrejection')` trimițând automat excepțiile JS către backend prin `InregistreazaEroareFrontend`.
- **Panou de diagnoză și export în interfață (`Formulare.tsx`):**
  * Integrarea secțiunii de diagnoză în dialogul *Detalii dezvoltare, integritate și cerințe sistem*.
  * Butoane rapide: `📁 Deschide folderul de jurnale` (Explorer) și `📋 Copiază ultimele 100 linii din log`.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.57.0 · 2026-10-28

Aliniere licență aplicație și UI cu licența repository-ului (Apache-2.0).

- **Aliniere termen licență cu `LICENSE` din repo (`app_dezvoltare.go`, `app_dezvoltare_test.go`):**
  * Corectat câmpul `Licenta` din raportul backend `DetaliiDezvoltare()` la `Apache License 2.0 (Apache-2.0)` conform fișierului `LICENSE` aflat la rădăcina repoului karios (anterior marcat eronat ca proprietar).
  * Adăugat test specific de validare a licenței în `app_dezvoltare_test.go`.
- **Actualizare UI și internaționalizare (`Formulare.tsx`, `ro.json`, `en.json`):**
  * Afișare insignă de licență `Licență: Apache-2.0` în cardul *Despre Pontix & Autor*.
  * Preluare dinamică a versiunii curente prin `Informatii()` pentru a preveni desincronizările.
  * Actualizare text drepturi autor: `© 2026 Ioan Tuns · Distribuit conform termenilor Apache License 2.0.`
  * Adăugat rând dedicat pentru `Licență Repository: Apache License 2.0 (Apache-2.0)` în fereastra modală tehnică `DialogDetaliiDezvoltare`.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.56.0 · 2026-10-28

Fereastră dedicată și raport complet de dezvoltare, integritate și cerințe sistem în Setări (D009, D042).

- **Raport tehnic complet de dezvoltare (`app_dezvoltare.go`, `app_dezvoltare_test.go`):**
  * Noul endpoint backend `DetaliiDezvoltare()` colectează și structurează metadatele tehnice ale aplicației:
    - **Identificare:** Nume repository (`karios`), nume aplicație (`Pontix`), versiune compilată (`0.56.0`), Git commit hash (`versiune.Commit`), arhitectură (`windows/amd64`), versiune Go și Wails (`v2.17.0`).
    - **Validare integritate:** Calea binarului executabil și calculul dinamic al amprentei criptografice **SHA-256 Checksum** a executabilului pentru audit și securitate.
    - **Cerințe minime și recomandate:** OS (Windows 10/11 64-bit), CPU (x64 AVX2), RAM (4 GB fără AI / 8–16 GB cu AI), disc (100 MB de bază / 3.5 GB cu AI), dependințe (WebView2) și conectivitate (100% Offline).
    - **Modul Local AI & LLM:** Nume model (`model.gguf`), dimensiune fișier pe disc, format GGUF 4-bit, motor C++ `llama-server` cu AVX2, fereastră context (8192 tokeni), port local (28491) și izolare completă de rețea (127.0.0.1, 0 KB/s trafic exterior, GDPR).
- **Interfață utilizator & Fereastră Pop-up în Setări (`Formulare.tsx`, `style.css`):**
  * Secțiunea *Despre Pontix & Dezvoltare* din ecranul de Setări afișează insigne rapide (Repo, Versiune, Model AI, Offline) și butonul dedicat `ℹ️ Detalii dezvoltare, integritate și cerințe sistem`.
  * Dialogul modal `DialogDetaliiDezvoltare` prezintă raportul organizat pe categorii și include butonul `📋 Copiază raportul tehnic` pentru asistență sau audit.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.55.0 · 2026-10-27

Extindere fereastră context AI la 8192 tokeni (F14-T04 / D042).

- **Rezolvare eroare depășire context (`exceed_context_size_error`):**
  * Corectat parametrul `-c` al procesului `llama-server.exe` din `internal/ai/proces.go` la **8192 tokeni** (anterior limitat la 2048).
  * Permite încărcarea simultană fără erori 400 a tuturor datelor lunare agregate (personal medical complet, lista tuturor schimburilor, absențele și concediile lunare, turele deja planificate și istoricul conversațional extins, care cumulează peste 2800 tokeni).

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.54.0 · 2026-10-27

Pachet complet de optimizări de performanță, viteză de lansare, productivitate și consum de memorie (Optimizarile 1–5).

- **Optimizarea 1 · Code-Splitting asincron pe Frontend (`React.lazy` + `Suspense` în `App.tsx`):**
  * Divizarea modulelor mari (`Planificare`, `Absente`, `Pontaj`, `Rapoarte`, `AsistentAI`, `Schimburi`, `Sarbatori`) în chunk-uri asincrone încărcate la cerere.
  * Scăderea dimensiunii pachetului JavaScript inițial cu **51%** (de la 515 KB la 252 KB), eliminând complet avertismentul Vite de bundle și accelerând lansarea interfeței în WebView2.
- **Optimizarea 2 & 3 · Navigare rapidă și productivitate în grilă (Excel-style în `Pontaj.tsx` și `Planificare.tsx`):**
  * Adăugat suport pentru tastele `Home` (salt la ziua 1), `End` (salt la ultima zi din lună), `PageUp` / `PageDown` (salt 5 rânduri) și `Space` (deschidere introducere ore).
  * **Introducere directă a orelor din cifre:** tastarea tastelor `0..9` direct pe celulă introduce orele (`@M480` pentru 8h, curățare pentru 0) și avansează automat focusul la ziua următoare, multiplicând viteza de introducere a pontajului.
- **Optimizarea 4 · Eficiență inferență AI Locală & economisire RAM (`internal/ai/proces.go`, `asistent.go`):**
  * Redus fereastra de context de la 4096 la 2048 tokeni, diminuând alocarea KV cache în memorie cu 50% (~500 MB RAM economisiți pe desktop-urile cu resurse limitate).
  * Adăugat procesare de prompt accelerată vectorial (`-b 512`, `-ub 512`).
  * Extins `AnalizeazaInterogareSinteza` cu `sintetizeazaGhidComenzi` pentru comenzi de ajutor/ghid cu răspuns determinist instant (0 ms, 0% CPU).

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.53.0 · 2026-10-27

Motor de reguli configurabile (Rule Engine) pentru restricții medicale și de gardă (Lot 7 / D041 / I061).

- **Motor de evaluare a regulilor medicale (`internal/calcul/motor_reguli.go`):**
  * Evaluare automată a regulilor specifice unităților medicale:
    - `REPAUS_G24`: repaus minim obligatoriu de 24 de ore după o gardă completă de 24h.
    - `PLAFON_GARZI`: limită maximă configurabilă de gărzi/ture per angajat într-o lună (implicit 6).
    - `SUCCESIUNE_G24_Z7`: interdicție succesiune imediată (gardă 24h urmată direct de tură de dimineață a doua zi).
  * Raportare structurată a încălcărilor (`IncalcareRegula`) cu severitate (`AVERTISMENT` / `BLOCANT`), dată, angajat, mesaj explicativ și referință legală/medicală.
- **Persistență și configurare în baza de date (Migrarea 0020 `reguli_configurabile`):**
  * Tabelul `reguli_configurabile` cu cod, denumire, descriere, tip regulă, severitate, coduri schimb vizate, valoare numerică limită și stare de activare.
  * Funcții de citire și salvare (`ListaReguliConfigurabile`, `SalveazaRegulaConfigurabila`, `VerificaReguliPlanificare` în `internal/datebaza/reguli.go` și `app_reguli.go`).
- **Interfață de configurare și alertare în timp real (`Planificare.tsx`, `style.css`):**
  * Alertă vizuală în antetul planificării cu numărul de atenționări medicale și detalii per angajat.
  * Dialog dedicat `DialogConfigurareReguli` pentru ajustarea plafoanelor, schimbarea severității și activarea/dezactivarea regulilor.
  * Teste unitare și de integrare complete în `internal/calcul/reguli_test.go` și `app_reguli_test.go`.

Baza de date: migrarea 0020 adaugă tabelul `reguli_configurabile`. Rapoarte: nicio schimbare.

## 0.52.0 · 2026-10-27

Grafic Gantt anual de concedii și vizualizare panoramică a absențelor (F08-T05 / Lot 6).

- **Vizualizare panoramică și zoom lunar (`PanouGanttAbsente` în `GanttAbsente.tsx`, `Absente.tsx`):**
  * Modul Gantt integrat direct în ecranul de Concedii și absențe, accesibil prin fila dedicată „Cronologie (Gantt)”.
  * Oferă două moduri de afișare: **Panoramă anuală (12 luni)** pentru o perspectivă macro asupra distribuției concediilor și **Lună detaliată (zilele 1..31)** pentru inspecția detaliată a fiecărei zile lucrătoare și de weekend.
  * Grupează automat zilele consecutive în intervale continue per angajat, colorate conform categoriei legale (Odihnă = verde, Medical = portocaliu/roșu, Special = albastru).
- **Detector automat de suprapuneri critice pe departament (Overlap Engine):**
  * Algoritmul identifică în timp real situațiile în care doi sau mai mulți colegi din același departament sunt în concediu în aceleași zile.
  * Afișează caseta de avertisment cu posturile afectate, intervalele critice și numele colegilor implicați.
  * Evidențiază vizual zilele cu deficit de personal prin etichete galbene/portocalii în antetul coloanei și în celule.
- **Carduri sintetice și filtrare pe departament:** Total intervale înregistrate, număr de suprapuneri identificate și filtru rapid `[ ] Doar angajați cu suprapuneri`.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.51.0 · 2026-10-27

Închiderea și blocarea lunii la editare (F12-T01).

- **Persistență stare luni calendaristice (Migrarea 0019 `stare_luni`):** Adăugat tabelul `stare_luni` cu câmpurile `an`, `luna`, `stare` (`DESCHISA`, `BLOCATA`, `INCHISA`), `modificat_la`, `modificat_de`, `motiv`.
- **Protecție strictă împotriva modificărilor (`SalveazaSchita`, `SalveazaPlanificare`):** Backend-ul verifică starea lunii înainte de salvare (`EsteLunaInchisa`). Dacă luna este `INCHISA` sau `BLOCATA`, orice încercare de editare este respinsă tranzacțional cu eroarea explicită `pontaj.luna_inchisa`.
- **Semnalizare vizuală și comenzi administrative (`Pontaj.tsx`, `style.css`):**
  * Banner de avertizare stilizat `banner-luna-blocata` cu pictograma 🔒, afișând mesajul „Lună blocată la editare (Transmis la salarii)” și buton rapid de redeschidere.
  * Buton de comutare a stării în antet („🔒 Închide luna (salarii)” / „🔓 Redeschide luna”) protejat prin dialog nativ de confirmare.
  * Dezactivare automată a aplicării celulelor și a butonului de salvare când luna este închisă.
- **Teste unitare și de integrare:** Adăugate `TestStareLunaSiBlocareEditare` în `internal/datebaza/inchidere_test.go` și `TestAppStareLuna` în `app_pontaj_test.go`.

Baza de date: migrarea 0019 adaugă tabelul `stare_luni`. Rapoarte: nicio schimbare.

## 0.50.0 · 2026-10-27

Export Excel nativ (.xlsx via excelize) al foii colective de pontaj și centralizatorului pentru salarizare (F10-T02).

- **Generare registru Excel profesional (`internal/exportexcel/export.go`):** Generator nativ bazat pe biblioteca `excelize/v2`, structurat pe două foi de calcul:
  * **Foaia 1 („Pontaj Lunar”):** Foaia colectivă de prezență completă (Nr. crt., Nume, Marcă, Funcție, zilele 1..31 cu distincție vizuală weekend/lucrătoare, total ore, ore gardă/noapte, ore ZNL, normă, zile CO, zile CM).
  * **Foaia 2 („Centralizator Salarii”):** Centralizatorul sintetizat pentru departamentul de contabilitate și salarizare (Ore normă, Ore efectiv lucrate, Ore gărzi, Ore ZNL, Zile CO, Zile CM) incluzând rândul de **TOTAL GENERAL** calculat cu formule native Excel `=SUM(...)`.
- **Salvare nativă și descărcare web (`app_export.go`, `frontend/wailsjs`):** Metoda `ExportaPontajExcel` integrează dialogul de salvare nativ pe disc (`SaveFileDialog`) sau descarcă automat fișierul generat prin blob Base64.
- **Butoane de export dedicate:** Adăugat butonul „📊 Export Excel (.xlsx)” în bara de acțiuni a ecranului de Pontaj (`Pontaj.tsx`) și în generatorul de rapoarte (`Rapoarte.tsx`).
- **Teste unitare și de integrare:** Adăugate `TestGenereazaRegistruExcel` în `internal/exportexcel/export_test.go` și `TestAppExportaPontajExcel` în `app_export_test.go`.

Baza de date și rapoarte: nicio schimbare de schemă. Format export Excel v1.0.0.

## 0.49.0 · 2026-10-27

Raport comparativ „Planificat vs. Realizat” în ecranul de Planificare și Rapoarte (F11-T02).

- **Vizualizare comparativă interactivă (`PanouComparativPlanificatVsRealizat` în `Planificare.tsx`):** Adăugat modulul comparativ accesibil direct din selectorul de vizualizare al ecranului de Planificare („Planificat vs. Realizat”). Afișează grila lunară completă punând în paralel tura planificată cu pontajul efectiv/ciornă.
- **Identificare automată a discrepanțelor și variațiilor:** Evidențiază stările celulelor prin coduri de culori și insigne dedicate:
  * 🟢 *Identic:* planul a fost respectat exact (`Plan == Realizat`).
  * 🟠 *Modificat:* schimb efectuat diferit de cel planificat inițial (ex: `Z7 ➔ G24`).
  * 🔵 *Neplanificat:* prezență la serviciu fără alocare prealabilă în plan (acoperire ad-hoc).
  * 🔴 *Neefectuat:* tură planificată, dar neînregistrată în pontaj.
  * 🟣 *Concediu / Absență:* zi acoperită de concediu (CO, CM, etc.).
- **Carduri sintetice și filtrare rapidă:** Carduri cu total ore planificate, total ore realizate, variație globală (+/- ore) și număr de angajați cu discrepanțe; filtru binar `[ ] Doar angajați cu discrepanțe` și buton de salt direct în Pontaj.
- **Modul pur de calcul backend (`internal/calcul/comparativ.go`, `internal/datebaza/planificare.go`, `app_planificare.go`):** `CalculeazaPlanificatVsRealizat` și `CitestePlanificatVsRealizat` rulează fără dependențe externe și generează structura de date completă pentru UI și export.
- **Teste unitare și de integrare:** Adăugate `TestCalculeazaPlanificatVsRealizat` în `internal/calcul/comparativ_test.go` și `TestAppCitestePlanificatVsRealizat` în `app_planificare_test.go`.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.48.0 · 2026-10-27

Atribuire în masă (bulk) a categoriilor de program pe selecție multiplă de angajați (F07-T15 / I055).

- **Selecție multiplă în tabelul de angajați (`App.tsx`):** Adăugată coloană dedicată cu casete de bifare (checkboxes) per angajat și selector global „Selectează toți angajații vizibili” în antetul tabelului.
- **Bară de comenzi rapide pentru loturi (`bara-actiuni-lot` în `App.tsx`, `style.css`):** La selectarea unuia sau mai multor angajați, apare automat bara contextuală care afișează numărul de angajați selectați, selectorul categoriilor de program definite (cu opțiune de eliminare a categoriei), butonul de aplicare în masă și butonul de deselectare.
- **Operații backend optimizate (`internal/datebaza/date.go`, `app_date.go`):** Implementate metodele `AtribuieCategorieProgramLot` și `SchimbaActivLot` care actualizează atomic în baza de date categoria de program sau starea activ/inactiv pentru o listă de ID-uri, cu înregistrarea completă a modificărilor în jurnalul de audit (`jurnal_modificari`).
- **Traduceri complete:** Adăugate cheile `ui.actiuni_lot`, `ui.selectati_numar`, `ui.atribuie_categorie_lot`, `ui.fara_categorie_program`, `ui.aplica_categorie_lot`, `ui.deselecteaza_tot`, `ui.selecteaza_toti`, `ui.categorie_lot_aplicata` în română și engleză.
- **Teste unitare și de integrare:** Adăugat `TestAtribuieCategorieProgramLot` în `internal/datebaza/date_test.go` și `TestAppAtribuieCategorieProgramLot` în `app_date_test.go`.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.47.0 · 2026-10-27

Comenzi analitice și interogări de sinteză în Asistentul AI (F14-T07, D042).

- **Sinteză analitică factuală instantanee (`internal/ai/asistent.go`):** Implementat modulul `AnalizeazaInterogareSinteza` care răspunde determinist, precis și fără latență la interogările frecvente despre personal:
  * *Disponibilitate weekend:* „Cine este liber în acest weekend?” — analizează toate schimburile și concediile din sâmbătă și duminică, raportând lista completă a angajaților liberi și a celor la serviciu sau absenți.
  * *Concedii și absențe:* „Cine este în concediu luna asta?” — sintetizează intervalele de absențe pe tipuri (CO, CM, CF etc.) și totalul de zile pe secție.
  * *Verificare acoperire posturi:* „Verifică dacă lipsesc posturi obligatorii” — analizează fiecare zi de weekend și semnalează zilele neacoperite sau cu deficit de personal.
  * *Statistici gărzi și ore:* „Statistici gărzi și ore” — calculează tabelul centralizat pe angajați cu numărul de gărzi, total ture și ore planificate.
- **Context extins cu absențe și planificare (`app_ai.go`):** `ContextPontix` colectează acum automat absențele active și turele planificate/completate în ciornă pentru luna curentă, oferindu-le modelului AI în promptul de sistem.
- **Teste unitare de integrare:** Adăugate `TestAnalizeazaInterogareSinteza` în `internal/ai/asistent_test.go` și `TestAppInterogheazaAIComenziAnalitice` în `app_ai_test.go`.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.46.0 · 2026-10-27

Execuție automată la confirmări în chat („da” / „confirm”), suport pentru weekenduri alternate și unelte de planificare recurente (F14-T04, D042).

- **Execuție directă la răspuns afirmativ în chat (`AsistentAI.tsx`):** Când utilizatorul confirmă o propunere tastând „da”, „confirm”, „aplică”, „ok” etc. în caseta de mesaj, aplicația detectează automat intenția și execută direct salvarea (`AplicaPropunereAI`), eliminând confuzia în care modelul confirma doar verbal fără a opera modificarea în baza de date.
- **Suport complet pentru weekenduri alternate și recurență (`app_ai.go`, `internal/ai/asistent.go`):** Adăugat filtrul `tot_al_doilea_weekend` și `weekend` în `planifica_interval` și unealta dedicată `planifica_zile`. Comanda utilizatorului (ex: „Dumitru Andrei pe octombrie lucrează tot al doilea weekend pe zi, schimb de 12 ore, începând cu data de 3”) este mapată exact pe schimbul `Z12` și pe datele corecte ale weekendurilor (3–4 oct, 17–18 oct, 31 oct), fără a mai forța eronat zile lucrătoare L–V.
- **Rezolvare revizii existente în Planificare (`app_ai.go`):** La sincronizarea în planificare pentru turele de gărzi/weekend (Z12), sunt prelucrate reviziile și identificatorii pozițiilor existente pentru a preveni erorile de concurență.
- **Parser defensiv de propuneri (`internal/ai/asistent.go`):** În cazurile în care modelul generează accidental descrierea acțiunii sub formă de text în loc de apel nativ de unelte, backend-ul sintetizează automat propunerea și afișează cardul interactiv cu butoane de confirmare.
- **Teste unitare de regresie:** Adăugate `TestAplicaPropunereAITotAlDoileaWeekend` în `app_ai_test.go` și actualizate testele în `asistent_test.go`.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.45.0 · 2026-10-27

Persistența conversației pe durata sesiunii, context îmbogățit pentru comenzi consecutive și buton de salt direct în pontaj (F14-T04, D042).

- **Persistență în sesiune (`AsistentAI.tsx`):** Conversația nu se mai pierde la navigarea între ecrane (de ex. la comutarea între Asistent AI, Pontaj și Planificare). Mesajele sunt salvate în `sessionStorage` și restaurate automat la revenire.
- **Buton „Conversație nouă” (`ai.conversatie_noua`):** Adăugat buton în bara de stare a asistentului pentru resetarea rapidă a fluxului conversațional când utilizatorul dorește să înceapă un dialog curat.
- **Memorie contextuală multi-turn (`istoricAPI`):** Răspunsurile asistentului trimise în istoricul către LLM includ acum explicit detaliile acțiunilor propuse anterior și starea acestora (`[confirmată și aplicată în pontaj]` vs `[în așteptare]`). Comenzi ulterioare precum „și Popescu la fel”, „de fapt pune-l pe noapte” sau „pe 15 e liber” păstrează contextul exact al persoanei, lunii și programului discutat.
- **Buton direct „Deschide în Pontaj” (`ai.deschide_in_pontaj`):** Pe cardurile de acțiune aplicate cu succes apare opțiunea de salt direct în ecranul de Pontaj, prefiltrat exact pe anul și luna vizată de comandă.
- **Traduceri:** Actualizate cataloagele de limbă `ro.json` și `en.json` pentru noile acțiuni și etichete.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.44.0 · 2026-10-27

Aplicare directă în pontaj și interpretare automată a cererilor pentru întreaga lună (F14-T04, D042).

- **Interpretare comenzi lună întreagă (`internal/ai/asistent.go`):** Când utilizatorul menționează o lună (ex: „în octombrie”, „in octombrie”) sau o perioadă („toată luna”, „tata luna”) fără a specifica o anumită zi, asistentul generează automat `planifica_interval` pentru prima și ultima zi a lunii cu `doar_lucratoare: true`. Adăugată funcția `esteCerereToataLuna` pentru corecție defensivă pe server și test de regresie `TestEsteCerereToataLuna`.
- **Metodă unificată de aplicare acțiuni AI (`AplicaPropunereAI` în `app_ai.go`):** Eliminat eroarea `Selecția pentru planificare nu este validă` cauzată de apelarea `SalveazaPlanificare` pentru schimburi normale de zi (cum ar fi `Z7`). Noul endpoint salvează direct în pontaj (`SalveazaSchita` cu revizii la zi) și sincronizează automat tabelul de planificare exclusiv pentru turele din categoriile gărzi (`GARZI`) sau după-amiază (`DUPA_AMIAZA`).
- **Actualizare client frontend (`AsistentAI.tsx`):** Simplificat handlerul `aplicaPropunere` pentru a delega execuția completă către backend-ul Go prin `AplicaPropunereAI`.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.43.0 · 2026-10-27

Reguli stricte de mapare intervale orare și corecție automată schimb cerut (F14-T04, D042).

- **Mapare strictă intervale orare în promptul de sistem (`internal/ai/asistent.go`):** Instruit modelul cu reguli fără echivoc: „7 la 14” / „07:00–14:00” corespunde exclusiv schimbului `Z7` (Zi 07–14), iar `S7` este rezervat pentru „15 la 22” (Seară). Inclus intervalul orar explicit în lista fiecărui schimb din prompt.
- **Protecție defensivă de corecție automată (`corecteazaSchimbDacaEroare`):** Dacă utilizatorul a cerut „7 la 14” sau „dimineață”, dar modelul propusese eronat `S7`, backend-ul corectează automat codul de schimb la `Z7`. De asemenea, pentru cererile „toată luna” pe programe de zi, setează implicit `doar_lucratoare: true` pentru a proteja weekendurile.
- **Test unitar de regresie:** Adăugat `TestCorecteazaSchimbDacaEroare` în `internal/ai/asistent_test.go`.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.42.0 · 2026-10-27

Afișare completă nume angajat și detalii program în propuneri AI și rezoluție robustă marcă (F14-T04, D042).

- **Descriere extinsă a propunerilor (`internal/ai/asistent.go`):** Lângă codul schimbului este afișată denumirea completă, intervalul orar și durata (ex: `Z7 – Zi 07–14 (07:00–14:00, 7 ore)`), iar lângă marcă este inclus numele complet al angajatului (ex: `Dobre Rareș (marca DEMO-008)`).
- **Canonicizare și rezoluție tolerantă a mărcii:** Adăugată normalizare alfanumerică împotriva diferențelor de formatare (ex: `DEM008` vs `DEMO-008`), diacriticelor sau căutărilor după nume; backend-ul canonicizează automat parametrul mărcii la valoarea oficială din baza de date, iar frontend-ul (`gasesteAngajat`) găsește angajatul garantat la aplicare.
- **Insigne vizuale structurate în UI (`AsistentAI.tsx`):** Cardul de propunere afișează etichete dedicate pentru Program, Angajat și Dată/Interval.
- **Formatare interval orar schimburi (`app_ai.go`):** Calculat intervalul orar (start–sfârșit) din minute pentru contextul asistentului.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.41.0 · 2026-10-27

Optimizare parametri server AI local (`-np 1`, fire CPU dinamice) și extindere timeout HTTP (F14-T04, D042).

- **Optimizare slot unic (`-np 1`) în `internal/ai/proces.go`:** Eliminat supraîncărcarea memoriei și a nucleelor prin forțarea unui singur slot activ (`-np 1`), specific scenariului de asistent desktop monopost. Timpul de evaluare inițială a promptului pe CPU scade dramatic (de la >24s la ~7.5s).
- **Alocare dinamică de nuclee CPU:** Serverul folosește acum `runtime.NumCPU() - 2` (minimum 2 fire) în loc de o valoare fixă de 4 nuclee, lăsând resurse pentru sistem și interfață și utilizând la maximum arhitectura procesorului gazdă.
- **Creștere timeout HTTP client la 180 secunde (`internal/ai/asistent.go`):** Previne eroarea `context deadline exceeded` în timpul generărilor lungi sau pe procesoare mai lente la prima interogare.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.40.0 · 2026-10-27

Planificare pe perioade/luni întregi pentru Asistentul AI și extindere unelte structurate (F14-T04, D042).

- **Unelte noi `planifica_interval` și `sterge_interval` (`internal/ai/asistent.go`):** Suport pentru atribuirea sau ștergerea turelor pe un interval de date, o săptămână sau toată luna dintr-o singură instrucțiune rapidă (1–2 secunde), eliminând generarea a 30 de apeluri repetitive și riscul de expirare timeout.
- **Suport opțional zile lucrătoare:** Parametrul `doar_lucratoare` (Luni–Vineri) pentru programările pe intervale fără weekend.
- **Creștere timeout comunicare HTTP:** Mărit timeout-ul clientului la 120 secunde pentru a permite generări ample pe procesor.
- **Potrivire flexibilă angajat:** Recunoaștere în interfață după marcă, `Nume Prenume`, `Prenume Nume` sau nume de familie.
- **Mesaje tehnice explicite:** Înlocuit mesajul generic de eroare cu detalii clare de diagnostic (`ai.eroare_generare`).

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.39.0 · 2026-10-27

Corectare cale rezoluție folder local AI portabil și extindere timeout inițializare (F14-T02, F14-T05, D042).

- **Corectare rezoluție cale `karios/ai/` (`app_ai.go`):** Eliminat dublarea numelui de folder `karios` (`karios/karios/ai`) care apărea când `app.radacina` conținea deja calea folderului de date portabil; asistentul scanează acum corect folderul `karios/ai/` de lângă executabil.
- **Extindere timeout inițializare motor AI:** Crescut timeout-ul de pornire la 45 secunde în `internal/ai/proces.go` pentru a permite încărcarea fluentă în memoria RAM a modelelor LLM mari (GGUF ~2 GB+).
- **Test de regresie:** Adăugată verificare automată în `app_ai_test.go` împotriva dublării segmentului de cale portabilă.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.38.0 · 2026-10-27

Compilare nativă llama.cpp pe Windows cu toolchain portabil și integrare în procesul de Deploy (F14-T06, D042).

- **Toolchain portabil C/C++ și CMake (`scripts/pregateste-toolchain.ps1`):** Configurare complet autonomă a unui mediu de compilare în `tools/toolchain/` (CMake 3.31.5 și MinGW-w64 GCC 16.2.0 via `w64devkit`) fără modificări în sistemul de operare Windows, fără drepturi de administrator și ignorat complet de Git.
- **Compilare nativă a motorului AI (`scripts/compileaza-llama.ps1`):** Clonare și compilare a executabilului C++ `llama-server.exe` optimizat cu AVX2 direct pe Windows folosind toate nucleele procesorului (cu suport incremental de ~7 secunde la recompilare), generând binarul verificat independent și plasat în `karios/ai/` și `.cache-ai/`.
- **Integrare în procesul de Deploy (`build.ps1 -CuCompilareAI`):** Extinderea scriptului oficial de build cu parametrul `-CuCompilareAI` pentru a asigura compilarea proaspătă a binarului `llama-server.exe` și includerea automată a acestuia în structura livrată la fiecare lansare de versiune.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.37.0 · 2026-10-26

Pachet portabil Pontix AI Ready și pornire automată la lansare (F14-T05, D042).

- **Script automatizat de împachetare AI Ready (`scripts/creaza-pachet-ai.ps1`):** Script dedicat care produce o distribuție portabilă completă (sau arhivă `.zip`) conținând executabilul `pontix.exe`, directorul `karios/ai/` pre-populat cu binarul motorului C++ `llama-server.exe` și modelul LLM cuantizat (`qwen2.5-3b-instruct-q4_k_m.gguf`), script de descărcare la cerere, ghid detaliat `README-AI-READY.txt` și fișierul de integritate `build.json` cu sume de control SHA256 calculate pentru fiecare componentă.
- **Pornire automată supravegheată a motorului AI:** Funcționalitate nativă de pornire automată în fundal la lansarea aplicației dacă fișierele sunt prezente în `karios/ai/`, pentru a elimina timpul de încărcare atunci când utilizatorul deschide prima dată ecranul de asistență.
- **Comutator în interfață:** Adăugată bifa „Pornire automată la lansare” în bara de stare a ecranului Asistent AI, cu persistență portabilă locală (fișier `fara-autostart` în `karios/ai/`).
- **Suport extins teste unitare:** Adăugat `app_ai_test.go` pentru verificarea activării/dezactivării pornirii automate și detectării corecte a stării pe folder gol.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.36.0 · 2026-10-26

Integrare arhitectură și asistent AI local, offline și portabil (F14-T02, F14-T04, D042).

- **Arhitectură motor AI local portabil (`internal/ai`):** Modul nativ Go pentru supravegherea procesului `llama-server` în fundal fără consolă vizibilă (`HideWindow: true` pe Windows), cu verificare automată a integrității fișierelor și a stării de sănătate (`/health`) pe port local dinamic (`127.0.0.1:28491`).
- **Director portabil dedicat:** Adăugat folderul `karios/ai/` în structura portabilă a aplicației pentru binarul `llama-server.exe` și modelele cuantizate `.gguf`.
- **Client de inferență cu apelare structurată de unelte (Function Calling):** Client HTTP OpenAI-compatible local cu scheme JSON stricte pentru acțiunile de pontaj și planificare (`planifica_tura`, `sterge_tura`). Modelul nu rulează calcule matematice sau SQL direct, ci emite propuneri de acțiuni structurate.
- **Ecran dedicat Asistent AI (`AsistentAI.tsx`):** Punct de control în meniul principal cu indicator de stare a motorului local (activ / gata / fișiere lipsă cu ghidare cale folder), flux interactiv de conversație, cipuri de comenzi rapide și carduri de confirmare a acțiunilor propuse cu buton `Confirmă și aplică` și verificare atomică a salvarii în planificare.
- **Garantare GDPR și siguranță:** Oprire automată a procesului copil la părăsirea aplicației Pontix; nicio transmisie de date prin rețea externă sau cloud.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.35.0 · 2026-10-26

Import de date pentru angajați și sărbători legale din Excel (.xlsx) și CSV (.csv), șabloane demonstrative descărcabile, semnătura dezvoltatorului în interfață și definirea deciziei pentru asistent AI exclusiv local (F02-T13, F03-T08, F14, D042).

- **Import angajați din Excel (.xlsx) și CSV (.csv):** Analiză și validare automată la încărcarea fișierului, recunoaștere inteligentă antete indiferent de diacritice sau majuscule, detecție automată delimitator (virgulă / punct și virgulă), creare automată pentru secțiile și departamentele noi, opțiune de actualizare angajați existenți (după marcă) și execuție tranzacțională atomică în SQLite.
- **Import sărbători legale din Excel (.xlsx) și CSV (.csv):** Suport pentru formate multiple de dată (`AAAA-LL-ZZ`, `ZZ.LL.AAAA`, `ZZ/LL/AAAA`), identificare denumiri RO/EN, detectare duplicate și opțiune de actualizare/înlocuire sărbători existente.
- **Șabloane demonstrative descărcabile:** Generare directă din interfață a șabloanelor structurate pentru angajați și sărbători în formate Excel (.xlsx via excelize) și CSV (cu UTF-8 BOM pentru afișarea corectă a diacriticelor românești în Excel).
- **Semnătura dezvoltatorului:** Integrarea semnăturii oficiale a autorului („Dezvoltat de Ioan Tuns”) în subsolul bazei de navigație a aplicației și în ecranul Setări într-o secțiune dedicată Despre Pontix & Autor (cu copyright © 2026 Ioan Tuns).
- **Asistent AI exclusiv local:** Stabilirea deciziei arhitecturale D042 care impune operarea exclusivă pe modele LLM locale (fără trimitere de date în cloud sau dependențe de API-uri externe), protejând datele salariale și confidențialitatea personalului.

Baza de date și rapoarte: nicio schimbare de schemă.

## 0.34.0 · 2026-10-26

Raport dedicat pentru graficul lunar de gărzi și schimburi, calendare sărbători legale 2025 și 2027, eliminare avertisment zile consecutive în mod standard și propunere arhitectură motor reguli configurabile (F11-T07, D040, D041, I061, I062).

- **Raport oficial Grafic lunar de gărzi și schimburi (`raport-garzi`):** Sursă nouă de raportare `GRAFIC_GARZI`, generată direct din tabela de planificare, afișând matricea lunară cu personalul pe rânduri, zilele 1–31 cu evidențierea weekendurilor și a sărbătorilor, totalurile lunare de gărzi și ore, rândul de sinteză `TOTAL / ZI` pentru verificarea acoperirii zilnice și blocul oficial de semnături (Întocmit, Avizat, Aprobat).
- **Acces direct din Planificare:** Buton dedicat `Grafic gărzi (PDF)` în bara de acțiuni a ecranului Planificare, cu previzualizare instantanee în dialog modal maximizabil, opțiuni de descărcare și tipărire directă.
- **Sărbători legale 2025 și 2027:** Adăugarea calendarelor oficiale de sărbători legale pentru România pentru anii 2025 (Paști 20 aprilie, Rusalii 8–9 iunie) și 2027 (Paști 2 mai, Rusalii 20–21 iunie), cu import complet automat în interfață.
- **Ajustare avertismente grilă:** Eliminarea avertismentului neadecvat pentru ture în zile consecutive normale (`CONSECUTIV`), păstrând exclusiv rotația de sărbători (Crăciun/Revelion/Paști).

Baza de date: migrarea **0018** (`definitii_rapoarte` pentru `raport-garzi`).
Rapoarte: raport nou `raport-garzi` (sursa `GRAFIC_GARZI`, versiune **1**).

## 0.33.0 · 2026-10-26

Îmbunătățire ergonomie modal sumar planificare angajat: opțiune de mărire/maximizare dialog și bară de derulare completă pe verticală și orizontală (F11-T04).

- **Opțiune de mărire fereastră (maximizare):** Buton dedicat `🗖` / `🗗` în antetul dialogului pentru comutarea între dimensiunea standard mărită (`min(880px, calc(100vw - 36px))`) și modul pe tot ecranul (`calc(100vw - 32px)` / `calc(100vh - 32px)`).
- **Bară de derulare și lățime optimizată:** Zona tabelară a sumarului lunar include acum bară de derulare verticală dedicată cu `scrollbar-gutter: stable` și stil Pontix, permițând parcurgerea facilă a tuturor celor 31 de zile, iar lățimea generoasă elimină tăierea coloanei de acțiuni.

Baza de date și rapoarte: nicio schimbare.

## 0.32.0 · 2026-10-26

Sumar editabil pe angajat, raport complet de acoperire pentru weekenduri și sărbători legale, verificare echitate rotație și marcaje pentru ture consecutive (F11-T04, F11-T05, F11-T06, I058–I060, D039).

- **Sumar editabil pe angajat:** Vizualizare dedicată și fereastră modală accesibilă din grilă printr-un clic pe rândul angajatului. Afișează totalul de ture și ore planificate în lună, lista zilelor cu evidențierea weekendurilor și a sărbătorilor, selector rapid pentru schimburi permise sau ștergere tură și avertismentele specifice angajatului.
- **Raport complet de acoperire weekend și sărbători legale:** Vizualizare tabelară dedicată care verifică prezența personalului pe posturile obligatorii (`G24`, `Z12`, `N12`, `IN9`) pentru fiecare sâmbătă, duminică și sărbătoare legală. Afișează badge-uri cu angajații alocați sau semnalizare vizuală `Lipsă / Neacoperit`, carduri sintetice cu procentul de acoperire și filtru pentru afișarea exclusivă a zilelor cu deficit.
- **Echitate sărbători și marcaj ture consecutive:** Verificarea automată a istoricului de sărbători majore (Crăciun `N-1` -> Revelion `N`, Crăciun `N` -> Paști `N+1` pe același schimb) și a turelor/gărzilor planificate în zile consecutive (fără repaus după `G24` sau ture succesive). Semnalizare vizuală neblocantă în grilă (`celula-atentie`), tooltip-uri explicative și detalii în panoul de inspecție poziție.

Baza de date și rapoarte: nicio schimbare de schemă sau formule.

## 0.31.0 · 2026-10-26

Grilă lunară tabelară de planificare cu atribuire directă pe celule (pereche zi – tip program) pentru gărzi, intrare weekend și după-amiază, cu publicare unificată în schița de pontaj (F11-T03, I057, D038).

- **Grilă lunară interactivă:** Angajații pe rânduri și zilele 1–31 pe coloane, cu evidențierea weekendurilor, a sărbătorilor legale și a absențelor active (concedii de odihnă, medicale, evenimente).
- **Atribuire rapidă pereche zi – program:** Paletă rapidă cu cipurile schimburilor speciale (`S7`, `IN9`, `G24`, `Z12`, `N12`) și acțiune de ștergere, cu aplicare dintr-un clic pe celula activă sau pe o selecție multiplă (drag / Shift+Click).
- **Verificare categorii și stivă Undo / Redo:** Validare împotriva atribuirii schimburilor nepermise de categoria activă a angajatului; butoane și scurtături `Ctrl+Z` / `Ctrl+Y` pentru anularea/refacerea pașilor locali.
- **Publicare unificată:** Previzualizarea și publicarea în pontaj permit selectarea tuturor secțiunilor simultan (`TOATE`), cu verificarea tranzacțională a absențelor, schițelor existente și pontajelor efective.
- **Comutator Grilă / Listă:** Păstrarea tabelului detaliat de audit pentru consultarea istoricului și a datelor de publicare.

Baza de date și rapoarte: nicio schimbare de schemă sau formule.

## 0.30.0 · 2026-10-26

Secțiune operațională **Planificare**, cu **Gărzi** și **După-amiază**, salvare independentă și publicare explicită în schița de pontaj (F11-T01, I056, D037).

- Planificarea pe angajat, program și date se salvează fără a modifica pontajul. Listele au filtre, selecție și stări de publicare; retragerea din plan păstrează pontajul deja publicat.
- Publicarea se previzualizează, completează implicit numai celulele goale și permite înlocuirea explicită a schițelor cu afișarea înainte/după. Sunt reverificate tranzacțional absențele, programele permise, intervalele, pontajele efective și reviziile. Republicarea valorilor identice nu dublează orele.
- Precompletarea automată din Pontaj direcționează schimburile de după-amiază și gărzile către Planificare; corecțiile manuale în pontaj rămân disponibile.

Baza de date: migrarea **0017**, tabel de planificare și metadate de publicare. Formulele și versiunile rapoartelor sunt păstrate.

## 0.29.0 · 2026-10-26

Categorii de program pe angajat și precompletare explicită, conform confirmării utilizatorului (F07-T14, I053, D036).

- **Precompletează L–V** revine în bara vizibilă din Pontaj. Butonul **După categorii** propune programul implicit individual, cu previzualizare și aplicare în schiță, Undo/Redo și salvare ulterioară.
- **Setări → Categorii de program** permite creare/editare, denumiri RO/EN, schimburi permise, implicit opțional și dezactivare. Șase categorii inițiale sunt editabile; niciun angajat existent nu este atribuit automat. Combinațiile nu generează rotații; gărzile se aleg explicit.
- Fișa angajatului are categorie de program, vizibilă și în lista angajaților. Pontajul se filtrează după categorie, inclusiv angajații fără categorie.
- Precompletarea pe categorii respectă calendarul, toate absențele active, datele existente, norma individuală, suprapunerile și trecerile dintre luni. Programele incomplete, inactive sau cele speciale fără alegere explicită sunt omise cu explicații. Programele cunoscute din afara categoriei active sunt refuzate la aplicare și salvare; orele manuale rămân introduse explicit fără deducerea unui schimb.

Baza de date: migrarea **0016**, categorii, legături stabile la schimburi și atribuire opțională pe angajat. Rapoarte și reguli de plată: nicio schimbare. Corecția încărcării calendarului în adaptorul vechi de totaluri este urmărită separat în F04-T09.

## 0.28.0 · 2026-10-26

Primul lot UI după audit (F05-T19, I045–I048, D035): comenzile detaliate din Pontaj sunt grupate în Filtre, Completare și Ajutor, lăsând grilei mai mult spațiu. Căutarea și salvarea rămân la vedere; legenda textuală și contrastul orelor/valorilor necalculate clarifică stările.

- T diferit de Ore norm nu mai produce un avertisment de normă contractuală. Ore norm păstrează sensul de ore lucrate în zile normale; explicația este disponibilă în Ajutor și la total. Avertismentele existente după G24 și peste 24 h se păstrează.
- Navigarea din și în Pontaj păstrează în sesiune perioada, filtrele, selecția și derularea. Modificările nesalvate cer în continuare confirmare; la revenire datele se recitesc din bază.
- Dialogurile lungi au antet și acțiuni permanente, cu derulare în corp. Bara de salvare din Configurare pontaj rămâne accesibilă la derularea paginii.

Rapoarte, formule, biblioteci și baza de date: nicio schimbare. Lista următoarelor loturi este în [lista UI](lista-lucru-ui.md).

## 0.27.0 · 2026-10-26

Gruparea ecranelor de configurare în meniul Setări, redenumirea „Sărbători” în „Zile libere legale” și temă vizuală distinctă (albastru-ardezie) pentru zona Setări (F05-T17, I044, D034).

- Meniul principal din bara laterală păstrează cele 5 destinații principale: **Angajați**, **Pontaj**, **Concedii și absențe**, **Rapoarte** și **Setări**.
- Ecranele de configurare (**General**, **Zile libere legale** — fostul **Sărbători** —, **Schimburi**, **Configurare pontaj** și **Definire rapoarte**) sunt grupate în interiorul **Setări**, accesibile atât prin taburile din partea de sus a ecranului Setări, cât și prin sub-meniul afișat sub **Setări** în bara laterală.
- Meniul și zona **Setări** folosesc o paletă de culori proprie (albastru-ardezie instituțional `#2b4c7e` și fundal activ `#eef3f9`), distinctă de verdele operațional al aplicației.

Rapoarte: nicio schimbare. Baza de date: nicio schimbare.

## 0.26.0 · 2026-10-26

Fluxuri UX în grila de pontaj și în modulul de concedii și absențe: căutare după nume/marcă și navigare rapidă între luni, selecție dreptunghiulară cu mouse-ul (Click & Drag) și autoderulare la navigarea din tastatură, precompletare L–V doar pentru rândurile selectate, filtrare după angajați cu avertismente/modificări/înlocuitori, căutare și selectarea dintr-un clic a întregii cereri în Concedii și absențe, plus salt contextual din Pontaj către Concedii și absențe (F08-T09, I038–I043, D033).

- În **Pontaj**, s-au adăugat butoanele `◀` / `▶` pentru trecerea la luna anterioară/următoare (inclusiv trecerea automată între decembrie și ianuarie), câmpul de căutare după nume, prenume sau marcă și filtrul rapid de rânduri (`Toți angajații`, `Doar cu avertismente`, `Doar cu modificări`, `Doar înlocuitori`).
- Selecția dreptunghiulară în grilă poate fi extinsă și prin apăsarea și tragerea cu mouse-ul peste celule (`Click & Drag`), iar navigarea din săgeți derulează automat tabelul (`scrollIntoView`) pentru a menține celula activă vizibilă.
- Butonul **Precompletează selecția L–V** completează cu programul ales doar celulele goale din zilele lucrătoare (luni–vineri, fără sărbători legale și fără absențe active) pentru angajații care au cel puțin o celulă în selecția curentă.
- Când celula activă din **Pontaj** este o zi de absență, bara de inspecție oferă butonul **Deschide în Concedii și absențe**, care comută ecranul direct filtrat pe anul și angajatul respectiv.
- În **Concedii și absențe**, s-au adăugat câmpul de căutare liberă (după nume, marcă, număr de înregistrare, înlocuitor, cod, aprobator sau document) și butonul **Selectează cererea**, care bifează dintr-un clic toate zilele aparținând aceleiași cereri multizi (după documentul partajat sau numărul de înregistrare).

Rapoarte: nicio schimbare. Baza de date: nicio schimbare.

## 0.25.0 · 2026-10-26

Îmbunătățiri de ergonomie în interfață: bară de inspecție a celulei active și paletă rapidă de schimburi în grila de pontaj, stivă Undo/Redo, coloană `T` fixă la derulare, comutator de secțiuni în Concedii și absențe, cipuri de selecție rapidă în Configurare pontaj, selector de limbă RO/EN și pictograme distincte în meniu (F08-T08, I032–I037, D032).

- În **Pontaj**, panoul de inspecție de deasupra grilei afișează instantaneu (inclusiv la navigarea din tastatură) detaliile celulei active: angajatul, data și sărbătoarea legală, codul programului / orele manuale / absența, orele calculate, persoanele înlocuite și avertismentele; paleta rapidă permite aplicarea oricărui schimb activ sau golirea selecției dintr-un clic.
- Modificările din schița grilei de pontaj dispun de stivă **Undo / Redo** (`Ctrl+Z` / `Ctrl+Y` și butoanele **Anulează pasul** / **Refă pasul**).
- Coloana de total **`T`** este înghețată în dreapta tabelului (`sticky right`), rămânând vizibilă la derularea orizontală.
- În **Concedii și absențe**, butoanele de secțiune permit izolarea rapidă a sumarului anual, a zilelor înregistrate sau a tipurilor de absență; în **Configurare pontaj**, cipurile de sub selector permit bifarea/debifarea codurilor dintr-un clic; în bara laterală există selectorul de limbă **RO / EN** și pictograme SVG distincte pentru toate cele 9 ecrane.

Rapoarte: nicio schimbare. Baza de date: nicio schimbare.

## 0.24.0 · 2026-10-26

Precompletarea lunii pentru zilele lucrătoare luni–vineri în grila de pontaj, avertismente vizuale neblocante în grilă și copie de siguranță criptată la cerere din Setări (F08-T07, F05-T16, I029–I031, D031).

- Butonul **Precompletează L–V** din bara de unelte a grilei de pontaj completează cu programul ales toate celulele goale din zilele de luni până vineri care nu sunt sărbători legale și nu au absențe active, pentru rândurile vizibile.
- Celulele din grilă sunt evidențiate vizual (`celula-avertisment`) și explică la survol când există program/ore lucrate în ziua imediat următoare unei gărzi de 24 h (`G24`) sau când totalul zilei depășește 24 h; coloana de total `T` este evidențiată (`total-diferenta`) când diferă de `ore_norma`.
- În **Setări**, secțiunea **Copie de siguranță** permite salvarea imediată a unei copii criptate a bazei de date (`VACUUM INTO`) în `karios/backup/pontix-manual-<data-ora>-v<versiune>.db`, fără a afecta rotația celor 7 copii automate făcute înaintea migrărilor.

Rapoarte: nicio schimbare. Baza de date: nicio schimbare.

## 0.23.0 · 2026-10-26

Verificarea suprapunerilor pentru persoana înlocuitoare la concedii, evidențierea înlocuirii în pontaj, diferența aritmetică în sumarul anual și previzualizarea modală a cererii semnate (F07-T13, I025–I028, D030).

- Serviciul Go și formularul de concedii refuză desemnarea unui înlocuitor care are el însuși o absență activă nerespinsă în aceeași zi (`absente.inlocuitor_absent`), precum și înregistrarea unei absențe active nerespinse pentru un angajat care este deja desemnat înlocuitor în aceeași zi (`absente.titular_este_inlocuitor`); dubla înlocuire (când aceeași persoană înlocuiește mai mulți colegi în aceeași zi) este semnalată prin avertisment în formular și etichetă în tabel.
- Grila lunară de pontaj evidențiază vizual (`celula-inlocuitor`) și în explicația celulei (`title`) zilele în care un angajat înlocuiește colegi aflați în concediu.
- Tabelul de sumar din Concedii și absențe afișează, sub dreptul anual contractual, diferența aritmetică rămasă (`Rămas: X zile`, fără reportări istorice) și numărul de zile de odihnă aflate încă în așteptare.
- Cererile de concediu atașate (PDF, PNG, JPEG) pot fi previzualizate direct într-o fereastră modală, pe lângă descărcarea explicită.

Rapoarte: nicio schimbare. Baza de date: nicio schimbare.

## 0.22.2 · 2026-10-26

F02-T12: fiecare invocare build.ps1 produce un director unic `build/bin/pontix-<versiune>-<data-ora>-<identificator>/`, cu executabil și manifest build.json (versiune, commit, SHA256). Temporarele Wails sunt izolate per invocare și curățate numai din directorul nou. Buildurile existente și datele portabile nu se suprascriu. Dependențele fixate nu sunt modificate de build. Fără schimbări în rapoarte, calcule sau baza de date.

## 0.22.1 · 2026-10-26

F09-T09: corectează unitățile coloanelor finale din PDF-ul detaliat, folosind paranteze în locul separatorului de rând pe care motorul PDF îl afișa ca pătrat. Pontaj detaliat **v2**, cu referința v1 păstrată. Centralizator v3, fișă individuală v3, absențe v2 și migrarea 0015 rămân la aceleași versiuni.

## 0.22.0 · 2026-10-26

F09-T09: pontajul afișează ore, păstrând codurile programelor pentru calcule. Alegere explicită a programului sau ore manuale; previzualizarea modificărilor folosește același motor ca PDF-urile. Configurare separată pentru atribuirea turelor peste miezul nopții și cele 12 coloane finale. T este totalul, ZNL include weekenduri și zile libere 00–24, Ore norm include luni–vineri fără zile libere. CO/CM numără absențele active. Celelalte reguli sunt inițial nedefinite; nu se inventează sporuri.

Două rapoarte lunare distincte: centralizatorul existent și pontajul detaliat cu totaluri la final. Antetele, subsolurile și imaginile existente se păstrează. Rapoarte: centralizator **v3**, fișă individuală **v3**, detaliat **v1**, absențe **v2**. Baza: **0015_pontaj_ore_reguli**, configurare cu revizii și jurnal, conversia coloanei cod în ore numai la fișele individuale.

## 0.21.0 · 2026-10-25

F09-T08: imagini PNG/JPEG în antetul și subsolul fiecărui raport, în cele trei zone, alături de texte. Import local, înlocuire/eliminare, înălțime configurabilă cu proporții păstrate și validare a conținutului, dimensiunilor și volumului. Imaginile sunt păstrate în baza criptată și se repetă pe paginile documentului.

Paginarea automată permite rapoarte de una sau mai multe pagini; previzualizarea afișează numărul real de pagini al PDF-ului. Include cererile de concediu și aprobările F07-T12, integrate din a132a27.

Actualizarea recunoaște și istoricul exact al probei 0.20.0, completând migrarea cererilor lipsă înaintea imaginilor; modelele existente se păstrează. Celelalte istorice incomplete rămân refuzate.

Rapoarte: **Pontaj lunar v2, Fișă individuală v2, Evidența absențelor v2**, cu referințe noi, păstrând referințele v1. Baza: **0014_imagini_rapoarte**, fără schimbarea textelor, reviziilor sau momentelor editărilor modelelor existente.

## 0.20.2 · 2026-10-25

F09-T08, actualizare separată a dependențelor declarate: pdfcpu 0.16.2 → 0.16.3 (Apache-2.0), go-runewidth 0.0.30 → 0.0.31 (MIT). Licențele noilor versiuni verificate și păstrate. Go 1.27.3 și npm sunt la versiunile verificate; fără schimbări ale rapoartelor sau bazei.

## 0.20.1 · 2026-10-25

F09-T08: integrarea cererilor de concediu F07-T12 din a132a27 în ramura rapoartelor; migrările 0012 și 0013 coexistă, iar documentele și stările de aprobare rămân în aplicație. Pregătire pentru imagini și paginare în 0.21.0; rapoartele sunt încă v1.

## 0.20.0 · 2026-10-25

F09-T07: migrarea rapoartelor este renumerotată 0013, iar decizia tehnică devine D025, pentru a lăsa 0012/D024 taskului paralel F07-T12 (cereri de concediu). Versiunea 0.19.0 este folosită și de acel task, încă necomis; livrarea rapoartelor folosește 0.20.0. Nu include modificările nesalvate F07-T12. Integrarea lor este necesară înaintea folosirii ambelor funcționalități pe aceeași bază. Rapoartele rămân v1.

## 0.19.1 · 2026-10-25

Integrare F09-T07 cu categoriile LAB/CUSTOM din F07-T11 (bacd37b), pe ramura rapoartelor. Include migrările 0011 și 0012, păstrează filtrele și formularele categoriilor și regenerează accesul la date și puntea Wails. Versiunile rapoartelor rămân v1.

## 0.19.0 · 2026-10-25

Definire rapoarte și PDF pentru tipărire (F09-T07, D025).

- Meniu separat pentru modele cu antet, conținut și subsol proprii, texte RO/EN cu câmpuri de context, surse/coloane configurabile, format A4/A3, orientare, margini și font.
- Definiții persistente cu revizii și jurnal, creare/editare/duplicare/dezactivare. Modele inițiale pentru pontaj lunar, fișă individuală și evidența anuală a absențelor.
- Generare PDF locală cu fonturi incluse pentru diacritice, antet/subsol repetate, paginare și metadatele D009. Previzualizare, salvare explicită și deschidere în aplicația PDF pentru alegerea imprimantei.
- Datele sunt o fotografie consistentă a schițelor și absențelor; nu sunt deduse totaluri salariale sau reguli neconfirmate.

Rapoarte: **Pontaj lunar v1, Fișă individuală v1, Evidența absențelor v1.** Baza de date: **0013_definitii_rapoarte**, după migrarea 0011 rezervată taskului paralel pentru categorii.
## 0.19.0 · 2026-10-25

Cereri de concediu semnate atașate, număr de înregistrare, persoană înlocuitoare și stare de aprobare pentru concedii și absențe (F07-T12, D024).

- Zilele de concediu și absență includ opțional numărul de înregistrare al cererii, persoana care înlocuiește angajatul absent (validată ca fiind diferită de angajatul în concediu), starea aprobării (`IN_ASTEPTARE`, `APROBATA`, `RESPINSA`), numele celui care a aprobat și un document semnat atașat (PDF/PNG/JPG până la 10 MB), stocat în tabela `absente_documente` din baza SQLite criptată și partajat la salvarea unui interval.
- Ecranul Concedii și absențe afișează și filtrează după starea aprobării, permite atașarea și descărcarea cererii semnate și oferă completarea ulterioară a cererii, înlocuitorului sau aprobării pentru o zi ori pentru un lot de zile selectate.
- Grila de pontaj afișează în explicația celulei și prin stil vizual starea aprobării, numărul de înregistrare și persoana înlocuitoare pentru zilele de absență active.

Rapoarte: nicio schimbare. **Baza de date: migrarea `0012_cereri_concediu`.**

## 0.18.0 · 2026-10-25

Categorii în nomenclatorul de schimburi: `LAB` pentru precompletare și `CUSTOM` pentru restul (F07-T11, D023).

- Câmpul `categorie` (`LAB` / `CUSTOM`) este separat de `tip` și `regim` în `tipuri_schimb`.
- Codurile `G24`, `IN9`, `N12`, `N9`, `Z7`, `Z12`, `S7` intră în categoria de precompletare `LAB`; celelalte coduri existente (`7`, `12`, `S1`, `S3`) și schimburile create manual intră în `CUSTOM`, cu păstrarea intervalelor și personalizărilor.
- Ecranul Schimburi oferă coloană și filtru pentru categorie, alegerea categoriei la precompletare și în formularul de adăugare/editare; sugestiile din pontaj includ categoria.

Rapoarte: nicio schimbare. **Baza de date: migrarea `0011_categorii_schimburi`.**

## 0.17.3 · 2026-10-25

Pregătire F09-T07: maroto v2.4.4 și x/image v0.47.0 pentru PDF local și fonturi cu diacritice, versiuni exacte și licențe verificate în D025. Include dependențele tranzitive ale bibliotecii PDF și actualizarea i18next 26.5.10 → 26.5.11; fără instalare de programe pe sistem. Funcționalitatea și testele PDF urmează în 0.19.0, pe worktree separat de F07-T11.
## 0.17.2 · 2026-10-25

Actualizare de dependențe (F07-T11, D007).

- `react-i18next` actualizat 17.1.8 → 17.1.9 (MIT).

Rapoarte: nicio schimbare. Baza de date: nicio schimbare.

## 0.17.1 · 2026-10-25

Corecție a detectării conflictelor la salvări rapide (F06-T07, D022).

- Revizie numerică per rând, incrementată în SQL, separată de timestampul de audit în schițe și absențe.
- Două modificări în același tic al ceasului au revizii distincte; o salvare pe baza reviziei vechi refuză întregul lot. Conținutul și momentele înregistrărilor existente se păstrează la migrare.

Rapoarte: nicio schimbare. **Baza de date: migrarea `0010_revizii_concurenta`.** Include programele și IN9 din 0.17.0.

## 0.17.0 · 2026-10-25

Programele reale și intrarea specială în weekend/sărbătoare (F07-T10, D021).

- Z7 07–14, S7 15–22, N9 22–07; IN9 22–07 distinct, început în seara precedentă zilei libere. Pentru weekenduri/sărbători: Z12 07–19, N12 19–07 și G24 07–07.
- Regim separat de tipul activității, vizibil și editabil în nomenclator, filtrabil în listă și afișat în sugestiile din pontaj. GENERAL păstrează configurațiile vechi neclasificate.
- Completarea adaugă numai lipsurile. Codurile istorice și personalizările se păstrează; numai metadatele șabloanelor originale nemodificate N12/G24 sunt încadrate automat în regimul pentru zile libere.
- Fără alocare automată de ture, reguli noi de plată sau interpretarea golului 14–15 ca pauză scăzută.

Rapoarte: nicio schimbare. **Baza de date: migrarea `0009_programe_lucru`.**

## 0.16.0 · 2026-10-25

Modul Concedii și absențe (F07-T04, D020).

- Tipuri de odihnă, medical și zile speciale; CO/CM inițiale și tipuri noi cu cod/denumiri RO/EN, editare și dezactivare. Codurile nu se confundă cu schimburile, iar categoria unui tip folosit se păstrează.
- Înregistrare explicită pe zile sau intervale cu selecție individuală, weekenduri/sărbători vizibile și selectare opțională luni–vineri fără sărbători. Editare, anulare individuală/în lot cu istoric și revizii pentru conflicte.
- Sumar anual pe angajat și categorie, cu dreptul contractual curent afișat separat. Pontajul arată absențele și le protejează împotriva suprascrierii; înregistrarea refuză zilele cu pontaj existent, inclusiv ture care traversează ziua.
- Evidența nu produce solduri legale, reportări, indemnizații ori calcule de plată. Baza standard Go de fusuri orare este inclusă pentru executabilul portabil.

Rapoarte: nicio schimbare. **Baza de date: migrarea `0008_concedii_absente`.**

## 0.15.0 · 2026-10-25

Schimburi inițiale din PDF și intervalele precizate de Ioan Tuns (F07-T09, D019).

- 7: 07–14; 12: 14–02 a doua zi; N12: 19–07; G24: 07–07; S1: 06–14; S3: 22–06.
- Migrarea adaugă numai codurile lipsă și păstrează configurațiile existente, inclusiv cele inactive ori șterse logic. Pauza păstrează implicitul tehnic existent de 0 minute, editabil; nu se introduc reguli de plată.
- Ecranul Schimburi arată sfârșitul nominal și trecerea în ziua următoare, plus completare explicită a lipsurilor din setul inițial.

Rapoarte: nicio schimbare. **Baza de date: migrarea `0007_schimburi_initiale`.**

## 0.14.0 · 2026-10-25

Departamente în cadrul secțiilor (F07-T08, D018).

- Setări: creare de departamente sub o secție și afișare ierarhică.
- Angajați: departament opțional, ales numai dintre cele ale secției; schimbarea secției golește selecția. Filtre pe secție și departament în listă și grila lunară.
- Migrarea păstrează secțiile și angajații existenți, fără atribuiri automate; validarea relației se face în serviciu și prin constrângeri/trigger în bază. Schimburile existente se păstrează.

Rapoarte: nicio schimbare. **Baza de date: migrarea `0006_departamente`.**

## 0.13.0 · 2026-10-25

Prima grilă lunară după structura modelului primit (F08-T01, D016).

- An/lună, filtru pe secție, zilele reale ale lunii, weekenduri și sărbători, antet și identificarea angajatului fixate la derulare.
- Introducere din tastatură, selecție cu Shift, copiere/lipire TSV și completare pe intervale; sugestii din schimburile active.
- Salvarea explicită și tranzacțională a schiței text, cu revizii per celulă, refuzul suprascrierii la conflict și jurnal. Avertizare pentru modificări nesalvate.
- Coloanele de total din model sunt prezente, necalculate. Codurile necunoscute nu se transformă în ore sau plăți.

Rapoarte: niciun PDF generat încă. **Baza de date: migrarea `0005_pontaj_ciorne`.**

## 0.12.1 · 2026-10-25

Corecția build-ului pentru păstrarea datelor portabile (F05-T15, D017).

- Eliminată curățarea `build/bin`, care poate conține folderul de date `karios/`.
- Parametru `-NumeExecutabil` pentru o ieșire alternativă; căile invalide și fișierele blocate sunt refuzate înainte de compilare.
- Proprietățile Windows sunt verificate pentru fișierul de ieșire ales. Test PowerShell de regresie pentru refuzuri.

Rapoarte: nicio schimbare. Baza de date: nicio migrare nouă.

## 0.12.0 · 2026-10-25

Nomenclatorul configurabil de schimburi (F07-T02, D015).

- Ecran Schimburi: cod, denumiri RO/EN, oră de început, durată și pauză în minute, tip și activ/inactiv.
- Creare/editare și dezactivare/reactivare, validări și jurnal tranzacțional. Coduri normalizate la majuscule, fără duplicate, inclusiv între schimburile inactive.
- Nu se introduc automat ore sau reguli de plată pentru N12 ori alte coduri.

Rapoarte: niciunul încă. Baza de date: nicio migrare nouă.

## 0.11.0 · 2026-10-25

Sărbători legale România 2026 și administrarea calendarului pe ani (F07-T03, D014).

- Migrarea de date include lista națională: 17 sărbători nominale în 16 date distincte; 1 iunie combină Ziua Copilului și a doua zi de Rusalii. Datele mobile sunt explicit ortodoxe. Înregistrările preexistente nu sunt suprascrise.
- Ecran Sărbători: selectare an, listare, creare/editare cu denumiri RO/EN, validarea datei reale și completarea repetabilă a datelor lipsă din 2026.
- Operațiile din interfață sunt tranzacționale și jurnalizate; nu se introduc reguli de plată.

Rapoarte: niciunul încă. **Baza de date: migrarea `0004_sarbatori_romania_2026`.**

## 0.10.0 · 2026-10-25

Primele fluxuri complete în interfața desktop (F07-T01, F07-T07).

- Ecran Angajați: căutare și filtre, adăugare, editare, dezactivare/reactivare, normă efectivă și concediu anual contractual. Formular cu validare și protecție la abandonarea modificărilor.
- Setări: norma întreagă globală și adăugarea secțiilor. Norma parțială rămâne individuală.
- Date demo fictive: 12 angajați și 3 secții; încărcare explicită, tranzacțională, numai în lipsa angajaților și pontajelor. Fără modificarea normei globale.
- Serviciu Go cu operații tranzacționale și jurnal pentru aceste fluxuri; erori structurate și texte RO/EN din cataloagele comune.

Rapoarte: niciunul încă. Baza de date: nicio migrare nouă.

## 0.9.1 · 2026-10-25

Acces la date generat cu sqlc v1.31.1 (F06-T03), pentru angajați, secții, setări și jurnal. Configurația folosește direct migrările existente; `genereaza-date.ps1` fixează versiunea generatorului fără instalare globală. Nu adaugă o dependență în executabil.

Rapoarte: niciunul încă. Baza de date: nicio migrare nouă.

## 0.9.0 · 2026-10-25

Schema datelor de bază cerute pentru angajați și sărbători (F07-T06, D012).

- Angajați: nume și prenume separate, marcă, contract `INTREAGA` implicit sau `PARTIALA`, norma parțială individuală în minute și zile anuale de concediu conform contractului (`NULL` până la completare).
- Norma întreagă globală: `setari.norma_intreaga_minute`, implicit `420` (7 ore/zi). Vederea `angajati_norme` expune `norma_efectiva_minute`: globală pentru norma întreagă, individuală pentru norma parțială.
- Datele existente se păstrează: numele vechi nu se desparte automat, norma veche rămâne în `norma_minute_anterioara`; noile informații contractuale necesită verificare/completare manuală. Norma veche nu intră în noul calcul al normei curente.
- Sărbători definite pe dată completă, cu `an` derivat și index pentru filtrare anuală; nu se introduc automat sărbători legale.
- Constrângeri pentru tipul contractului, norma parțială, concediu nenegativ și norma globală pozitivă; cheia normei globale nu poate fi eliminată sau redenumită.

Această versiune pregătește baza de date; formularele, accesul la date prin sqlc și istoricul contractual rămân în taskuri separate.

Rapoarte: niciunul încă. **Baza de date: migrările `0002_angajati_contracte` și `0003_sarbatori_an`.**

## 0.8.1 · 2026-10-25

Actualizarea dependențelor pentru F07-T06 (D007): SQLite WASM `v6.3.35304` → `v6.3.35401` în aplicație și prototip; `react-i18next` `17.1.7` → `17.1.8`. Versiuni fixate exact în manifestele și fișierele de blocare existente.

Rapoarte: niciunul încă. Baza de date: nicio migrare nouă.

## 0.8.0 · 2026-10-25

Backup automat înaintea actualizărilor bazei de date (F05-T06, D002 punctul 3).

- Înainte de orice migrare pe o bază care are deja date, aplicația face o copie criptată în `karios/backup/pontix-AAAA-LL-ZZ-HHMMSS-vX.Y.Z.db` (`bd.Backup`, cu `VACUUM INTO`).
- Dacă backup-ul eșuează, migrarea nu pornește și aplicația arată eroarea `stocare.backup_esuat`.
- Se păstrează cele mai noi **7** backup-uri automate; alte fișiere din `backup/` nu se ating.

Rapoarte: niciunul încă. Baza de date: nicio migrare nouă.

## 0.7.0 · 2026-10-25

Aplicația își deschide datele criptate la pornire (F05-T12, D011).

- Cheia aplicației stă în cod (decizia D011): datele din `karios/` nu se pot citi fără executabil.
- Pachetul `internal/stocare`: la prima pornire creează `karios/seif` și `karios/pontix.db`; la următoarele le deschide și aplică migrările lipsă.
- Dacă baza există, dar seiful lipsește, aplicația nu creează un seif nou (ar face baza ilizibilă), ci afișează eroarea `seif.deteriorat`.
- Baza se închide la ieșirea din aplicație.

Rapoarte: niciunul încă. Baza de date: nicio migrare nouă (prima pornire aplică `0001_schema_initiala`).

## 0.6.0 · 2026-10-25

Seiful cheii de date (F05-T10, D008 punctul 2).

- Pachetul `internal/seif`: generează cheia de date și o păstrează în `karios/seif`, în copii criptate cu AES-256-GCM: copia „A” cu cheia aplicației și copii deschise cu o parolă sau cu răspunsuri (Argon2id).
- Cheia aplicației se injectează la build (`seif.CheieAplicatie`); fără ea, seiful refuză să funcționeze.
- Textele noi: `seif.fara_cheie_aplicatie`, `seif.deteriorat`, `seif.secret_gresit`.
- Nu e încă folosit de aplicație; integrarea vine cu F05-T12.

Rapoarte: niciunul încă. Baza de date: nicio migrare nouă.

## 0.5.0 · 2026-10-25

Baza de date criptată și schema inițială (F06-T02).

- Pachetul `internal/bd`: `Deschide` (SQLite criptat AES-256-XTS, modul WAL, cheile străine active, cheia verificată la deschidere) și `Migreaza` (goose).
- Dependențe noi: `ncruces/go-sqlite3` v0.35.6 și `pressly/goose/v3` v3.29.0 (D008, D010).
- Textele noi: `bd.nu_se_deschide`, `bd.cheie_invalida`.
- Pachetul nu e încă folosit de aplicație; legătura vine cu seiful cheii (F05-T10).

Rapoarte: niciunul încă. **Baza de date: migrarea `0001_schema_initiala`** — tabelele `setari`, `sectii`, `angajati`, `tipuri_schimb`, `coduri_absenta`, `sarbatori`, `categorii_ore`, `seturi_reguli`, `reguli_interval`, `pontaj`, `jurnal_modificari`.

## 0.4.0 · 2026-10-24

Mesaj clar când folderul de date nu permite scrierea (F05-T05, D002 punctul 5).

- La pornire, aplicația verifică faptul că poate scrie în `karios/`. Dacă nu poate, afișează o fereastră Windows cu un mesaj tradus, în limba Windows, care spune unde să fie mutată aplicația.
- `i18n.Eroare` e acum tipul comun de eroare traductibilă; `calcul.Eroare` e un alias.
- `i18n.LimbaSistem`: limba interfeței Windows, dacă are catalog.
- Textele noi: `aplicatie.eroare_pornire`, `portabil.fara_scriere`.

Rapoarte: niciunul încă. Baza de date: nicio migrare încă.

## 0.3.3 · 2026-10-24

Scriptul de build (F05-T13).

- `build.ps1` construiește `pontix.exe` cu versiunea în proprietățile fișierului și commit-ul curent (cu sufixul `-modificat` dacă există fișiere necomise).
- `wails.json` are secțiunea `info` (nume, versiune, copyright); testul `TestWailsJSON` verifică faptul că versiunea e aceeași ca în `versiune.go`.

Rapoarte: niciunul încă. Baza de date: nicio migrare încă.

## 0.3.2 · 2026-10-24

Prototipul migrărilor (F06-T01). Aplicația nu se schimbă.

- `prototipuri/sqlite-criptat/migrari_test.go`: goose v3.29.0 pe baza criptată; rezultatele sunt în D010.
- Hook-ul `pre-commit` protejează doar migrările existente în `main`.

Rapoarte: niciunul încă. Baza de date: nicio migrare încă.

## 0.3.1 · 2026-10-24

Prototipul bazei de date criptate (F05-T09). Aplicația nu se schimbă.

- `prototipuri/sqlite-criptat/`, modul Go separat: `ncruces/go-sqlite3` v0.35.6 cu VFS-urile `adiantum` și `xts`. Toate verificările din D008 trec; rezultatele sunt în D008.

Rapoarte: niciunul încă. Baza de date: nicio migrare încă.

## 0.3.0 · 2026-10-24

Datele lângă executabil (F05-T03, D002).

- Pachetul `internal/portabil` creează la pornire folderul `karios/` lângă `.exe`, cu `webview/` și `backup/`.
- Cache-ul WebView2 stă în `karios/webview/` (`WebviewUserDataPath`). Verificat: aplicația nu mai creează nimic în `%APPDATA%` sau `%LOCALAPPDATA%`.

Rapoarte: niciunul încă. Baza de date: nicio migrare încă.

## 0.2.0 · 2026-10-24

Scheletul aplicației desktop (F05-T02).

- Aplicația Wails v2.17.0 cu interfața React 19.3.1 + TypeScript 7.0.2, construită cu Vite 8.3.5. `pontix.exe` are 11,5 MB.
- Interfața ia textele din cataloagele Go prin i18next 26.5.10 / react-i18next 17.1.7 (F03-T06, parțial); funcția nouă `i18n.Catalog`.
- Fereastra arată numele, descrierea și versiunea aplicației; commit-ul se injectează la build.
- Textele noi: `aplicatie.titlu`, `aplicatie.subtitlu`, `aplicatie.versiune`.
- Dependențele Go actualizate la ultimele versiuni stabile (D007); pachetele npm fixate exact (`save-exact`).

Rapoarte: niciunul încă. Baza de date: nicio migrare încă.

## 0.1.0 · 2026-10-24

Prima versiune numerotată. Cuprinde tot codul de până acum.

- Motorul de calcul: `Segmenteaza`, `Valideaza`, calendarul cu sărbători (F04-T01, F04-T02).
- Traducerile: cataloagele RO și EN, folderul de traduceri, `i18n.Text`, erori traductibile (F03-T01 … T04).
- Go 1.27.3 (F02-T09).
- Versionarea: pachetul `internal/versiune`, verificarea la commit (F02-T10).

Rapoarte: niciunul încă. Baza de date: nicio migrare încă.

## 0.92.22 - 2026-11-02

F07-T38: dependente frontend stabile i18next 26.7.1, react-i18next 17.1.11, plugin-react 6.2.1, vitest 5.1.0. Go 1.27.3 ramane actual; actualizarile indirecte Go raman in F14-T21 pentru compatibilitate.

## 0.92.23 - 2026-11-02

F07-T38: efecte configurabile ale absentelor, ore creditate din norma sau program cu instantaneu persistent si introducere din Planificare prin formularul comun cu previzualizare. Migrare 0029. Reguli existente pastrate; efectele folosite sunt protejate. Manual 1.33. Rapoarte pontaj12, detaliat13, individual12, absente9, garzi9 pentru noua generatie cu efecte explicite.

## 0.92.24 - 2026-11-02

F07-T39: categorii de absenta administrabile, cu natura, regula orelor, activare si denumiri RO/EN; tipurile preiau regula categoriei. Filtre, sumar si rapoarte folosesc categoriile configurate. Migrare 0030 pastreaza efectele existente. Manual 1.34; rapoarte pontaj13/detaliat14/individual13/absente10/garzi10.

## 0.92.25 - 2026-11-02

F09-T13/T14: raport SQL pe instantaneu de raportare, surse lista garzi si totaluri lunare, coloane custom prin formule/SQL scalar, total concedii pe tipuri/categorii si campuri automate pe tip de concediu. Aspect tabel/Markdown/editor vizual cu elemente repetate pe inregistrari, coloane ascunse, previzualizare si salvare versionata. Rapoartele existente nu isi schimba motorul; raport flexibil v1 si catalog tehnic modele-v6. Manual 1.35. gofpdf1.4.3 existent devine dependenta directa, fara versiune ori biblioteca noua.

## 0.92.31 - 2026-11-04

F11-T21: mai multe programe pe aceeasi marca/zi, fara suprapuneri. Pozitii editabile/anulabile separat, publicare a setului zilnic, calcul si raportare pe intervale distincte, medical prioritar. Migrare0031 conserva ciornele/reviziile. Manual1.41. Rapoarte pontaj16, detaliat17, individual16, absente13, garzi13, flexibil5.
