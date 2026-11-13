# Meniuri și filtre — Pontix 1.0.0

## Urmărirea remedierilor

- [x] F16-T59, 1.0.9: lista Schimburilor înaintea administrării clasificărilor/precompletării.
- [x] F16-T60, 1.0.10: parametrii Rapoartelor grupați, fără modificarea orelor/documentelor.
- [x] F16-T61, 1.0.12: persoane afectate versus filtre ale previzualizării AI, afișate/total și aplicare/export complet explicite; excepțiile explică pozițiile identice.
- [x] F16-T63, 1.0.11: căutare nume/marcă în selectorul Angajat al evidenței Absențelor, fără diacritice, cu selecție păstrată.

[Rezultate secvențiale și limite](rezultate-restante-secventiale.md). Căutarea backend a Jurnalului și alte îmbunătățiri condiționate de volum rămân în afara acestor pași; nu sunt declarate rezolvate.

Lotul 6, F16-T56: [meniuri/dialoguri la densitate emulată și zoom, cu focus vizibil](rezultate-F16-T56.md). Descoperirea comenzilor și folosirea la DPI Windows real se verifică separat prin [F16-T57](proba-lizibilitate-operator.md); nu sunt declarate validate de probele automate.

- [x] Lotul 5, F16-T55, 1.0.6: navigare secundară unică în Setări; Mai multe din Pontaj grupat și cu derulare/tastatură; valori active vizibile și resetare completă locală în Pontaj/Angajați/Rapoarte/Schimburi/Categorii/Jurnal. Perioada și parametrii raportului se păstrează; Jurnalul păstrează luna explicit. Căutarea din Planificare ignoră diacriticele, iar sumarul are stare goală fără persoane ascunse. [Rezultate și limite](rezultate-F16-T55.md).

Lotul 4, 1.0.5: [luna comună și navigarea din verificări](rezultate-F16-T54.md). Evidența Absențelor primește un filtru lunar local, separat de Sumar/Gantt; resetarea lui păstrează anul. Simplificarea generală a Setărilor, resetarea și căutarea uniforme rămân în lotul 5.

- [x] P1 Angajați: selecția vizibilă/ascunsă și verificarea listei complete înainte de atribuirea categoriei; F16-T51, 1.0.1.
- [x] P1 Planificare: domeniul publicării declarat înainte de operație și în previzualizare; F16-T51, 1.0.1.
- [x] P1 Absențe: filtre locale explicite pentru evidență, Sumar și Gantt, cu rezumat și resetare; F16-T52, 1.0.3.
- [x] P1 Configurare pontaj: „Cui se aplică regula”, domeniu și efectul eliminării criteriilor; F16-T52, 1.0.3.
- [x] P2 Planificare: panouri retractabile, valori active vizibile, resetare locală și Mai multe grupat; F16-T53, 1.0.4. [Rezultate](rezultate-F16-T53.md).
- [ ] Restul recomandărilor P2/P3: căutarea backend a Jurnalului și controale pentru volume mari rămân deschise. Resetările noi sunt locale vederilor; nu există o resetare care să schimbe simultan toate ecranele.

Implementare și probe: [rezultate F16-T51](rezultate-F16-T51.md). Inventarul de mai jos descrie 1.0.0.

Lotul 2: [rezultate și limite F16-T52](rezultate-F16-T52.md). Resetările implementate sunt locale Absențelor; resetarea globală a filtrelor din toate ecranele rămâne deschisă.

Data: 2026-11-13. Autor: Codex. Task: F16-T50. Audit cerut de utilizator după analizele UI și UX. Toate recomandările sunt propuneri, fără implementare.

## Metodă

Inventar din componentele sursă pentru cele șapte destinații principale și cele opt destinații Setări (General este comun ambelor niveluri): 14 ecrane distincte. Incluse subvederile, editorul AI, nomenclatoarele și regulile condiționate. Câmpurile care modifică datele sunt diferențiate de filtrele de afișare. Nu s-a făcut audit exhaustiv al fiecărui meniu intern al bibliotecii pdfme sau al tuturor dialogurilor.

Suport vizual: capturile F16-T48 la 1024×640 și 1440×900, pe aceleași surse. Rulat acum `node verificari/interfata.mjs --nomenclatoare`: trecut, cod 0, date fictive, punte simulată. Artefacte locale: `build/bin/verificare-ui-2026-11-13T11-06-40-092Z/`. UX30 a trecut anterior în aceeași sesiune, F16-T49. Nu s-au modificat sursele aplicației. Constatările suplimentare din cod nu sunt prezentate ca scenarii reproduse automat.

Nu s-au măsurat timpi cu operatori, performanța listelor mari, folosirea cu cititor de ecran sau comportamentul în executabilul WebView2. Absența căutării într-o listă mică nu este automat un defect. Nu se propun biblioteci noi.

## Navigarea comună

**Există:** Angajați, Pontaj, Planificare, Concedii și absențe, Rapoarte, Asistent AI, Setări. Setările expun General, Zile libere legale, Schimburi, Categorii de program, Configurare pontaj, Definire rapoarte, Jurnal modificări și Conturi; Conturi este vizibil numai administratorului. Antetul oferă Activitățile lunii, Cum să faci și mărirea interfeței.

**Pro:** destinații stabile, pictograme cu text, `aria-current`, bară laterală pliabilă; separare între generarea rapoartelor și administrarea modelelor; accesul administrativ este condiționat de rol.

**Contra:** Setările dublează destinațiile în lateral și în filele de sus; General mai introduce un nivel de file. La 1024×640 bara laterală are derulare proprie și subsolul nu este complet vizibil. Breadcrumbul începe cu „Date de bază” inclusiv în fluxuri precum Pontaj sau Asistent, deci descrie imperfect ierarhia.

**Recomandare:** o singură navigare secundară pentru Setări și un traseu care reflectă poziția reală. Păstrați accesul la cont și preferințe pe ecrane mici. Alegerea formei navigării se documentează prin decizie propusă înainte de implementare.

## 1. Angajați

**Meniu și filtre:** Importă, Adaugă angajat, editare/dezactivare pe rând; atribuirea categoriei pentru selecție. Căutare nume/prenume/marcă, stare activ/inactiv/toți, secție, compartiment; filtre profesionale pentru grup, funcție, contract, poziție și gardă; filtru suplimentar deschis din verificarea configurării.

**Pro:** căutarea ignoră diacriticele; secția restrânge compartimentele și le resetează la schimbare; filtrele profesionale au etichete active eliminabile; verificările pot duce direct la lista persoanelor relevante.

**Contra:** resetarea filtrelor profesionale nu golește căutarea, secția, compartimentul sau filtrul de configurare. Mai grav, `selectati` este păstrat la schimbarea căutării, secției, compartimentului și filtrelor profesionale; acțiunea în lot folosește întreaga selecție. Schimbarea stării golește selecția, deci comportamentul diferă. Bara arată numărul total selectat, dar nu distinge persoanele ascunse. Dovadă: `App.tsx`, handlerii filtrelor și `AtribuieCategorieProgramLot(selectati, categorieLot)`.

**Recomandare P1:** rezumat „selectați total / vizibili / ascunși” și verificarea persoanelor înainte de atribuire; alegere explicită privind păstrarea selecției la filtrare. **P2:** „Resetează toate filtrele”, cu domeniul clar și contor de rezultate. Nu eliminați în tăcere selecția fără a stabili comportamentul dorit.

## 2. Pontaj

**Meniu și filtre:** an/lună și navigare lunară; Salvează schița și Închide luna; căutare, Filtre, Completare, Zile/Totaluri. Filtrele includ secție, compartiment, stare, categorie de program, profesionale și rânduri modificate/cu înlocuitori/cu avertismente. „Mai multe” reunește precompletări, exporturi, verificarea lunii, asistent, densitate și ajutor; există meniu la clic dreapta în grilă.

**Pro:** comenzile zilnice sunt separate de cele secundare; Zile/Totaluri este o schimbare de vedere clară; Filtre are număr de filtre active; Escape închide meniul și readuce focusul; căutarea ignoră diacriticele.

**Contra:** „Mai multe” amestecă operații asupra datelor, export, verificări și preferințe. Filtrele active pot fi în panou închis, iar contorul nu explică valorile. Programul ales pentru completare este parametru de scriere, nu filtru, dar apare în aceeași zonă generală de unelte.

**Recomandare P2:** grupuri vizuale în „Mai multe” (Completare, Verificare, Export, Afișare); sumar compact al filtrelor active în afara panoului și resetare completă. Explicați separat domeniul precompletării, exportului și închiderii lunii; nu presupuneți că toate urmează filtrarea grilei.

## 3. Planificare

**Meniu și filtre:** Grilă lunară, Planificat vs. Realizat, Sumar angajat, Raport acoperire, Listă detaliată. Stare angajați și filtre profesionale; an/lună, secție, compartiment, secțiune de programe, căutare; în listă există și stare poziții. „Mai multe”: raport gărzi, reguli, deschide în Pontaj, reîncarcă și densitate. Alegerea programului din bara de editare aplică programul selecției.

**Pro:** vederi potrivite unor întrebări diferite; angajatul inactiv și poziția anulată au stări distincte; salvarea/publicarea sunt separate; acces direct la Pontaj cu perioada.

**Contra:** prea multe niveluri înainte de grilă; „secție” organizațională și „secțiune” de programe pot fi confundate. Căutarea folosește doar litere mici, fără eliminarea diacriticelor, diferit de Pontaj. Publicarea ia pozițiile active din secțiune, nu doar persoanele filtrate (F16-T49). Sumarul poate reveni la primul angajat general când lista filtrată este goală (`angajatActivSumar`); acest fallback trebuie explicat sau eliminat. Alegerea programului aplică imediat în schița locală, pe când un selector de filtru doar restrânge afișajul. Densitatea extinsă are eticheta „L”, diferit de celelalte opțiuni.

**Recomandare P1:** declarați domeniul publicării chiar lângă comandă și în previzualizare. **P2:** panou unic pentru filtre, cu rezumat; căutare fără diacritice; nume precum „Tip de planificare” pentru separarea de secția organizațională; stare goală pentru sumar când filtrul nu produce persoane. Etichetați „Aplică programul selecției”, astfel încât efectul selectorului să fie evident. Uniformizați densitățile.

## 4. Concedii și absențe

**Meniu și filtre:** Toate secțiunile, Cronologie (Gantt), Zile înregistrate, Sumar pe angajat, Categorii, Tipuri de absență; în evidență, Pe zile/Pe cereri. Sus: an, angajat, categorie, aprobare, căutare. Evidența are stare activ/inactiv/toate; categoriile și tipurile au propriile stări. Gantt are scară anuală/lunară, compartiment și „doar cu suprapuneri”.

**Pro:** separă înregistrările de configurație; vederea pe cereri reduce fragmentarea unei cereri în zile; căutarea include persoana, marca, data, codul, înlocuitorul, numărul cererii și documentul. Filtrele principale goleșc selecția, iar lotul este calculat din rândurile vizibile.

**Contra P1:** bara de sus pare comună, dar nu controlează toate vederile. Lista folosește `vizibile`, sumarul folosește `persoane` și `zile`, iar Gantt primește direct `dateAbsente.zile` și are filtre proprii. Categoria, aprobarea și căutarea de sus nu se transmit Gantt-ului. Sumarul nu folosește setul `vizibile`. Operatorul poate interpreta drept comparabile rezultate cu domenii diferite. Constatare din cod, fără o nouă probă completă pe fiecare combinație.

**Recomandare P1:** stabiliți explicit filtrele comune și filtrele fiecărei vederi; mutați comenzile locale în vederea afectată sau aplicați un contract comun verificat. **P2:** păstrați anul ca context, mutați adăugarea tipului în fila de administrare, oferiți resetare pe vedere și explicați ce înseamnă „Stare” (înregistrare activă versus aprobare).

## 5. Rapoarte

**Meniu și filtre:** model, an/lună după sursa raportului, limbă, secție, compartiment, angajat și filtre profesionale; pagină nouă pe secție; Generare, Excel, apoi PDF/Tipărire și editorul copiei.

**Pro:** luna dispare pentru raportul anual; schimbarea parametrilor cere regenerare; persoana care nu mai corespunde filtrelor este eliminată din selecție, verificat în UX30. Filtrele sunt blocate când copia raportului este modificată sau ocupată.

**Contra:** aceeași zonă amestecă selectarea datelor, alegerea modelului și aspectul paginării. Resetarea profesională nu este resetarea tuturor parametrilor. Lista de persoane este un select simplu, potențial dificil la volum mare; nu s-a măsurat la sute de persoane.

**Recomandare P2:** grupuri Date și persoane / Model și limbă / Paginare; rezumat al domeniului raportului lângă Generare și în rezultat. La resetare, precizați dacă perioada și modelul se păstrează. **P3:** evaluați căutarea persoanelor și modelelor înainte de a introduce un control mai complex.

## 6. Asistent AI

**Meniu și filtre:** Conversație, Plan activ, Instrumente, Plan nou/verificare; Opțiuni motor; alegerea planului și luna de lucru. Editorul planului are criterii pentru persoane, căutare și Doar selectați; previzualizarea are căutare, stare, lună și paginare. Instrumentele includ șabloane și anularea ultimei operații.

**Pro:** conversația este separată de editor și de instrumente; lista persoanelor selectate poate fi verificată; filtrele de excepții ajută la loturi mari; schimbarea filtrului previzualizării revine la prima pagină.

**Contra:** „Plan activ” și „Plan nou/verificare” cer înțelegerea ciclului planului. Selecția persoanelor stabilește domeniul operației, dar filtrarea tabelului doar ascunde rânduri; utilizatorul poate confunda cele două. Exportul planului include toate rândurile, conform manualului, nu doar filtrul curent. „Doar excepții” include și poziții identice, care nu sunt erori.

**Recomandare P2:** denumiți separat „Persoane afectate” și „Filtrează previzualizarea”; afișați „X rânduri afișate din Y; aplicarea/exportul folosește domeniul complet”. Explicați conținutul excepțiilor. Introduceți un scurt traseu Interpretare → Verificare → Aplicare, folosind etapele deja existente.

## 7. Setări → General

**Meniu și filtre:** Normă și structură, Nomenclatoare, Copii de siguranță, Limbă, Export salarizare, Despre. Fila este memorată local. Configurarea ghidată poate trimite în Angajați cu un filtru explicit. În structură, alegerea secției pentru un compartiment este câmp de editare, nu filtru.

**Pro:** grupare tematică; revenire la fila folosită; verificările oferă scurtături pentru corectare. Nu este nevoie de filtre globale în General.

**Contra:** trei niveluri de navigare și un panou de verificări înainte de conținut; termenul „Nomenclatoare” cere cunoașterea domeniului; fila memorată poate surprinde la revenire.

**Recomandare P2:** simplificați navigarea secundară și păstrați titlul secțiunii curente clar. Rezumați problemele configurării, cu detalii la cerere. Nu adăugați filtre fără o listă care le justifică.

### General → Nomenclatoare și celelalte subsecțiuni

Editorul comun folosit pentru grupuri, funcții, contracte, prefixe și clasificări are Adaugă, Reîncarcă și Activ/Inactive/Toate pentru fiecare listă. **Pro:** comportament comun și istoric păstrat. **Contra:** multe bare de stare repetate și lipsă de căutare pentru nomenclatoare lungi. **Recomandare P3:** selectarea nomenclatorului de administrat, apoi o singură zonă de lucru; căutare locală numai acolo unde volumul o justifică.

Copii de siguranță, Limbă, Export salarizare și Despre au comenzi/parametri de configurare, nu un sistem comun de filtrare. Păstrați separarea; selecția unei copii la restaurare nu trebuie prezentată ca un filtru al datelor curente.

## 8. Setări → Zile libere legale

**Meniu și filtre:** anul cu Arată anul; Importă, completarea calendarului când este disponibilă și Adaugă; editare pe rând. Nu există filtru text sau tip al zilei.

**Pro:** listă simplă, anuală, fără supraîncărcare; completarea este condiționată de disponibilitate. **Contra:** anul inițial este fixat la 2026 în componentă; modificarea textului anului cere confirmare prin Arată anul. Titlul destinației este mai îngust decât conținutul, care include și zile libere introduse de utilizator.

**Recomandare P2:** an de lucru explicit și diferență vizibilă între anul introdus și cel încărcat. Evaluați denumirea „Calendar și zile libere”. **P3:** filtru Legală/Altă zi liberă numai dacă lista devine greu de inspectat; nu este necesară o bară avansată completă.

## 9. Setări → Schimburi

**Meniu și filtre:** trei editoare de clasificări preced lista; pentru schimburi: stare, categorie și regim. Selectarea categoriei de precompletare și butonul pentru programe inițiale sunt parametri ai unei operații de scriere, nu filtre.

**Pro:** distinge categoria de regim; arată categoriile inactive în opțiuni; starea implicită Active reduce zgomotul. **Contra:** lista efectivă începe după administrarea clasificărilor; două selectoare cu noțiunea de categorie au scopuri diferite; nu există căutare după cod/denumire sau resetare comună.

**Recomandare P2:** lista și filtrele primele; clasificările și precompletarea într-o zonă separată de administrare. Etichetați „Categorie afișată” versus „Set de programe de adăugat”. **P3:** căutare cod/denumire și număr de rezultate dacă sunt multe programe.

## 10. Setări → Categorii de program

**Meniu și filtre:** stare Active/Inactive/Toate; adăugare, editare și administrarea stării. În formular se aleg programele permise și programul implicit; acestea sunt date salvate.

**Pro:** filtru simplu și consecvent; formularul reunește permisiuni și implicit. **Contra:** o categorie poate fi confundată cu clasificarea programului din Schimburi; lipsa căutării devine relevantă numai pentru liste mari.

**Recomandare P2:** explicați „Categoria atribuită angajatului stabilește programele permise”; evitați prezentarea programului implicit ca filtru. **P3:** căutare locală dacă volumul o cere.

## 11. Setări → Configurare pontaj

**Meniu și filtre:** Reîncarcă și Salvează; atribuirea orelor, schimbarea orei, includerea zilelor libere în ZNL; reguli pe coloane și reguli condiționate. Acestea modifică configurația. Starea regulilor condiționate este filtru de listă; componenta `FiltreProfesionale` din interiorul unei reguli definește persoanele cărora li se aplică regula.

**Pro:** validare pe câmp și focus pe prima eroare; aceeași structură profesională este reutilizată. **Contra P1:** limbajul și butonul „Resetează” ale filtrelor profesionale sunt reutilizate pentru criterii de calcul. Golirea criteriilor înseamnă lărgirea domeniului regulii, nu doar afișarea mai multor rânduri. Reutilizarea tehnică ascunde o diferență semantică importantă.

**Recomandare P1:** prezentați aici „Cui se aplică regula”, nu „Filtre”; explicați explicit că fără criterii regula nu este restrânsă profesional și afișați domeniul înainte de salvare. Nu modificați reguli de calcul sau factori fără validarea contabilității. **P2:** grupuri clare pentru setările globale și regulile pe coloane; căutare după coloană numai dacă ajută lista reală.

## 12. Setări → Definire rapoarte

**Meniu și filtre:** stare a modelelor, adăugare, editare, duplicare și administrarea stării; editor cu limbă, sursă, format și orientare. Aceste selectoare configurează modelul, nu filtrează lista.

**Pro:** editarea este separată de generare; duplicarea permite variante independente; sursele disponibile sunt controlate. **Contra:** nu există căutare după model; opțiunile editorului sunt numeroase și nu trebuie confundate cu parametrii unei generări.

**Recomandare P2:** diferențiați vizual „Model reutilizabil” de „Raport pentru o perioadă”; rezumat al sursei și utilizării modelului în listă. **P3:** căutare după denumire/sursă când numărul de modele o justifică. Meniurile interne pdfme necesită audit vizual separat.

## 13. Setări → Jurnal modificări

**Meniu și filtre:** tip/tabel, angajat, lună, text; export CSV și paginare de 100. Filtrarea textului are temporizare 250 ms; schimbarea filtrului revine la prima pagină. Exportul folosește filtrul fără limita paginii.

**Pro:** filtre relevante pentru investigație, persoane sortate și identificate prin marcă, contor de rezultate și filtrare pe server. **Contra:** nu există resetare comună; nu există selector dedicat de autor sau interval de date, deși jurnalul răspunde și la „cine și când”; acestea sunt oportunități, nu defecte demonstrate. Exportul întregului rezultat poate fi confundat cu pagina curentă.

**Recomandare P2:** „Exportă toate rezultatele filtrate” și resetare completă. **P3:** filtru autor și interval numai după confirmarea nevoii; nu presupuneți că filtrul text acoperă deja aceste câmpuri fără verificarea backendului.

## 14. Setări → Conturi

**Meniu și filtre:** Active/Inactive/Toate, adăugare, schimbarea rolului pe rând, resetare și activare/dezactivare; acces administrativ.

**Pro:** domeniu restrâns și filtru simplu; numărul mic de conturi poate face inutilă căutarea. **Contra:** selectorul de rol din tabel modifică date, nu filtrează; seamănă vizual cu selectoarele de afișare. Nu există filtre de rol sau căutare.

**Recomandare P2:** zona de filtrare separată de editarea rolului, cu efectul schimbării explicit. **P3:** căutare/rol numai la volum justificat; nu complicați administrarea unei liste mici.

## Probleme comune și ordine propusă

| Prioritate | Acțiune propusă | Acceptare verificabilă |
| --- | --- | --- |
| P1 | Domeniul selecției din Angajați | Selectează A, filtrează la B: interfața spune dacă A mai este inclus; atribuirea nu poate surprinde operatorul asupra persoanelor vizate. |
| P1 | Domeniul filtrelor din Absențe | Pentru angajat/categorie/aprobare/căutare, fiecare vedere fie respectă filtrul, fie îl marchează clar ca neaplicabil; probe separate Listă, Cereri, Sumar, Gantt. |
| P1 | Criteriile regulilor condiționate | Golirea criteriilor explică lărgirea domeniului și este deosebită de resetarea unui filtru vizual. |
| P1 | Publicarea Planificării | Filtrează o persoană din două: previzualizarea declară dacă publicarea le include pe ambele; domeniul este documentat într-o decizie propusă. |
| P2 | Contract comun pentru filtre | Căutare cu/fără diacritice, etichete active, resetare explicită, rezultate și stare goală consecvente. Resetarea nu schimbă în tăcere perioada sau datele. |
| P2 | Separarea filtrelor de comenzile de scriere | Programul aplicat, categoria atribuită, criteriile regulilor și rolul contului sunt prezentate ca editări, nu ca filtre. |
| P2 | Simplificarea navigării Setări și a meniurilor „Mai multe” | O singură navigare secundară; grupuri lizibile; comenzile accesibile la 1024×640 și prin tastatură, Escape și focus verificate. |
| P3 | Căutare în liste mari și preferințe salvate | Se introduc numai după probă cu volume reprezentative; preferințele memorate sunt vizibile și pot fi resetate. |

Componenta profesională oferă deja etichete eliminabile și stare fără rezultate, dar butonul ei de resetare privește numai cele cinci dimensiuni profesionale. Nu trebuie prezentat ca resetare globală. Refolosirea acestei componente este utilă tehnic; sensul controlului trebuie adaptat când criteriile modifică reguli sau selecții, nu doar vizibilitatea.

## Predare

Audit încheiat, fără modificări ale aplicației sau dependențelor; fără versiune/manual nou. Verificarea nomenclatoarelor a trecut; nu s-au rulat teste Go și nu s-au reprodus automat toate riscurile identificate din cod. Pas următor: probe cu două persoane/grupuri și filtre contradictorii pentru cele patru priorități P1, apoi taskuri de implementare separate și decizii propuse unde se alege comportamentul. Documentele necomise ale analizelor UI/UX au fost păstrate la schimbarea ramurii; fără commit, push sau merge.
