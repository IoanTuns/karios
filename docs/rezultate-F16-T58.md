# F16-T58 · Ore și cod program numai în Pontaj

Data: 2026-11-13. Responsabil: Codex. Versiune: 1.0.8. Ramura: `F16-T58-ore-cod-pontaj`. [D115](decizii/D115-ore-cod-numai-pontaj.md) rămâne propusă.

Utilizatorul a precizat că în rapoarte trebuie să apară numărul de ore și a autorizat apoi opțiunea vizuală numai pentru grila Pontaj. Nu se schimbă raportul pentru a prelua codul suplimentar.

## Realizat

- [x] Mai multe → Afișare → Afișarea celulelor: Ore sau Ore și cod program. Numeric implicit, preferință păstrată local; fără scriere în baza de date.
- [x] În modul opțional, câmpul păstrează orele, iar codul configurat al înregistrării apare dedesubt. Z7 și S7 se disting fără modificarea celor 7 ore. Celulele sunt mai late/înalte numai în acest mod.
- [x] Coduri multiple afișate împreună; orele manuale nu primesc cod inventat. Absențele și zilele libere goale își păstrează afișarea. Codul complet este accesibil prin titlu și eticheta câmpului când textul lung este scurtat vizual.
- [x] Explicație ro/en: codul este al înregistrării acelei zile; orele pot proveni din ture începute anterior. Nu se pretinde identificarea sursei tuturor orelor numai din codul local.
- [x] Salvarea, copierea numerică, totalurile și apelurile de raport/export sunt independente de preferința vizuală. Niciun parametru nou nu ajunge la backend.
- [x] Manual revizuit, ediția 1.82, și marcaj UX100-05 în analiza UX. Proba cu operatorul rămâne separată.

## Verificare

Scenariul `node verificari/interfata.mjs --ore-cod`, reluat cu `--en`/dark, folosește date fictive și punte Wails simulată. Verifică:

1. Numeric implicit pentru Z7/S7, apoi aceleași ore cu codurile distincte; preferința nu schimbă celulele salvate și nu face apel de salvare.
2. Ore manuale fără etichetă falsă, coduri multiple și absență fără dublarea codului.
3. Copierea selecției produce 7, fără eticheta vizuală. Schimbarea Z7 → S7 păstrează 7 și schimbă eticheta; salvarea trimite S7, fără text de prezentare.
4. Exportul Excel primește numai anul/luna/limba, ca înainte; este anulat în simulare, fără crearea unui fișier real.
5. Rapoartele nu primesc preferința de afișare și documentul simulat este identic cu opțiunea activată și dezactivată. La revenirea în Pontaj se păstrează preferința; revenirea la Ore elimină etichetele.

Prima probă a ajuns la export, dar selectorul căuta textul fără pictograma butonului; corectat selectorul și reluată cu succes. O încercare de patch a repetat același fișier în două operații și a fost refuzată; reluată corect. Captura grilei la 1024×640 a fost inspectată.

Verificări finale: `gofmt -l -w .`, `go vet ./...`, `go test ./...` trecute, inclusiv rapoarte/exporturi. Frontend: 56 teste trecute, unul sărit; build TypeScript/Vite trecut, cu avertismentele existente despre module Node externalizate în dependența PDF și pachete mari. Edge: ore/cod ro și en/dark, UX30 și meniuri/filtre trecute. Artefacte în `build/bin/`: `verificare-ui-2026-11-13T14-48-16-435Z` (ore/cod ro), `verificare-ui-2026-11-13T14-48-19-310Z` (en/dark), `verificare-ui-2026-11-13T14-48-18-752Z` (UX30), `verificare-ui-2026-11-13T14-48-16-133Z` (meniuri). Pachetul desktop se consemnează după generare.

Acestea sunt probe ale interfeței și contractelor puntii, nu comparații ale unui PDF/Excel real nou. Generatoarele și testele lor Go existente se verifică separat. Nu s-au schimbat conținutul rapoartelor, versiunile lor, regulile de calcul/plată, schema bazei sau referințele contabile.

## Dependențe și predare

Go stabil verificat la go.dev: 1.27.4. `npm outdated`: fără actualizări. `go list -m -u all`, filtrat după cerințele din go.mod: fără actualizări declarate. Fără dependențe noi sau actualizări în acest task.

Pas următor: proba operatorului pentru diferențierea programelor cu aceleași ore; F16-T57 rămâne de făcut. Restanțele Schimburi/Rapoarte/previzualizare AI sunt independente și nu au fost incluse. Fără push, merge sau publicare.

Build desktop complet din commitul local `ec0f90e`, prin `build.ps1` și CLI Wails 2.17.1 exact, prin funcție temporară cu `go run`, fără instalare globală. Pachet: `build/bin/pontix-1.0.8-20261113-164935-fb8d79e428214ab89eda710cdd21dd04.zip`. Directorul cu același nume conține executabilul și manualele MD/HTML/PDF 1.0.8, ediția 1.82. Scriptul a verificat proprietățile produsului, versiunea/commitul manualelor și sumele fișierelor. Manifest complet, arbore Git curat după build; pachet local pentru probă.
