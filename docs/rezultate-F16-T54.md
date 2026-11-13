# F16-T54 · Continuitate lunară și corecturi din verificări

Data: 2026-11-13. Responsabil: Codex. Versiune: 1.0.5. Ramura: `F16-T54-continuitate-lunara`. Lotul 4 autorizat de utilizator. [D112](decizii/D112-continuitate-lunara-corecturi.md) rămâne propusă.

## Realizat

- [x] Lună de lucru comună în sesiune pentru Pontaj, Planificare și Rapoarte, inclusiv trecerea dintre ani. Perioada apare în antet; rezultatul raportului distinge luna de anul raportului anual. Filtrele persoanelor rămân locale.
- [x] Verificarea lunii trimite către Pontaj, Absențe, calendarul anului, programul exemplificat sau regulile de pontaj, în funcție de constatare. Mărcile existente deschid persoana exactă; mărcile necunoscute nu produc destinații inventate. În Pontaj apare un filtru explicit, eliminabil.
- [x] Pentru absențe în așteptare, evidența primește persoana, luna și aprobarea; noul filtru lunar privește numai evidența și se resetează local la Tot anul.
- [x] Banda de revenire păstrează luna verificării inițiale. Reverificarea recitește datele salvate; există și încheiere explicită. Rezultatele agregate nu pretind că identifică ziua sau regula exactă.
- [x] Navigarea aplică destinația și contextul după confirmare/salvare reușită. Rămâi și eșecul salvării păstrează ecranul, editările și dialogul verificării. Copia editabilă a raportului permite aceeași salvare înainte de navigare.
- [x] Explicații în punctele acțiunii pentru salvare/publicare/sincronizare, retragerea planului, anularea absenței, închidere/redeschidere și regenerarea PDF/Excel. Închiderea precizează că nu transmite sau plătește salarii.
- [x] Texte ro/en și manual revizuit, ediția 1.79.

Nu se schimbă algoritmul sincronizării, calculul, regulile de plată, rezultatele backend ale verificării, conținutul rapoartelor sau schema bazei. Navigarea către un formular nu salvează automat nimic. Aplicarea copiei raportului nu exportă automat documentul.

## Probe

Scenariul `node verificari/interfata.mjs --continuitate-lunara`, reluat cu `--en` și temă întunecată, folosește persoane fictive și punte Wails simulată:

1. Pontaj decembrie 2026 → Planificare → ianuarie 2027 → Rapoarte → Pontaj, cu verificarea anului/lunii și a perioadei rezultatului.
2. Copie raport editată: Rămâi păstrează textul; eroarea aplicării păstrează editările; reluarea aplică exact textul și navighează.
3. Corectură Pontaj nesalvată → verificare → calendar: Rămâi și salvarea eșuată păstrează ecranul și ambele dialoguri; salvarea reușită deschide anul corect.
4. Persoana exemplificată se deschide singură în Pontaj, apoi filtrul poate fi eliminat; marca necunoscută nu produce legătură. Absențele primesc persoana/luna/starea de aprobare. Programul S7 se deschide direct în formular.
5. Revenirea cere din nou rezultatele pentru luna de origine și afișează lipsa constatărilor după schimbarea datelor simulate. Încheierea elimină banda.

Primele rulări au ajuns la formularul corect, dar selectorul probei căuta un atribut name inexistent; selectorul a fost corectat, inclusiv o eroare de ghilimele în script. Nu s-au schimbat testele contabile de referință.

Verificări finale: `gofmt -l -w .`, `go vet ./...` și `go test ./...` trecute. `npm test -- --run`: 56 trecute, unul sărit. `npm run build`: trecut; rămân avertismentele existente despre module Node externalizate în dependența PDF și pachete mari. Edge: continuitate ro/en-dark, Planificare compactă și Pontaj–Absențe trecute pe buildul final; UX30 trecut în timpul implementării. Captura corecturii în Pontaj inspectată la 1024×640. Focusul revine pe banda de reverificare sau pe Mai multe după închiderea dialogului, dacă nu este deschis alt formular.

Artefacte locale în `build/bin/`: `verificare-ui-2026-11-13T13-52-14-243Z` (continuitate ro), `verificare-ui-2026-11-13T13-52-14-252Z` (en/dark), `verificare-ui-2026-11-13T13-52-10-086Z` (Planificare compactă), `verificare-ui-2026-11-13T13-52-12-217Z` (Pontaj–Absențe), `verificare-ui-2026-11-13T13-42-16-999Z` (UX30). Probele UI simulează puntea; backendul este verificat separat de testele Go. Inspectate capturile Pontaj ro și Absențe en/dark la 1024×640.

Build desktop complet prin `build.ps1`, din commitul local `6ec7f2f`, Wails CLI 2.17.1 prin funcție PowerShell temporară cu `go run`, fără instalare globală. Pachet: `build/bin/pontix-1.0.5-20261113-155324-c767b4bcbed94e7381b748c95391833f.zip`. Directorul cu același nume conține `pontix.exe` și manualele MD/HTML/PDF 1.0.5, ediția 1.79. Scriptul a verificat proprietățile Windows ale executabilului, versiunea/commitul manualelor și sumele fișierelor; manifestul este complet. Arborele Git a rămas curat după build. Pachet local pentru probă, fără publicare.

## Dependențe și limite

Go stabil 1.27.4 verificat la go.dev, identic cu toolchain. `npm outdated` nu semnalează actualizări; `go list -m -u all` nu semnalează actualizări pentru cerințele declarate în go.mod. Versiunile mai noi ale unor module din graful extins al uneltelor/upstream nu se adaugă artificial ca cerințe ale aplicației. Fără actualizări de dependențe în acest lot.

Nu s-au probat operatori reali, DPI Windows, date operaționale sau ciclul complet în WebView2. UX100-04/08 rămân parțiale: explicațiile sunt prezente, dar nu există acces la ziua exactă din fiecare rezultat de anulare și nici verificarea tuturor mecanismelor de recuperare. Panoul lunar nu devine registru al etapelor validate. UX100-05/07/10 rămân deschise.

Predare: proba operatorului; următorul lot este 5, consecvența meniurilor și filtrelor (Setări, gruparea comenzilor, resetare și căutare). Lotul 6 rămâne lizibilitatea, învățarea și probele la DPI Windows. Fără push, merge sau publicare.
