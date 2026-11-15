# D119 · Grilă de pontaj SQL pe intervalul extins

Stare: propusă. Data: 2026-11-15. Propusă de: Codex. Task F09-T38.

Utilizatorul cere un script SQL reutilizabil în fiecare lună, pentru grila cu ore pe zile a tuturor asistenților, inclusiv grupurile complete de zile libere la ambele margini.

Propunere: tabel de raportare `pontaj_interval`, calculat numai dacă este numit în SQL. Refolosește valorile și culorile raportului Pontaj lunar pentru fiecare lună intersectată de intervalul calendaristic existent. Coloanele `zi_001` etc. sunt poziții cronologice în interval, cu titlurile datelor complete. SQL `SELECT *` și tabelul pdfme adaptiv permit un număr diferit de zile în fiecare lună, fără a scrie SQL dinamic sau a confunda zilele din luni vecine.

Filtrul profesional Asistenți se alege în Rapoarte, fără presupuneri despre ID-urile sau numele grupurilor configurate local. Scriptul nu selectează după fragmente arbitrare din funcție. Persoanele și ordinea provin din raportul lunii selectate; valorile lunilor vecine se asociază după marca unică, nu după nume sau poziția rândului. Nu se adaugă totaluri ale intervalului și nu se schimbă calculul ori datele operaționale. Celelalte tabele standard își păstrează comportamentul lunar.

Alternativă respinsă pentru această cerere: pivotarea datelor brute de planificare/Pontaj în SQL, care ar duplica regulile de ore și prioritatea absențelor. Coloanele fixe z01–z31 nu pot distinge aceeași zi numerică din două luni.

Retragere 2026-11-15: utilizatorul cere explicit restaurarea codului si numai script SQL. Propunerea nu a fost acceptata; implementarea experimentala a fost eliminata. Documentul ramane ca istoric, nu descrie o functie disponibila.
