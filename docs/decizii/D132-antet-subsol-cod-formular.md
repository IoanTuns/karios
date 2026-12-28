# D132 · Zone personalizabile și verificarea lotului de tipizate

Stare: propusă · Autor: Codex · Data: 2026-12-07 · Task: F09-T53

Modelele de raport și șabloanele de tipizat au antet și subsol cu zonele Stânga, Centru și Dreapta. Codul și ediția se introduc ca un singur identificator, opțional pentru compatibilitate. La raport, codul apare în dreapta subsolului. La tipizat, linia codului se păstrează sub cele trei zone, iar sigla rămâne deasupra antetului. Migrarea 0044 păstrează zonele tipizatelor în configurație și în exportul JSON.

Filtrele continuă să schimbe afișarea. Excluderea din lot rămâne manuală. Recapitularea arată toate fișele din PDF, inclusiv cele ascunse, numărul de copii și fișele fără cod.

Salvarea și deschiderea pentru tipărire folosesc PDF-ul din previzualizare. Dacă fișierul are un număr de pagini diferit de cel cerut, acțiunile sunt dezactivate și se afișează ambele numere. Codurile lipsă sunt semnalate înainte de tipărire, iar operatorul poate continua cu loturile existente.
