# D126 · Setări de prezentare pentru rapoarte

Stare: propusă · Data: 2026-12-05 · Task: F09-T47

- Zerourile se formatează după evaluarea SQL-ului și a formulelor. O setare salvată pe model alege dacă valorile zero rămân vizibile. Totalurile standard și calculele proprii sunt recunoscute automat. Pentru aliasuri SQL arbitrare, operatorul poate specifica coduri suplimentare, deoarece aplicația nu poate deduce scopul coloanei doar din valorile sale.
- Numerotarea opțională urmează ordinea rândurilor rezultatului, înainte de paginare. Pentru date SQL personalizate, se poate specifica o coloană identificatoare. `nr_crt` existent în interogare rămâne sursa numărului. Pentru a păstra antetele de grup, interogările standard includ `rand`, iar interogările personalizate pot expune `grup`.
- Câmpurile `luna_nume` și `luna_an` oferă texte localizate și când raportul este gol. Câmpurile `luna` și `perioada` își păstrează sensul în modelele salvate.
- Verificarea structurii precede randarea PDF după o schimbare de coloane. Șabloanele care folosesc titluri dinamice se pot adapta și la generare. Actualizarea explicită repoziționează formatarea celulelor după codul coloanei.
