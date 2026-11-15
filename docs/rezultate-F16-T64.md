# F16-T64 · Filtrarea angajatului în Absențe

Responsabil Codex, 2026-11-15. Ramura `F16-T64-filtrare-angajat-absente`. Versiune 1.0.15, manual 1.89. D118 rămâne propusă.

- [x] Aceeași căutare restrânge selectorul și înregistrările Pe zile / Pe cereri; fără potriviri sunt afișate zero înregistrări.
- [x] Căutare fără diferențe de majuscule/diacritice, termeni în orice ordine. Dacă nu există rezultate exacte, numele cu o literă lipsă, greșită sau în plus sunt marcate drept apropiate (termeni de minimum cinci litere). Mărcile nu sunt aproximate.
- [x] Căutarea se intersectează cu persoana selectată și celelalte filtre; rezumatul arată separat cele două căutări. Schimbarea căutării golește selecția rândurilor, fără scrierea datelor.
- [x] Manual revizuit; Sumarul/Gantt-ul păstrează domeniile proprii.

Verificări: 60 teste frontend trecute/unul sărit, TypeScript/Vite trecut (avertismentele PDF/pachete mari existente). Edge: căutare ro/en, inclusiv tabel Pe zile/Pe cereri, nume apropiate, zero rezultate, marcă inexistentă, intersecție cu căutarea în evidență, resetare/Escape și zero apeluri de scriere. Regresiile filtre Absențe/criterii și continuitate lunară trecute. Probe cu 240 persoane și patru înregistrări fictive; fără datele din captura utilizatorului. Captură inspectată la 1024×640. Artefacte: `build/bin/verificare-ui-2026-11-15T13-26-34-680Z`, `13-26-37-299Z`, `13-26-35-724Z`, `13-26-44-066Z` (ultimele trei au același prefix).

Prima probă nouă a întâlnit un defect în aserțiunea de test: textul tradus așteptat nu înlocuia parametrul numărului de rezultate. Corectată interpolarea din harness și reluate probele. Testul unitar nou a fost ajustat pentru căutarea intenționat parțială (Ana se găsește și în Ioana); diferențierea se verifică prin marcă.

Dependențe actualizate separat în c009b08: Echo 4.16.5, i18next 27.1.2; Go stabil 1.27.4. Fără bibliotecă nouă, calcul, rapoarte sau migrare. Predare: verificare în utilizare pe datele operatorului; F16-T57 rămâne proba umană.

Verificari finale trecute: gofmt, go vet, toate testele Go, documentatie zero erori si sapte teste de livrare Python. Urmeaza compilarea locala din commit curat.

Pachet local final: `build/bin/pontix-1.0.15-20261115-152907-0e084057f6064dc1a4279f4a976fa17c.zip`, compilat din e9ec257 cu Wails CLI 2.17.1 exact prin build.ps1. Executabil si manuale MD/HTML/PDF editia 1.89 regenerate; versiunea produsului, commitul si manifestul verificate de script. Arbore curat dupa build; fara push/merge/publicare.
