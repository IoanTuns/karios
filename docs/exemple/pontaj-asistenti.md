# SQL: toți asistenții și zilele libere de la marginile lunii

**Variantă pentru șablonul automat:** [pontaj-asistenti-lizibil.sql](pontaj-asistenti-lizibil.sql). Are 8 coloane, în blocuri consecutive de 7 date, numele și marca împreună. Fiecare celulă conține data completă și valoarea pe două linii, deci paginarea nu pierde corespondența datei. După înlocuirea SQL-ului în modelul existent, apasă **Actualizează tabelul din SQL**, apoi verifică și salvează. A4 peisaj/font 8 pt a fost verificat cu lățimi egale, fără reglaje individuale. Sunt păstrate filtrul, sursele și limitele E/P descrise mai jos. Această variantă repetă persoanele pentru fiecare bloc și produce mai multe pagini; nu este grila lunară lată într-un singur rând.

Verificare vizuală: PDF real cu 15 persoane fictive, nume lungi, ore de 7 h, margine efectivă și margine planificată; 75 rânduri, 8 pagini. Primele două pagini randate Windows și inspectate. Probe SQL octombrie/noiembrie/decembrie, inclusiv celula lunară de 9 ore, trecute. Exemplu în `build/bin/verificare-F09-T38-lizibil/pontaj-asistenti-exemplu.pdf`. Captura cu persoane reale nu a fost copiată în repo.

[Script de copiat](pontaj-asistenti.sql), compatibil cu Pontix 1.0.15. Nu folosește pontaj_interval și nu necesită modificarea aplicației.

## Configurare

1. Adaugă un model **Raport SQL personalizat** și copiază întregul script.
2. Bifează **Include grupurile de zile libere la începutul lunii** și **Include grupurile de zile libere la finalul lunii**. Calendarul sărbătorilor trebuie completat pentru anii intersectați.
3. Nu defini coloane calculate sau coloane ascunse și nu activa boldul după o coloană de dată: fiecare rând de persoană are mai multe date. Alege A3 peisaj, font 6 pt și verifică tabelul vizual după SQL. Rezervă aproximativ 20% numelui, 6% mărcii și restul celor 40 de coloane zilnice; titlurile zilnice pot fi lăsate goale, datele sunt pe rândul DATA. Numărul coloanelor este fix, deci același șablon merge în fiecare lună.
4. În Rapoarte selectează doar anul/luna și modelul. Lasă toate secțiile/compartimentele, Toți angajații și filtrele profesionale pe Toate, pentru ca interfața să nu elimine persoane înainte de executarea SQL.

## Ce selectează și afișează

SQL filtrează singur toate funcțiile al căror text conține `asistent`, fără diferență de majuscule ASCII. Marca asociată fără funcție proprie o preia pe cea a mărcii principale. Nu se aplică filtrul activ/inactiv, deci sunt incluse și persoanele inactive cu această funcție. Acesta este un filtru după **textul funcției**, nu după un ID de grup profesional indisponibil în schema SQL. O funcție care nu conține acest cuvânt nu poate fi recunoscută automat drept asistent.

Raportul este o grilă: nume, marcă și maximum 40 de date pe rând. Înaintea persoanelor apare un rând DATA cu începutul/sfârșitul intervalului complet și ziua/luna pentru fiecare coloană. Datele nu sunt confundate între luni; anul este în intervalul rândului DATA. Pentru intervale personalizate mai lungi de 40 de zile, se repetă un bloc DATA + toate persoanele. Coloanele rămase la sfârșitul ultimului bloc sunt goale. Nu există filtrare suplimentară numai pe weekend: toate zilele intervalului sunt prezente.

În luna aleasă, celulele sunt cele calculate de raportul Pontaj lunar, inclusiv codurile absențelor. Pentru o persoană exclusă de raportul lunar standard (de exemplu inactivă fără date în acea lună), celula este N/D, nu un zero inventat.

În zilele din lunile vecine:

- `7 E`: șapte ore din intervalele efective, repartizate pe zi calendaristică. Fusul local Windows trebuie să fie cel de lucru, București. Se folosește durata efectivă, inclusiv schimbarea orei.
- `7 P`: șapte ore planificate din ora de început și durata programului, repartizate pe zi calendaristică. Intervalele care traversează miezul nopții sunt împărțite. P reprezintă durata programată; nu aplică opțiuni contractuale de plată sau corecții de pontaj. Pentru o dată de intrare cu pontaj efectiv, planificările acelei date sunt excluse; când o zi are ore efective, acestea au prioritate față de orele planificate ale zilei.
- `N/D`: nu există sursă efectivă/planificată pentru ziua respectivă. Nu înseamnă zero ore.

**Limitare precisă:** `pontaj_schita` și absențele sunt expuse numai pentru luna aleasă. E/P din lunile vecine nu pot reproduce o corecție manuală salvată exclusiv în ciorna acelor luni. Scriptul nu ascunde această diferență și nu inventează totaluri salariale. Calendarul, planificările și intervalele efective sunt însă expuse pe intervalul extins și permit raportul de mai sus. Afirmația anterioară că orice SQL cu margini este imposibil a fost prea largă.

## Verificări

Scriptul întreg a fost executat în motorul SQL real al aplicației pe toate cele 12 luni din 2026, cu date fictive. Verificate două funcții de asistent, inclusiv una scrisă cu majuscule și o persoană inactivă; 42 coloane și toate persoanele. Verificate o celulă lunară de 9 ore și, în noiembrie, marginea 31 octombrie cu `7 E` și 1 decembrie cu `7 P`. Planificarea suprapusă peste data cu pontaj efectiv nu a fost adunată încă o dată. Proba separată confirmă că cele două date există în calendar/planificare/efectiv, dar nu în ciorna lunii noiembrie. Nu au fost accesate date reale și nu a fost testat modelul PDF al operatorului.
