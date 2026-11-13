# D110 · Filtre locale în Absențe și criterii ale regulilor

Stare: propusă · Data: 2026-11-13 · Taskuri: F16-T52

## Context

Lotul 2 autorizat cere clarificarea domeniului filtrelor din Absențe și diferențierea criteriilor unei reguli de filtrele vizuale. Filtrele evidenței nu controlează Gantt-ul sau soldurile anuale. Schimbarea soldurilor după căutare/aprobare ar altera înțelesul lor.

## Propunere implementată pentru verificare

- Anul rămâne context comun. Persoana/categoria/aprobarea/căutarea/starea înregistrării sunt filtre locale ale evidenței Pe zile/Pe cereri; sunt afișate numai lângă acea evidență, cu rezumat și resetare locală.
- Sumarul anual are selector propriu de persoană și resetare; nu este afectat de filtrele evidenței. Soldurile și drepturile rămân calculate ca înainte.
- Gantt-ul păstrează filtrele sale de compartiment și suprapuneri, cu domeniu declarat și resetare locală. Scara anuală/lunară este afișare, nu criteriu al soldului. În Toate secțiunile, fiecare bară este lângă conținutul pe care îl controlează.
- În regulile condiționate, aceeași structură profesională este prezentată drept „Cui se aplică regula”. Golirea criteriilor lărgește domeniul și este explicată înainte și după editare, cu numărul persoanelor din lista curentă care corespund. Salvarea configurației rămâne explicită; nu se modifică motorul de calcul sau factorii.

## Variante nealese

- Aplicarea căutării/aprobării tuturor totalurilor anuale: poate afișa un sold aparent contractual calculat numai din subsetul căutat.
- Păstrarea unei bare aparent globale cu avertismente îndepărtate: menține ambiguitatea.
- Duplicarea controalelor profesionale într-un editor separat: ar diverge inutil opțiunile; componenta primește un mod semantic distinct.

## Consecințe

Selectori independenți pe vederi; explicații și resetări locale; texte ro/en și probe cu filtre contradictorii. Fără reguli de plată noi sau schimbări în calcul. Starea deciziei rămâne propusă până la acceptarea explicită de către un om.
