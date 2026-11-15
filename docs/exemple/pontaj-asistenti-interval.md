# SQL pentru grila lunara a asistentilor

[Script compatibil cu 1.0.15](pontaj-asistenti-interval.sql), fara tabel nou sau modificari ale aplicatiei.

Duplica modelul Pontaj lunar, inlocuieste SQL-ul cu scriptul, pastreaza tabelul adaptiv si ascunde numai `rand`. La generare alege luna/anul, Grup profesional = Asistenti, toate sectiile/compartimentele, Toti angajatii si celelalte filtre profesionale pe Toate. Acelasi script se foloseste in fiecare luna.

**Limitare verificata:** scriptul livreaza grila lunii selectate, nu cerinta completa cu orele din lunile vecine. `pontaj_lunar` este calculat numai pentru acea luna. Optiunea existenta de extindere modifica intervalul calendarului si al garzilor, nu grila calculata. `pontaj_schita` si absentele expuse SQL raman lunare. Datele brute de planificare sau intervalele efective nu inlocuiesc toate valorile calculate ale Pontajului; nu au fost folosite pentru a inventa celule din lunile vecine.

Cerinta completa nu poate fi livrata corect exclusiv prin SQL-ul permis de versiunea existenta. Introducerea tabelului pontaj_interval in 1.0.16 a fost retrasa la cererea utilizatorului. Codul si versiunile sunt restaurate la starea 1.0.15; nu folosi pachetul experimental 1.0.16.
