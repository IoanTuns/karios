# F16-T63 · Căutare în selectorul Angajat din Absențe

Responsabil Codex, 2026-11-13. Ramura `F16-T63-cautare-angajati-absente`. Versiune 1.0.11, manual 1.85. [D117](decizii/D117-cautare-selector-angajati.md) rămâne propusă.

- [x] Căutare după nume/marcă în selectorul Angajat din evidența Absențelor, fără diacritice/majuscule și cu termeni în orice ordine.
- [x] Tastarea restrânge opțiunile, fără alegere automată sau modificarea evidenței. Alegerea explicită păstrează filtrarea existentă.
- [x] Persoana selectată rămâne într-un grup etichetat când nu corespunde căutării. Număr de potriviri și mesaj explicit fără rezultate.
- [x] Golire și Escape reafișează toate opțiunile, păstrând persoana. Resetarea evidenței golește și căutarea selectorului; golirea revine cu focus pe căutare.
- [x] Select nativ pentru alegere/tastatură, fără bibliotecă nouă. Căutarea înregistrărilor rămâne separată.

Scenariul `--cautare-angajat` folosește 240 persoane fictive, inclusiv două cu același nume și mărci diferite, una de gardă. Verifică termeni inversați fără diacritice, alegerea după marcă, păstrarea persoanei când nu există potriviri, Escape, golire, resetare și absența apelurilor de scriere. Captura utilizatorului nu a fost copiată în repo și numele reale nu sunt folosite în probe.

Verificări trecute: build TypeScript/Vite (avertismentele PDF/pachete mari existente), 56 teste frontend/unul sărit, gofmt/go vet/toate testele Go. Edge: căutare ro/en-dark, filtre Absențe/criterii și continuitate lunară trecute. Artefacte finale în build/bin: verificare-ui-2026-11-13T20-07-50-446Z (ro), verificare-ui-2026-11-13T20-07-50-426Z (en), verificare-ui-2026-11-13T20-07-48-291Z (filtre), verificare-ui-2026-11-13T20-07-54-640Z (continuitate). Captura ro la 1024×640 inspectată. Sunt probe cu punte simulată, fără date operaționale.

Dependențe declarate Go/npm verificate, fără actualizări; Go stabil 1.27.4. Fără schimbări de calcul, rapoarte, backend sau migrări. Predare: verificare în utilizare, apoi reluarea F16-T61/T62 deja autorizate; F16-T57 rămâne proba umană.

Căutarea este inclusă în [pachetul reunit 1.0.13](rezultate-restante-secventiale.md), după încheierea F16-T61/T62, cu manualele ediția 1.87. Proba reală a operatorului rămâne separată.

Actualizare 2026-11-15: comportamentul de cautare exclusiv in optiuni este inlocuit in 1.0.15 de [F16-T64](rezultate-F16-T64.md): cautarea filtreaza si evidenta.
