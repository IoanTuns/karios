# D109 · Domeniul operațiilor și filtrele de afișare

Stare: propusă · Data: 2026-11-13 · Taskuri: F16-T51

## Context

Utilizatorul a autorizat primul lot comun analizelor UI/UX/meniuri: selecția ascunsă din Angajați, publicarea Planificării și sinteza închiderii lunii. Interfața poate sugera că filtrele limitează operații care au un domeniu mai larg.

## Propunere implementată pentru verificare

- Se păstrează selecția existentă la filtrarea Angajaților. Se afișează totalul, persoanele vizibile și ascunse; atribuirea categoriei cere verificarea listei complete și confirmare explicită. Anularea păstrează selecția; eșecul afișează eroarea în dialog și permite reluarea.
- Publicarea păstrează domeniul existent: toate pozițiile active din secțiunea de programe și luna aleasă. Explicația este disponibilă înainte de previzualizare; dialogul arată perioada/secțiunea, numărul pozițiilor, persoanele și câte sunt ascunse de filtre. Rezultatele rămân separate în publicabile, identice și blocate.
- Închiderea și redeschiderea păstrează domeniul existent al întregii luni în baza curentă. Dialogul explică faptul că filtrele și selecția nu limitează efectul. Numărul rândurilor filtrate este etichetat ca persoane vizibile, fără a sugera totalul lunii.

## Variante nealese în acest lot

- Golirea automată a selecției la fiecare filtru: ar schimba comportamentul și ar împiedica selectarea persoanelor din grupuri diferite.
- Publicarea numai a persoanelor filtrate: ar modifica domeniul operației, nu doar claritatea ei; necesită o alegere distinctă.
- Calcularea unui total nou al lunii din rândurile filtrate: nu descrie operația globală din backend.

## Consecințe

Texte noi ro/en, dialog de verificare pentru atribuire și probe Edge cu persoane ascunse. Fără migrare, schimbare de raport, regulă de calcul sau domeniu backend. Starea rămâne propusă până la acceptarea explicită a acestei decizii de către un om; implementarea clarifică operațiile existente în cadrul lotului autorizat.
