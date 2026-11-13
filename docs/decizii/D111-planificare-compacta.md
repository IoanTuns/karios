# D111 · Planificare compactă și grilă în fereastră

Stare: propusă · Data: 2026-11-13 · Taskuri: F16-T53

## Context

Lotul 3 autorizat urmărește minimum cinci angajați vizibili la 1024×640, în densitatea normală. Barele de filtre/comenzi și paddingul celulelor împing datele în afara primului ecran; containerul principal nu are înălțime limitată.

## Propunere implementată pentru verificare

- Perioada, salvarea și publicarea rămân permanent accesibile. Cele cinci vederi și stările planului se păstrează.
- Căutarea și secțiunea de programe rămân în bara de unelte; celelalte filtre sunt într-un panou retractabil cu număr și rezumat al valorilor active.
- Paleta de editare este într-un panou lângă selecție; persoanele/datele selectate și inspecția celulei rămân lângă grilă. Panourile se închid prin Escape/clic în exterior, iar Escape restabilește focusul pe buton.
- Meniul Mai multe grupează verificări, rapoarte, navigare și afișare. Explicația scurtă a domeniului publicării rămâne vizibilă, iar dialogul păstrează explicația completă din F16-T51.
- Numai vederea Grilă lunară ocupă înălțimea ferestrei, cu derulare internă, antet și nume fixe. Celelalte vederi păstrează derularea paginii.
- Se elimină paddingul generic al celulelor de date; dimensiunile câmpurilor și opțiunile Compact/Normal/Aerisit sunt păstrate. Antetul pe ferestre mici urmează forma compactă deja folosită în Pontaj.

## Variante nealese

- Ascunderea salvării/publicării sau a stărilor: ar face procesul mai greu de urmărit.
- Înlocuirea tuturor vederilor printr-un selector: economisește spațiu, dar schimbă inutil navigarea deja cunoscută.
- Micșorarea globală a fonturilor/zoomului: ar reduce lizibilitatea și în alte ecrane.

## Consecințe

Probe geometrice la două rezoluții, în ro/en, plus selecții, tastatură, panouri și publicare. Fără schimbări în calcul sau domeniul operațiilor backend. Decizia rămâne propusă până la acceptarea explicită de către un om.
