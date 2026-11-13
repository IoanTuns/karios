# D113 · Meniuri și filtre consecvente

Stare: propusă · Data: 2026-11-13 · Task: F16-T55

## Context și propunere implementată pentru probă

Lotul 5 autorizat privește navigarea Setărilor, gruparea comenzilor și filtrele de afișare. Păstrăm o singură navigare secundară în conținutul Setărilor, cu destinații vizibile prin încadrare pe rânduri. Bara laterală păstrează intrarea Setări. Protecțiile navigării și restricțiile de rol rămân aplicate.

Pontaj grupează comenzile secundare în Completare, Verificare și ajutor, Export și Afișare. Parametrii pentru scriere și selecțiile nu devin filtre. Rezumatul de afișare arată valorile active și numărul rezultatelor. Resetarea locală golește toate filtrele ecranului, inclusiv starea și criteriile profesionale, fără a schimba perioada, modelul/limba raportului sau domeniul publicării. În Angajați păstrează selecția explicită, inclusiv persoanele ascunse; nu scrie date.

Căutarea locală din Planificare ignoră majusculele și diacriticele, ca Pontajul și Absențele. Sumarul Planificării nu revine la o persoană ascunsă de filtre. Jurnalul păstrează căutarea backend existentă; resetarea lui păstrează luna, explicit. Nu introducem căutare în fiecare nomenclator mic și nici preferințe persistente fără probe de volum.

## Alternative

- Două navigări Setări: repetă aceleași destinații și ocupă spațiu.
- Resetarea perioadei/modelului împreună cu filtrele: poate schimba domeniul operației fără intenția operatorului.
- Resetare care pierde selecția de atribuire: contrazice domeniul explicit al selecției implementat în lotul 1.
- Uniformizarea căutării Jurnalului numai în pagina încărcată: ar produce rezultate incomplete; necesită separat contract backend și probe.

Decizia rămâne propusă până la acceptarea explicită de către un om. Fără biblioteci, reguli de calcul sau schimbări ale bazei.
