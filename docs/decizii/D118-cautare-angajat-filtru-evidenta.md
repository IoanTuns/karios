# D118 · Căutarea Angajatului și filtrarea evidenței

Stare: propusă · Data: 2026-11-15 · Task: F16-T64

Utilizatorul raportează că filtrarea nu funcționează: căutarea nu găsește o persoană, dar tabelul continuă să afișeze toate înregistrările. F16-T63 restrângea intenționat numai opțiunile selectorului; acest comportament nu corespunde folosirii cerute acum. Captura cu date reale nu intră în repo sau în teste.

Propunere implementată: aceeași căutare filtrează opțiunile și evidența Pe zile/Pe cereri după ID-urile persoanelor găsite. Rezumatul arată separat căutarea Angajatului și căutarea înregistrărilor. Tastarea nu selectează automat o persoană și nu scrie date; selecția de rânduri se golește ca la celelalte filtre. Persoana aleasă rămâne explicită, iar criteriile se combină prin intersecție. Golirea căutării păstrează celelalte filtre.

Căutarea ignoră diacriticele și ordinea termenilor. Dacă nu există potriviri exacte și termenii nu conțin cifre, se admit nume cu o literă lipsă, în plus sau greșită pentru termeni de minimum cinci litere. Rezultatele apropiate sunt marcate distinct. Mărcile nu se aproximează, iar existența oricărei potriviri exacte oprește extinderea aproximativă. Alegerea unei persoane rămâne explicită.

Nu se schimbă domeniul Sumarului/Gantt-ului, datele, calculele sau regulile de plată. D117 rămâne documentul propunerii precedente; noul comportament este descris aici. Decizia rămâne propusă până la acceptarea explicită a unui om.
