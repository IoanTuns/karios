# Documentația Pontix

Restanțele cerute secvențial: [Schimburi, Rapoarte, AI, recuperare și căutarea Angajatului](rezultate-restante-secventiale.md), versiunea reunită 1.0.13. Proba reală Windows/operator rămâne separată.

Pontaj, 1.0.8: [ore și cod program opționale numai în grilă; rapoartele rămân numerice](rezultate-F16-T58.md).

Lotul 6, partea automată: [lizibilitate și scalare, 1.0.7](rezultate-F16-T56.md). [Fișa pentru DPI Windows și operator](proba-lizibilitate-operator.md) rămâne de completat în F16-T57.

Lotul 5 din analize: [meniuri și filtre consecvente, 1.0.6](rezultate-F16-T55.md).

Lotul 4 din analize: [continuitate lunară și corecturi din verificări, 1.0.5](rezultate-F16-T54.md).

Lotul 3 din analize: [Planificare compactă, măsurători și probe în 1.0.4](rezultate-F16-T53.md).

Lotul 2 din analize: [filtre locale Absențe și criteriile regulilor, 1.0.3](rezultate-F16-T52.md).

Progresul comun al celor trei analize: [primul lot implementat în 1.0.1 și lista rămasă](rezultate-F16-T51.md).

Meniuri și filtre în 1.0.0: [inventar, avantaje, probleme și recomandări pe fiecare ecran](analiza-meniuri-filtre-1.0.0.md), F16-T50 (2026-11-13).

Analiza UX pentru versiunea 1.0.0: [fluxuri, prevenirea greșelilor și recomandări](analiza-ux-1.0.0.md), F16-T49 (2026-11-13).

Analiza UI pentru versiunea 1.0.0: [avantaje, probleme și recomandări prioritizate](analiza-ui-1.0.0.md), F16-T48 (2026-11-13).

Orice idee, decizie și acțiune a proiectului se documentează aici, în același commit cu schimbarea pe care o descriu. Regulile de lucru pentru agenți și oameni sunt în [AGENTS.md](../AGENTS.md).

| Ce | Unde | Se actualizează când |
| --- | --- | --- |
| Manual utilizator | [sursa română](manual-utilizare-ro.md), [generare și versiuni](manual/README.md) | la fiecare versiune, înainte de build; documentele generate se livrează lângă executabil |
| Control lunar | [procedura si fise printabile](control-lunar/README.md) | verificari inceput/parcurs/final de luna, corecturi si actualizare; document de completat de operator |
| Ajutor contextual și AI | [propunere de integrare](ajutor-contextual-propunere.md), [D057](decizii/D057-manual-ajutor-contextual.md) | se proiectează articolele comune și accesul din fiecare meniu |
| Idei | [idei.md](idei.md) | apare orice idee, chiar dacă nu se face acum |
| Roadmap | [roadmap.md](roadmap.md) | apare o funcționalitate nouă sau își schimbă starea |
| Funcționalități și taskuri | [functionalitati/](functionalitati/) | un task începe, se termină, se blochează sau apare unul nou |
| Decizii | [decizii/](decizii/) | se alege între variante (tehnologie, regulă de calcul, format, proces) |
| Jurnal | [jurnal.md](jurnal.md) | se face orice acțiune: cod, document, instalare, discuție cu contabilitatea |
| Versiuni | [versiuni.md](versiuni.md) | se schimbă codul, un raport sau baza de date (D009) |
| Ghid de utilizare | [primele funcționalități și demo](ghid-primele-functionalitati.md) | se schimbă fluxurile disponibile în aplicație |
| Ghid rapoarte | [definire, PDF și tipărire](ghid-rapoarte.md) | se schimbă modelele, generarea sau tipărirea rapoartelor |
| Asistent AI | [interpretare, clarificări și confirmare](ghid-asistent-ai.md) | se schimbă selecțiile, previzualizarea sau aplicarea planurilor |
| Review UI asistent | [avantaje, probleme și priorități pentru 0.82.1](review-ui-asistent-2026-10-29.md) | se reevaluează ergonomia fluxului AI |
| Rezultate UI asistent | [primul lot P1, versiunea 0.83.0](rezultate-ui-F14-T24.md) | se implementează și verifică remedierea priorităților din review |
| Instrumente asistent | [cele opt funcționalități din 0.84.0](implementare-asistent-F14-T25.md) | se schimbă anularea, explicațiile, șabloanele, verificarea și exportul AI |
| Configurare pontaj | [ore, ture peste miezul nopții și totaluri](ghid-configurare-pontaj.md) | se schimbă regulile orelor sau completarea grilei |
| Sincronizare Pontaj | [salvare și repararea celulelor speciale](ghid-sincronizare-pontaj.md) | se schimbă sincronizarea cu Planificarea |
| Structura profesionala si contracte | [plan si cerinte](plan-F07-T25.md), [implementare si verificari](rezultate-F07-T25.md) | se schimba grupurile, pozitiile, contractele, filtrele sau regulile conditionate |
| Categorii de program | [atribuire pe angajat și precompletare](ghid-categorii-program.md) | se schimbă programele permise, implicitele sau completarea după categorii |
| Construire și livrare | [directoare separate pentru fiecare build](ghid-build.md) | se schimbă scriptul de build sau organizarea artefactelor |
| Analiză UI/UX | [auditul versiunii 0.27.0](analiza-ui-2026-10-26.md) | observații și propuneri privind ergonomia, lizibilitatea și fluxurile |
| Lucru UI/UX | [loturile de îmbunătățiri](lista-lucru-ui.md) | priorități, taskuri și criterii de acceptare după audit |
| Design inițial | [Aplicația de pontaj — tehnologii și decizii.pdf](Aplicația%20de%20pontaj%20—%20tehnologii%20și%20decizii.pdf) | nu se mai modifică; schimbările față de el devin decizii noi |

## Reguli

- **ID-uri.** Funcționalități `F01`, taskuri `F04-T03`, decizii `D001`, idei `I001`. Un ID nu se refolosește, nici după anulare.
- **Stări pentru idei:** `nouă`, `în analiză`, `transformată`, `amânată`, `respinsă`. O idee nu se șterge.
- **Cine.** Tabelele de taskuri au coloana `Responsabil` (un singur om sau agent per task); jurnalul și ideile au coloana `Cine`.
- **Stări pentru taskuri și funcționalități:** `de făcut`, `în lucru`, `gata`, `blocat`, `amânat`, `anulat`. Un task `blocat` spune de ce.
- **Stări pentru decizii:** `propusă`, `acceptată`, `respinsă`, `înlocuită de Dxxx`. O decizie acceptată nu se rescrie; se scrie una nouă care o înlocuiește.
- **Legături.** Fiecare task trimite la deciziile și fișierele lui; fiecare decizie trimite la taskurile care o aplică.
- **Șabloane:** [funcționalitate](functionalitati/_sablon.md), [decizie](decizii/_sablon.md).
- **Limba documentației:** română.

Analiza UX dupa remediile 0.92.19: [avantaje, riscuri si prioritati UX30](analiza-ux-0.92.19.md), F16-T30.

TODO rapoarte si coloane calculate configurabile: [specificatie utilizator 2026-11-02](todo-rapoarte-configurabile.md), F09-T13/F09-T14.

Rapoarte flexibile implementate: [ghid SQL, formule si aspect](ghid-rapoarte-flexibile.md), [D082](decizii/D082-rapoarte-flexibile.md), F09-T13/T14.

Filtrarea angajatului in Absente: [remediere F16-T64](rezultate-F16-T64.md), versiunea 1.0.15.

SQL pentru pontajul lunar al asistentilor, compatibil 1.0.15: [script si limitarea intervalului](exemple/pontaj-asistenti-interval.md). Extensia experimentala 1.0.16 retrasa.

SQL verificat pe toate lunile, cu filtrul asistentilor inclus si margini din sursele existente: [script si limitele E/P](exemple/pontaj-asistenti.md). Aplicatia ramane 1.0.15.
