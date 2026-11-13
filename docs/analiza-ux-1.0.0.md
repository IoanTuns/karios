# Analiza UX Pontix 1.0.0

## Urmărirea remedierilor

F16-T62, 1.0.13: [legături către persoana/ziua după anulări reușite](rezultate-restante-secventiale.md) pentru Absențe, Planificare și AI, cu ținte paginate și navigare protejată. Acoperă accesul la corecturi din UX100-04/08 când datele exacte există; restaurarea backupurilor și validarea tuturor mecanismelor de recuperare/operator rămân separate.

Lotul 6, F16-T56: [partea automată de lizibilitate și focus](rezultate-F16-T56.md) și [traseul de probă pentru operatori/începători](proba-lizibilitate-operator.md). UX100-10 rămâne deschis; nu s-au măsurat timpi, autonomie sau rata de reușită a unor persoane reale.

Lotul 5, 1.0.6: [meniuri și filtre consecvente](rezultate-F16-T55.md) — orientare în Setări, resetări fără schimbarea perioadei sau pierderea editărilor, căutare fără diacritice în Planificare. UX100-05/07/10 și părțile restante ale UX100-04/08 nu sunt închise de acest lot.

Lotul 3: [F16-T53, 1.0.4](rezultate-F16-T53.md) face Planificarea compactă și corectează pierderea selecției la Shift+Săgeată. Perioada/salvarea/publicarea și domeniul operației rămân vizibile. UX100-03–10 nu sunt marcate integral ca rezolvate de acest lot.

Lotul 2: [F16-T52, 1.0.3](rezultate-F16-T52.md) clarifică filtrele între vederile Absențelor și domeniul criteriilor regulilor. Nu rezolvă integral UX100-03–10 (perioade între toate ecranele, sincronizare, corecturi și învățare), care rămân deschise.

- [x] UX100-01: domeniul existent al publicării este explicit înainte de previzualizare și în confirmare, cu perioadă/secțiune și persoane ascunse; F16-T51, 1.0.1.
- [x] UX100-02: sinteza închiderii precizează efectul asupra întregii luni și etichetează numărul ca persoane vizibile; F16-T51, 1.0.1.
- [x] UX100-03: luna comună în sesiune pentru Pontaj, Planificare și Rapoarte, etichetată în antet și în rezultatul raportului; F16-T54, 1.0.5.
- [x] UX100-06: legături din verificare către persoana/configurația relevantă, revenire și recitire; fără zile sau reguli inventate din constatări agregate; F16-T54, 1.0.5.
- [x] UX100-09: efectul închiderii și pașii după redeschidere explicați în aplicație, cu regenerarea documentelor; F16-T54, 1.0.5. Înțelegerea de către operator rămâne de probat.
- [ ] UX100-04/08: parțial F16-T54 — explicații ale salvării/publicării, retragerii și anulării absenței. Accesul la ziua exactă din rezultatul fiecărei anulări și toate mecanismele de recuperare rămân deschise.
- [x] UX100-05, implementare F16-T58, 1.0.8: opțiune Ore și cod program numai în grila Pontaj, numeric implicit, rapoarte/exporturi fără preluarea etichetei. Z7 → S7 este verificabil vizual chiar când ambele au 7 ore. [Rezultate și limite](rezultate-F16-T58.md); înțelegerea de către operator rămâne de probat în F16-T57.
- [ ] UX100-07/10: rămân de făcut.

Lotul 4: [rezultate, probe și limite F16-T54](rezultate-F16-T54.md). Criteriile cu operatori reali nu sunt validate de probele automate.

Implementare și probe: [rezultate F16-T51](rezultate-F16-T51.md). Constatările de mai jos descriu versiunea auditată 1.0.0.

Data: 2026-11-13. Autor: Codex. Task: F16-T49. Cerere: analiză UX, avantaje, dezavantaje și recomandări. Recomandările sunt propuneri; nu s-a implementat nimic.

## Metodă și limite

Parcurgere cognitivă a fluxurilor descrise în manual și implementate în componente: prima configurare, completare zilnică, planificare/publicare, absențe, control lunar, rapoarte și recuperare. Inspectate `App.tsx`, `ConfigurareGhidata.tsx`, `PanouLunar.tsx`, `Parasire.tsx`, `SelectieRezumat.tsx`, `Planificare.tsx`, `Pontaj.tsx`, `VerificaLuna.tsx`, manualul și scenariul UX30. Folosite ca sprijin capturile din auditul UI anterior, din aceleași surse 1.0.0.

Rulat `node verificari/interfata.mjs --ux30`, Edge headless cu punte simulată și date fictive: trecut, cod de ieșire 0. Artefacte locale: `build/bin/verificare-ui-2026-11-13T10-56-06-391Z/`. Scenariul acoperă navigarea cu modificări nesalvate, eșecul salvării, abandonul, previzualizarea absenței din Planificare, filtre, eligibilitate și transportul perioadei din panoul lunar.

Nu s-au observat operatori reali. Timpii, frecvența greșelilor, satisfacția și autonomia nu au fost măsurate. Riscurile deduse din cod sunt marcate ca atare; nu reprezintă incidente constatate. Nu s-au testat în această sesiune backendul real, recuperarea contului, restaurarea sau un ciclu lunar complet în WebView2. Nu se acordă un scor numeric fără aceste date.

## Evaluare generală

Pontix susține bine operatorul care cunoaște domeniul și repetă aceleași operații. Protecțiile datelor și verificările înainte de aplicare sunt punctele forte. Învățarea cere însă înțelegerea mai multor concepte: schiță, plan salvat, publicare, aprobare, lună închisă și document exportat. Cea mai importantă îmbunătățire UX este clarificarea permanentă a persoanelor și perioadei afectate, urmată de explicarea efectelor între ecrane.

## Avantaje

1. **Recuperare sigură la navigare.** Dialogul oferă Rămâi, Renunță și Salvează și continuă. În proba UX30, salvarea eșuată păstrează modificările și afișează eroarea; operatorul poate relua.
2. **Previzualizare înaintea schimbărilor importante.** Publicarea planului arată persoana, data, înainte/după și motivul blocării. Absențele au previzualizarea efectelor; planurile AI separă interpretarea de confirmare.
3. **Eficiență pentru utilizatorul experimentat.** Selecții multiple, precompletare, clipboard, scurtături și anulare/refacere reduc munca repetitivă. Existența lor este documentată; câștigul de timp nu este măsurat aici.
4. **Ajutor legat de muncă.** Ghidurile sunt accesibile din ecran, verificarea configurării trimite către persoane cu informații lipsă, iar panoul lunar permite trecerea către operații cu perioada aleasă.
5. **Diferențierea stărilor.** Planificarea separă nesalvat, salvat și publicat; cererile au aprobare distinctă; închiderea și redeschiderea lunii cer motiv. Aceste diferențe protejează procesul când sunt înțelese.
6. **Istoric și corectare explicită.** Dezactivarea păstrează istoricul; anularea unei operații AI are verificare de conflicte, iar restaurarea este distinctă de anularea unui pas.

## Experiența pe etape

| Etapă | Ce ajută | Unde crește efortul mental |
| --- | --- | --- |
| Prima utilizare | Manual cu ordine de lucru și configurare cu legături spre probleme | Administrator, cheie de recuperare, structură, categorii și reguli înainte de prima lună; nu s-a probat cu un începător. |
| Introducere zilnică | Grilă, selecție, inspecție, salvare și tastatură | Aceeași valoare numerică poate ascunde programe diferite; filtrarea poate schimba ce se vede. |
| Planificare → Pontaj | Previzualizare și rezultate distincte pentru blocări | Salvarea nu înseamnă publicare; sincronizarea inversă are alte condiții. |
| Absențe | Persoană, interval, aprobare și efecte înainte de confirmare | Anularea absenței nu reface automat programul anterior. |
| Final de lună | Verificare, rapoarte, backup și închidere explicită | Operatorul trebuie să coordoneze pașii și să țină minte ce a verificat după ultimele corecturi. |
| Corecturi ulterioare | Redeschidere cu motiv și istoric | Documentele deja exportate rămân vechi; refacerea lor este un pas separat. |

## Riscuri și recomandări

P1 = posibilă modificare asupra unui domeniu diferit de cel presupus; P2 = confuzie sau muncă suplimentară; P3 = îmbunătățire de învățare. Prioritățile sunt euristice, nu statistici de incidente.

| ID | Prioritate | Constatare și dovadă | Recomandare / criteriu de acceptare |
| --- | --- | --- | --- |
| UX100-01 | P1 | **Publicarea nu urmează filtrele persoanelor din grilă.** În `Planificare.tsx`, `randuri` ține cont de filtre, dar `previzualizeazaPublicare` selectează pozițiile active după secțiune, fără acele filtre. Previzualizarea afișează rândurile afectate, deci există o protecție, însă riscul de presupunere greșită rămâne. Constatare din cod, fără reproducere nouă cu două grupuri. | Înainte de publicare, explicați explicit domeniul: secțiune, lună, persoane și poziții, inclusiv cele ascunse de filtre. Alegerea între publicarea întregii secțiuni și a persoanelor filtrate cere decizie propusă. Acceptare: cu două secții și una filtrată, operatorul identifică fără ajutor cine va fi publicat. |
| UX100-02 | P1 | **Sinteza închiderii poate sugera un domeniu restrâns.** Dialogul folosește `randuri.length` pentru numărul de salariați; `randuri` reprezintă lista filtrată din Pontaj, în timp ce operația este prezentată drept închiderea lunii. Risc dedus din cod, fără probă nouă de închidere filtrată. | Afișați distinct efectul asupra lunii și numărul persoanelor vizibile; verificați domeniul real în backend înaintea implementării. Acceptare: cu un singur angajat filtrat, dialogul nu sugerează că se închide doar persoana respectivă. |
| UX100-03 | P2 | **Perioadele diferă între ecrane.** Manualul avertizează explicit să nu se presupună aceeași lună. Panoul lunar transportă perioada și a trecut UX30, dar navigarea obișnuită nu oferă aceeași garanție generală. | Context vizibil al perioadei în fiecare rezultat și tranziție relevantă; păstrarea sau schimbarea perioadei să fie explicită. O lună globală este doar o variantă de discutat. Acceptare: operatorul trece din Pontaj în Planificare și Rapoarte și identifică perioada fiecăruia fără să consulte manualul. |
| UX100-04 | P2 | **Modelul de sincronizare cere memorare.** Manual §8: salvarea unui program special în Pontaj poate actualiza planul; retragerea din Planificare nu șterge automat schița publicată. Salvarea și publicarea sunt operații distincte. | Explicații în punctul acțiunii: ce se schimbă în celălalt ecran și ce rămâne de verificat; rezultat cu acces la persoana și ziua afectate. Acceptare: după retragerea unei ture, operatorul poate spune corect dacă mai există în Pontaj. |
| UX100-05 | P2 | **Numărul orelor nu identifică programul.** Manual §7: Z7 și S7 pot afișa ambele 7; o corectură poate părea fără efect până se citește inspecția. | Opțiune de afișare ore + cod sau evidențierea codului schimbat în rezultatul salvării. Păstrați formatul numeric pentru cei care îl preferă. Acceptare: operatorul verifică o schimbare Z7 → S7 fără să creadă că salvarea a eșuat. |
| UX100-06 | P2 | **Verificările indică problema, dar nu întotdeauna duc la rezolvare.** `VerificaLuna.tsx` arată severitate și exemple, însă oferă numai Închide; configurarea are deja legături de corectare. | Legături către persoana, ziua sau regula relevantă, cu revenire la verificare și actualizarea rezultatului. Acceptare: un exemplu de rezultat necalculabil se investighează fără căutarea manuală a persoanei. |
| UX100-07 | P2 | **Panoul lunar este un ghid, fără dovada completării tuturor etapelor.** `PanouLunar.tsx` afișează contoare pentru unele probleme și îndemnuri pentru Pontaj/Rapoarte; nu certifică verificarea raportului sau backupul. | Distingeți verificările automate de confirmările operatorului și de pașii încă nefăcuți. Nicio bifă automată de „validat de contabilitate”. Acceptare: generarea unui raport nu este prezentată ca dovadă că a fost verificat sau că luna este gata. |
| UX100-08 | P2 | **Recuperarea are mecanisme cu efecte diferite.** Manualul separă anularea unui pas, retragerea cererii, anularea AI, redeschiderea și restaurarea. Anularea absenței nu reface programele vechi. | La fiecare acțiune, spuneți concret ce revine, ce nu revine și unde se continuă. Acceptare: anularea unei absențe avertizează despre program și oferă acces la celulele afectate; fără restaurare automată inventată. |
| UX100-09 | P2 | **Închiderea și documentele exportate pot fi interpretate prea larg.** „Închide luna (salarii)” poate sugera procesarea salariilor, deși manualul spune că nu le calculează și nu le plătește. PDF-ul exportat nu se actualizează după corecturi. | Explicați efectul operației în confirmare și oferiți un rezumat al pașilor după redeschidere: corectare, regenerare, reverificare. Acceptare: operatorul știe că trebuie refăcute documentele și că închiderea nu transmite/plătește salarii. |
| UX100-10 | P3 | **Prima utilizare cere mai multe concepte înaintea rezultatului util.** Este un risc de învățare derivat din manual, nu un abandon observat. Configurarea ghidată și ajutorul există deja. | Traseu de început pe o copie demonstrativă: persoană → program → o săptămână → raport; păstrați separat pregătirea datelor operaționale. Acceptare propusă pentru probă: patru din cinci începători finalizează fără intervenție, iar cheile și datele demo sunt gestionate corect. Pragul este o țintă, nu un rezultat. |

## Priorități propuse

1. **Domeniul operațiilor:** UX100-01 și 02. Înaintea codului, reproduceți cu două grupuri, filtre și perioade diferite; documentați comportamentul dorit într-o decizie propusă.
2. **Continuitatea muncii:** UX100-03, 04 și 05. Operatorul trebuie să știe pe cine, în ce lună și cu ce program a modificat.
3. **Rezolvarea problemelor și finalizarea lunii:** UX100-06–09. Conectați verificările de corecții și explicați efectele documentelor și anulărilor.
4. **Învățarea:** UX100-10 și probe cu utilizatori noi. Compactarea Planificării rămâne prioritatea vizuală din [auditul UI](analiza-ui-1.0.0.md); aici nu se dublează ca task separat.

## Probă recomandată cu operatori

Pe o bază fictivă, cu operatori noi și experimentați, observați: completarea primei săptămâni, schimbarea Z7 în S7, publicarea cu un grup filtrat, adăugarea/anularea unei absențe, identificarea unui rezultat necalculabil și corectarea după export. Cereți înaintea confirmării să explice ce persoane, perioadă și date vor fi afectate. Notați succesul fără ajutor, presupunerile greșite, ezitările, timpul și recuperarea. Nu deduceți ușurința utilizării doar din numărul clicurilor sau din trecerea testelor automate.

## Predare

Analiză documentată; fără cod, dependențe, versiune sau manual schimbate. Buildul frontend folosit a trecut în F16-T48 și nu s-a repetat deoarece sursele aplicației au rămas identice. UX30 trecut acum; nu s-au rulat teste Go. Pas următor: validarea domeniului publicării și închiderii, apoi taskuri de implementare alocate separat. Documentele necomise din F16-T48 au fost păstrate în worktree la crearea ramurii F16-T49; nu s-a făcut commit, push sau merge.
