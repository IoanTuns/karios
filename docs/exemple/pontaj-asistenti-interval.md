# Pontajul tuturor asistenților, cu interval extins

Disponibil în Pontix 1.0.16. [Script SQL](pontaj-asistenti-interval.sql). Se folosește același model în fiecare lună; se schimbă doar anul și luna în Rapoarte.

1. În **Setări → Definire rapoarte**, adaugă un model cu sursa **Raport SQL personalizat** și copiază scriptul.
2. La **Coloane ascunse**, introdu `rand, grup`.
3. Bifează **Include grupurile de zile libere la ambele margini ale lunii**. Calendarul sărbătorilor trebuie configurat pentru toți anii intersectați.
4. Folosește A3 peisaj, font 6–7 pt și un tabel vizual adaptiv la coloanele SQL (`pontixTitluri`). Poți duplica modelul predefinit Pontaj lunar și înlocui SQL-ul, păstrând tabelul adaptiv. Evită un tabel cu zile fixate manual în antet; numărul coloanelor variază cu luna. Verifică previzualizarea și salvează modelul.
5. În **Rapoarte**, alege modelul, anul/luna, **Filtre avansate → Grup profesional → Asistenți** (denumirea locală a grupului), toate secțiile/compartimentele și **Toți angajații**. Celelalte filtre profesionale rămân pe Toate. Verifică numărul persoanelor din rezumat înainte de generare.
6. Generează raportul și exportă PDF sau Excel. Dacă ulterior alegi alt grup profesional, scriptul îl respectă: nu are un ID de grup fixat în SQL.

Tabelul are câte un rând pe marcă inclusă în Pontajul lunii alese: angajat, marcă și câte o coloană pe data intervalului complet. `zi_001` este prima dată inclusă, nu neapărat ziua 1 a lunii. Titlurile sunt date complete, fără confuzie între luni. Celulele reproduc orele și codurile de absență din raportul Pontaj lunar; nu afișează codul turei în locul orelor. Celulele fără ore păstrează reprezentarea standard, fără a inventa ore pentru zile fără pontaj.

Cu calendarul românesc 2026 deja configurat, noiembrie include **31 octombrie–1 decembrie**, iar decembrie **28 noiembrie–31 decembrie**. Extinderea nu sare peste zile lucrătoare. Datele lunilor vecine trebuie să existe în Pontaj pentru a apărea orele lor. Scriptul nu completează și nu modifică Pontajul.

Nu sunt adăugate totaluri pe interval: acestea ar avea altă semnificație decât totalurile lunare. Totalurile raportate separat pentru luna aleasă rămân lunare. Persoanele inactive fără date în luna aleasă sunt tratate la fel ca în raportul Pontaj lunar.
