# Evaluarea UI UX GUI și CX în Pontix 1.0.37

7 decembrie 2026 · F16-T77 · Baza evaluării `5fb64fb` (`1.0.37`).

Prioritățile din [evaluarea 1.0.32](review-ui-ux-gui-cx-1.0.32.md) (I174–I177, I168 și alinierea coloanelor fixe din Angajați) au fost rezolvate în `1.0.34`–`1.0.36`. Evaluarea pe `1.0.37` acoperă noul modul **Tipizate lunare / Definire tipizate** (`F09-T49`) și restanțele de consistență desktop din restul aplicației.

## P1 · Tipizate lunare — claritate, siguranță și export nativ (I179)

- **Filtre ascunse vs. total pagini:** `elementeSelectate` include toate fișele cu `copii > 0`, inclusiv pe cele ascunse de filtrele active. Se adaugă rezumat de filtrare (`X afișate · Y ascunse`), indicare explicită când selecția conține pagini ascunse de filtre și buton **Resetează filtrele de afișare**.
- **Dialogul de previzualizare PDF:** blocare `ocupat` la *Salvează PDF* / *Tipărește* și afișarea erorilor în interiorul dialogului (nu în spatele lui).
- **Indicator de progres și consistență vizuală:** stare clară în timpul generării PDF-ului combinat (`Se generează PDF-ul ({{pagini}} pagini)…`) și eliminarea emoji-ului `🖨️` din butoanele primare.
- **Import / Export JSON:** previzualizare sumar înainte de import (număr șabloane și fișe detectate, validare imediată) și dialog nativ `SaveFileDialog` (`SalveazaTipizateJSON`) la export.

## P2 · Consistență desktop — eliminarea `window.confirm` (I180)

- Înlocuirea tuturor celor 18 apeluri `window.confirm` rămase în aplicație (`Absente`, `Planificare`, `ButonStergereAdmin`, `CategoriiAbsente`, `Conturi`, `IstoricContract`, `Rapoarte`, `RaportFlexibil`, `SabloaneAsistentAI`, `Sarbatori`, `Schimburi`) cu `<DialogConfirmare>` unitar (respectă tema întunecată, zoomul interfeței și navigarea cu tastatura).
- Protecție la modificări nesalvate în dialogurile de editare șablon și fișă din **Definire tipizate**.

## P3 · Polish și onboarding `Tipizate lunare` (I181)

- Miniatură de previzualizare pentru sigla încărcată în șablon și sumă live a procentelor (`%`) în editorul de coloane.
- Acțiunea **Deschide PDF-ul salvat** (`DeschideTipizatSalvat`, cale păstrată exclusiv în Go) după salvarea PDF-ului combinat.
- Buton **Încarcă model de pornire** în starea goală a ecranului **Tipizate lunare** (pentru administratori), ca utilizatorii noi să poată testa imediat un PDF combinat fără să definească manual primul șablon.
