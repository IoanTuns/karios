# D115 · Ore și cod numai în Pontaj

Stare: propusă · Data: 2026-11-13 · Task: F16-T58

Utilizatorul a autorizat afișarea opțională a codului în Pontaj și a precizat explicit că în rapoarte trebuie să apară numărul de ore. Alegerea de afișare este locală interfeței, numerică implicit și memorată ca preferință.

Propunerea implementată pentru probă: în Mai multe → Afișare se alege Ore sau Ore și cod program. Orele rămân în câmpul grilei; codul configurat apare dedesubt. Separarea păstrează numărul lizibil și nu amestecă textul suplimentar în valoarea celulei. Celulele cu cod sunt puțin mai late/înalte numai în acest mod. Programele multiple afișează codurile, fără a inventa un cod pentru orele manuale. Absențele și zilele libere goale își păstrează afișarea.

Preferința nu este trimisă către backend sau rapoarte. Nu schimbă datele salvate, totalurile, copierea selecției, PDF/Excel sau exportul de salarizare. Rapoartele păstrează numărul de ore conform formatelor existente; nu sunt modificate sursele sau șabloanele lor.

Alternative nealese: înlocuirea numărului cu un cod ascunde orele; concatenarea în valoarea câmpului ar cupla prezentarea cu selecția/copierea. Extinderea la rapoarte contrazice cerința explicită a utilizatorului.

Fără dependențe noi, reguli de calcul, migrări sau versiuni noi ale rapoartelor. Decizia rămâne propusă până la acceptarea explicită de către un om.
