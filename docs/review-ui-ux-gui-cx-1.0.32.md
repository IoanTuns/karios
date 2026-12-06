# Evaluarea UI UX GUI și CX în Pontix 1.0.32

6 decembrie 2026 · F16-T73 · Baza evaluării `a04182b`, revalidată pe `main` la `f9f40fa` (1.0.33).

Pontix oferă controale bune la editarea pontajului și la confirmarea acțiunilor AI. La exportul Excel direct din Pontaj, operatorul poate vedea modificările din grilă, iar fișierul se generează din ultima schiță salvată. Prima îmbunătățire este să expunem starea salvării, perioada și domeniul înainte de generare.

Evaluarea acoperă Pontaj, Rapoarte, lista de angajați, Setări, Asistentul AI, livrarea și suportul. Constatările despre implementare provin din cod, manual și cazurile de regresie din proiect. Riscurile de afișare se confirmă în WebView2, iar efectele asupra operatorilor se măsoară în probe de lucru.

## Revalidare pe Pontix 1.0.33

`origin/main` și `main` local indică `f9f40fa`. Versiunea 1.0.33 aduce căutare în Setări, încărcarea la cerere a ecranului, confirmări comune în mai multe subsecțiuni și redenumirea secțiilor și departamentelor. [Taskurile F16-T68–T72](functionalitati/F16-diagnoza-si-optimizari-ui.md)

| Dimensiune | Verdict pe 1.0.33 |
| --- | --- |
| UI | Rămâne relevant. Ambele căi folosesc în continuare eticheta **Export Excel**, iar excluderea mărcii selectate dezactivează generarea fără un motiv alăturat. |
| UX | Rămâne prioritatea principală. Exportul direct din Pontaj poate porni cu editări nesalvate și citește ultima schiță salvată. Filtrele de afișare și excluderile exportului rămân două selecții distincte. |
| GUI | Riscul rămâne de verificat. Pragurile și pozițiile fixe ale coloanelor **Nume** și **Marcă** au rămas la fel în CSS. Confirmările unitare introduse în Setări sunt un avantaj suplimentar. |
| CX | Rămâne relevant. Registrul Excel convertește valorile neaplicabile în `0`. Fișa de probă cu operatori păstrează rezultatele necompletate. |

Ordinea rămâne I174–I177, cu protejarea editărilor nesalvate înaintea îmbunătățirilor de prezentare.

## Raport UI privind etichetele și stările

### Avantaje UI

- Rapoartele grupează parametrii în **Model și limbă**, **Date și persoane** și **Paginare**. Selectorul de excluderi folosește aceeași structură în Pontaj și Rapoarte și afișează numele, marca și statutul inactiv. [Interfața Rapoarte](../frontend/src/Rapoarte.tsx#L241) · [Selectorul de excluderi](../frontend/src/ExcluderiPontaj.tsx#L15)
- Confirmarea Asistentului AI afișează numărul de persoane și modificări aplicabile. Operatorul poate compara domeniul confirmării cu cel al tabelului filtrat. [Confirmarea planului AI](../frontend/src/PlanAsistentAI.tsx#L324)

### Probleme UI

- **Export Excel (.xlsx)** desemnează două rezultate. În Pontaj, produce registrul cu două foi pentru luna salvată. În Rapoarte, exportă documentul pe baza previzualizării modelului selectat. Eticheta comună ascunde diferența de domeniu și structură. [Exportul din Pontaj](../app_export.go#L29) · [Exportul din Rapoarte](../frontend/src/Rapoarte.tsx#L225)
- Dacă operatorul exclude marca selectată individual, butonul de generare devine inactiv. Formularul păstrează selecția, iar motivul nu este afișat lângă buton. [Butonul de generare](../frontend/src/Rapoarte.tsx#L256)

### Recomandări UI

1. Folosește **Exportă registrul lunii** pentru Pontaj și **Exportă raportul în Excel** pentru Rapoarte. Arată în dialog luna, numărul de mărci incluse și numărul celor excluse explicit.
2. Când selecția individuală este exclusă, afișează sub câmpul persoanei un motiv vizibil și acțiunea **Include din nou marca selectată**. În proba de acceptanță, operatorul trebuie să poată explica și rezolva blocajul fără instrucțiuni externe.

## Raport UX privind fluxurile de lucru

### Avantaje UX

- Rapoartele cer regenerare după schimbarea filtrelor sau a excluderilor. PDF-ul și Excelul din același flux pornesc din raportul previzualizat. [Generarea raportului](../frontend/src/Rapoarte.tsx#L194)
- Asistentul AI permite verificarea, revizuirea și anularea operațiilor. Închiderea lunii are o verificare dedicată și cere un motiv. [Fluxul Asistentului](manual-utilizare-ro.md#11-asistent-ai-comenzi-și-confirmare) · [Închiderea lunii](functionalitati/F12-inchidere-luna.md)

### Probleme UX

- **Prioritate ridicată.** Exportul Excel direct este disponibil în timp ce grila are editări nesalvate. Dialogul lui nu avertizează despre diferență, iar backendul citește ultima schiță salvată. Operatorul poate transmite un registru care nu conține ultima corecție. [Dialogul Excel](../frontend/src/Pontaj.tsx#L836) · [Citirea schiței la export](../app_export.go#L39)
- Filtrele de afișare ale grilei și excluderile de export sunt independente. Dialogul direct începe cu lista completă și excluderi goale. Mărcile inactive sunt eligibile la export chiar când grila arată doar persoane active. Fără un rezumat al populației, utilizatorul trebuie să știe dinainte această regulă. [Inițializarea exportului](../frontend/src/Pontaj.tsx#L924) · [Regula de includere](decizii/D128-excludere-manuala-pontaj.md)

### Recomandări UX

1. La editări nesalvate, oferă **Salvează și exportă** și **Anulează**. Dacă exportul ultimei schițe salvate este necesar ca funcție, numește-l explicit. Cazul de acceptanță este o celulă schimbată în grilă și aceeași valoare în XLSX după salvare și export.
2. În dialog, arată populația registrului și explică raportul cu filtrele grilei. Păstrează excluderea ca alegere explicită pe marcă. Testează exportul cu o marcă inactivă, un filtru de secție și o excludere manuală în aceeași sesiune.

## Raport GUI privind aspectul și comportamentul desktop

### Avantaje GUI

- Grilele fixează antetele și coloanele de identificare la derulare. Tabelele lungi au zone proprii de derulare. Aceste măsuri păstrează persoana și ziua în context. [Stilurile tabelelor](../frontend/src/style.css#L1316)
- Dialogurile native au titlu accesibil, închidere cu Escape și control de maximizare. Setările au file cu ierarhie vizuală și adaptare la lățimi mici. [Componenta Dialog](../frontend/src/Formulare.tsx#L34) · [Layoutul Setări](functionalitati/F16-diagnoza-si-optimizari-ui.md)

### Probleme și riscuri GUI

- La lățimi de fereastră de cel mult 700 px, CSS restrânge coloana numelui. Coloana mărcii păstrează poziția fixă de 220 px până când intră regula de container de 420 px. În intervalul dintre praguri poate apărea un gol sau o nealiniere la derulare. [Regulile CSS ale coloanelor fixe](../frontend/src/style.css#L1322)
- Lista de excluderi introduce o zonă derulabilă în interiorul formularului sau al dialogului. La zoom ridicat, trebuie verificat dacă operatorul găsește ușor lista, parcurge bifele cu tastatura și revine la acțiunea principală. [Lista de excluderi](../frontend/src/ExcluderiPontaj.tsx#L19)

### Recomandări GUI

1. Calculează poziția coloanei mărcii din aceeași variabilă CSS care stabilește lățimea coloanei numelui. Verifică derularea la lățimi care trec prin ambele praguri.
2. Rulează proba de lizibilitate la 100%, 125%, 150% și 200% în WebView2. Prioritizează Angajați, Pontaj și dialogul Excel. Verifică accesul la ultima bifă și la export prin Tab și revenirea focusului după închidere. [Fișa de probă pentru operator](proba-lizibilitate-operator.md)

## Raport CX privind încrederea în livrare și suport

### Avantaje CX

- Pachetul portabil include manifest și manuale Markdown, HTML și PDF legate de versiune și commit. Ajutorul contextual și manualul permit consultarea fluxurilor fără un motor AI pornit. [Manual și versiune de build](manual-utilizare-ro.md#19-despre-acest-manual)
- Backupul, restaurarea, jurnalul și raportarea problemelor oferă căi de recuperare. Operatorul poate examina conținutul raportului de suport înainte de trimitere. [Suport și jurnal](manual-utilizare-ro.md#15-jurnal-conturi-și-probleme-de-integritate)

### Probleme CX

- La închiderea lunii, operatorul trebuie să explice de unde provine fiecare livrabil. PDF-ul și cele două căi Excel au modele diferite. În proba F12-T07, PDF-ul și Excelul prezentau diferit valorile neaplicabile, iar I168 rămâne deschis. Dacă o celulă Excel afișează `0`, destinatarul o poate interpreta ca rezultat calculat. [Proba F12-T07](functionalitati/F12-inchidere-luna.md#proba-de-concordanță-1030) · [I168](idei.md)
- Proba documentată pentru Windows și operator are rezultatele încă necompletate și indică un pachet mai vechi. Disponibilitatea funcțiilor în cod poate fi verificată separat de timpul necesar unui operator să închidă o lună și să livreze exportul corect. [Fișa operatorului](proba-lizibilitate-operator.md#mediul-real)

### Recomandări CX

1. În antet sau într-un rezumat al livrării, indică perioada, sursa, configurația raportului și starea lunii. Păstrează diferența dintre zero și valoare neaplicabilă în Excel, conform I168.
2. Actualizează fișa de acceptanță pentru pachetul 1.0.32. Urmărește un operator în traseul **Verifică luna → corectează o celulă → salvează → generează PDF și Excel → găsește fișierele**. Notează unde cere ajutor sau reia un pas și folosește constatările în următoarea revizie a interfeței.

## Ordinea propusă

1. Protejează ieșirea Excel împotriva exportului accidental al unei schițe vechi.
2. Clarifică cele două ieșiri Excel, populația fiecărui export și motivele pentru acțiuni inactive.
3. Verifică și corectează pozițiile coloanelor fixe la lățimi mici.
4. Rezolvă I168 și validează traseul complet cu un operator.
