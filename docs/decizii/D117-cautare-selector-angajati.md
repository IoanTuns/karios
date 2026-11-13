# D117 · Căutare în selectorul Angajat din Absențe

Stare: propusă · Data: 2026-11-13 · Task: F16-T63

Utilizatorul cere căutare pentru lista mare din selectorul Angajat al evidenței Absențelor. Captura cu persoane reale nu se copiază în repo; probele folosesc identități fictive.

Propunerea implementată: câmp de căutare după nume sau marcă deasupra selectorului nativ. Căutarea ignoră majusculele/diacriticele și permite termeni în orice ordine. Se păstrează navigarea nativă prin opțiuni. Tastarea restrânge numai opțiunile; filtrul evidenței se schimbă numai după alegerea explicită. Persoana deja selectată rămâne disponibilă într-un grup etichetat chiar dacă nu corespunde căutării. Există număr de potriviri, stare fără rezultate, golire și Escape pentru ștergerea căutării.

Resetarea evidenței golește și căutarea selectorului. Categoria, luna, aprobarea și selecția de rânduri nu sunt schimbate de simpla tastare. Nu se adaugă o bibliotecă sau un dropdown personalizat cu gestionare proprie a focusului. O componentă combobox completă ar adăuga complexitate nejustificată pentru acest pas.

Fără modificări de date, calcule sau backend. Decizia rămâne propusă până la acceptarea explicită de către un om. F16-T61/T62 rămân autorizate după această cerere suplimentară.
