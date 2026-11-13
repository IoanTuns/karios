# Restanțe tratate una câte una · F16-T59–T62

Autorizare: utilizator, 2026-11-13. Responsabil: Codex. [D116](decizii/D116-restante-secventiale-ui-ux.md) rămâne propusă. Fiecare pas are versiune, ramură și verificări separate; nu se face push/merge/publicare.

| Pas | Stare | Rezultat |
| --- | --- | --- |
| F16-T59 · Schimburi | implementat, 1.0.9 | Lista/filtrele înaintea administrării expandabile; precompletarea și cele trei clasificări separate de afișare. |
| F16-T60 · Rapoarte | implementat, 1.0.10 | Date/persoane, model/limbă, paginare; cererea și blocarea copiei păstrate. |
| F16-T61 · Previzualizare AI | implementat, 1.0.12 | Domeniul complet al aplicării/exportului separat de rândurile filtrate; excepții explicite și resetare locală. |
| F16-T62 · Recuperare | implementat, 1.0.13 | Legături după anulări reușite: Absențe, Planificare și AI; persoana/ziua exactă, fără restaurare inventată. |
| F16-T63 · Căutare Angajat | gata, 1.0.11 | [240 persoane fictive, nume/marcă, selecție păstrată](rezultate-F16-T63.md). |
| F16-T57 · DPI/operator real | de făcut | [Fișa existentă](proba-lizibilitate-operator.md); necesită participare umană. |

## F16-T59

Ramura `F16-T59-schimburi-organizare`. Versiune 1.0.9, manual 1.83, ro/en. Reorganizare de prezentare: aceiași parametri și handler-e de adăugare/precompletare/clasificare. Proba `--restante` ro și en/dark verifică ordinea DOM, administrarea închisă inițial, cele trei editoare, lipsa scrierii la filtrare și precompletarea cu LAB chiar când categoria afișată este CUSTOM. Fără depășire orizontală la 1024×640. Build frontend trecut; gofmt, go vet și toate testele Go trecute. Dependențe declarate la zi, Go stabil 1.27.4, npm fără actualizări. Fără calcul, migrări sau referințe modificate.

## F16-T60

Ramura `F16-T60-rapoarte-parametri`. Versiune 1.0.10, manual 1.84, ro/en. Aceleași controale și handler-e în trei fieldset-uri; criteriile profesionale sunt în Date și persoane. Modelul este ales primul pentru a determina parametrii dependenți. Proba `--restante --pasi=2` verifică grupurile, anul/luna/limba cererii și blocarea tuturor selectoarelor cât copia este editată. Primul script de instrumentare reutiliza o constantă globală, corectat numele și reluat cu succes. Build frontend, gofmt/go vet și toate testele Go trecute. Dependențe declarate reverificate, fără actualizări, Go 1.27.4. Nu se schimbă generatoarele, numărul de ore, conținutul sau versiunile rapoartelor.

Utilizatorul a cerut suplimentar căutare în selectorul Angajat din Absențe; se tratează în F16-T63 înainte de reluarea F16-T61/T62, fără anularea lor.

## F16-T61

Reluat după F16-T63 (căutare în selectorul Absențelor, 1.0.11). Ramura `F16-T61-domeniu-previzualizare-ai`, versiune 1.0.12, manual 1.86. Etichete distincte pentru persoanele operației și filtrele tabelului; afișate/total, modificări aplicabile și domeniul complet sunt explicite. Filtrul Excepții explică pozițiile identice; resetarea privește numai previzualizarea. Nu se schimbă tokenul, intenția sau handler-ele de confirmare/export.

Proba `--restante --pasi=3` verifică un plan fictiv cu trei rânduri, două modificări pentru două persoane și un rând identic. Filtrarea până la zero rânduri păstrează exportul tokenului complet și confirmarea selecției inițiale; excepțiile afișează rândul identic, resetarea reafișează trei rânduri. Primele încercări au omis așteptarea încărcării modulului și metoda ListaSabloaneAI din simulare; corectate înaintea reluării. Build frontend trecut; gofmt/go vet și toate testele Go trecute. Dependențe declarate reverificate, fără actualizări; Go 1.27.4. Fără calcule sau scrieri schimbate.

## F16-T62

Ramura `F16-T62-corecturi-dupa-anulare`, versiune 1.0.13, manual 1.87, ro/en. După succesul anulării unei absențe, retragerii unei poziții sau anulării AI, țintele cunoscute sunt oferite pentru verificare în Pontaj. Componenta elimină duplicatele, verifică datele/persoanele și paginează câte 25. La eroare nu se afișează ținte noi de succes. Navigarea folosește protecția comună, filtrează explicit persoana, selectează și focalizează ziua, inclusiv din asistentul încorporat în Pontaj. Eticheta persoanei este generalizată pentru verificări din mai multe surse.

Proba `--restante --pasi=4` continuă primii trei pași, apoi verifică 27 de ținte AI, paginarea 25+2 și focalizarea zilei 2, anulare Absențe eșuată fără legături apoi reluare și focalizarea zilei 3, retragere Planificare și focalizarea zilei 4. Prima probă apăsa ținta vechii pagini în același eveniment cu schimbarea paginii; adăugată așteptarea randării. Corectat și numele clasei tabelului din selectorul probei. Sunt simulări ale punții Wails, fără date operaționale; nu înlocuiesc proba reală de restaurare sau observația operatorului. Generatorii și calculul rămân nemodificați.

Verificări finale trecute: build TypeScript/Vite (avertismentele PDF/pachete mari existente), 56 teste frontend/unul sărit, gofmt/go vet/toate testele Go. Proba cumulată --restante --pasi=4 a trecut ro și en/dark. Regresiile căutare Angajat en, continuitate lunară, ore/cod și Planificare compactă au trecut. Dependențele declarate au fost reverificate și pentru acest pas: fără actualizări, Go 1.27.4, npm la zi. F16-T57 rămâne de făcut.

Artefacte locale în build/bin: verificare-ui-2026-11-13T20-19-48-919Z (cumulat ro), verificare-ui-2026-11-13T20-20-50-673Z (cumulat en), verificare-ui-2026-11-13T20-20-47-759Z (căutare en), verificare-ui-2026-11-13T20-20-50-564Z (continuitate), verificare-ui-2026-11-13T20-20-57-152Z (ore/cod), verificare-ui-2026-11-13T20-20-50-614Z (Planificare compactă). Artefactul desktop reunit se consemnează după generare.

Proba finală de lizibilitate --lizibilitate --strict a trecut și pe versiunea reunită: 152 cazuri, artefact verificare-ui-2026-11-13T20-23-02-745Z. Densitate/zoom emulat, fără echivalare cu DPI Windows real. F16-T57 rămâne neîncheiat.

## Pachet reunit

Build desktop complet din commitul local `d856f34`, prin `build.ps1` și CLI Wails 2.17.1 exact, prin funcție PowerShell temporară cu `go run`, fără instalare globală. Pachet local: `build/bin/pontix-1.0.13-20261113-222455-3bb0673debae4a178db80e13be221d79.zip`. Directorul cu același nume conține executabilul și manualele MD/HTML/PDF 1.0.13, ediția 1.87. Scriptul a verificat produsul/versiunea Windows, versiunea/commitul manualelor și sumele fișierelor; manifest complet și arbore Git curat după build. Include și căutarea cerută în F16-T63. Fără push, merge sau publicare.
