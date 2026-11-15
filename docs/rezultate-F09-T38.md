Actualizare: [SQL livrat ulterior pe sursele existente, verificat pe toate lunile](exemple/pontaj-asistenti.md). Codul ramane restaurat la 1.0.15; E/P la margini sunt surse distincte de ciornele neexpuse.

# RETRAS: implementarea experimentala F09-T38

2026-11-15: la cererea explicita a utilizatorului, codul si versiunile 1.0.16 au fost restaurate la 8595097 (1.0.15). Pachetul experimental 1.0.16 nu trebuie folosit. Scriptul a fost inlocuit cu varianta pentru pontaj_lunar, compatibila cu aplicatia existenta. Aceasta livreaza numai luna selectata; cerinta orelor din lunile vecine nu este indeplinita, fiindca grila calculata a acelor luni nu este expusa SQL. Nu se pretinde rezolvarea integrala.

Cele de mai jos sunt exclusiv istoricul implementarii retrase.

# F09-T38 · Pontajul asistenților cu grupuri complete de zile libere

Responsabil Codex, 2026-11-15. Ramura F09-T38-pontaj-asistenti-interval-extins. Aplicație 1.0.16, raport flexibil 24, manual 1.90. D119 propusă; cerința utilizatorului: script lunar reutilizabil și grilă cu ore pe fiecare zi.

- [x] [Script SQL](exemple/pontaj-asistenti-interval.sql) și [pași de configurare](exemple/pontaj-asistenti-interval.md).
- [x] Tabelul de raportare pontaj_interval se calculează numai dacă este folosit; reutilizează celulele Pontajului lunar pentru toate lunile intersectate. Aceleași valori/culori, asociere după marcă unică, fără duplicarea regulilor de ore.
- [x] Coloane cronologice zi_001 etc., antet cu data completă pe trei linii. Tabelul adaptiv păstrează proporția zilelor când provin din z01–z31 sau apar coloane noi; numele are spațiu separat. SQL SELECT * merge și în lunile scurte și la trecerea între ani.
- [x] Grupul Asistenți se alege din filtrul profesional, fără ID/nume de grup presupus în SQL. Scriptul respectă și celelalte filtre; documentate setările pentru toate persoanele/secțiile. Persoanele provin din Pontajul lunii selectate, inclusiv regula existentă pentru inactivi.
- [x] Celelalte tabele și totalurile lunare păstrează comportamentul existent. Fără migrare, bibliotecă nouă, scriere operațională sau reguli de plată noi.

Probe: SQL-ul din fișier executat în motorul real cu filtru profesional, noiembrie/decembrie, an bisect, trecere de an și opțiunea dezactivată; comparate toate celulele și culorile cu rapoartele lunare sursă. Calendarul fictiv suplimentar 31 decembrie/1 ianuarie este numai în test. Prima așteptare pentru schimbarea anului presupunea o sărbătoare neconfigurată; introdus explicit calendarul fictiv și ajustată extinderea decembrie până la 3 ianuarie, fără schimbarea motorului calendaristic.

Referința nouă raport-flexibil-v24.json păstrează exact documentul v23 în afară de versiunea raportului; referințele vechi nu au fost modificate. PDF fictiv generat cu motorul frontend real din intrările Go și randat Windows. Prima inspecție a arătat lățimi uniforme pe șablon gol și data împărțită arbitrar; corectate lățimile inițiale și data pe trei linii. Proba temporară Vitest pentru randare se elimină după generare; datele fictive/artifactele sunt în build/bin/verificare-F09-T38.

Dependențe verificate: Go stabil 1.27.4, npm outdated fără actualizări, modulele declarate go.mod fără actualizări. Actualizările modulelor tranzitive nefixate direct rămân în evidența existentă F14-T21. Verificările finale și pachetul se consemnează după încheiere.

Predare: alegerea grupului profesional Asistenți și verificarea raportului pe datele operatorului. Nu au fost accesate date reale; nu s-a publicat și nu s-a trimis raportul.

Verificari finale trecute: gofmt, go vet si toate testele Go; 60 teste frontend/unul sarit si TypeScript/Vite (avertismentele PDF si pachete mari existente); regresia Edge rapoarte flexibile (build/bin/verificare-ui-2026-11-15T14-14-49-155Z); sapte teste de livrare Python si documentatie zero erori. PDF final fictiv inspectat dupa randare: nume separat, date complete pe trei linii si orele 7/9/7 la datele insamantate. Pachetul local se compileaza din commit curat.

Pachet final local: `build/bin/pontix-1.0.16-20261115-161720-d10eed842d774d9891d746b4f1e17b34.zip`, din commit f37b752, prin build.ps1 si Wails CLI 2.17.1 exact. Executabil si manuale MD/HTML/PDF 1.90 regenerate; metadatele produsului/commitului si manifestul verificate de script. Arbore curat dupa build. Scriptul SQL este separat in docs/exemple, cu ghidul de configurare. Fara push/merge/publicare.
