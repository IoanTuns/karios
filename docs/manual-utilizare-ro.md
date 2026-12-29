# Pontix — Manual de utilizare

Ediția {{EDITIE}} · Aplicația {{VERSIUNE}} · Build: {{DATA_BUILD}} · Commit: {{COMMIT}}.

Pentru operatorii de pontaj și administratorii aplicației. Exemplele sunt fictive. Manualul descrie această versiune; denumirile și pașii pot diferi în versiuni mai vechi.

Versiunile HTML și PDF includ aceleași articole folosite de ajutorul din aplicație. Butonul «Cum să faci» din antet deschide ghidurile secțiunii; căutarea găsește articole din toate secțiunile. În AI, întrebările de utilizare primesc pași și surse fără motorul local pornit.

## 1. Început rapid: ordinea lucrului

Pentru o lună nouă, urmează această ordine:

1. Verifică anul, luna, lista angajaților și categoriile de program.
2. Verifică zilele libere în calendarul anului.
3. Înregistrează concediile și absențele cunoscute.
4. Completează programul obișnuit în Pontaj, apoi salvează schița.
5. Stabilește turele speciale în Planificare și verifică publicarea lor în Pontaj.
6. Compară programul planificat cu pontajul și rezolvă diferențele.
7. Generează și verifică rapoartele, apoi exportă documentele necesare.
8. Creează un backup și închide luna când datele sunt verificate.

**Înaintea oricărei completări în lot, verifică persoanele și perioada.** Un filtru poate ascunde persoane; un număr de ore afișat nu identifică întotdeauna programul din spatele lui.

## 2. Pornire, autentificare și recuperare

### Prima pornire

1. Deschide `pontix.exe` dintr-un folder în care ai drept de scriere.
2. Dacă aplicația nu are conturi, creează primul administrator.
3. Completează numele de utilizator, parola și cele trei întrebări diferite de recuperare, cu răspunsurile lor.
4. Parola trebuie să aibă cel puțin 8 caractere, o literă și o cifră. Repetă parola în câmpul de confirmare.
5. După autentificare, notează cheia de recuperare afișată și retasteaz-o pentru confirmare. Lipirea cheii este dezactivată în această etapă.

Cheia de recuperare are 25 de caractere, în cinci grupuri de câte cinci. La confirmare și deblocare, cratimele se adaugă automat, iar literele devin majuscule: tastează caracterele cheii. Păstreaz-o într-un loc sigur, separat de calculator. Nu este parola contului. Până la confirmarea cheii, administratorul vede ecranul de confirmare, iar ceilalți utilizatori sunt îndrumați să apeleze la administrator.

### Pornirea obișnuită

Aplicația poate redeschide datele folosind protecția contului Windows și poate relua sesiunea locală, conform stării salvate. De aceea nu se cere întotdeauna parola la fiecare pornire. Din **Contul meu** poți schimba parola și întrebările de recuperare sau poți ieși din cont.

### Alt calculator sau alt utilizator Windows

La mesajul **Deblochează datele**, folosește numele și parola unui cont valid ori cheia de recuperare. După deblocare, aplicația pregătește accesul pentru utilizatorul Windows curent. Dacă ai schimbat calculatorul după o actualizare majoră a protecției datelor, autentifică mai întâi conturile pe calculatorul obișnuit.

Dacă ai uitat parola, folosește recuperarea prin întrebările contului. Administratorul poate administra conturile și poate genera o cheie de recuperare nouă; după înlocuire, cheia veche nu mai funcționează. Pierderea tuturor căilor de acces poate face datele nerecuperabile.

## 3. Orientarea în aplicație

Meniul principal conține **Angajați**, **Pontaj**, **Planificare**, **Concedii și absențe**, **Rapoarte**, **Tipizate lunare**, **Asistent AI** și **Setări**.

În **Tipizate lunare** poți genera într-un singur PDF combinat A4 fișele lunare repetitive (de ex. monitorizare temperatură, dezinfecție, lămpi UV), cu posibilitatea de a alege numărul de copii pentru fiecare fișă și de a marca zilele de weekend și sărbătorile legale. Șabloanele și fișele se administrează separat din **Setări → Definire tipizate**, inclusiv prin import/export JSON.

În **Setări → Definire rapoarte** și **Setări → Definire tipizate**, deschide modelul utilizat și completează zonele **Stânga**, **Centru** și **Dreapta** din antet și subsol. În **Cod formular / ediție**, introdu identificatorul complet al documentului aprobat. Poți verifica un tipizat din editor prin **Previzualizează șablonul** înainte de salvare.

La rapoarte, codul apare atât în lista din **Definire rapoarte**, cât și lângă numele fiecărui model din selectorul **Rapoarte**. În secțiunea **Subsol** a modelului, alege **Poziția codului în subsol** și previzualizează din nou raportul. Poziția implicită este **Dreapta**.

În **Tipizate lunare**, apasă **Verifică lotul și previzualizează**. Deschide lista din dialog pentru a vedea toate fișele și copiile, inclusiv selecțiile ascunse de filtre. Verifică perioada, paginile și avertizarea pentru codurile lipsă. **Salvează PDF** și **Deschide pentru tipărire** folosesc documentul afișat. Dacă numărul paginilor diferă de numărul de copii, închide previzualizarea și verifică spațiul ocupat pe pagină înainte de a genera din nou.

În Setări găsești și zilele libere, schimburile, categoriile de program, configurarea pontajului, definițiile rapoartelor, definirea tipizatelor, jurnalul modificărilor și, pentru administrator, conturile. În unele ecrane denumirile sunt grupate în file sau subsecțiuni.

Destinațiile Setărilor apar o singură dată în navigarea secundară de sub titlu, pe mai multe rânduri când este necesar. Bara laterală păstrează intrarea **Setări**. Destinațiile pentru administratori rămân condiționate de rol.

În Angajați, Pontaj, Rapoarte, Schimburi, Categorii de program și Jurnal, filtrele active au un rezumat cu numărul rezultatelor și **Resetează filtrele de afișare**. În Angajați și Pontaj, resetarea include și filtrele profesionale și revine la persoane active. Păstrează selecția explicită de atribuire din Angajați și editările nesalvate din Pontaj. În Rapoarte, elimină restricțiile asupra persoanelor și cere regenerare; păstrează perioada, modelul, limba și paginarea. În Jurnal, golește tabelul, persoana și textul, păstrând luna. Resetările privesc numai vederea curentă și nu salvează date.

În Planificare, căutarea persoanelor ignoră majusculele și diacriticele în grilă, listă și comparație. Dacă filtrele nu găsesc persoane, **Sumar angajat** afișează lipsa rezultatelor. În Pontaj, **Mai multe** grupează Completare, Verificare și ajutor, Export și Afișare; meniul poate derula, iar **Escape** îl închide și readuce focusul pe buton. Deschiderea lui închide panoul de filtre/completare pentru a evita suprapunerea.

- **Anul și luna** stabilesc luna de lucru comună în sesiune pentru Pontaj, Planificare și Rapoarte. Navigarea între acestea păstrează perioada afișată în antet. Raportul anual indică separat anul; filtrele persoanelor rămân locale. Verifică perioada înaintea fiecărei operații.
- **Căutarea și filtrele** restrâng persoanele afișate. Dacă lipsește un angajat, golește mai întâi căutarea și filtrele.
- **Tema** poate urma inițial Windows. După ce alegi manual tema luminoasă sau întunecată, alegerea este păstrată.
- **Zoomul grilei** schimbă densitatea afișării, fără să schimbe datele.
- **Zoomul interfeței** din antet mărește textele, comenzile și dialogurile: butoanele −/+, Ctrl+−/Ctrl++ și Ctrl+0 pentru 100%. Este separat de scalarea Windows. La mărire pot rămâne mai puține rânduri vizibile; folosește derularea, o densitate potrivită și plierea barei laterale. Meniurile și corpul dialogurilor pot derula pentru acces la comenzile de la sfârșit. **Tab/Shift+Tab** mută focusul; conturul arată comanda curentă, iar **Escape** închide meniul sau dialogul când nu este o operație în curs.
- **Salvează** confirmă modificările formularului sau ale schiței. Schimbarea unui câmp nu înseamnă întotdeauna salvare.
- **Anulează pasul / Refă pasul** privesc modificările din sesiunea ecranului. Nu înlocuiesc restaurarea unui backup sau anularea unei operații AI salvate.

La avertizarea despre modificări nesalvate, salvează sau confirmă abandonarea lor. Revenirea ulterioară nu recuperează automat ce ai abandonat.

## 4. Angajați: adăugare, modificare și import

La derularea orizontală a listei **Angajați**, coloanele pentru selecție, nume și marcă rămân alăturate în stânga.

### Adaugă un angajat

1. Deschide **Angajați** și apasă butonul pentru adăugare.
2. Introdu numele, prenumele și marca. Folosește o marcă unică.
3. În **Contract, norma și program**, alege tipul și completează **Început contract**. Completează **Sfârșit contract** numai pentru durată determinată. Pentru normă parțială completează orele zilnice; pentru normă întreagă verifică norma globală din Setări.
4. Alege secția, compartimentul și categoria de program corespunzătoare.
5. Completează celelalte informații necesare, inclusiv dreptul anual de concediu dacă este cunoscut.
6. Salvează și verifică în listă persoana și marca.

Prima și ultima zi sunt incluse. Pentru un contract început pe 15, soldul orelor pornește de la zero în luna respectivă, iar norma se calculează începând cu 15, după calendarul de lucru. O inițializare explicită dintr-o lună ulterioară se aplică în luna aleasă. Nu introduce soldul de preluare în prima lună de contract.

În **Pontaj** și **Planificare**, zilele din afara intervalului sunt hașurate. Rapoartele includ persoanele al căror contract intersectează perioada raportată. Verifică datele înainte de a scurta un contract. Datele din afara intervalului rămân salvate, dar nu apar în grila lunii. Persoanele existente fără date de contract își păstrează istoricul. Completează intervalul la editarea fișei.

**Dezactivarea** păstrează istoricul. Un angajat inactiv poate apărea în perioade pentru care are deja înregistrări. Pentru o informație greșită folosește editarea; nu crea o a doua persoană cu altă marcă pentru același angajat.

### Import din Excel sau CSV

1. Deschide **Importă din Excel / CSV** și descarcă șablonul din aplicație.
2. Completează șablonul, păstrând antetele așteptate. Pentru o marcă nouă, completează `Inceput_Contract` (de exemplu `2026-10-15`). Lasă `Sfarsit_Contract` gol pentru durată nedeterminată. La actualizare, dacă ambele câmpuri sunt goale, intervalul existent se păstrează. Nu folosi automat un fișier cu alte coloane.
3. Selectează fișierul și așteaptă analiza.
4. Verifică erorile pe rânduri, numărul de persoane noi și actualizările propuse.
5. Verifică opțiunea de actualizare a înregistrărilor existente înainte de confirmare.
6. Execută importul și verifică rezultatul în listă.

Datele demonstrative sunt pentru testare. Încarcă-le doar într-o copie separată destinată probelor, nu în evidența operațională.

## 5. Pregătirea programelor și calendarului

În **Setări → Schimburi**, verifică programul după cod, interval, durată, regim și starea activă. Denumirile și intervalele sunt configurabile; tabelul următor reprezintă setul inițial, nu înlocuiește configurația propriei baze.

### Secții, compartimente și categorii

În **Setări**, pregătește secțiile și compartimentele. Atribuie angajatului categoria de program potrivită. Categoria stabilește programele permise și, dacă este definit, programul implicit folosit la completare. O categorie nu este o regulă salarială.

Pentru schimbarea categoriei mai multor angajați, folosește selecția și atribuirea în lot din lista angajaților, verificând persoanele bifate înainte de aplicare.

Bara selecției arată totalul persoanelor selectate, câte sunt vizibile și câte sunt ascunse de filtre. **Verifică persoanele și categoria** deschide lista completă, cu marca și marcajul celor ascunși. Atribuirea are loc numai după **Confirmă atribuirea categoriei**, pentru toate persoanele din listă. Anularea și eșecul atribuirii păstrează selecția pentru verificare și reluare.

### Schimburi

| Cod | Interval inițial | Durată nominală |
| --- | --- | --- |
| Z7 | 07:00–14:00 | 7 ore |
| S7 | 15:00–22:00 | 7 ore |
| N9 | 22:00–07:00 a doua zi | 9 ore |
| IN9 | 22:00–07:00 a doua zi, intrare specială în zi liberă | 9 ore |
| Z12 | 07:00–19:00 | 12 ore |
| N12 | 19:00–07:00 a doua zi | 12 ore |
| G24 | 07:00–07:00 a doua zi | 24 ore |

IN9 se introduce în ziua în care începe tura: de exemplu, vineri seara pentru intrarea în sâmbătă. Regimul zilei libere nu se deduce doar din numărul de ore.

Un program dezactivat rămâne în istoric. Nu redenumi și nu modifica intervalele unui program folosit fără să verifici efectul asupra datelor și rapoartelor. Un program cu pauză nerepartizată poate rămâne necalculabil.

### Zile libere

Deschide **Setări → Zile libere legale**, alege anul și verifică lista. Poți adăuga, modifica sau importa datele folosind șablonul oferit. Verifică și anul următor pentru turele care trec peste 31 decembrie. Butonul de completare pentru 2026 completează lista aferentă acelui an; nu presupune existența listelor pentru orice an.

## 6. Concedii și absențe: înregistrarea corectă

În **Absențe → Zile înregistrate**, câmpul **Caută angajat după nume sau marcă** filtrează atât opțiunile selectorului, cât și evidența **Pe zile / Pe cereri**, inclusiv fără diacritice și cu termeni în altă ordine. Dacă nu există rezultate exacte, pot apărea nume apropiate cu o literă lipsă sau greșită, marcate distinct; verifică numele și marca. Mărcile nu sunt aproximate. Nu se selectează automat o persoană. Căutarea se intersectează cu persoana deja aleasă și celelalte filtre; selecția rândurilor se golește la schimbarea ei. **Golește căutarea** sau **Escape** păstrează celelalte filtre. Resetarea evidenței golește toate criteriile locale. Căutarea separată a înregistrărilor se aplică împreună cu cea a angajatului; Sumarul și Gantt-ul rămân independente.

Anul ales este comun secțiunilor, iar filtrele sunt locale:

- **Zile înregistrate → Pe zile / Pe cereri:** persoană, categorie, aprobare, căutare și stare a înregistrării. Rezumatul arată domeniul și numărul zilelor afișate. **Resetează filtrele evidenței** golește persoana, categoria, aprobarea și căutarea și revine la înregistrări Active; anul și celelalte secțiuni rămân neschimbate.
- **Sumar pe angajat:** selectorul propriu restrânge persoanele afișate. Categoria, aprobarea, căutarea și starea din evidență nu restrâng soldurile anuale. **Arată toate persoanele în sumar** elimină numai selecția acestui sumar.
- **Cronologie (Gantt):** compartimentul și opțiunea pentru suprapuneri restrâng rândurile grilei. Intervalele și alertele sintetice privesc anul întreg; scara anuală/lunară schimbă afișarea. **Resetează filtrele Gantt** golește compartimentul și suprapunerile, păstrând scara.
- **Categorii / Tipuri de absență:** filtrele de stare privesc numai nomenclatorul respectiv.

În **Toate secțiunile**, fiecare grup de filtre stă lângă conținutul pe care îl controlează. Schimbarea unui filtru al evidenței golește selecția zilelor, fără să modifice datele. Deschiderea din Pontaj afișează evidența persoanei respective.

1. Deschide **Concedii și absențe** și alege anul.
2. Apasă **Înregistrează zile** și selectează angajatul, tipul și intervalul.
3. Verifică datele bifate. Weekendurile și sărbătorile pot fi selectate; folosește explicit selecția luni–vineri fără sărbători numai dacă se potrivește cererii și programului persoanei.
4. Completează numărul de înregistrare, aprobarea și înlocuitorul, după caz. Cererile deschise din AI cer număr de înregistrare înainte de salvare.
5. Poți atașa cererea semnată în PDF, PNG sau JPG, de cel mult 10 MB.
6. Verifică numărul zilelor și salvează. Recitește înregistrările și starea aprobării.

**În așteptare**, **Aprobată** și **Respinsă** au semnificații diferite. Salvarea unei cereri nu înseamnă automat aprobarea ei. Un răspuns conversațional al AI-ului nu înregistrează concediul.

Dacă în aceeași zi există deja program sau o absență incompatibilă, aplicația poate refuza salvarea. Verifică pontajul, tura începută în ziua precedentă și înregistrarea existentă, apoi corectează explicit datele. Nu completa ore peste o celulă de absență protejată.

### Modifică sau retrage o cerere

Folosește **Editează** pentru o zi sau selecția zilelor cererii și **Completează cererea / aprobarea** pentru metadate comune. **Selectează cererea** ajută la bifarea zilelor care aparțin aceluiași document sau număr de înregistrare. Verifică persoana și datele înainte de **Anulează ziua** ori **Anulează zilele selectate**.

Documentul atașat poate fi previzualizat sau descărcat. Sumarul anual prezintă înregistrările și dreptul contractual curent; diferența afișată nu rezolvă automat reportările sau indemnizațiile.

## 7. Pontaj: completează și salvează luna

După o anulare reușită în Absențe, retragerea unei poziții din Planificare sau anularea unei operații AI, folosește **Verifică în Pontaj: persoană · dată**. Se deschide luna potrivită, persoana este filtrată explicit și ziua este selectată. Pentru loturi mari, legăturile au pagini. Deschiderea nu restaurează programe sau documente; verifică și corectează, salvează și regenerează documentele. Navigarea respectă confirmarea editărilor nesalvate.

În **Setări → Schimburi**, lista, filtrele și adăugarea unui schimb apar înaintea zonei **Administrare: clasificări și programe inițiale**. Deschide această zonă pentru categorii, tipuri, regimuri și precompletare; comenzile ei modifică definițiile, separat de filtrele listei.

### Completează un program

1. Deschide **Pontaj** și alege anul și luna.
2. Golește filtrele dacă vrei să lucrezi pe întreaga echipă sau restrânge explicit persoanele dorite.
3. Selectează celula ori dreptunghiul de zile și persoane.
4. Deschide **Completare**, alege programul și apasă **Aplică programul**.
5. Verifică în inspecția de deasupra grilei codul, intervalul, data și persoana.
6. Apasă **Salvează schița** și verifică mesajul de succes.

**Z7 și S7 au ambele 7 ore.** Grila poate afișa „7” în ambele cazuri. Codul din inspecția celulei arată dacă este program de zi sau de seară. O schimbare Z7 → S7 poate fi corect salvată chiar dacă numărul din celulă nu se schimbă.

Opțional, în **Mai multe → Afișare → Afișarea celulelor**, alege **Ore și cod program**: orele rămân în câmp, iar codul înregistrării apare dedesubt. Preferința se păstrează local; **Ore** revine la grila numerică implicită. Programele multiple își afișează codurile, iar orele manuale nu primesc cod inventat. Absențele și zilele libere goale își păstrează afișarea. În acest mod, celulele sunt mai late și mai înalte pentru citire.

Codul indică înregistrarea din acea zi. La turele peste miezul nopții, orele calculate pot proveni și din alte zile: verifică sursele și inspecția celulei. Această opțiune privește numai grila Pontaj; rapoartele și exporturile păstrează numărul de ore, fără preluarea etichetei vizuale.

### Completează ore manuale

Alege selecția, deschide Completare și introdu orele manuale pe zi. Sunt acceptate valori până la 48 de ore, cu precizie de un minut, folosind punct sau virgulă ca separator zecimal. Apasă **Aplică orele manuale**, verifică și salvează. Orele manuale nu identifică un program și nu permit aceleași verificări de interval ca un schimb cu oră de început.

F2 sau dublu clic deschide completarea manuală. Câmpul manual gol ori Delete golește înregistrarea din selecție. Verifică selecția înainte de această acțiune.

### Completează în lot

**Precompletează L–V** completează celulele eligibile conform programului ales. **După categorii** folosește categoriile atribuite persoanelor și arată o previzualizare. Verifică persoanele, intervalul și motivele zilelor omise. Aplicarea intră în schiță; apasă apoi **Salvează schița**.

Celulele cu absențe sunt protejate. Copierea și lipirea din clipboard sau Excel (Ctrl+C / Ctrl+V) acceptă atât ore zecimale, cât și coduri de schimb cunoscute (ex: G24, 12, 8). Clic dreapta pe o celulă deschide un meniu contextual rapid cu schimburi frecvente, ștergere, copiere/lipire și salt la concedii. În antetul grilei, rândul de acoperire (mini-hartă heatmap) arată personalul prezent pe fiecare zi. Butonul **Asistent AI** din bara de unelte deschide un panou lateral retractabil (drawer) pentru interogări și planificări directe pe grilă.

### Scurtături de lucru

| Acțiune | Tastatură / interacțiune |
| --- | --- |
| Deplasare | Săgeți, Enter, Tab |
| Selectarea unui dreptunghi | Shift + săgeți, Shift + clic sau tragere cu mouse-ul |
| Copiere / Lipire selecție | Ctrl+C / Ctrl+V |
| Meniu contextual rapid | Clic dreapta pe celulă sau pe selecție |
| Anularea/refacerea unui pas nesalvat | Ctrl+Z / Ctrl+Y |
| Copiere/lipire de ore | Ctrl+C / Ctrl+V |
| Completare manuală | F2 sau dublu clic |

## 8. Planificare: ture, publicare și comparație

Planificarea păstrează programul intenționat. Pontajul păstrează schița de lucru folosită la ore și rapoarte. Nu considera automat cele două ecrane identice.

### Planifică o tură specială

1. Deschide **Planificare** și verifică anul, luna și filtrele.
2. În grila lunară, alege programul special, de exemplu S7, și celulele vizate.
3. Verifică persoanele, datele și programele. Folosește anularea/refacerea pașilor dacă este necesar.
4. Salvează planificarea prin comenzile ecranului și verifică starea pozițiilor.
5. Deschide **Previzualizează și publică** pentru a transfera planul în schița de pontaj.
6. Verifică valorile dinainte/după și celulele excluse. Dacă dorești înlocuirea unor valori existente, alege explicit această opțiune.
7. Confirmă publicarea și verifică aceeași persoană și aceeași zi în Pontaj.

În vederea **Grilă lunară**, perioada, **Salvează planul** și **Previzualizează și publică** rămân deasupra grilei. **Filtre** deschide starea persoanelor, structura profesională, secția și compartimentul; valorile active sunt rezumate în afara panoului. **Resetează filtrele de afișare** păstrează anul, luna și secțiunea de programe folosită la publicare.

Selectează persoanele și zilele, apoi deschide **Editare selecție** pentru programe, concedii, adăugarea altui program pe zi și anulare/refacere. Rezumatul persoanelor și perioadei apare și în panou. **Escape** închide panoul și revine pe butonul său; clicul în afara barei îl închide. Shift+Săgeată extinde selecția fără pierderea celulei de început.

**Mai multe** grupează rapoartele, verificările, navigarea/reîncărcarea și afișarea. Densitățile **Compact / Normal / Aerisit** schimbă dimensiunile grilei. Grila lunară derulează în interiorul ferestrei, cu antetul și numele fixe; celelalte vederi își păstrează derularea paginii. Pe ferestre mici, antetul este redus pentru a lăsa loc datelor.

**Filtrele de persoane și selecția din grilă nu restrâng publicarea.** Sunt verificate toate pozițiile active din secțiunea de programe și luna alese. Previzualizarea arată perioada, secțiunea, numărul pozițiilor și persoanelor, inclusiv câte persoane sunt ascunse de filtre. Citește rezultatul fiecărei poziții înainte de confirmare.

O tură nu poate suprascrie o absență sau o înregistrare incompatibilă. Programele trebuie permise de categoria angajatului. Dacă datele s-au schimbat după previzualizare, reia verificarea.

### Interpretează stările

- **Nepublicată:** poziția este în plan, fără o publicare curentă corespunzătoare.
- **Publicată:** versiunea publicată corespunde schiței verificate.
- **Modificată:** planul ori schița nu mai corespund ultimei publicări.
- **Anulată:** poziția a fost dezactivată, cu istoric păstrat.

În comparația planificat–realizat, verifică separat turele identice, cele schimbate, înregistrările neplanificate, turele neefectuate și absențele. Folosește vederile de acoperire, echitate sau regulile disponibile ca sprijin pentru verificare, nu ca aprobare automată a planului.

### Sincronizare la salvarea din Pontaj

Un program special introdus manual în Pontaj, de exemplu S7, actualizează și Planificarea când apeși **Salvează schița**. Sincronizarea are loc la salvare, nu în timpul tastării. S7 apare în secțiunea **După-amiază**. Revenirea la un program normal sau gol retrage numai poziția care corespunde programului anterior.

Pentru un program special salvat într-o versiune mai veche, selectează celula și apasă **Actualizează planificarea** în bara de detalii. Salvează întâi celelalte modificări din grilă. Repetarea nu creează dubluri și nu schimbă orele.

O planificare divergentă, modificată separat, nu este suprascrisă. Absențele, suprapunerile, categoriile, lunile închise și reviziile sunt verificate; la eroare întregul lot este anulat. Retragerea unei poziții direct din Planificare nu șterge automat schița publicată anterior.

## 9. Ore, totaluri și ture peste miezul nopții

În **Setări → Configurare pontaj**, configurația stabilește repartizarea orelor și sursele coloanelor. Modificarea se poate reflecta în perioadele recalculate și în rapoartele generate ulterior. Salvează configurația numai după verificarea regulilor folosite de organizație.

Într-o regulă condiționată, **Cui se aplică regula** conține criterii salvate ale regulii, nu filtre de afișare. Eliminarea unui criteriu poate lărgi domeniul; **Elimină toate restricțiile profesionale** lasă regula fără restricții profesionale, păstrând celelalte condiții ale ei. Numărul persoanelor corespunzătoare privește lista curentă și nu este rezultat de calcul sau validare salarială. Schimbarea devine efectivă numai după **Salvează** configurația. Filtrul Active/Inactive/Toate de deasupra regulilor controlează doar regulile afișate.

| Afișaj | Cum se citește |
| --- | --- |
| T / Ore lucrate | Totalul orelor conform configurației |
| ZNL | Ore atribuite intervalelor de weekend sau zile libere conform calendarului și regulilor |
| Ore norm | Categoria configurată de ore; nu este automat norma contractuală lunară |
| 0 | Regulă definită, fără valoare relevantă în datele analizate |
| — | Rezultat nedefinit sau necalculabil; verifică regula și programul |

Pentru o tură 22:00–07:00, configurația poate afișa toate cele 9 ore în ziua începerii sau le poate împărți 2 ore și 7 ore pe zile calendaristice. Orele dintr-o celulă pot proveni din tura începută în ziua precedentă; modifică înregistrarea de la data începerii turei.

Duratele sunt nominale. Pentru nopțile cu schimbarea orei, vezi opțiunea de mai jos. Pauzele nu se poziționează automat. O coloană numită „Ore gardă 200%” nu aplică automat un factor de plată. Procentele, indemnizațiile și interpretările salariale trebuie să provină din configurația validată de contabilitate.

## 10. Rapoarte, Excel și tipărire

În definirea raportului, la antet, apasă „Alege imaginea” pentru poziția dorită. Selectează un fișier JPEG sau PNG de cel mult 2 MiB și verifică previzualizarea PDF. Dacă anulezi selecția sau imaginea este respinsă, sigla anterioară se păstrează.

Dacă pagina este mai lată decât zona de previzualizare, folosește bara de jos pentru a vedea partea dreaptă a raportului. Bara apare și în modul ecran complet când pagina nu încape.

În **Rapoarte**, parametrii sunt grupați în **Model și limbă**, **Date și persoane** și **Paginare**. Alege modelul înaintea parametrilor dependenți de el; anul/luna și filtrele persoanelor rămân în grupul de date. Gruparea nu schimbă orele sau formatul documentului generat.

Pentru o lună închisă, **Pontaj detaliat** preia valorile efective din grila Pontaj. Consultă **Grafic gărzi** pentru gărzile care figurează doar în Planificare.

### Generează un PDF

1. Salvează mai întâi datele ecranului în care ai lucrat.
2. Deschide **Rapoarte** și alege modelul, perioada și limba documentului.
3. În **Filtre profesionale**, bifează una sau mai multe valori în fiecare categorie. Raportul include persoanele care au una dintre valorile bifate în fiecare categorie activă. O categorie fără bife include toate valorile. Alege angajatul dacă raportul îl cere.
4. Apasă **Generează și previzualizează**.
5. Verifică antetul, perioada, persoanele, paginile și totalurile. Apasă **Previzualizare pe tot ecranul** pentru a folosi toată fereastra. Revino cu butonul de închidere.
6. Alege **Salvează PDF** pentru fișier sau **Deschide pentru tipărire** pentru aplicația de PDF din Windows. După salvare, butonul **Deschide fișierul** din confirmare deschide documentul de la locația indicată.

Tipărirea se confirmă în aplicația PDF, alegând imprimanta și paginile. Schimbarea filtrelor impune o nouă generare. Un PDF deja exportat nu se actualizează când modifici ulterior datele.

Din **Pontaj → Mai multe → Exportă registrul lunii în Excel** generezi registrul Excel al perioadei. Dialogul afișează luna și numărul mărcilor incluse. Filtrele grilei afectează doar afișarea. Dacă ai editări nesalvate, apasă **Salvează și exportă**. Aplicația deschide dialogul de salvare Excel după salvarea reușită a schiței. **Anulează** în primul dialog păstrează editările în grilă. Dacă anulezi alegerea fișierului după salvarea schiței, schița rămâne salvată. Verifică fișierul exportat înainte de utilizare. Exportul de documente nu înlocuiește backupul bazei și nu dovedește închiderea lunii.

Pontajul lunar și detaliat și registrul Excel includ implicit și mărcile inactive. Pentru o omitere explicită, deschide **Mărci excluse manual** și bifează mărcile de scos. În **Rapoarte**, alegerea se aplică atât PDF-ului, cât și Excelului exportat din previzualizare. În **Pontaj**, alegerea din dialog se aplică celor două foi din registrul Excel curent.

### Personalizează un model

În **Setări → Definire rapoarte**, duplică un model când vrei o variantă independentă. Configurează antetul, coloanele, subsolul, pagina și textele în limbile necesare. Poți folosi imaginile acceptate de editor. Salvează, apoi generează din nou pentru a verifica paginarea. Folosește doar câmpurile de înlocuire afișate în editor.

- În **Afișarea tabelului**, alege **Afișează 0** sau **Lasă celula goală** pentru totaluri și coloanele calculate. Pentru coloane SQL personalizate, adaugă codurile lor în lista suplimentară. Celulele fără valoare își păstrează afișarea.
- Bifează **Adaugă Nr. crt. pentru rândurile cu personal**. Pe antetele de grup numărul rămâne gol. Dacă interogarea include deja `nr_crt`, se folosește coloana existentă. Dacă modelul folosește un cod propriu pentru identificarea personalului, îl poți indica în câmpul opțional.
- Din **Antet → Editează titlul în șablon**, alege elementul de text și inserează **Numele lunii** sau **Luna și anul** la cursor. Exemplul folosește perioada din editor.
- După modificarea coloanelor, apasă **Verifica datele și previzualizează PDF**. Lângă previzualizare apar coloanele adăugate ori eliminate. **Actualizează tabelul din SQL, păstrând aspectul** păstrează elementele paginii și setările coloanelor comune.

## 11. Asistent AI: comenzi și confirmare

În previzualizarea AI, **Persoane afectate de operație** stabilește domeniul propunerii. **Filtrează numai tabelul previzualizării** ascunde rânduri pentru inspecție; aplicarea și exportul folosesc planul complet. Rezumatul arată afișate/total și modificările aplicabile. Excepțiile includ și poziții identice, care nu sunt erori. Resetarea acestor filtre nu schimbă persoanele, perioada sau planul.

Asistentul rulează local. Unele cereri sunt recunoscute direct de aplicație, iar altele folosesc modelul. Motorul trebuie să fie disponibil pentru răspunsurile care necesită inferență; planurile și verificările deterministe pot avea flux separat.

### Pregătește o comandă clară

Precizează persoana sau grupul, perioada cu an, codul programului, zilele vizate și ce se întâmplă cu valorile existente. Folosește marca pentru a evita confuzia între nume asemănătoare.

Exemplu fictiv de planificare:

> Planifică toți angajații pe Z7 în noiembrie 2026, luni–vineri, păstrează înregistrările existente.

1. Verifică **Luna de lucru** înainte de trimitere.
2. În **Plan activ → Interpretare**, corectează grupul, persoanele, programul și perioada.
3. Confirmă anul dacă a fost preluat din context sau din șablon.
4. Alege zilele și păstrarea ori înlocuirea celulelor existente.
5. Apasă **Arată modificările** și verifică rezumatele și tabelul.
6. Bifează verificarea și confirmă aplicarea.

În editorul persoanelor, folosește **Arată doar selectați** pentru a verifica lista aleasă. În previzualizare, **Doar excepții** izolează celulele ocupate, blocate sau identice; dezactivează filtrul pentru a revedea toate rândurile. Rezumatul arată distinct persoanele efectiv afectate de modificări; numărul nu este neapărat egal cu numărul persoanelor selectate. Verifică aceste diferențe înainte de confirmare.
7. Verifică rezultatul și deschide pontajul lunii indicate.

**Salvat**, **Păstrat**, **Neaplicat** și **Deja identic** descriu rezultate diferite. Cererea „toți angajații” nu garantează modificarea tuturor celulelor: pot exista absențe, programe nepermise, celule păstrate sau luni închise. Verifică explicațiile de selecție și motivele pe zile.

Pentru ștergere, apasă **Verifică ștergerea turelor** în conversație. Tabelul arată valorile din schița de pontaj, zilele vizate și celulele blocate. **Golește celule** aplică propunerea verificată. Dacă datele s-au schimbat, generează din nou previzualizarea. Poți verifica anularea din **Instrumente**, iar cardul operației afișează starea **Anulat** după confirmare.

Dacă o comandă eșuează sau o oprești, **Editează și retrimite** readuce textul și luna de lucru ale cererii. Verifică perioada înainte să trimiți din nou.

### Solicită un concediu

Exemplu fictiv:

> Ana Exemplu merge în concediu de odihnă între 26 și 31 octombrie 2026.

Cererea recunoscută afișează **Deschide formularul de concediu**. Verifică angajatul, tipul și datele în formular, completează numărul de înregistrare și salvează. Starea inițială este în așteptare. Dacă lipsesc date, completează clarificările. Pentru o persoană ambiguă, folosește marca sau numele complet.

Întrebările despre cine lipsește folosesc perioada disponibilă; schimbă luna de lucru când întrebi despre altă lună. Un răspuns liber precum „nu ai permisiunea” nu trebuie tratat singur ca diagnostic al contului: verifică formularul și eroarea concretă a aplicației. Dacă AI-ul nu recunoaște cererea, folosește direct **Concedii și absențe**.

### Motor și conversație

În **Opțiuni motor** verifică starea, modelul efectiv activ și contextul configurat. Limita configurată este 32768 de tokenuri; aceasta nu este o măsurătoare a memoriei sau a contextului consumat. Prima cerere poate dura mai mult din cauza pornirii și încălzirii motorului. Nu trimite repetat aceeași comandă doar fiindcă răspunsul întârzie; urmărește starea și folosește oprirea dacă este necesar.

**Conversație nouă** golește istoricul conversației, nu pontajul. Repetă perioada și persoanele necesare în noua cerere. Motorul acceptă executabilul verificat de aplicație; un fișier `llama-server.exe` înlocuit cu altul poate fi refuzat. Folosește pachetul AI compatibil, fără a instala arbitrar alt binar peste el.

## 12. Instrumentele AI: șabloane, verificare, export și anulare

### Șabloane

În **Șabloane de planificare**, salvează parametrii sub un nume ușor de recunoscut. Încărcarea unui șablon deschide editorul, cere verificarea perioadei și nu aplică automat modificări. Ștergerea șablonului nu șterge pontajul. Șabloanele sunt disponibile și în **Instrumente**.

### Verificarea pontajului

Deschide **Plan nou / verificare**, alege persoanele, perioada și zilele și folosește **Verifică fără modificări**. Citește semnalele pentru goluri, coduri necunoscute, programe nepermise, absențe sau suprapuneri. Orele manuale nu pot fi verificate complet ca intervale. Regulile configurate se evaluează conform implementării și nu reprezintă o certificare salarială sau legală. Funcția nu corectează automat datele.

### Exportul unui plan

**Exportă planul CSV** salvează local rezumatul și toate rândurile planului, nu doar pagina filtrată. O propunere este marcată ca neaplicată. Rezultatul unei operații salvate este istoric; verifică starea exportului dacă operația a fost anulată ulterior.

### Anularea ultimei operații AI

1. Deschide **Instrumente → Verifică ultima operație**.
2. Citește valorile de restaurat și eventualele conflicte.
3. Bifează confirmarea și apasă **Anulează operația AI** numai după verificare.
4. Verifică rezultatul în pontaj.

Sunt disponibile operațiile pentru care aplicația a păstrat instantanee, nu orice acțiune istorică sau mesaj din conversație. O editare ulterioară ori o lună închisă poate bloca anularea integrală. Nu forța restaurarea prin copierea manuală a unor fișiere vechi peste baza deschisă. Jurnalul operației rămâne păstrat.

## 13. Închiderea și redeschiderea lunii

În **Pontaj → Mai multe → Verifică luna**, constatările oferă legături către Pontaj, Absențe, calendar, schimburi sau reguli. Când exemplul identifică o marcă existentă, poți deschide direct persoana; în Pontaj apare un filtru explicit, eliminabil prin **Arată toate persoanele**. În Absențe se aleg luna și, pentru cererile neaprobate, starea **În așteptare**. Filtrul lunii privește evidența, nu Sumarul anual sau Gantt-ul.

Rezultatele sunt agregate pe lună; legătura nu identifică automat ziua sau regula exactă și nu modifică date. După corectare și salvare, folosește **Reverifică luna** din banda de revenire: se recitesc datele pentru luna verificării inițiale. **Încheie verificarea** elimină banda. Verificarea folosește numai date salvate și avertizează dacă ai modificări nesalvate. Anularea navigării sau eșecul salvării păstrează ecranul și corecturile. Aceeași protecție se aplică textelor editate în copia raportului; aplicarea lor nu exportă automat PDF-ul.

1. Salvează schița și verifică persoanele, absențele, planificarea și rapoartele.
2. Creează un backup.
3. În Pontaj, apasă **Închide luna (salarii)**.
4. Completează motivul și confirmă.
5. Verifică starea lunii și documentele rezultate din datele finalizate.

Închiderea blochează modificările vizate de starea lunii. Nu calculează și nu plătește salarii doar prin apăsarea butonului. Pentru o corectură ulterioară, folosește redeschiderea explicită, cu motiv, modifică datele, regenerează documentele și închide din nou conform procedurii organizației.

Închiderea și redeschiderea privesc întreaga lună în baza curentă, în toate secțiile și pentru toate persoanele. Filtrele și selecția din grilă nu limitează operația. Numărul persoanelor vizibile din sinteză descrie numai grila filtrată, fără a reprezenta totalul persoanelor afectate de închidere.

## 14. Backup, restaurare și actualizarea aplicației

### Creează o copie de siguranță

În **Setări**, folosește **Creează backup** și verifică mesajul cu locația. Există și copii automate, inclusiv la prima pornire din zi și înaintea unor operații de actualizare. Nu te baza exclusiv pe copiile de pe același disc: păstrează periodic o copie separată a folderului de date și cheia de recuperare într-un loc sigur.

### Restaurează din aplicație

1. Ca administrator, deschide zona de restaurare din Setări.
2. Alege copia după dată și verifică rezultatul verificării ei.
3. Citește avertizarea: datele curente vor fi înlocuite cu cele din copia aleasă.
4. Confirmă programarea restaurării.
5. Închide aplicația și pornește-o din nou; restaurarea se aplică la următoarea pornire.
6. Verifică persoanele, perioada și datele. Aplicația păstrează o copie de siguranță a datelor de dinaintea restaurării.

O copie modificată din afara aplicației poate fi refuzată. Dacă te răzgândești înainte de repornire, folosește anularea restaurării programate.

### Mută sau actualizează aplicația

Înainte de actualizare, creează un backup din Setări, verifică locația lui și păstrează separat cheia de recuperare. Copia bazei nu înlocuiește copia completă a folderului de date.

Aplicația portabilă păstrează datele în folderul `karios` de lângă executabil. Un executabil pus într-un director nou nu mută automat baza veche.

1. Închide aplicația și păstrează o copie completă a folderului vechi.
2. Pune executabilul nou într-un director separat.
3. Pentru continuarea datelor existente, copiază întregul folder `karios` lângă executabilul nou, nu doar baza de date. Dacă folosești asistentul AI, copiază și folderul `ai` (motorul și modelele), aflat lângă `karios`.
4. Pornește aplicația și parcurge eventuala deblocare și confirmarea cheii de recuperare.
5. Verifică datele înainte de a renunța la copia veche.

Folderul include baza, seiful și subdirectoare precum `backup`, `rapoarte`, `jurnale` și `webview`. Motorul și modelele AI nu mai stau aici, ci în folderul separat `ai`, lângă `karios` (din 0.92.55; la prima pornire, un `karios/ai` vechi se mută automat). Oglinda seifului din `backup/seif` ajută la refacerea seifului pierdut sau deteriorat, dar nu înlocuiește parolele ori cheia de recuperare. Nu o trata drept parolă și nu o șterge ca pe un fișier temporar.

## 15. Jurnal, conturi și probleme de integritate

În **Setări → Jurnalul modificărilor**, filtrează după tabel, angajat, lună sau text. Citește valorile vechi/noi, momentul și autorul. Modificările confirmate prin AI sunt identificate în jurnal. Exportul CSV este pentru consultare și nu înlocuiește backupul.

Administratorul gestionează **Conturi**, rolurile, activarea și resetarea parolelor. Rolul de administrator al conturilor nu înseamnă că AI-ul poate decide singur orice modificare de date. Folosește confirmările formularelor.

Dacă apare un incident de audit, scrierea poate fi blocată. Verifică dacă baza a fost copiată, înlocuită cu una veche sau modificată în afara aplicației. Păstrează fișierele și cere verificarea persoanei responsabile; confirmă incidentul numai după stabilirea cauzei și completarea motivului cerut. Restaurarea din aplicație este preferabilă suprascrierii manuale a bazei.

Pentru suport, notează versiunea aplicației, ecranul, anul/luna, pașii și eroarea exactă. Jurnalele de diagnoză sunt în `karios/jurnale`; nu atașa parole, chei, cereri semnate sau baza cu date personale la un raport public.

## 16. Probleme frecvente și pași de rezolvare

| Situație | Ce verifici / ce faci |
| --- | --- |
| Am schimbat Z7 în S7, dar în celulă văd tot 7 | Verifică programul din inspecție sau activează Ore și cod program; ambele au 7 ore. Salvează schița. |
| S7 apare în Pontaj, nu și în Planificare | Salvează schița. Pentru o celulă salvată anterior, selecteaz-o și apasă Actualizează planificarea. Verifică aceeași lună și persoană și rezolvă eventualul conflict semnalat. |
| Nu apare un angajat | Golește filtrele și căutarea; verifică starea activă și perioada. |
| Celula nu poate fi editată | Verifică absența activă și starea lunii. Modifică absența din modulul ei. |
| Salvarea raportează conflict | Datele s-au schimbat între timp. Păstrează separat ce ai de reaplicat, reîncarcă și verifică noua stare. |
| Previzualizarea AI a expirat | Reia previzualizarea și verifică diferențele înainte de o nouă confirmare. |
| AI-ul a răspuns cu o listă în loc să înregistreze concediul | Folosește o cerere explicită, cu nume/marcă și date; verifică formularul de concediu. Dacă nu apare, folosește direct modulul. |
| Eroare de context AI | Pornește o conversație nouă și trimite o cerere concentrată, cu perioada și persoanele. Verifică versiunea aplicației și motorul compatibil. |
| Totalul este „—” | Treceți cu mouse-ul peste „—” sau deschideți „Vezi de ce” deasupra grilei: aplicația spune motivul (regulă neconfigurată, cod necunoscut, program cu pauză, absență fără ore stabilite) și unde se corectează. Nu înlocui automat „—” cu zero. |
| Nu pot restaura un backup | Verifică rolul, copia și mesajul de integritate; nu modifica fișierele pentru a ocoli eroarea. |
| După mutare, aplicația pare goală | Verifică dacă întregul folder `karios` a fost copiat lângă executabilul pornit. Închide aplicația înainte de transfer. |
| Motorul AI este necunoscut | Folosește motorul livrat și verificat pentru aplicație; nu schimba arbitrar executabilul. |

## 17. Verificare înainte de predarea lunii

- Anul și luna sunt corecte în fiecare ecran și raport.
- Lista persoanelor este completă; filtrele nu ascund înregistrări relevante.
- Concediile au datele, aprobările și documentele corecte.
- Programele sunt verificate după cod, nu numai după ore.
- Diferențele planificat–realizat și semnalele de verificare au fost analizate.
- Schițele și formularele sunt salvate; rapoartele au fost regenerate după ultimele corecții.
- Totalurile nedefinite au fost clarificate cu persoana responsabilă de reguli.
- Backupul este verificat, iar accesul la cheia de recuperare este asigurat.
- Închiderea lunii este consemnată conform procedurii organizației.

## 18. Glosar

| Termen | Înțeles în aplicație |
| --- | --- |
| Marcă | Identificatorul angajatului, util inclusiv în comenzi AI |
| Schimb / program | Cod cu durată și, după caz, oră de început și regim |
| Schiță | Înregistrările de lucru salvate din grila Pontaj |
| Planificare | Turele intenționate, păstrate separat |
| Publicare | Transferul verificat al planificării în schița de pontaj |
| Previzualizare | Imaginea modificărilor propuse înainte de confirmare |
| Revizie / conflict | Protecție împotriva rescrierii unei modificări făcute între timp |
| Seif | Fișierul care păstrează copiile protejate ale cheii datelor |
| Cheie de recuperare | Secret de recuperare distinct de parola contului |
| Backup | Copie de siguranță, folosită pentru refacerea unei stări anterioare |

## 19. Despre acest manual

Acoperire: meniurile principale și subsecțiunile din Setări, fluxurile de date și instrumentele AI din versiunea {{VERSIUNE}}. Revizia editorială 1.8 include optimizările UI din Pontaj: meniul contextual clic dreapta, clipboardul avansat, mini-harta de acoperire pe zile și panoul drawer pentru Asistentul AI. Include ajutorul contextual pe toate ecranele, 21 de articole comune manualului și AI, sincronizarea Pontaj → Planificare și formatarea cheii de recuperare. Referința exactă a livrării este commitul de pe copertă. Actualizarea versiunii nu înlocuiește revizuirea instrucțiunilor: buildul cere confirmarea versiunii revizuite în sursele manualului.

Manualul nu substituie regulile de salarizare și aprobările organizației. Nu certifică validarea interactivă a fiecărui ecran pe calculatorul utilizatorului. În cazul unei diferențe între instrucțiuni și aplicație, notează versiunea și cere verificarea fluxului înainte de aplicări în lot.

Manualele Markdown, HTML și PDF sunt regenerate pentru fiecare build și salvate lângă executabil, cu versiunea în nume. HTML-ul se deschide în browser fără internet și are căutare locală. PDF-ul este pentru citire și tipărire. Versiunea, ediția, data buildului și commitul identifică documentele; manifestul build.json păstrează și sumele de verificare.

Ajutorul contextual și accesul la articole din AI sunt disponibile din această versiune. Reformularea opțională cu modelul și tururile vizuale automate rămân extensii viitoare. Instrucțiunile nu execută operații și nu înlocuiesc validările sau confirmările.

## 20. Ghiduri interactive comune aplicației și asistentului

Articolele de mai jos sunt generate din catalogul comun RO/EN. Aceleași instrucțiuni sunt afișate în panoul «Cum să faci» și în răspunsurile de utilizare ale asistentului. Identificatorii stabili permit citarea și deschiderea articolului.

{{ARTICOLE_AJUTOR}}

### Clarificari de operare pentru 0.88.15

Indicatorul zilnic numara persoanele cu inregistrari din lista filtrata; nu confirma necesarul de personal sau deficitul. Panoul AI cere confirmare inainte de schimbarea perioadei ori deschiderea concediilor daca exista modificari nesalvate. Ghidurile functioneaza fara model; configurarea motorului este pliabila. Pe ecrane inguste panoul AI se suprapune peste grila si se inchide din antet. Shift+F10 deschide actiunile celulei; Tab parcurge butoanele, Escape revine la celula. Cautarea in ghiduri afiseaza un rezultat curent; o citare veche ofera deschiderea ghidului versiunii actuale.

### Pachetul de livrare 0.89.1

Buildul include o arhiva ZIP cu executabilul, manualele, manifestul, LICENSE, instructiunile ACTUALIZARE.md, NOTE-VERSIUNE.md si CHECKLIST-ACCEPTANTA.md. SHA256SUMS.txt verifica fisierele incluse; fisierul .zip.sha256 de langa arhiva verifica descarcarea. Pachetul standard nu include baza, seiful, backupuri sau modele AI. Extrageti arhiva inainte de pornire si urmati instructiunile de actualizare. Checklistul este de completat de operator, nu o lista de teste deja executate.

### Raporteaza o problema sau trimite o parere

Din meniul lateral alege Raporteaza o problema. Selecteaza tipul, descrie situatia si adauga pasii de reproducere. Jurnalul de diagnoza este optional. Genereaza raportul si verifica textul inainte de a-l trimite; elimina orice date personale ramase. Salveaza fisierul pentru trimitere pe canalul organizatiei sau deschide formularul GitHub precompletat. Publicarea pe GitHub este confirmata de tine in browser si necesita contul tau; aplicatia nu trimite automat raportul. Pentru descrieri lungi, pastreaza fisierul complet, deoarece formularul GitHub poate contine text scurtat.

### Mesaje de eroare si date indisponibile

Panoul de eroare urmeaza limba interfetei. O data absenta sau invalida nu trebuie interpretata ca o data calendaristica valida; verifica inregistrarea sursa in Jurnal, Restaurare sau Planificare. Daca apare o eroare, pastreaza contextul si foloseste raportarea problemei, fara date personale.

### Introducere, import si vizualizare (0.89.4)

Dialogurile pastreaza focusul si cursorul la tastare. Butonul din antet permite marire/restaurare; S/M/L schimba densitatea grilelor Pontaj si Planificare (mod grila). Importul angajatilor recunoaste Zile_Concediu_An ca numar anual de zile si Norma_Ore_Zi din sablonul oficial CSV/XLSX. Acest camp nu creeaza cereri de concediu cu date calendaristice: acestea se inregistreaza in Concedii si absente.

### Categorii de schimburi si functii predefinite (0.90.0)

In Setari -> Schimburi, zona Categorii de schimburi permite adaugarea si editarea denumirilor RO/EN si a starii active. Apoi editeaza sau adauga programul si alege categoria lui. O categorie poate contine mai multe programe. LAB si CUSTOM sunt pastrate la actualizare. Precompletarea cu sabloane ramane pentru LAB; o categorie noua nu primeste automat programe.

In Setari (pagina generala), zona Functii permite predefinirea listei. La adaugarea sau editarea angajatului, alege Functie din selector; functia aleasa apare si sub nume in Pontaj. Functiile existente sunt preluate automat la migrare. O valoare text importata care nu are inca o asociere in nomenclator este pastrata la angajat; pentru standardizare, defineste functia si selecteaz-o explicit.

Dezactivarea nu sterge datele sau asocierile curente, dar impiedica noi asocieri. Redenumirea functiei actualizeaza eticheta curenta a angajatilor asociati, cu jurnal; asocierea este curenta si nu reprezinta istoricul contractual pe luni. Un conflict de revizie cere reincarcarea sectiunii inainte de o noua editare. Verifica inainte modificarile nesalvate: formularul listei este local sectiunii.

## Marca de garda si raportul detaliat

1. In Angajati, pastrati inregistrarea principala cu marca de program normal.
2. Adaugati sau editati inregistrarea cu marca distincta de garda. La Angajat principal selectati inregistrarea de program normal, identificata si prin marca. Nu se face asociere automata dupa nume.
3. In Planificare introduceti garzile pe marca de garda, in sectiunea GARZI.
4. Generati Pontaj detaliat cu totaluri. Marca principala si marca de garda apar pe randuri separate, grupate. Selectarea unei persoane include si marcile asociate, cu respectarea filtrelor de sectie/compartiment.

Planificarea GARZI activa completeaza numai intrarile lipsa din Pontaj. O inregistrare Pontaj existenta (inclusiv goala) si absentele au prioritate; publicarea nu dubleaza orele. Raportul nu modifica Pontajul. Orele si trecerea intre zile folosesc configuratia de calcul existenta; nu se deduc sporuri sau procente. Legatura marcilor este curenta, nu istoric contractual.

## Fereastra la pornire

Dimensiunea initiala se adapteaza zonei de lucru a monitorului principal si scalarii Windows. Pe ecrane mici se reduce si limita minima, astfel incat fereastra sa poata incapea. Puteti redimensiona sau maximiza manual. Adaptarea se recalculeaza la fiecare pornire.

## Grupuri profesionale, pozitii si contracte (0.92.0)

In Setari configurati Grupuri profesionale (ex. Medici, Asistenti), cu ordinea numerica de afisare; numerele mici apar primele. In Functii atribuiti grupul si bifati Conducere/sef pentru functiile de conducere. In Angajati selectati functia. Sectia si compartimentul delimiteaza echipa; in rapoartele filtrate sefii acelei echipe apar primii, urmati alfabetic de personal. La egalitate de nume se foloseste marca. Marcile normale si de garda ale aceleiasi persoane raman impreuna. In lipsa unei functii proprii, marca de garda foloseste functia principala pentru filtrare/incadrare, prin legatura explicita.

Tipuri de contract: norma globala, individuala, zilnica fixa, lunara sau fara norma prestabilita. Norma fixa se introduce in minute (420 = 7 ore, 300 = 5 ore). Garda este un tip predefinit fara norma. Selectati contractul fiecarei marci. Asocierea unei marci de garda in formular selecteaza contractul GARDA daca acesta este activ. Migrarea actualizeaza numai marcile deja legate explicit ca garzi; nu identifica persoane dupa nume. Contractele si functiile pot fi dezactivate fara stergerea istoricului de modificari.

Categoria de programe a contractului, daca este stabilita, are prioritate fata de categoria angajatului si limiteaza programele permise la salvarea Pontajului si Planificarii. Precompletarea dupa categorii nu completeaza norme lunare sau contracte fara norma cu ore zilnice presupuse. In Definire rapoarte puteti adauga coloanele Tip de contract si Norma contractuala. Coloana existenta Ore norm isi pastreaza semnificatia de ore lucrate in zile normale, nu devine norma contractuala.

Angajati, Pontaj, Planificare si Rapoarte au filtre pentru grup, functie, pozitie conducere/executie, contract si garda. Garda inseamna incadrarea marcii/contractului, nu existenta unei ture in luna aleasa. Butonul Reseteaza filtrele elimina doar aceste filtre profesionale. Filtrele de sectie/compartiment si perioada raman independente.

## Reguli conditionate si plata totala 200%

In Configurare pontaj, regulile generale raman baza. Adaugati o regula conditionata si alegeti profilul: grup/functie, contract, pozitie si conditie de garda. Lasarea unui filtru gol inseamna toate valorile. Regula este initial inactiva; activati-o dupa verificarea selectiei si salvati configuratia.

Exemplul confirmat pentru medici: alegeti grupul corespunzator, Garda, contractul relevant, coloana Ore garda, sursa Ore din programele selectate in weekend/sarbatori, codurile eligibile (ex. G24) si factorul total 2. O ora eligibila produce doua ore echivalente; factorul reprezinta plata TOTALA 200%, nu inca 200% adaugat bazei. Orele efectiv lucrate din T nu se dubleaza. Aceasta coloana este o echivalare in ore, nu o suma in lei; baza valorica nu este definita inca.

Pentru asistenti, selectati grupul lor si coloana ZNL cu sursa Ore ZNL si factorul 1. Evidenta arata orele de weekend/sarbatoare; nu scade aceste ore ca zile libere deja efectuate si nu deduce o conversie in zile. Conversia, acumularea dreptului si acordarea timpului liber necesita o regula confirmata separat.

Clasificarea weekend/sarbatoare se face pe fragmente calendaristice 00-24, inclusiv la trecerea peste miezul noptii, fara dubla numarare cand sarbatoarea cade in weekend. Se respecta optiunea existenta de atribuire intre zile/luni. Doua reguli conditionate active care se aplica aceleiasi coloane si aceleiasi persoane sunt refuzate la calcul; nu se alege arbitrar una dintre ele.

Regulile si incadrarile sunt curente. Modificarea lor poate schimba regenerarea rapoartelor vechi; pastrati exporturile validate. Nu este implementat un istoric contractual cu perioade de valabilitate.

În **Rapoarte**, verifică numărul de mărci selectate și generează previzualizarea înainte de a apăsa **Exportă raportul în Excel**. Fișierul preia aceleași filtre, grupuri și rânduri din documentul previzualizat. Când marca aleasă individual este exclusă manual, poți apăsa **Include din nou marca** sau poți schimba selecția înainte de generare.

Din 0.92.1, salvarea unei marci de garda care foloseste functia principala pastreaza mostenirea. O functie principala dezactivata nu impiedica editarea celorlalte date ale marcii de garda. Atribuirea unei functii proprii diferite ramane explicita.

## Precizari pentru norma datorata (implementare in curs)

CO, CEV, CFS si CM aprobate sunt reducerile confirmate ale normei. Formarea profesionala si delegatia nu sunt in aceasta lista. Zilele libere compensatorii nu sunt scazute automat, deoarece regula lor nu este stabilita.

Motorul de baza pentru contracte cu norma zilnica si calendar luni-vineri exclude zilele libere calendaristice si concediile aprobate fara scadere dubla. Norma zilnica absenta ramane nedefinita, distincta de o norma calculata de zero ore. Acest calcul nu este inca legat de coloanele raportului: semnificatia finala a T si a soldurilor L FIN/L Inceput, respectiv identificarea zilelor programate pentru ture sunt in clarificare. Raportul existent nu trebuie considerat modificat doar pe baza acestei precizari.

## Legenda coloanelor in rapoarte (0.92.3)

Raportul detaliat nu mai afiseaza coloana Ore norma. Eliminarea este numai de prezentare; nu modifica sursele motorului sau grila Pontaj.

Subsolul PDF explica fiecare coloana vizibila, pe rand separat: semnificatie, sursa de calcul activa, coduri selectate, factor si filtrul de aprobare, unde sunt aplicabile. Zilele lunii au o explicatie comuna. Regulile conditionate sunt prezentate cu profilurile carora li se aplica. Legenda se repeta pe fiecare pagina; exportul Excel din Rapoarte o include sub tabel.

O regula neconfigurata produce liniuta, nu zero. Legenda descrie configuratia executata, inclusiv limitarile existente: norma datorata, marcajul T, noua separare a orelor de garda si soldurile lunare nu sunt inca integrate in acest raport. Explicatiile nu confirma automat o regula de plata.

## Mărirea interfeței (fost „Zoom”)

In antetul fiecarui ecran folositi minus pentru micsorare, plus pentru marire si butonul procentual pentru revenire la 100%. Sunt disponibile niveluri intre 75% si 200%; alegerea este pastrata local. Scurtaturi: Ctrl+- (micsorare), Ctrl++ (marire), Ctrl+0 (resetare), inclusiv in dialoguri. Zoomul global este independent de densitatea S/M/L din Pontaj si Planificare. PDF-urile si Excel-urile exportate isi pastreaza dimensiunile.

## Marcarea automata a marcilor subordonate

O marca de garda asociata explicit unei persoane principale este afisata ca Nume Prenume (Garda), cu marcaj tradus in limba aleasa. Marcajul apare in liste, selectii, Pontaj, Planificare, absente/Gantt, AI si rapoarte PDF/Excel. Numele si prenumele editabile nu se modifica; nu adaugati manual sufixul. Marca principala si persoanele cu acelasi nume, fara legatura, nu primesc marcajul. Un contract de garda independent nu este considerat automat marca subordonata.

La schimbarea sau eliminarea asocierii, afisarea curenta se actualizeaza dupa salvare. Fisierele deja exportate si instantaneele AI salvate pastreaza continutul istoric; o noua generare foloseste incadrarea curenta. In prezent, singurul subtip ierarhic disponibil este marca de garda.

## Program normal si calendarul zilelor lucratoare

Programul normal luni-vineri se aplica numai zilelor lucratoare: sambata, duminica si sarbatorile legale din calendar sunt excluse. Filtrul AI Zile lucratoare si precompletarea folosesc aceasta regula. Verificati calendarul de sarbatori pentru fiecare an vizat, inclusiv cand intervalul trece in anul urmator.

Weekend inseamna strict sambata-duminica; o sarbatoare de marti nu este inclusa automat intr-o cerere doar pentru weekend. Optiunea Toate zilele sau o data explicita permite planificarea distincta a unei garzi/ture in acea zi. Munca efectiva in weekend sau sarbatoare nu este stearsa: este clasificata separat conform regulilor configurate, pe fragmente calendaristice 00-24. Suprapunerea sarbatoare-weekend se numara o singura data.

Pentru contractul normal, norma exclude aceste zile. Pentru garzi si ture se folosesc incadrarea si regulile lor specifice; programul normal nu se aplica automat. Interpretarea 200%, ZNL si timpul liber compensatoriu sunt tratate prin regulile confirmate separat; aceasta corectie de calendar nu defineste noi procente sau conversii in zile. Regula compensatoriilor ramane neprecizata.

Schimbarea calendarului impune regenerarea previzualizarii AI. Exporturile deja salvate raman neschimbate; regenerarea rapoartelor foloseste calendarul curent.

## Concediu sau alt tip de absenta direct din Pontaj

1. Selectati celula sau intervalul de zile si persoane in grila Pontaj.
2. Deschideti Completare si alegeti Concediu / alt tip de absenta.
3. Alegeti unul dintre tipurile configurate (de exemplu CO sau CM), completati aprobarea, numarul de inregistrare, inlocuitorul si documentul, dupa caz.
4. Verificati selectia din formular, apoi Salvati. Se folosesc numai zilele lucratoare din selectie; weekendurile si sarbatorile sunt excluse.

Operatia inlocuieste programul din schita si salveaza imediat absenta. Nu mai este necesara salvarea schitei pentru aceste zile. Codul concediului este afisat in celula; aceeasi inregistrare apare in Concedii si absente. Puteti redeschide meniul pentru a schimba tipul unei absente existente. Aprobarea nu este acordata automat: pentru o absenta noua starea initiala este In asteptare.

Modificarile nesalvate din afara selectiei se pastreaza. Istoricul local Anuleaza/Refa se reinitializeaza dupa conversia salvata; corectiile ulterioare se fac prin formularul de absente. Programul planificat suprapus este anulat conform prioritatii concediilor; medicalul poate afecta si tura precedenta sau marcile asociate. Lunile inchise si pontajul efectiv inregistrat sunt protejate. O eroare de validare sau un conflict de revizie anuleaza intregul lot si pastreaza schita initiala.

Pentru revenire de la absenta la program de lucru, anulati absenta din evidenta Concedii si absente si apoi aplicati programul dorit in Pontaj; simpla aplicare a unui program nu suprascrie o absenta activa.


## Prioritatea concediilor si a medicalului

Orice concediu, inclusiv medical, se inregistreaza numai luni-vineri, fara sarbatorile din calendarul aplicatiei. Verificati calendarul pentru anul folosit. Formularul exclude automat weekendurile si sarbatorile; serviciul refuza si cererile directe care contin aceste zile.

Concediul inlocuieste programul din schita si planificarea acelei zile. Medicalul are prioritate fata de celelalte concedii si programe. Daca o tura inceputa in ziua precedenta intra in ziua medicalului, se anuleaza intreaga tura. Sunt anulate si programele marcilor asociate explicit aceleiasi persoane, inclusiv garzile. Absenta medicala nu se dubleaza pe aceste marci. O cerere noua nu suprascrie automat medicalul. Pentru corectarea explicita folositi Editeaza sau formularul din Pontaj pe absenta existenta; revizia inregistrarii este verificata.

Salvarea este atomica si jurnalizata. O luna inchisa, inclusiv luna precedenta afectata de o tura de noapte, blocheaza operatia intreaga. Pontajele efective cu ore de inceput/sfarsit nu se sterg automat; un conflict trebuie verificat de operator. Programele anulate nu se restaureaza automat la anularea concediului. Inregistrarile istorice din weekend/sarbatori nu sunt migrate automat; verificati-le separat.


## Corectarea si anularea concediilor, inclusiv medicale

In Concedii si absente, folositi Editeaza pe rand pentru schimbarea tipului si a detaliilor. Pentru mai multe zile, selectati randurile si alegeti editarea selectiei. Aceste actiuni permit inclusiv corectarea unui medical in alt tip de concediu.

Pentru eliminare, folositi Anuleaza ziua sau Anuleaza zilele selectate si confirmati. Absenta devine inactiva si nu mai blocheaza programul; istoricul ramane disponibil. Anularea medicalului nu reface automat programele pe care le-a anulat. Pentru revenire la lucru aplicati din nou programul corect.

O corectie facuta intre timp de alt operator produce un conflict: reincarcati datele inainte de a repeta. Lunile inchise trebuie redeschise prin fluxul autorizat. Prioritatea medicalului protejeaza fata de suprascrieri automate, fara sa impiedice corectarea explicita a unei inregistrari curente.


## Formatul orelor

Aplicatia afiseaza orele in format de 24 de ore: 00:00, 07:00, 19:00, 23:59. Nu se foloseste AM/PM, indiferent de limba interfetei sau a sistemului. Regula se aplica si jurnalului, auditului, restaurarii, blocarii conturilor si ultimei modificari din Pontaj. Datele raman localizate; fusul orar si duratele/totalurile de ore nu se modifica. Rapoartele folosesc deja formatul 24h.

La definirea unui schimb, introduceti ora de inceput ca HH:MM, de exemplu 07:00 sau 19:00; sunt acceptate ore de la 00:00 la 23:59.


## Tipuri de schimb si regimuri configurabile

In Setari > Schimburi sunt disponibile listele Tipuri de schimb si Regimuri de lucru. Puteti adauga definitii, edita denumirile in romana/engleza si dezactiva intrarile. La adaugare selectati comportamentul in aplicatie. Tipurile folosesc Normal, Tura, Noapte sau Garda; regimurile folosesc Normal, Weekend/sarbatoare sau Intrare speciala in zi libera.

Regimul General/anterior este convertit automat la Normal la actualizarea bazei. Tipul schimbului ramane distinct: un schimb Noapte sau Garda nu devine Normal prin aceasta conversie. Intervalele, duratele, identitatile si legaturile existente se pastreaza.

In Adauga/Editeaza program selectati tipul si regimul din listele configurate. Acelasi program este folosit in categoriile de program, contractele asociate acelor categorii, pontaj, planificare, precompletare si calcul. Denumirea personalizata nu determina singura comportamentul; se foloseste comportamentul selectat explicit. Noapte/Garda si regimurile speciale raman gestionate conform motorului existent. Configuratia nu stabileste automat procente noi de spor.

Puteti redenumi o definitie deja folosita. Pentru schimbarea comportamentului creati o definitie noua si alegeti-o explicit in program; comportamentul unei definitii deja folosite este protejat pentru a evita reclasificarea retroactiva implicita. Dezactivarea ascunde definitia din alegerile noi; programele existente isi pastreaza asocierea si pot fi editate. Listele se anuleaza prin dezactivare, pastrand referintele si istoricul.


## Schimbarea datei si reactivarea unei absente

In Concedii si absente, pe randul zilei alegeti Editeaza. Puteti schimba data; cele doua campuri de data raman sincronizate pentru editarea unei singure zile. La salvare vechea zi se anuleaza si noua zi se inregistreaza atomic. Daca noua zi este ocupata, nelucratoare, intr-o luna inchisa sau apare un conflict, operatia intreaga este refuzata. Pastrati Activ bifat pentru mutare.

Sterge ziua elimina ziua din evidenta activa prin anulare cu istoric. Bifati Arata si zilele anulate pentru a o vedea din nou si folositi Reactiveaza. In formular puteti debifa Activ pentru dezactivare sau bifa pentru reactivare. Reaparitia programelor anulate anterior de concediu nu este automata. In lista Tipuri de absenta sunt disponibile butoane Dezactiveaza/Reactiveaza, precum si starea Activ din editor. Dezactivarea unui tip nu anuleaza zilele existente.


## Filtrarea dupa starea activa

Listele cu stare au filtru Active / Inactive / Toate, implicit Active. Este disponibil pentru nomenclatoare (functii, grupuri, contracte, categorii de schimb, tipuri si regimuri), programe de lucru, categorii de program, zile si tipuri de absenta, conturi, modele de raport si reguli conditionate. Lista Angajati porneste pe activi.

In Pontaj filtrul controleaza angajatii afisati; alegeti Inactive sau Toate pentru istoricul persoanelor dezactivate. In Planificare exista un filtru pentru angajati si, in modul Lista, unul separat pentru pozitiile active/retrase. Filtrarea nu sterge datele si nu modifica totalurile salvate sau formulele rapoartelor. Un program, tip sau model dezactivat se regaseste prin filtrul Inactive; reactivati-l din editorul sau. Regula noua, creata initial inactiva, este afisata prin trecerea explicita la Toate.

In evidenta absentelor, Inactive inlocuieste vechiul filtru Arata si zilele anulate; Toate afiseaza ambele stari. Pentru reactivare folositi butonul de pe rand. Ecranele fara stare activ/inactiv (de exemplu jurnal, backupuri si calendarul sarbatorilor) isi pastreaza filtrele proprii; nu se introduc stari artificiale pentru aceste date. Optiunile din formularele de creare raman active, iar la editare este pastrata si valoarea inactiva deja asociata, pentru a nu pierde referinta.


## Stergere definitiva a configurarilor nefolosite - administrator

Autentificati-va ca administrator. In lista configurarii alegeti Stare > Inactive (sau Toate), apoi Sterge definitiv pe randul dorit si confirmati numele. Inregistrarile active trebuie mai intai dezactivate. Operatorii nu au buton, iar endpointul refuza si apelurile directe fara administrator autentificat.

Disponibil pentru programe, categorii de program, tipuri de absenta, functii, grupuri, tipuri de contract, categorii de schimb, tipuri/regimuri de lucru si modele de raport. Definitii de baza necesare compatibilitatii raman protejate. O configurare folosita de pontaj, planificare, concedii, angajati, reguli, sabloane sau operatii AI nu poate fi stearsa; mesajul indica sursa utilizarii. Modificati configurarea care o refera sau pastrati-o inactiva daca exista istoric.

Stergerea unei categorii neatribuite elimina numai lista ei proprie de programe permise; programele nu sunt sterse. Stergerea unui program nefolosit elimina numai metadatele sale de clasificare. Nu se elimina asocieri din alte configurari pentru a forta stergerea. Pontajele, concediile, planificarile, angajatii si conturile nu se sterg prin aceasta actiune. Jurnalul pastreaza snapshotul configurarii eliminate. Stergerea este definitiva; nu exista buton de restaurare pentru configurarea stearsa.

### Prioritatea Planificarii, concediilor si medicalului

La publicarea Planificarii, programele si orele manuale existente in schita Pontaj sunt inlocuite implicit; nu mai trebuie bifata o permisiune de inlocuire. Previzualizarea arata valoarea veche si cea noua. Daca datele se modifica intre previzualizare si confirmare, repetati previzualizarea.

Concediile si zilele libere au prioritate fata de program si anuleaza planificarea aferenta. Medicalul are prioritate maxima si anuleaza intreaga tura de noapte intersectata pe toate marcile asociate. Absentele se inregistreaza numai in zile lucratoare, fara weekend si sarbatori legale. Lunile inchise raman protejate.

#### Suprascrierea pontajelor efective

La publicarea Planificarii sunt inlocuite si pontajele efective ale aceleiasi marci si date. Previzualizarea indica numarul lor. Inregistrarile vechi sunt retrase din calcul si pastrate in audit; nu se sterg fizic. Concediile retrag pontajele efective intersectate, iar medicalul aplica regula tuturor marcilor asociate si intregii ture intersectate. O luna inchisa sau blocata impiedica operatia, inclusiv pentru o tura inceputa in luna precedenta. Anularea concediului nu restaureaza automat programul retras: programul dorit trebuie reaplicat explicit.

### Solduri lunare si initializarea pontajului

In Angajati > Editeaza completati Luna de initializare, L Inceput initial (ore cu semn) si CO efectuat anterior (zile). Soldul orelor este valabil la inceputul lunii alese. Zilele CO initiale reprezinta consumul din acelasi an, anterior acelei luni; nu le mai introduceti ca absente datate. Dreptul anual contractual ramane separat. Pentru corectie editati valorile; pentru anularea valorilor initiale introduceti zero. Modificarile care ar afecta luni inchise/blocate sunt refuzate.

Ore lucratoare = (zile luni-vineri fara sarbatori legale - zile CO/CEV/CFS/CM aprobate) x norma zilnica. CEV/CFS folosesc codurile atribuite in regulile de pontaj; celelalte tipuri speciale nu se scad automat. Formarea profesionala si delegatiile nu reduc norma prin simpla incadrare la Special.

Raportul detaliat afiseaza L Inceput imediat dupa Marca. L Fin = L Inceput + total ore efectiv lucrate - Ore lucratoare. L Inceput al lunii urmatoare este L Fin al lunii precedente, inclusiv la trecerea dintre ani. Sunt acceptate solduri negative. Daca exista ore neinterpretabile, soldul final ramane nedefinit pana la corectarea lor. Marcile de garda raman fara norma prestabilita si fara sold de norma calculat. Formulele sunt explicate si in subsolul raportului.

Fara initializare explicita, calculul incepe cu sold zero in prima luna cu date a marcii. Soldurile se recalculeaza din datele existente; pentru un istoric anterior folosirii aplicatiei, introduceti soldul la luna de referinta. Norma contractuala folosita este cea configurata curent; nu se presupun modificari contractuale istorice neinregistrate.

### Claritate si navigare in interfata (0.92.19)

Marcajul Garda apare in nume atat pentru contractele cu atribut de garda, cat si pentru marcile asociate unui angajat principal. Numele salvat ramane nemodificat. In lista angajatilor sunt distincte asocierea cu marca principala si contractul de garda independent. Un contract independent nu creeaza automat o legatura intre persoane.

Formularul angajatului este grupat in Identitate, Incadrare, Contract/program si Stare. Soldurile initiale se deschid separat; rezumatul arata valorile existente. Filtrele profesionale sunt intr-un panou retractabil; filtrele active raman afisate deasupra lui. Cautarea, perioada si starea activa/inactiva raman disponibile.

Tabelele au repere fixe pentru identificare si antete la derulare. In Angajati raman vizibile numele si marca; grilele isi pastreaza identificarea si totalul fix. Focalizati zona tabelului pentru derulare cu tastatura; Alt+Home revine la inceput, Alt+End merge la capatul din dreapta. La zoom mare reperele grilelor se compacteaza pentru a pastra accesul la date.

In sumarul Planificarii, De ce lipsesc programe explica excluderea prin stare, tip/regim sau categorie si ofera acces spre configurare/ajutor. Programul de noapte trebuie clasificat ca Noapte, nu doar denumit astfel. Etapele Nesalvat, Salvat in plan si Publicat in Pontaj sunt afisate textual; previzualizarea arata si numarul pontajelor efective retrase. Modificarile nesalvate sunt semnalate la navigare si inchidere.

Formularul de absente afiseaza zilele selectate, marcile afectate si prioritatea program/concediu/medical. La anulare sau respingere nu se retrag programe si nu se restaureaza automat orele retrase anterior. Weekendurile si sarbatorile legale sunt excluse din absente.

Setari contine o verificare ghidata a configurarilor, cu legaturi catre angajati, schimburi, categorii si regulile de pontaj. Aceasta semnaleaza puncte de verificat, nu declara automat gresite contractele independente sau lipsa unei categorii. Stergerea definitiva este o actiune rara pentru administratori, disponibila la configurari inactive in Alte actiuni. Referintele blocante ofera, unde este posibil, acces spre sursa folosirii.

Salvarea Excel verifica registrul si continutul scris temporar inainte de a inlocui destinatia; erorile nu mai sunt mascate printr-o descarcare alternativa. Investigarea blocajului de deschidere raportat de utilizator este amanata la cererea lui; nu se declara remediata cauza acelui blocaj.

## Activitatile lunii si configurarea asistata (0.92.20)

Butonul Activitatile lunii din antet deschide situatia datelor salvate pentru anul si luna alese: configurari lipsa, pozitii nepublicate, zile de absenta in asteptare si acces la verificarea Pontajului, raport si inchiderea lunii. Contoarele nu includ modificarile nesalvate si nu reprezinta o validare contabila. Legaturile pastreaza perioada aleasa; inchiderea se face in continuare din Pontaj, cu motiv si verificarile existente.

In Setari, Verificarea configurarii deschide Angajati cu criteriul selectat, de exemplu lipsa categoriei. Poti elimina criteriul sau reveni la verificari. Garda independenta este informatie de revizuit, nu eroare. In formularul angajatului si al categoriei, deschide Programe disponibile in Planificare pentru lista programelor permise si motivele de excludere. Lista explica eligibilitatea pentru Planificare, nu publica si nu completeaza automat programul normal.

## Revizuirea modificarilor si navigarea (0.92.20)

La adaugarea sau editarea concediilor/absentelor, completeaza formularul si apasa Previzualizeaza modificarile. Simularea foloseste aceeasi operatie ca salvarea, intr-o tranzactie anulata: arata schita, programul planificat, absenta si pontajul efectiv afectate. Pentru medical se includ marcile asociate si intreaga tura intersectata, dupa regulile existente. Confirmarea revalideaza datele; daca intre timp se schimba datele sau apare un blocaj, poate fi necesara o noua previzualizare. Modificarea formularului invalideaza comparatia. Apasa Confirma si salveaza pentru aplicare; inchiderea previzualizarii nu salveaza. Anularea unei absente nu restaureaza automat programele retrase.

Grilele arata marcile si intervalul selectat langa comenzi. La schimbarea lunii sau navigarea dintr-o grila cu modificari, poti alege Ramai aici, Renunta la modificari sau Salveaza si continua. O salvare esuata nu continua navigarea. Salvarea Planificarii ramane separata de publicarea in Pontaj. Protectia nativa la inchiderea ferestrei Windows ramane cea existenta. Alte formulare isi pastreaza propriile validari si confirmari de abandon.

Filtrele profesionale active au eticheta si valoare si se pot elimina individual din butonul lor; celelalte criterii si perioada raman neschimbate. In Rapoarte, daca persoana selectata nu mai corespunde filtrelor, selectia se goleste cu mesaj explicativ. Compact/Normal/Aerisit controleaza densitatea grilei; procentul din antet controleaza zoomul intregii aplicatii. Regiunile de tabel au denumiri specifice pentru accesul prin tastatura; Alt+Home/End deruleaza la capetele tabelului cand regiunea are focus. Aceste facilitati nu reprezinta certificare de accesibilitate cu cititor de ecran.

## Anexa finala a rapoartelor PDF (0.92.21)

Modul de calcul, semnificatia coloanelor si istoricul tehnic de generare/revizii apar dupa tabel, intr-o anexa care incepe pe pagina noua. Nu se mai repeta in subsolul fiecarei pagini de pontaj. Numerotarea continua pana la final. Daca explicatiile depasesc o pagina, anexa continua fara trunchiere; istoricul de generare este la sfarsit. Istoricul nominal al operatiunilor ramane in Jurnal modificari.


## Tipuri de absenta si introducere din Planificare

In **Concedii si absente > Categorii de absenta > Adauga categorie de absenta**, definiti codul, denumirea si natura. La **Efect asupra orelor** alegeti:

- **Fara ore lucrate; reduce obligatia lunara**: ziua aprobata nu produce ore lucrate si scade o norma zilnica din Ore lucratoare.
- **Ore lucrate din norma zilnica**: ziua aprobata produce norma zilnica din contract, fara reducerea obligatiei lunare (de exemplu deplasare).
- **Ore lucrate din programul planificat**: ziua aprobata produce durata programului salvat anterior pe acea zi, fara reducerea obligatiei lunare.

Ultimele doua optiuni sunt disponibile pentru natura Alta absenta / deplasare. Pentru odihna si medical nu se acorda ore lucrate. Apoi folositi **Adauga tip de absenta**, completati codul si denumirea si selectati categoria definita. Tipul preia automat regula categoriei; aceasta este afisata in formular.

Categoriile pot fi adaugate, redenumite, dezactivate si reactivate. Lista are filtrul Active/Inactive/Toate, implicit Active. O categorie inactiva nu se poate atribui unor tipuri noi; asocierile existente si istoricul se pastreaza. Denumirea este folosita in selector, filtre, sumar si raportul de absente. Natura (odihna/medical/alta) stabileste evidenta concediului contractual si prioritatea medicalului, independent de numele categoriei. Natura si regula unei categorii folosite in istoric nu se modifica retroactiv; pentru alta regula creati o categorie noua. Categoriile initiale pastreaza regulile existente; migrarea separa automat categoriile cu efecte diferite deja configurate. Orele creditate nu definesc plata sau sporul.

In **Planificare > Grila lunara**, selectati angajatul/angajatii si zilele, apoi **Concediu / absenta pe selectie**. Salvati sau anulati mai intai modificarile nesalvate ale planului. Formularul comun permite alegerea tipului, aprobarii si documentelor, apoi previzualizarea efectelor si confirmarea salvarii. Weekendurile si sarbatorile legale sunt excluse. Efectul medicalului ramane prioritar, inclusiv pe marcile asociate si turele de noapte intersectate.

Programul necesar creditarii trebuie salvat inaintea absentei. Daca lipseste programul ori norma, salvarea este refuzata, fara modificari partiale. Durata creditata se pastreaza chiar daca programul este anulat de absenta; schimbarea aprobarii sau reactivarea nu recalculeaza durata din setarile curente. Zilele in asteptare/respinse nu produc ore creditate. Anularea elimina efectul din totaluri si nu restaureaza programul vechi automat.


## Rapoarte flexibile: SQL, Markdown si coloane proprii

Din **Setari > Definire rapoarte**, adaugati sau duplicati un model. La **Datele raportului** alegeti **Lista garzilor - un rand pe garda**, **Totaluri lunare si coloane calculate** sau **Raport SQL personalizat**. Folositi **Campuri disponibile pentru raport** pentru schema si completati un singur SELECT, ori lasati SQL gol pentru modelul implicit.

Exemplu pentru angajat si data garzii pe fiecare rand:

```sql
SELECT angajat, marca, data, program, inceput, sfarsit, ore
FROM garzi
ORDER BY angajat, data
```

Datele sunt limitate la perioada si filtrele raportului. Parametrii :an, :luna, :angajat_id, :sectie_id, :compartiment_id, :de_la si :pana_la sunt disponibili; :pana_la este prima zi a lunii urmatoare, exclusiva. SQL foloseste vederi de raportare locale, fara conturi, parole sau documente atasate. Nu se pot executa scrieri, PRAGMA ori ATTACH.

**Adauga coloana calculata** defineste codul, denumirea, unitatea, precizia si o formula sau SELECT scalar. Formule acceptate: + - * /, paranteze, ABS, MIN, MAX si ROUND. Exemplu: ROUND(total_ore_lucrate - total_ore_lucratoare, 2). Coloanele se evalueaza in ordinea afisata. O valoare lipsa ramane nedefinita daca nu alegeti explicit rezultatul zero. Pentru SQL per angajat includeti angajat_id in SELECT; il puteti trece la **Coloane ascunse in tabel**.

Catalogul lunar contine zile/ore conform contractului, ore lucratoare/lucrate, total concedii selectabil pe tipuri si categorii, total ore garda si ore eligibile weekend/sarbatori. Numai concediile aprobate din zile lucratoare intra in totaluri. Tipurile de concediu nou definite produc automat campuri concediu_* in catalog. Totalul selectat nu schimba obligatia lunara: deplasarile creditate nu se scad. Garda fara norma nu primeste obligatii de ore inventate.

Alegeti **Tabel automat**, **Markdown** sau **Pozitionare libera**. Markdown suporta titluri, paragrafe, liste, evidentiere si tabele simple; {{tabel}} insereaza lista rezultata. Nu este HTML executabil. Editorul liber permite tragerea campurilor si coordonate exacte in mm. Campurile obisnuite folosesc prima inregistrare; bifati **Repeta elementul pentru fiecare rand de date** si configurati pasul randurilor pentru o structura proprie pe toate inregistrarile. {{tabel}} si campurile repetate sunt alternative, pentru a evita dublarea.

Apasati **Verifica datele si previzualizeaza PDF**, verificati rezultatul, apoi **Salveaza**. Orice modificare necesita reverificare. Modelul activ apare in **Rapoarte**; datele se citesc din nou la generare. Formulele apar optional in anexa finala, conform bifei din Continut; istoricul tehnic ramane la final. Exportul Excel pastreaza tabelul, nu coordonatele vizuale.

Ghidul tehnic din repo, docs/ghid-rapoarte-flexibile.md, contine campurile, exemplele si limitele. Maximum 80 coloane/10000 randuri, cu limite de timp si volum; un aspect care nu incape este refuzat, fara decupare tacita.

### Explicatii optionale in raport

In Setari > Definire rapoarte > Editeaza > Continut, bifa Afiseaza modul de calcul si semnificatia coloanelor include explicatiile in anexa finala PDF si in Excel. Debifati pentru un raport fara explicatii, formule sau SQL. Salvati modelul; la modelele flexibile refaceti previzualizarea inainte de salvare. Modelele noi pornesc debifate; duplicarea pastreaza alegerea, iar modelele existente pastreaza afisarea pana la debifare. Istoricul tehnic ramane separat la final.

### Alinierea antetului si a subsolului PDF flexibil

In Tabel automat si Markdown, cele trei texte din antet apar simultan: stanga, centrat pe pagina si dreapta, fiecare in treimea lui. Textul se imparte automat pe linii in zona aleasa; tabelul incepe dupa cea mai inalta zona. Imaginile isi pastreaza proportiile si se aliniaza in zona lor. Subsolul respecta aceleasi alinieri. Antetul si imaginile se repeta si pe anexa finala, fara suprapunerea calculului/istoricului cu antetul. Pozitionarea libera continua sa foloseasca elementele si coordonatele explicite pentru textul din corp; nu se muta automat elementele deja configurate.

Pentru titlul central al listei de garzi, introduceti textul in Antet > Centru. In Markdown folositi doar {{tabel}} daca nu doriti un al doilea titlu in corp. Etichetele {{an}}, {{luna}} si {{perioada}} se inlocuiesc in texte; pentru sursa flexibila luna este numerica, iar perioada are forma AAAA-LL.

## Formatare si editare libera a rapoartelor

In Setari > Definire rapoarte > Editeaza, deschideti Formatare texte si etichete. Alegeti campul: titlu, introducere/paragrafe Markdown, cele sase zone antet/subsol, corpul tabelului sau capetele de tabel. Puteti alege bold, italic, marime 6-40 pt si aliniere. Marimea0 si alegerea Implicit mostenesc stilul existent. Reseteaza stilul elimina particularizarea campului. Stilurile se pastreaza in model, impreuna cu revizia lui. Pentru o eticheta proprie adaugati codul exact al coloanei din rezultatul SQL (sau codul coloanei raportului standard), apoi denumirile RO/EN. Coloana si eticheta ei pot fi formatate separat. In Pozitionare libera, elementele au si bold/italic/aliniere, iar marimea ramane in campul Font al elementului. Formatarea este pe camp/celula, nu un editor Word pentru fragmente arbitrare de caractere.

Pentru un raport deja generat: Rapoarte > Genereaza si previzualizeaza > Editeaza textele si celulele raportului. Modificati titlul, antetul/subsolul, introducerea, etichetele sau celulele. Focalizati un camp pentru a-i alege stilul. Tabelul de editare are25 randuri pe pagina; modificarile se pastreaza cand navigati intre paginile editorului. Celulele accepta text pe mai multe linii.

Aplica si actualizeaza PDF valideaza toate modificarile impreuna si creeaza o copie noua pentru exportul PDF/Excel. Pana la aplicare, PDF-ul afisat este cel anterior si exportul este dezactivat. Renunta la modificari restabileste ultima copie aplicata. Copia este marcata drept personalizata; detaliile autor/moment/identificator sunt in istoricul de la final si in jurnalul aplicatiei, cu valorile/stilurile inainte si dupa. Istoricul si calculele nu pot fi sterse din editorul de celule. Maximum1000 schimbari si2MiB per aplicare,4000 caractere per camp. O copie care nu incape pe pagina este refuzata; originalul ramane disponibil.

Modificarea unei celule din raport nu actualizeaza pontajul sau planificarea si nu recalculeaza alte celule/totaluri. Pentru corectarea datelor operationale folositi meniul lor si regenerati raportul. Editarile copiei apartin acestei livrari, nu modelului; salvati PDF/Excel inainte de inchidere. Regenerarea din model produce din nou valorile sursa. Stilurile si etichetele salvate in model se reutilizeaza la generari viitoare.

## Bold pentru weekend/sarbatori si grupuri la limita lunii

In definitia raportului flexibil, zona Zile speciale si intervalul raportului:

1. Folositi SQL-ul actualizat exemplul SQL de mai jos (garzi-lunar.sql), care include data completa in data_calendar.
2. Introduceti data_calendar la Coloane ascunse pentru a pastra doar Data, Ziua, Nume si prenume, Observatii pe document.
3. La Coloana cu data completa alegeti/scrieti data_calendar.
4. Bifati Bold pentru sambata si duminica si/sau Bold pentru sarbatori configurate. Se evidentiaza randul pe baza datei complete, inclusiv cand coloana este ascunsa; nu se deduce data din textul zilei sau din numarul1-31. Stilurile explicite ale unei coloane/celule pot suprascrie stilul mostenit.
5. Bifați separat **Include grupurile de zile libere la începutul lunii** și **Include grupurile de zile libere la finalul lunii**. Fiecare opțiune include zilele libere consecutive imediat înainte sau după lună, chiar dacă ziua de la marginea din interiorul lunii este lucrătoare. Extinderea se oprește la prima zi lucrătoare din afara lunii. SQL-ul trebuie sa foloseasca :de_la si :pana_la pentru interval. Doar filtrele :an/:luna nu includ automat datele din alta luna.
6. Refaceti previzualizarea si salvati modelul.

Previzualizarea raportului flexibil arată intervalul solicitat și, când rezultatul are o coloană cu date complete, intervalul din rânduri. Datele vizibile provenite din luna vecină sunt marcate și în export. Dacă lipsesc sărbători lângă o margine bifată, puteți deschide calendarul anului indicat fără a pierde filtrele raportului. După o modificare în calendar, generați din nou raportul. Secțiunea **Timpi de generare** arată durata pregătirii datelor, interogărilor SQL și generării PDF.

Calendarul de sarbatori configurat este sursa regulii. Pentru noiembrie2026, intervalul complet este31octombrie-1decembrie (inceputul lunii este duminica). Pentru decembrie2026 este28noiembrie-31decembrie: grupul28-30noiembrie/1decembrie se pastreaza integral. Nu se sare peste o zi lucratoare pentru a adauga alte sarbatori indepartate. Limita tehnica este366 zile suplimentare, cu eroare explicita pentru un calendar excesiv. Textul {{de_la}} arata prima data inclusa si {{pana_la}} ultima data inclusa; parametrul SQL :pana_la este prima data exclusa. Titlul poate continua sa indice luna aleasa. Totalurile contractuale si cele din catalogul lunar raman ale lunii selectate; lista garzilor poate acoperi intervalul extins.

exemplul SQL de mai jos (garzi-lunar.sql) arata zilele cu garzi inregistrate. Pentru un tabel care arata toate zilele intervalului, inclusiv randuri goale unde nu exista garda, folositi varianta exemplul calendarului complet de mai jos (garzi-lunar-calendar.sql). Ambele folosesc data_calendar pentru bold si aceiasi parametri de interval.

### SQL complet: numai zilele cu garzi

```sql
SELECT
  CAST(strftime('%d', g.data) AS INTEGER) AS data,
  CASE strftime('%w', g.data)
    WHEN '0' THEN 'Duminică'
    WHEN '1' THEN 'Luni'
    WHEN '2' THEN 'Marți'
    WHEN '3' THEN 'Miercuri'
    WHEN '4' THEN 'Joi'
    WHEN '5' THEN 'Vineri'
    WHEN '6' THEN 'Sâmbătă'
  END AS ziua,
  g.angajat AS nume_si_prenume,
  substr(g.inceput, 12, 5) || ' - ' || substr(g.sfarsit, 12, 5)
    || CASE WHEN substr(g.sfarsit, 1, 10) <> g.data
       THEN ' (' || strftime('%d.%m.%Y', g.sfarsit) || ')'
       ELSE '' END AS observatii,
  g.data AS data_calendar
FROM garzi g
WHERE g.data >= :de_la AND g.data < :pana_la
ORDER BY g.inceput, g.angajat, g.marca, g.rowid;
```

### SQL complet: toate zilele, inclusiv cele fara garda

```sql
SELECT
  CAST(strftime('%d', c.data) AS INTEGER) AS data,
  CASE strftime('%w', c.data)
    WHEN '0' THEN 'Duminică'
    WHEN '1' THEN 'Luni'
    WHEN '2' THEN 'Marți'
    WHEN '3' THEN 'Miercuri'
    WHEN '4' THEN 'Joi'
    WHEN '5' THEN 'Vineri'
    WHEN '6' THEN 'Sâmbătă'
  END AS ziua,
  COALESCE(g.angajat, '') AS nume_si_prenume,
  CASE WHEN g.inceput IS NULL THEN '' ELSE substr(g.inceput, 12, 5) || ' - ' || substr(g.sfarsit, 12, 5)
    || CASE WHEN substr(g.sfarsit, 1, 10) <> c.data
       THEN ' (' || strftime('%d.%m.%Y', g.sfarsit) || ')'
       ELSE '' END END AS observatii,
  c.data AS data_calendar
FROM calendar c
LEFT JOIN garzi g ON g.data = c.data
WHERE c.data >= :de_la AND c.data < :pana_la
ORDER BY c.data, g.inceput, g.angajat, g.marca, g.rowid;
```


## Mai multe programe in aceeasi zi (0.92.31)

In Planificare deschide sumarul angajatului (butonul de langa nume sau Adauga program pe zi). Pentru data dorita apasa Adauga program pe zi, alege programul si salveaza. Repeta pentru al doilea interval. Fiecare program are selector si eliminare separate. De exemplu15:00-22:00 si22:00-07:00 pot coexista pe aceeasi marca; intervalele care se suprapun sunt refuzate inclusiv peste miezul noptii si limita lunii. Categoria angajatului trebuie sa permita fiecare program.

Grila afiseaza codurile impreuna, de exemplu IN9+S7; calculul foloseste intervalele individuale, nu un total manual. Pentru o celula cu mai multe programe, foloseste sumarul pentru modificare, astfel incat o actiune rapida sa nu inlocuiasca accidental celelalte pozitii.

Previzualizeaza si publica planul. Publicarea oricarei pozitii include toate programele active ale aceleiasi marci si zile, chiar daca sunt din sectiuni diferite. Repetarea publicarii nu dubleaza orele. Anularea unui program publicat retrage numai acel cod din Pontaj, daca proiectia publicata nu a fost modificata manual. Restul programelor se pastreaza. Modificarea unui program necesita republicarea setului.

Concediile si medicalul isi pastreaza prioritatea. Medicalul elimina toate intervalele afectate ale persoanei, inclusiv intreaga tura nocturna intersectata, pe toate marcile asociate. Un interval din ziua precedenta care nu intersecteaza medicalul ramane. Absenta cu ore creditate dupa PROGRAM insumeaza duratele programelor zilei.

Rapoartele flexibile pe sursa garzi afiseaza cate o inregistrare per interval. In graficul lunar codurile aceleiasi zile apar impreuna; totalurile insumeaza toate intervalele. Nu se schimba procentele si regulile de plata.

Programele normale explicite pot fi selectate impreuna cu alte programe permise, dar NORMAL/LUCRATOARE se aplica numai in zile lucratoare, fara weekend si sarbatori legale. Codurile individuale raman de maximum16 caractere; proiectia mai multor programe poate avea maximum1024.

## Editor vizual pentru rapoarte (0.92.33)

Rapoartele SQL (Setari > Definire rapoarte, sursele SQL liber, Lista garzi si Calcule lunare) au un aspect nou: **Editor vizual (pdfme)**.

1. Scrieti interogarea SQL.
2. La **Aspect** alegeti **Editor vizual (pdfme)**. Aplicatia ruleaza SQL-ul si pregateste singura un sablon de pornire: antet in trei zone, titlu, tabelul cu datele si numarul paginii jos, pe fiecare pagina. Identificatorul intern `angajat_id` se ascunde din tabel.
3. Apasati **Deschide editorul vizual**. Editorul se deschide pe tot ecranul. Pe pagina trageti si redimensionati elementele; proprietatile (font, marime, aliniere, culori) sunt in panoul din dreapta, **Elementele paginii**. Elemente noi (text, imagine, linie, dreptunghi) se adauga din bara din stanga. Bara de sus are **Campuri disponibile** (clic pe un camp il copiaza, apoi il lipiti in text), **Fonturi din Windows**, **Actualizeaza tabelul din SQL** si **Verifica datele si previzualizeaza PDF**, care arata PDF-ul in fila **Previzualizare PDF**. **Gata** va intoarce la formular.
4. Tabelul numit `tabel` primeste randurile din SQL si continua singur pe paginile urmatoare, cu antetul repetat. Numarul de coloane din capul tabelului trebuie sa fie egal cu numarul de coloane din SQL. Daca schimbati SQL-ul, apasati **Actualizeaza tabelul din SQL**: coloanele ramase isi pastreaza titlul si latimea, cele noi se adauga, iar restul paginii nu se schimba. **Sablon nou din coloanele SQL** reface toata pagina.

   În fila de editare a paginii, apasă **Distribuie automat coloanele**. Dacă ai schimbat coloanele, actualizează întâi tabelul din SQL. Zilele primesc spațiu egal, iar numele primesc mai mult loc decât marca. Tabelul își păstrează lățimea. Pentru a anula distribuirea, apasă **Revino la lățimile anterioare** înainte de următoarea modificare. Verifică PDF-ul înainte de salvare.
5. In texte puteti folosi variabile intre acolade: `{titlu}`, `{perioada}`, `{an}`, `{luna}`, `{generat_la}`, `{data_curenta}` (data de azi, fara ora), `{antet_stanga}`, `{antet_centru}`, `{antet_dreapta}`, `{subsol_stanga}`, `{subsol_centru}`, `{subsol_dreapta}` si orice coloana din SQL (valoarea de pe primul rand). `{currentPage}` si `{totalPages}` dau pagina curenta si numarul de pagini.
6. Apasati **Verifica raportul** pentru previzualizare, apoi salvati modelul.

**Fonturi din Windows (0.92.34).** In bara editorului, la **Fonturi din Windows**, scrieti sau alegeti un font instalat (de exemplu Arial, Calibri, Times New Roman) si apasati **Adauga fontul**. Majusculele nu conteaza: „arial” gaseste „Arial” (0.92.84). Fontul apare apoi in lista de fonturi din panoul elementului. Pentru bold sau italic alegeti varianta fontului, de exemplu **Arial Bold**. Lista arata doar fonturile a caror licenta permite includerea in PDF. Fontul este inclus in PDF, deci documentul arata la fel pe orice calculator. Daca deschideti raportul pe un calculator care nu are fontul, aplicatia foloseste fontul Go si afiseaza un avertisment.

PDF-ul arata la fel ca in editor. Explicatiile si istoricul tehnic sunt adaugate de aplicatie intr-o anexa la final si nu pot fi sterse din editor. Exportul Excel ramane din rezultatul SQL. Din 0.92.36 editorul este in romana. In acest aspect formularul ascunde formatarea pe campuri: fonturile si stilurile se aleg pe pagina; raman etichetele coloanelor, care dau titlurile tabelului. Din 0.92.37 boldul pentru weekend si sarbatori (Continut > Zile speciale) si celulele editate in raportul generat apar si in PDF-ul editorului vizual. Varianta aldina a unui font Windows (de exemplu Arial Bold) se foloseste automat daca este instalata; altfel textul ramane in fontul normal.

## Prefixul angajatului (0.92.35)

Fiecare angajat poate avea un prefix (titulatura) afisat inaintea numelui, de exemplu **Dr. Popescu Ion**.

1. **Lista de prefixe** este in Setari, langa Functii, la **Prefixe**. Aplicatia porneste cu Dr., Biol., Chim., Farm., As., Ing., Ec. si Psih. Le puteti redenumi, adauga altele sau dezactiva. Forma engleza porneste identica cu cea romana; completati-o daca rapoartele in engleza au nevoie de alta forma.
2. **In fisa angajatului**, campul **Prefix** sta inaintea numelui. Prefixul este optional: alegeti **Fara prefix** pentru personalul fara titulatura.
3. **Unde apare:** in rapoarte (PDF si Excel), in lista de angajati si in selectoarele cu angajati. In grilele Pontaj si Planificare apare doar numele.
4. **Marca de garda** fara prefix propriu il afiseaza pe al marcii principale. Daca alegeti un prefix chiar pe marca de garda, se foloseste acela.
5. Un prefix dezactivat ramane la angajatii care il au deja, dar nu mai poate fi ales pentru altii. Un prefix folosit nu poate fi sters.

In rapoartele SQL, tabelul `angajati` are coloana `prefix`, iar coloana `angajat` contine numele cu prefix. Coloanele `nume` si `prenume` raman fara prefix.

### Prefixul la import si in asistentul AI (0.92.46)

- **Import:** sablonul de angajati are coloana optionala **Prefix**. Scrieti prefixul asa cum apare in Setari › Prefixe; majusculele si punctul nu conteaza (Dr., dr, DR. sunt acelasi prefix). Un prefix care nu exista sau este dezactivat apare ca eroare pe rand si nu se creeaza automat: adaugati-l sau activati-l in Setari, apoi reluati importul. La actualizarea angajatilor existenti, o celula **Prefix** goala pastreaza prefixul pe care angajatul il are deja.
- **Asistentul AI** gaseste angajatul si dupa nume cu prefix („Dr. Popescu Ion”), si fara prefix, si afiseaza prefixul in liste si in confirmari.

## Rapoartele standard in SQL (0.92.38)

In rapoartele SQL puteti folosi acum rezultatul rapoartelor standard ca tabele: `pontaj_lunar`, `pontaj_detaliat`, `fisa_individuala` (cere un angajat ales), `absente_anuale` si `grafic_garzi`. Valorile sunt calculate exact ca in rapoartele standard; SQL-ul doar alege coloanele, ordinea si randurile. Zilele lunii sunt coloanele `z01` ... `z31` (in lunile mai scurte ultimele sunt goale).

Exemplu: `SELECT rand, angajat, marca, z01, z02, z03 FROM pontaj_lunar ORDER BY rand`. Pastrati coloana `rand` si treceti-o la **Coloane ascunse**: asa raportul preia titlurile coloanelor, culorile de weekend si absenta, randurile de grup si explicatiile coloanelor.

Daca o coloana nu se potriveste, mesajul de eroare o numeste (0.92.83): de exemplu „Coloana ascunsă «rand» nu există în rezultatul SQL” cand ati trecut `rand` la **Coloane ascunse**, dar nu e in SELECT. Aliasurile din SQL au doar litere fara diacritice, cifre si underscore (`AS nume_complet`); titlul afisat in raport, cu spatii si diacritice („Nume și prenume”), se scrie in formular.

### Modelele standard in editorul vizual (0.92.39)

In lista de modele apar cinci modele noi, cu „(editor vizual)” in nume: pontaj lunar, pontaj detaliat, fisa individuala, evidenta absentelor si grafic garzi. Dau aceleasi valori ca modelele vechi, dar pagina se poate schimba in editorul vizual, iar coloanele din SQL. Titlurile coloanelor apar in limba raportului, zilele de weekend si sarbatorile sunt colorate ca inainte, iar in lunile cu mai putin de 31 de zile coloanele in plus nu apar. Imaginile din antetul modelelor vechi nu sunt preluate; le puteti adauga ca imagine in editorul vizual. Modelele vechi raman disponibile pana la conversia lor.

## Toate rapoartele in editorul vizual (0.92.42)

Din aceasta versiune toate rapoartele folosesc editorul vizual. La prima deschidere a rapoartelor dupa actualizare, aplicatia trece automat modelele vechi pe editorul vizual si afiseaza un anunt cu numarul lor:

- **modelele standard** (pontaj lunar, detaliat, fisa individuala, absente, grafic garzi) dau aceleasi valori, titluri si antete, cu aspectul clasic;
- **modelele cu aspect Tabel** primesc un sablon care urmeaza singur coloanele SQL;
- **modelele cu Markdown sau Pozitionare libera** se transforma aproximativ: titlurile, paragrafele si listele devin texte, iar elementele repetate pe fiecare rand devin un tabel. Anuntul spune ce s-a aproximat; verificati aceste modele in editorul vizual.

Versiunea veche a fiecarui model ramane in **Jurnal modificari**. Daca un model nu se poate converti, anuntul il numeste si conversia se reia la urmatoarea deschidere. Modelele noi folosesc o sursa SQL; daca un model nu are inca sablon, **Verifica raportul** il creeaza din coloanele SQL.

### Antetul pe fiecare pagina (0.92.43)

In rapoartele din editorul vizual, antetul (stanga, centru, dreapta) si titlul apar pe fiecare pagina, iar tabelul continua sub ele, ca in rapoartele de dinainte. Sablonul nou din coloanele SQL le pune automat astfel; intr-un sablon facut inainte de aceasta versiune puteti apasa **Sablon nou din coloanele SQL** pentru acelasi aspect.

### Baza deschisa cu o versiune mai veche (0.92.44)

Daca porniti o versiune mai veche a aplicatiei pe date deja folosite de o versiune mai noua, aplicatia nu le deschide si afiseaza un mesaj: o versiune veche nu cunoaste schimbarile facute de cea noua si ar putea strica datele. Porniti versiunea mai noua. Fiecare actualizare a bazei este notata, cu versiunea aplicatiei care a facut-o.

### Aplicatia deschisa de doua ori (0.92.45)

Daca porniti aplicatia a doua oara pe acelasi folder (de exemplu de pe alt calculator, din acelasi stick sau folder partajat), a doua copie se deschide **doar in citire**: un banner arata pe ce calculator, de catre cine si de cand este deschisa prima. In a doua copie puteti consulta datele si rapoartele, dar nu puteti salva. Inchideti prima copie, apoi reporniti-o pe a doua pentru a lucra normal. Daca prima copie abia porneste sau actualizeaza datele, a doua cere sa asteptati.

## De ce un total nu se calculează (0.92.49)

Un total afișat „—” nu este zero: aplicația nu îl poate calcula fără să inventeze o regulă. Treceți cu mouse-ul peste „—” ca să vedeți motivul. Deasupra grilei, rândul **„… valori nu se pot calcula. Vezi de ce”** le grupează pe toate pentru luna afișată.

| Motiv | Ce faceți |
| --- | --- |
| Coloana nu are regulă de calcul | Configurați-o în Setări › Configurare pontaj, cu regula primită de la contabilitate. |
| Un cod nu este program și nici număr de ore | Corectați celula sau adăugați programul în Setări › Schimburi. |
| Programul are pauză | Regula de scădere a pauzei nu e stabilită încă. Dacă programul nu are pauză, puneți pauza 0 în Setări › Schimburi. |
| Absența se creditează cu ore, dar orele lipsesc | Completați norma zilnică a angajatului sau programul planificat în ziua respectivă. |

În **Setări › Configurare pontaj**, un factor în afara limitelor (0,01–10) sau o sursă fără coduri alese sunt marcate sub câmp, iar salvarea nu pornește până la corectare.

## Planul asistentului AI: starea și reluarea (0.92.50)

- Sub titlul planului apare **Starea planului**: în editare, pregătit pentru confirmare, trebuie verificat din nou, aplicat sau anulat. Aceeași stare apare și în lista planurilor, când sunt mai multe.
- Cât planul nu e complet, sub el apare lista a ceea ce lipsește (persoanele, programul, perioada, zilele, ce se întâmplă cu celulele completate). Apăsați un element ca să ajungeți la câmpul lui. O perioadă greșită e explicată lângă data în cauză.
- Dacă datele se schimbă între previzualizare și confirmare, cererea rămâne completată și apare butonul **Actualizează previzualizarea**. După actualizare, verificați din nou modificările și bifați confirmarea.
- Dacă părăsiți planul cât are o previzualizare și reveniți, previzualizarea nu se reia automat: o refaceți pe datele actuale. Astfel nu se confirmă o previzualizare veche.
- Rezumatul arată separat persoanele, lunile, celulele noi, înlocuirile, cele identice, cele ocupate și cele excluse. Când se înlocuiesc celule deja completate, apare un avertisment.
- În **Opțiuni motor**, pe lângă modelul activ și limita de context, apare consumul ultimei cereri, dacă motorul îl raportează.

## Concedii și absențe: zilele și cererile (0.92.52)

- Ecranul se deschide pe **Zile înregistrate**. Dacă alegeți altă filă (de exemplu Sumar pe angajat), aplicația o ține minte pe acest calculator.
- Deasupra tabelului, **Pe zile / Pe cereri** schimbă afișarea. **Pe cereri** arată câte un rând pentru fiecare cerere (după documentul atașat sau numărul de înregistrare), cu perioada, numărul de zile și starea aprobării. Zilele fără cerere apar grupate pe intervale apropiate, cu mențiunea „fără cerere înregistrată”.
- **Selectează zilele** marchează toate zilele cererii; apoi folosiți butoanele de deasupra pentru a completa cererea/aprobarea sau pentru a anula zilele.

## Setări mai compacte (0.92.53)

- Filele din partea de sus a Setărilor stau pe un singur rând; dacă nu încap, derulați-le orizontal sau folosiți submeniul din bara laterală, care le conține pe toate.
- În **Configurare pontaj**, codurile (programe sau tipuri de absență) pentru o coloană se aleg apăsând butoanele cu codurile; un buton apăsat e marcat ca ales. Țineți mouse-ul pe un cod ca să-i vedeți numele complet. Butoanele se pot folosi și cu tastatura (Tab, apoi Enter sau Spațiu).

## Coloanele Pontajului (0.92.57)

Grila Pontaj arată în dreapta aceste totaluri pe lună. Țineți mouse-ul pe codul coloanei ca să vedeți numele complet.

| Cod | Ce numără |
| --- | --- |
| OL | Orele salvate în Pontaj, plus orele zilelor de formare profesională (FMP). Delegațiile nu intră. |
| CO | Zilele de concediu de odihnă. |
| CM | Zilele de concediu medical. |
| CFP | Zilele de concediu fără plată. |
| CVE | Zilele oricărui alt tip de absență în afară de CO, CM, CFP, DLG și FMP (evenimente speciale). |
| DLG | Zilele de delegație. |
| FMP | Zilele de formare profesională. |

Aplicația mai calculează, fără să le afișeze în grilă:

- **TZLN**, zilele lucrătoare nete: zilele lunii, fără weekenduri și fără sărbătorile legale care cad luni–vineri;
- **TOCN**, orele datorate pe lună: TZLN × norma zilnică a angajatului. Concediile nu o scad. Pentru gărzi și contractele fără normă zilnică nu se calculează.

Regulile fiecărei coloane se văd și se pot ajusta în **Setări › Configurare pontaj**. Dacă un tip de absență (de exemplu CFP) nu există în **Concedii și absențe › Tipuri de absență**, coloana lui apare „—”, cu motivul afișat.

### Coduri de absență redenumite (0.92.58)

La prima pornire a versiunii 0.92.58, aplicația redenumește automat codurile: **CEV → CVE**, **CFS → CFP**, **DEPL → DLG**, **FP → FMP**, cu toate zilele înregistrate. Denumirea, categoria și efectul tipului rămân aceleași. Dacă aveați deja și codul vechi și pe cel nou, aplicația nu le amestecă: verificați în **Concedii și absențe › Tipuri de absență** și unificați-le manual. Dacă ați scris rapoarte cu SQL propriu care pomenesc codurile vechi (de exemplu `'CEV'`), înlocuiți-le cu cele noi.

### TZLN și TOCN în rapoartele SQL (0.92.59)

În rapoartele scrise cu SQL, tabelul **pontaj_totaluri** conține pe fiecare angajat coloanele `ol`, `co`, `cm`, `cfp`, `cve`, `dlg`, `fmp`, `tzln` și `tocn`. Ele nu apar în niciun raport până nu le cereți explicit, de exemplu:

```sql
SELECT p.angajat, p.ol, p.tocn, p.ol - p.tocn AS diferenta
FROM pontaj_totaluri p ORDER BY p.angajat
```

### Dezactivarea unui model de raport și fișa individuală (0.92.60)

- Pentru a activa sau dezactiva un model, deschideți-l în **Setări › Definire rapoarte**, bifați sau debifați **Activ** și salvați. Schimbarea stării nu mai cere previzualizare.
- Când SQL-ul modelului folosește fișa individuală, sub **Verifică datele** apare câmpul **Angajat**: alegeți persoana pentru care se face previzualizarea (implicit primul angajat activ).

### Densitate și mărire (0.92.62)

- **Mărire interfață** (butoanele − 100% + din antet, Ctrl+−, Ctrl++, Ctrl+0) mărește sau micșorează tot ecranul.
- **Densitate** (Compact / Normal / Aerisit, deasupra grilelor Pontaj și Planificare) schimbă doar înălțimea rândurilor grilei.
- Datele apar peste tot în forma „1 oct. 2026”; banda de selecție arată numele persoanelor alese.

### Bara de unelte din Pontaj (0.92.65)

Deasupra grilei sunt perioada, **Salvează schița** și **Închide luna**, apoi căutarea, **Filtre**, **Completare** și **Mai multe ▾**. În **Mai multe** găsiți Precompletează zile lucrătoare, După categorii, Exportă registrul lunii în Excel, Asistent AI, Densitate și Ajutor. Starea angajaților (Active / Inactive / Toate) și filtrele profesionale sunt în panoul **Filtre**; numărul de pe buton arată câte filtre sunt active. Selecția curentă apare în bara de deasupra legendei.

### Vederea Totaluri în Pontaj (0.92.66)

Butoanele **Zile / Totaluri** din bara Pontajului schimbă vederea. **Totaluri** ascunde zilele lunii și arată toate coloanele de total (OL, CO, CM, CFP, CVE, DLG, FMP) lângă numele angajaților, ca să le vedeți dintr-o privire. **Zile** revine la grila obișnuită. Aplicația ține minte vederea aleasă pe acest calculator.

### Setări › General pe file (0.92.67)

Pagina **General** are patru file: **Normă și structură** (norma întreagă, secțiile, compartimentele), **Nomenclatoare** (grupuri, funcții, prefixe și celelalte liste), **Copii de siguranță** și **Despre**. Aplicația ține minte ultima filă aleasă. Blocul **Verificarea configurării** se deschide singur când există puncte de verificat și arată câte sunt.

## Gărzile în totaluri (0.92.71)

Pe rândul **mărcii de gardă** al unei persoane:

- **ZNL** nu se calculează (apare „—”);
- **Ore gardă 200%** sunt orele de gardă care cad sâmbăta, duminica sau într-o sărbătoare legală;
- **Ore lucrătoare** = total ore − ore gardă 200%.

Pe celelalte rânduri, totalurile rămân ca înainte. Aceste reguli se aplică și în rapoartele Pontaj lunar și Pontaj detaliat.

## Antetul rapoartelor în editorul vizual (0.92.72)

Antetul (cele trei zone și titlul) și subsolul (inclusiv numărul paginii) se repetă pe fiecare pagină a raportului și apar în editor pe marginea roșie, unde nu pot fi selectate. Pentru a le schimba:

1. În editorul vizual apăsați **Editează antetul**. Elementele antetului și subsolului apar pe pagină, în lista **Elementele paginii**.
2. Mutați, modificați sau ștergeți elementele, de exemplu:
   - ștergeți **Titlu** dacă nu aveți nevoie de el (tasta Delete);
   - pentru data de azi, scrieți în textul titlului `{titlu} · {data_curenta}` sau adăugați un text nou cu `{data_curenta}`.
   Elementele adăugate acum se repetă și ele pe fiecare pagină.
3. Apăsați **Gata cu antetul**. Elementele revin pe margine, marginea se potrivește după antet, iar tabelul coboară singur sub antet dacă e nevoie. **Verifică** sau **Gata** fac același lucru automat.
4. Salvați modelul.

## Zilele libere și codurile absențelor (0.92.73)

Când o persoană nu are ore într-o zi:

- **sâmbăta, duminica și sărbătorile legale** rămân goale și sunt marcate distinct: hașurate în grila Pontaj (legenda **Zi liberă întreagă**), cu o nuanță mai închisă în rapoartele PDF. Regula se aplică și când ziua intră într-un concediu: un CO de vineri până luni apare ca `CO`, gol, gol, `CO`;
- **zilele lucrătoare cu absență** arată codul absenței (CO, CM, CFP…) în loc de 0, în toate rapoartele.

Dacă persoana are ore în acea zi (de exemplu o gardă în weekend), se văd orele. Totalurile nu se schimbă.

## Formatul și orientarea rapoartelor din editorul vizual (0.92.75)

**Setări de pagină** (format A4/A3, orientare Portret/Peisaj) dau pagina raportului și în editorul vizual. Când le schimbați, pagina din editor se potrivește: elementele se întind pe noua lățime, iar subsolul rămâne jos. Verificați apoi raportul și reglați în editor elementele așezate liber, dacă e nevoie.

Dacă deschideți un model mai vechi a cărui pagină nu se potrivește cu Setări de pagină, aplicația o potrivește singură și afișează un mesaj; salvați modelul ca să păstrați schimbarea.

## Bara Planificării (0.92.78)

În **Planificare**, anul, luna, modurile de afișare, stadiul planului (nesalvate, de publicat, publicate) și **Salvează planul** stau pe un singur rând. Acțiunile folosite mai rar sunt în meniul **Mai multe ▾**: **Raport gărzi**, **Reguli pontaj** (cu numărul regulilor încălcate), **Deschide în Pontaj**, **Reîncarcă** și densitatea grilei. Meniul se închide după alegere sau cu tasta Escape. Lista regulilor încălcate se poate plia din titlul ei.

## Culorile programelor (0.92.79)

Fiecare program (tură, gardă) are o culoare, folosită ca fundal al celulelor:

- în **Planificare**, pe celulele planificate (legenda **Culori programe** arată programele lunii, iar butoanele programelor speciale au mostra culorii);
- în **Pontaj**, pe celulele cu codul programului (din 0.92.85 și aici legenda **Culori programe**, lângă celelalte marcaje ale grilei);
- în **rapoartele PDF** (Pontaj lunar, Pontaj detaliat, Fișa individuală, Grafic gărzi).

Culoarea se alege în **Setări › Programe**, la editarea programului: debifați **Implicită după tip** și alegeți culoarea. Fără alegere, culoarea vine din tipul programului: Normal – albastru, Tură – piersică, Noapte – lavandă, Gardă – roz.

Absențele și zilele libere întregi își păstrează marcajul. Selecția și avertismentele rămân vizibile peste culoare.

**În rapoartele SQL (0.92.86).** Tabelele `garzi`, `garzi_zile`, `planificare` și `programe` au coloana `culoare`, cu culoarea programului. În formularul raportului, la **Culori din date**:

1. scrieți `culoare` la **Fundal din coloana** (coloana trebuie să fie în SELECT);
2. opțional, la **Colorează coloanele**, scrieți coloanele care primesc culoarea, de exemplu `nume_complet, observatii`; gol înseamnă tot rândul.

Coloana de culoare nu apare în raport, iar culorile se văd în PDF-ul din editorul vizual. Exemplu pentru gărzi: `SELECT data, angajat, program, culoare FROM garzi ORDER BY data`. Dacă aveți un raport cu `SELECT * FROM garzi`, coloana `culoare` apare acum în el; treceți-o la **Fundal din coloana** sau la **Coloane ascunse**.

## Tipuri de absență noi și totalurile (0.92.80)

Dacă ați creat tipul **FMP** (sau CFP, DLG) după ce ați salvat **Configurare pontaj**, aplicația îl adaugă singură în reguli: zilele lui apar în coloana proprie, nu în CVE, iar orele FMP intră în OL. Regulile completate se văd în **Setări › Configurare pontaj**.

În raportul **Pontaj detaliat**, coloanele de total folosesc denumirile noi: **CVE**, **CFP**, **FMP** și **DLG** (în locul CEV, CFS, Form. prof. și Deleg.), cu aceleași valori ca în Pontaj. Modelele SQL salvate continuă să funcționeze cu vechile nume de coloane (`total_CEV`, `total_form_prof` etc.).

## Istoricul normei și al concediului (0.92.92)

Când norma zilnică sau dreptul la concediu al unui angajat se schimbă de la o anumită dată, nu modificați valorile din fișă: adăugați o **schimbare**. Astfel, lunile de dinainte se calculează în continuare cu valorile vechi.

1. Deschideți fișa angajatului (**Angajați › Editează**) și extindeți **Istoric normă și concediu**.
2. Alegeți data la **Valabilă de la**.
3. Completați **Normă zilnică nouă (ore)**, de exemplu `4` sau `7,5`, și/sau **Concediu nou (zile/an)**. Un câmp gol înseamnă „neschimbat”.
4. Apăsați **Adaugă schimbarea**. Schimbarea se salvează imediat.

Cum se aplică:

- valorile din fișă sunt cele de dinaintea primei schimbări;
- **norma** se aplică pe zile: într-o lună cu schimbare, zilele dinainte au norma veche, iar cele de după, norma nouă (Ore lucrătoare, L FIN, precompletare);
- **dreptul la concediu** se calculează proporțional cu zilele din an în care a fost valabilă fiecare valoare, rotunjit (de exemplu 21 de zile până la 30 iunie și 25 de la 1 iulie dau 23 de zile pe acel an);
- o schimbare nu poate începe într-o lună închisă sau înaintea ei; redeschideți întâi luna, cu motiv.

În rapoartele SQL, tabelul `istoric_contract` conține schimbările, iar `angajati.concediu_zile_an` este dreptul pe anul raportului.

## Turele din nopțile cu schimbarea orei (0.92.93)

De două ori pe an ora se schimbă: în ultima duminică din octombrie, ora 04:00 devine 03:00, iar în ultima duminică din martie, ora 03:00 devine 04:00. O tură de noapte 19–07 durează atunci efectiv 13 ore, respectiv 11 ore.

În **Setări › Configurare pontaj**, la **Turele din nopțile cu schimbarea orei**, alegeți:

- **Durata din program** (implicit): tura are mereu durata din program, de exemplu 12 ore;
- **Orele efective**: tura se numără de la ora de început până la ora de sfârșit de pe ceas, adică 13 ore în octombrie și 11 ore în martie.

Apoi apăsați **Salvează**. Alegerea ține de regulile unității; dacă nu sunteți siguri, întrebați contabilitatea.

De reținut:

- se schimbă doar turele din programe cu oră de început; orele scrise de mână, absențele și norma rămân la fel;
- cu împărțirea pe zile calendaristice, tura se împarte la miezul nopții, ora României (de exemplu 5 ore sâmbătă și 8 ore duminică în octombrie);
- opțiunea nu se poate schimba cât timp o lună cu schimbarea orei (martie sau octombrie) este închisă; redeschideți întâi luna, cu motiv;
- cu **Orele efective**, legenda rapoartelor de pontaj spune cum au fost numărate aceste nopți.

## Limba interfeței și a rapoartelor (0.92.95)

În **Setări › General**, fila **Limbă**:

- **Limba interfeței**: se păstrează la următoarea pornire. O puteți schimba și din bara laterală;
- **Limba implicită a rapoartelor**: **La fel ca interfața** (implicit), **Română** sau **English**. Ecranul **Rapoarte** pornește cu această limbă, dar puteți genera orice raport în altă limbă;
- **Texte netraduse**: câte texte nu sunt traduse în fiecare limbă; acestea apar în limba implicită.

Alegerile se păstrează în folderul `karios`, lângă program, deci călătoresc împreună cu stickul.

## Rapoarte cu o pagină nouă pentru fiecare secție (0.92.97)

În **Rapoarte**, când alegeți toate secțiile, toate departamentele și toți angajații, apare bifa **O pagină nouă pentru fiecare secție**. Cu ea, fiecare secție începe pe o pagină nouă, iar angajații fără secție apar la final, la „Fără secție”.

- fiecare secție are antetul și numerotarea ei („Pagina 1 din 2” se reia la fiecare secție);
- generarea durează mai mult, pentru că raportul se face pe rând pentru fiecare secție;
- exportul Excel conține toți angajații, pe o singură foaie;
- opțiunea nu apare la rapoartele SQL personalizate și la fișa individuală.

## Exportul Excel în limba rapoartelor (0.92.98)

Exportul Excel din **Pontaj** folosește limba implicită a rapoartelor, aleasă în **Setări › General › Limbă**. În engleză se traduc titlurile, foile, lunile și antetele coloanelor. În română fișierul rămâne la fel ca înainte.

## Corectarea textelor și limbi noi (0.92.108)

Textele aplicației se pot corecta, iar o limbă nouă se poate adăuga, fără o versiune nouă a programului. În **Setări › General › Limbă**, la **Traduceri din folder**:

1. Alegeți limba (de exemplu `en`, sau un cod nou, ca `hu`) și apăsați **Scrie fișierul de lucru**. În folderul `karios/traduceri`, lângă program, apare fișierul `<limba>.json` cu toate textele.
2. Deschideți fișierul într-un editor de text și schimbați doar textele din dreapta, păstrând cheile din stânga și textele dintre acolade duble, de exemplu `{{luna}}`.
3. Apăsați **Verifică folderul**: vedeți câte texte sunt noi sau modificate și care nu se pot importa (cheie necunoscută, parametri schimbați).
4. Apăsați **Importă traducerile** (doar administratorul). Textele se schimbă imediat și se păstrează în baza criptată; fișierul poate fi apoi șters.

**Șterge traducerile importate** readuce textele unei limbi la cele incluse în program. O limbă nouă se alege din fila Limbă; rapoartele rămân în română și engleză.

## Zilele libere adăugate și ZNL (0.92.109)

În **Sărbători legale**, fiecare zi are un **Tip**: **Sărbătoare legală** sau **Zi liberă adăugată** (de exemplu o punte acordată de unitate). Zilele existente din 2025–2027 au fost clasificate automat după calendarul legal; verificați-le o dată. Pentru a completa lista națională, alegeți anul, apăsați **Arată anul**, apoi **Adaugă datele lipsă**, unde butonul indică numărul de date, și confirmați cu **Completează datele lipsă**. În dialog, **Vezi datele de adăugat** deschide lista cu datele și denumirile care urmează să fie importate. Ecranul afișează acoperirea listei naționale sau mesajul că lista este completă. Înregistrările existente se păstrează.

În **Setări › Configurare pontaj**, opțiunea **Zilele libere adăugate în calendar, în ZNL** alege dacă orele lucrate într-o zi liberă adăugată intră în ZNL (implicit, ca până acum) sau nu (atunci intră doar weekendul și sărbătorile legale). Opțiunea nu se poate schimba cât timp e închisă o lună care conține o zi liberă adăugată.

Programele care intră în ZNL se aleg tot în Configurare pontaj: pentru coloana ZNL alegeți sursa „Ore din programele selectate, în ZNL” și bifați programele (de exemplu cele de tip Tură și Noapte).

## Orele suplimentare (0.92.110)

Coloana **OS** din Pontaj arată orele suplimentare: pentru fiecare zi, orele lucrate peste norma zilnică a persoanei. În weekend și în zilele libere din calendar nu există normă, deci toate orele lucrate acolo sunt suplimentare (ele apar și în ZNL).

- Norma zilei vine din fișa angajatului și din **Istoric normă și concediu**.
- Zilele de concediu sau de formare nu adaugă ore suplimentare.
- La rândurile de gardă și la persoanele fără normă zilnică coloana arată „—”, cu motivul în titlu.
- Regula coloanei se poate schimba în **Setări › Configurare pontaj** (sursa „Ore suplimentare”).

## Pauza programelor (0.92.111)

În **Setări › Schimburi**, la un program cu pauză, alegeți **Cum se scade pauza**:

- **Nu se scade**: pauza e doar informativă; orele rămân cele din program;
- **Din totalul zilei în care începe tura**;
- **La o oră fixă**: alegeți ora de început a pauzei (de exemplu 12:00); pauza trebuie să cadă în interiorul programului;
- **La mijlocul turei**.

Cu ora fixă sau la mijloc, pauza se scade din ziua în care cade (contează la împărțirea pe zile și la ZNL). Pauza poate fi cel mult jumătate din program. Programele care aveau deja pauză rămân **Nestabilit** — orele lor nu se calculează până alegeți modul. Din 0.93.3, programele cu modul pauzei ales se pot și planifica și precompleta; la precompletare, orele fără pauză trebuie să fie egale cu norma zilnică.

## Exportul pentru salarizare (0.92.112)

Pontix predă programului de salarizare orele și zilele, nu sume de bani.

**Modelele** (Setări › General › Export salarizare) descriu fișierul: CSV sau Excel, separatorul de câmpuri și cel zecimal, numărul de zecimale, orele ca zecimal (7,5) sau ore:minute (7:30), primul rând cu denumirile coloanelor și coloanele, în ordinea dorită. O coloană poate fi: marca, numele, secția, funcția, perioada, orice total din Pontaj (de exemplu OL, OS, ZNL, CO, CM) sau un text fix. La instalare există „CSV generic” și „Excel generic”; administratorul poate salva modele noi (butonul **Model nou** pornește de la o copie).

**Exportul**: în **Pontaj**, **Mai multe › Export pentru salarizare**, alegeți modelul (și, dacă e cazul, doar secția filtrată) și locul fișierului. Se exportă datele salvate, câte un rând pe marcă; dacă aveți modificări nesalvate, salvați-le întâi. Valorile necalculate („—”) rămân goale, iar aplicația spune câte au fost.

## Ștergerea regulilor de planificare (0.93.0)

În **Planificare**, în dialogul regulilor (repaus minim, plafon de gărzi, succesiuni interzise), fiecare regulă are acum butonul **Șterge**. Ștergerea e definitivă și cere confirmare; pentru a opri doar o regulă, debifați-o.

## Celule goale și „—” (0.93.1)

În totalurile din Pontaj, din rapoarte și din exporturi:

- o celulă **goală** înseamnă că acea coloană nu se aplică rândului: regula coloanei e „Nedefinită” (de exemplu Ore gardă 200% la cei fără gardă), ZNL sau OS pe un rând de gardă, TOCN sau OS la o persoană fără normă zilnică;
- **„—”** înseamnă că valoarea ar trebui să existe, dar nu se poate calcula (de exemplu un program cu pauză pentru care nu s-a ales modul). Motivul apare când țineți mouse-ul pe celulă.

## Orele suplimentare în Pontaj detaliat (0.93.2)

Pentru a adăuga coloana OS în raportul **Pontaj detaliat (editor vizual)**: în **Rapoarte › Definire rapoarte**, editați modelul, iar în SQL adăugați `total_OS` după celelalte totaluri (de exemplu după `total_ore_garda`), apăsați **Verifică raportul**, apoi **Actualizează tabelul din SQL** și salvați. Modelele existente nu s-au schimbat automat, ca personalizările voastre să rămână.

## Verifică luna (0.93.4)

În **Pontaj**, **Mai multe › Verifică luna** arată, înainte de închiderea lunii, ce trebuie văzut:

- **De corectat**: valorile care nu se pot calcula, pe motiv, cu mărcile persoanelor;
- **De verificat**: programele cu pauză fără modul ales, absențele care așteaptă aprobarea, anul fără sărbători în calendar;
- **Informativ**: angajații activi fără nicio înregistrare în lună, luna deja închisă.

Verificarea folosește datele salvate și nu schimbă nimic. Pașii completi sunt în procedura de control lunar.

