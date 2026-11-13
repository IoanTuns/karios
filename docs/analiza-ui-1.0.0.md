# Analiza UI Pontix 1.0.0

## Urmărirea remedierilor

[F16-T59–T63, până la 1.0.13](rezultate-restante-secventiale.md): organizare Schimburi/Rapoarte, domeniu AI, acces la corecturi și căutare în selectorul Angajat. Nu închid criteriile ce necesită DPI Windows sau observație umană.

Lotul 6, F16-T56, 1.0.7: [legende/texte de operare, contrast, focus și probe de scalare](rezultate-F16-T56.md). UI100-05 rămâne parțial până la proba Windows/WebView2 reală; UI100-09 nu este validat de capturi automate. [Fișa F16-T57](proba-lizibilitate-operator.md) păstrează explicit verificarea cu operatori.

Lotul 5, 1.0.6: [navigare secundară unică și meniuri/filtre](rezultate-F16-T55.md). UI100-03 este parțial: eliminată dublarea Setărilor și derularea orizontală a destinațiilor; panoul configurării ghidate rămâne de simplificat. Nu se închide integral criteriul vizual.

Lotul 4, 1.0.5: [perioadă explicită și legături de corectare](rezultate-F16-T54.md). Ajută orientarea și recuperarea; niciun criteriu vizual restant nu este declarat complet numai pe baza acestui lot.

- [x] UI100-01: Planificare compactă, cinci persoane vizibile la 1024×640 și zece la 1440×900, cu categorii și programe afișate; F16-T53, 1.0.4. [Rezultate și limite](rezultate-F16-T53.md).
- [ ] UI100-02–10: rămân deschise sau parțiale. UI100-08 are data inspecției Planificării corectată, dar textele fixe restante nu sunt rezolvate integral.

Lotul 2, 1.0.3: [filtre locale Absențe și criterii explicite ale regulilor](rezultate-F16-T52.md). UI100-07 este ameliorat prin eliminarea filtrelor aparent globale; compactarea completă a evidenței și a comenzilor de lot rămâne de făcut. Niciun punct UI100 nu este marcat complet doar pe baza acestui lot.

Primul lot comun celor trei analize este implementat în 1.0.1: [selecția ascunsă, domeniul publicării și închiderii](rezultate-F16-T51.md), F16-T51. Acesta rezolvă UX100-01/02 și riscurile de domeniu din auditul meniurilor; nu reprezintă remedierea tuturor recomandărilor vizuale.

Data: 2026-11-13. Autor: Codex. Task: F16-T48. Recomandările sunt propuneri, fără implementare sau decizii acceptate.

## Metodă și limite

Build frontend din sursele curente (`npm run build`), apoi `node verificari/interfata.mjs --capturi-ux`: șapte ecrane, la 1024×640 și 1440×900, Edge headless, punte Wails simulată și date fictive. Inspectate vizual capturile Angajați, Pontaj, Planificare, Absențe, Rapoarte, Asistent, Setări la 1024 și Planificare la 1440; inspectate suplimentar componentele și CSS. Nu este test de utilizabilitate cu operatori și nici validare a executabilului WebView2.

Dovezi locale: `build/bin/verificare-ui-2026-11-13T10-51-36-552Z/`, inclusiv `masuri-ux.json`. Capturile sunt artefacte locale, negarantate în alte clone. Valorile de mai jos sunt transcrise pentru păstrarea dovezii în repo. Stările și conversația AI sunt simulate; nu indică probleme ale motorului real.

## Evaluare

Interfața are o identitate vizuală coerentă și susține bine introducerea repetitivă în Pontaj. Principala slăbiciune este distribuția inegală a spațiului: Planificarea și listele consumă multă înălțime înainte de date. Recomand rafinări ale fluxurilor existente, începând cu Planificarea.

## Avantaje

- Paletă calmă, suprafețe și butoane consecvente, acțiuni principale verzi și navigare selectată vizibilă. Setările au un accent distinct.
- Pontajul păstrează grila în fereastră, cu nume și antet fixe, inspecția celulei și contor de modificări nesalvate. La 1024×640 se văd aproximativ cinci rânduri complete.
- Comutatorul Zile/Totaluri oferă acces la totaluri fără traversarea tuturor zilelor. Densitatea și mărirea interfeței sunt concepte separate.
- Protecții explicite: confirmarea modificărilor nesalvate, separarea salvării de închiderea lunii și previzualizarea înaintea publicării planului.
- Rapoartele au un flux inițial ușor de urmărit: parametri, apoi „Generează și previzualizează”.
- Ajutor contextual și activități lunare accesibile din antet; configurarea indică probleme concrete și trimite către corectarea lor.
- În toate cele 14 combinații ecran/rezoluție, pagina nu depășește orizontal fereastra. Tabelele pot avea propria derulare orizontală.
- Bază de accesibilitate în cod: focus vizibil, etichete pentru celulele Pontajului, `aria-current` în navigare, mesaje de stare și suport pentru reducerea tranzițiilor.

## Măsurători

Înălțimea reprezintă întreaga pagină, nu înălțimea grilei. O pagină lungă nu este singură un defect; contează dacă accesul la date și comenzi cere derulare repetată.

| Ecran | Pagină la 1024×640 | Pagină la 1440×900 | Observație |
| --- | --- | --- | --- |
| Angajați | 970 px | 1060 px | La 1024 sunt vizibile numai circa două persoane; indicatorii și filtrele ocupă mult spațiu. |
| Pontaj | 640 px | 900 px | Derulare în grilă; pagina încape în fereastră. |
| Planificare | 1387 px | 1305 px | La 1024 antetul grilei începe aproximativ la y=581; niciun angajat vizibil. |
| Absențe | 847 px | 900 px | În captura de listă goală, comenzile ocupă aproape primul ecran. |
| Rapoarte | 640 px | 900 px | Formularul inițial încape. Previzualizarea generată nu este evaluată aici. |
| Asistent | 640 px | 900 px | Conversație de 334, respectiv 576 px. |
| Setări | 1332 px | 1321 px | Verificările împing secțiunea efectivă spre baza primului ecran. |

## Probleme și recomandări prioritizate

P1 = afectează direct lucrul zilnic; P2 = încetinește sau derutează; P3 = finisare. Efortul este relativ, fără estimare în zile.

| ID | Prioritate | Constatare și dovadă | Recomandare | Efort / acceptare propusă |
| --- | --- | --- | --- | --- |
| UI100-01 | P1 | Planificarea are filtre, selecție, perioadă, file, stări, comenzi și o a doua bară de editare înainte de grilă. `planificare-1024.png`: zero angajați vizibili; și la 1440 bara de editare se rupe pe două rânduri. | Aduceți perioada, salvarea și publicarea într-o structură compactă; mutați filtrele într-un panou și comenzile de editare în contextul selecției. Păstrați stările planului vizibile. | M; minimum cinci persoane vizibile la 1024×640, densitate normală, iar grila să deruleze intern. Verificați și selecția cu mai multe programe. |
| UI100-02 | P2 | Angajații apar abia sub y≈528 la 1024. Trei carduri de totaluri, spațiile și filtrele preced lista (`angajati-1024.png`). | Reduceți cardurile la o bandă de indicatori și compactați filtrele; păstrați numărul de rezultate. | S–M; minimum cinci persoane vizibile la 1024×640, cu căutarea disponibilă. |
| UI100-03 | P2 | În Setări, aceleași destinații apar în bara laterală și în filele de sus; filele cer derulare orizontală, iar panoul de verificări ocupă circa 330 px (`setari-1024.png`). | Propunere de simplificare a navigării secundare la o singură structură și rezumat al verificărilor cu detalii expandabile. | M; secțiunea selectată și primul câmp de configurare vizibile la 1024×640; problemele și legăturile de corectare rămân accesibile. |
| UI100-04 | P2 | Bara laterală derulează separat la 640 px; limba, tema și informațiile din subsol sunt sub zona vizibilă. În Setări submeniul accentuează problema. | Compactați subsolul și rezervați o zonă stabilă pentru cont și preferințe; evaluați împreună cu UI100-03. | M; acces la temă, limbă și cont la 1024×640, inclusiv cu Setări deschis. |
| UI100-05 | P2 | Legendele și informațiile auxiliare folosesc frecvent 9–10 px; legăturile și unele comenzi sunt mici (`style.css`, capturi grile). Mărirea globală poate reduce spațiul disponibil. Nu s-a măsurat contrastul în acest audit. | Creșteți selectiv textele necesare operării și suprafețele comenzilor mici; păstrați densități diferite pentru utilizatorii experimentați. | M; proba în WebView2 la scalare Windows 125% și 150%, fără tăierea comenzilor esențiale. |
| UI100-06 | P2 | Motivele unor butoane dezactivate sunt doar în `title`; în Rapoarte, Salvare PDF și Tipărire nu explică local blocarea când copia se modifică (`Rapoarte.tsx:220`). `title` singur nu garantează acces prin tastatură. | Explicație persistentă lângă grup când e blocat, asociată accesibil cu comenzile. | S; operatorul află motivul și pasul următor folosind numai tastatura. |
| UI100-07 | P2 | Lista Absențe goală ocupă aproape tot primul ecran cu explicații, filtre, file și comenzi indisponibile (`absente-1024.png`). | Apropiați starea goală de filtrare și de „Înregistrează zile”; afișați comenzile de lot când există selecție. | S–M; lista sau starea goală și următorul pas vizibile fără derulare la 1024×640. |
| UI100-08 | P2 | În Planificare, inspecția celulei afișează `2026-11-01`, în timp ce rezumatul selecției arată „1 nov. 2026” (`Planificare.tsx:551`, capturi). Textele „Configurează reguli” și „atenționări medicale” sunt scrise direct în componentă (liniile 531 și 542). | Folosiți formatterul comun de dată și cataloagele ro/en pentru textele rămase. | S; același format în selecție și inspecție, fără texte românești fixe în ramura respectivă. |
| UI100-09 | P3 | „Mai multe” reduce aglomerarea, dar ascunde exportul, densitatea și asistentul în Pontaj (`Pontaj.tsx:875–895`). Este un compromis, nu un defect demonstrat. | Testați găsirea exportului și a densității cu operatori; abia apoi evaluați o comandă rapidă vizibilă. | S pentru probă; cinci operatori încearcă exportul fără indicații, se notează timpul și ezitările. |
| UI100-10 | P2 | Toate notificările globale expiră, implicit după 3500 ms, inclusiv tipul eroare; nu există pauză la hover/focus (`Toast.tsx`). Nu s-a demonstrat pierderea unei erori într-un flux real. | Notificări de eroare persistente sau dublate lângă operație; pauză la interacțiune pentru cele temporare. | S; mesajul necesar recuperării rămâne disponibil până la rezolvare sau închidere explicită. |

## Ordine propusă

1. UI100-01: Planificare utilizabilă pe ecran mic, cu verificări de înălțime și acces prin tastatură.
2. UI100-08, 06, 10: consistență și explicații pentru recuperarea din blocaje.
3. UI100-02 și 07: mai mult loc pentru date în liste.
4. UI100-03 și 04: simplificarea Setărilor și subsolului, printr-o decizie propusă separată înainte de implementare.
5. UI100-05 și 09: probă de lizibilitate și descoperire a comenzilor cu operatori.

## Verificări și predare

- `npm run build`: trecut; avertismente despre module Node externalizate în dependența PDF și pachete JavaScript mari. Nu dovedesc un defect vizual și nu au fost remediate în acest task.
- Prima capturare în sandbox a eșuat la `CDP: Page.enable`; reluarea cu permisiuni extinse a trecut, inclusiv verificarea absenței erorilor JavaScript.
- Nu s-au rulat teste Go, teste de calcul, contrast, cititor de ecran, tema întunecată, DPI Windows sau fluxuri cu date reale. Nu s-a verificat editorul de rapoarte în acest audit.
- Nu s-au modificat codul aplicației, versiunile, manualul sau dependențele. Actualizarea dependențelor nu este inclusă în această analiză de documentație.
- Pasul următor: selectarea recomandărilor pentru implementare; fiecare va avea task propriu și, pentru alegeri între variante, decizie propusă. F16-T48 se încheie cu analiza.
