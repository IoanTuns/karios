# F16-T55 · Meniuri și filtre consecvente

Data: 2026-11-13. Responsabil: Codex. Versiune: 1.0.6. Ramura: `F16-T55-meniuri-filtre`. Lotul 5 autorizat de utilizator. [D113](decizii/D113-meniuri-filtre-consecvente.md) rămâne propusă.

## Realizat

- [x] Setări: o singură navigare secundară, în conținut, cu destinații încadrate pe rânduri. Intrarea principală Setări și restricțiile de rol rămân. General își păstrează subsecțiunile tematice; nu se dublează întreaga navigare în bara laterală.
- [x] Pontaj: Mai multe grupează Completare, Verificare și ajutor, Export și Afișare. Meniul derulează în interior și închide panoul de filtre/completare la deschidere; Escape revine pe buton.
- [x] Pontaj: valorile active și numărul rezultatelor apar în afara panoului. Resetarea include starea persoanelor, criteriile profesionale, secția/compartimentul, categoria, rândurile, căutarea și persoana din verificare. Păstrează anul/luna și editările nesalvate.
- [x] Angajați: rezumat/resetare a tuturor filtrelor locale, inclusiv verificarea configurării; revine la activi și păstrează selecția de atribuire. Selecția ascunsă rămâne explicită, conform lotului 1.
- [x] Rapoarte: numărul persoanelor incluse și filtrele sunt explicite; resetarea golește restricțiile persoanelor și invalidează rezultatul, păstrând perioada/modelul/limba/paginarea. Rămâne blocată cât copia raportului este editată sau ocupată.
- [x] Schimburi și Categorii de program: rezumat/resetare locală, cu starea implicită Active. Parametrul categoriei pentru precompletare nu este filtru și nu este schimbat.
- [x] Jurnal: resetarea tabelului/persoanei/textului păstrează luna și revine la prima pagină. Căutarea rămâne în backend și nu se aplică artificial numai paginii încărcate.
- [x] Planificare: căutare fără diacritice/majuscule în grilă, listă și comparație; Sumar angajat nu revine la o persoană exclusă de filtre. Resetarea locală completă și rezumatul din lotul 3 rămân.
- [x] Texte ro/en, manual ediția 1.80 și marcaje în cele trei analize.

## Probe și limite

Scenariul `node verificari/interfata.mjs --meniuri-filtre` folosește date fictive și punte Wails simulată, la 1024×640. Verifică:

1. Căutarea „serban” pentru Șerban și resetarea criteriilor fără pierderea selecției de atribuire.
2. Absența navigării Setări duplicate, accesul la destinații și Tab între ele, fără depășire orizontală. Verifică navigarea, nu încărcarea reală a tuturor modulelor administrative.
3. Editare Pontaj nesalvată, criterii profesionale/stare/căutare, resetare completă cu păstrarea perioadei și editării.
4. Cele patru grupuri din Mai multe, accesul la ultima comandă prin focus și Escape cu revenirea pe buton.
5. Căutarea Planificării cu și fără diacritice/majuscule și stare goală în Sumar când persoanele sunt excluse.
6. Resetarea persoanei/criteriilor raportului fără schimbarea perioadei/modelului; resetarea Schimburilor și păstrarea lunii în Jurnal.

Prima probă a trecut; capturile au arătat că Mai multe se suprapunea peste filtre și densitatea producea derulare orizontală. Corectate închiderea panoului și lățimea meniului înainte de verificările finale. Prima comandă de citire a folosit expansiune de acolade incompatibilă cu PowerShell; reluată cu rg. O comandă npm pornită din rădăcină a fost reluată din frontend. Nu s-au modificat testele de referință.

Verificări finale: `gofmt -l -w .`, `go vet ./...` și toate testele Go trecute; prima rulare a TestIstoric a precedat adăugarea secțiunii 1.0.6 în documentație, apoi verificarea completă a fost reluată cu succes. Frontend: 56 teste trecute, unul sărit; build TypeScript/Vite trecut, cu avertismentele existente despre module Node externalizate în dependența PDF și pachete mari.

Edge: `--meniuri-filtre` ro și `--meniuri-filtre --en`/dark trecute, inclusiv focus vizibil după resetare, închiderea filtrelor la deschiderea meniului și lipsa derulării orizontale în meniu. Proba engleză a descoperit metodele CitesteJurnal/ListaConturi lipsă din simulare; completate cu răspunsuri fictive și jurnalizarea cererilor. Proba finală verifică recitirea lunii păstrate, nu doar golirea câmpului text. Regresiile UX30, continuitate lunară și Planificare compactă trecute.

Artefacte locale în `build/bin/`: `verificare-ui-2026-11-13T14-10-45-341Z` (meniuri/filtre ro), `verificare-ui-2026-11-13T14-10-44-091Z` (en/dark), `verificare-ui-2026-11-13T14-07-16-532Z` (UX30), `verificare-ui-2026-11-13T14-07-21-118Z` (continuitate), `verificare-ui-2026-11-13T14-07-20-734Z` (Planificare compactă). Capturile Setări en/dark și Pontaj ro inspectate la 1024×640. Aceste probe nu sunt teste de utilizabilitate cu operatori sau de DPI Windows; nu folosesc date operaționale sau WebView2 real. Backendul este verificat separat de testele Go. Artefactul desktop se consemnează după generare.

## Dependențe și predare

Go stabil 1.27.4 verificat la go.dev, identic cu toolchain. `npm outdated`: fără actualizări. `go list -m -u all`, filtrat și după cerințele din go.mod: nicio actualizare pentru dependențele declarate. Modulele mai noi din graful extins al uneltelor/upstream nu se adaugă artificial. Fără dependențe noi sau actualizări în lot.

Restante din audit: reorganizarea clasificărilor/precompletării Schimburilor, gruparea parametrilor rapoartelor, terminologia și domeniul previzualizării AI, căutarea backend a Jurnalului, simplificarea verificărilor configurării și controale pentru volume mari. Nu sunt declarate rezolvate doar prin resetările locale. General, calendarul și micile nomenclatoare nu primesc căutări suplimentare fără justificarea volumului; criteriile unei reguli rămân date de configurare, separate de afișare.

Build desktop complet din commitul local `d907256`, prin `build.ps1` și Wails CLI 2.17.1 exact (funcție PowerShell temporară cu `go run`, fără instalare globală). Pachet local: `build/bin/pontix-1.0.6-20261113-161217-48856194a3284aeea8b0d57b701000f3.zip`. Directorul cu același nume conține executabilul și manualele MD/HTML/PDF 1.0.6, ediția 1.80. Scriptul a verificat produsul/versiunea Windows, versiunea și commitul manualelor și sumele fișierelor. Manifest complet; arbore Git curat după build.

Pas următor: proba operatorului și lotul 6 (lizibilitate, DPI Windows, învățare). Listele de recomandări parțiale rămân în analize. Fără push, merge sau publicare.
