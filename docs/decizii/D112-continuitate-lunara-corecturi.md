# D112 · Continuitate lunară și corecturi din verificare

Stare: propusă · Data: 2026-11-13 · Taskuri: F16-T54

## Context

Lotul 4 autorizat cere perioadă coerentă între Pontaj, Planificare și Rapoarte, acces din verificarea lunii la corecturi, explicații ale sincronizării și pași după anulare/redeschidere. Rezultatul verificării conține coduri și exemple de mărci/programe, nu zile exacte pentru toate erorile.

## Propunere implementată pentru verificare

- O lună de lucru comună în sesiune este transmisă la navigarea între cele trei ecrane și afișată explicit. Anul raportului anual este etichetat distinct. Filtrele de persoane nu devin automat globale.
- Navigarea explicită cu persoană/perioadă folosește aceeași protecție a modificărilor nesalvate ca meniul. Perioada și destinația se aplică numai după confirmare/salvare reușită. Copia editabilă a raportului participă la această protecție.
- Verificarea lunii oferă acțiuni pe codul problemei către Pontaj, Absențe, calendar, schimburi sau reguli. Exemplele de persoane se rezolvă prin marca exactă din lista curentă; nu se parsează nume sau date inexistente. O eroare agregată pe lună nu este prezentată ca eroare a unei anumite zile.
- Revenirea la verificarea de origine păstrează anul/luna și recitește datele salvate. Există reîncărcare și încheiere explicită; anularea navigării păstrează dialogul și datele.
- Explicațiile locale separă salvarea de publicare/sincronizare; anularea absenței și retragerea unei poziții explică ce rămâne în Pontaj. După redeschidere se indică reverificarea și regenerarea documentelor. Fișierele deja exportate nu se actualizează automat.

## Variante nealese

- Perioade independente fără transport: păstrează riscul de lucru în altă lună.
- Navigare directă cu resetări înaintea confirmării: ar schimba contextul chiar dacă utilizatorul rămâne sau salvarea eșuează.
- Inventarea unei zile/coloane dintr-un rezultat agregat: verificarea nu furnizează această precizie.
- Corecturi sau reaprobări automate: necesită verificarea operatorului și nu sunt autorizate de simpla deschidere a unui rezultat.

## Consecințe

Context și navigare comune pe frontend, legături și filtre explicite la destinații, probe cu perioade diferite, modificări nesalvate și revenire/reverificare. Fără schimbarea calculului, regulilor de plată sau a rezultatelor verificării din backend. Decizia rămâne propusă până la acceptarea explicită de către un om.
