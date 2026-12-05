# Analiză UI — Meniul Setări (1.0.28)

Data: 2026-12-05 · Versiune analizată: `1.0.28` (`189bab1`, `main`) · Autor: Antigravity

## 1. Structura curentă

Meniul **Setări** este organizat pe două niveluri de navigare:
- **Nivel 1 (`nav.taburi-setari` în `frontend/src/App.tsx`):** 8 secțiuni — *General*, *Zile libere legale*, *Schimburi*, *Categorii de program*, *Configurare pontaj*, *Definire rapoarte*, *Jurnal modificări*, *Conturi* (vizibil doar pentru `ADMINISTRATOR`).
- **Nivel 2 (`div.file-setari-generale` în `frontend/src/Formulare.tsx`):** 6 sub-file în *General* — *Normă și structură*, *Nomenclatoare*, *Copii de siguranță*, *Limbă*, *Export salarizare*, *Despre*.
- Între cele două bare de file este randat panoul `<ConfigurareGhidata>` (`frontend/src/ConfigurareGhidata.tsx`).

## 2. Puncte forte

- Identitate vizuală distinctă (`.continut-setari`, paletă albastru-ardezie cu suport dark mode) care separă zona de configurare de ecranele operaționale.
- Împărțirea secțiunii *General* pe sub-file cu persistență locală (`pontix-setari-fila`).
- Acces condiționat pe rol (*Conturi*, *Restaurare backup* doar pentru administratori).
- Breadcrumb contextual în antet (`Date de bază / Setări / <secțiune>`) și verificări proactive ale configurării (`ConfigurareGhidata`).

## 3. Constatări și probleme identificate

### A. Layout și responsive (Prioritate mare → `I163` / `F16-T65`)
1. **Sub-file înghesuite la 50% lățime:** `.setari` folosește `grid-template-columns: 1fr 1fr` cu `.sectiune-setari { display: contents }`. Doar `.card-departamente` și `.card-backup` au `grid-column: 1 / -1`. Cardurile **`.setari-limba`**, **`.setari-export-salarizare`** și **`.card-despre`** nu au `grid-column: 1 / -1` și sunt înghesuite în coloana din stânga, lăsând jumătatea dreaptă goală.
2. **Tabele fără derulare orizontală protejată:** `.tabel-coloane-export` (5 coloane cu input-uri și acțiuni în `ExportSalarizare.tsx`) și `.tabel-traduceri` (6 coloane în `SetariLimba.tsx`) nu au wrapper `.tabel-derulant`.
3. **Lipsă breakpoint responsive:** `.setari` și `.organizare-departamente` rămân permanent pe 2 coloane, fără trecere la `1fr` pe ferestre înguste sau la zoom crescut.

### B. Ierarhie vizuală și accesibilitate (Prioritate mare → `I164` / `F16-T66`)
4. **Două bare de file identice vizual:** `.taburi-setari` (nivel 1) și `.file-setari-generale` (nivel 2) folosesc aceleași clase și stiluri (`.taburi-sectiuni` + `.buton-tab.activ`), fără diferențiere de ierarhie.
5. **`<ConfigurareGhidata>` întrerupe legătura vizuală dintre niveluri:** fiind randat deasupra `<Setari>`, când există avertismente (`open={probleme > 0}`), panoul se deschide între tabul *General* și sub-filele lui *General*, împingând conținutul în jos.
6. **Etichete ARIA duplicate/lipsă:** ambele bare de file au același `aria-label` („Setări”); butoanele `↑` și `↓` din `ExportSalarizare.tsx` nu au `aria-label`/`title`.
7. **Cod mort CSS:** `.submeniu-setari` și `.subnavigare` din `style.css` nu mai sunt folosite în `App.tsx`.

### C. Performanță și siguranța datelor (Prioritate medie → `I165` / `F16-T67`)
8. **Montare eager a tuturor celor 6 sub-file din *General*:** folosirea atributului `hidden` face ca la fiecare deschidere a ecranului *Setări* să pornească simultan apelurile RPC pentru *Copii de siguranță*, *Limbă* și *Export salarizare*.
9. **Lipsa protecției pentru modificări nesalvate:** `ExportSalarizare`, `Setari` (Normă) și `EditorNomenclator` (editare inline) nu apelează `semnaleazaModificari`, deci schimbarea secțiunii poate pierde modificările fără avertizare.
10. **Sincronizare `sectieDepartament`:** în `Formulare.tsx`, `sectieDepartament` se inițializează o singură dată cu `date.sectii[0]?.id || ''`; după adăugarea primei secții într-o bază goală, selectorul rămâne necompletat.

### D. Observații conexe (pentru pași ulteriori)
- CRUD complet (editare/dezactivare/ștergere) pentru *Secții* și *Departamente* (momentan doar adăugare).
- Sincronizarea selectorului de limbă din bara laterală (`App.tsx`) cu limbile importate din `Limbi()`.
- Înlocuirea `window.confirm` din `SetariLimba.tsx` și `Nomenclatoare.tsx` cu `<Dialog>`.
- Ascunderea butonului *Panou lunar* în antetul ecranelor de *Setări*.

## 4. Plan de remediere (taskuri)

| Task | Idee | Scop |
| --- | --- | --- |
| `F16-T65` | `I163` | Layout pe toată lățimea (`.setari-limba`, `.setari-export-salarizare`, `.card-despre`), `.tabel-derulant` și breakpoint responsive `@media (max-width: 960px)`. |
| `F16-T66` | `I164` | Ierarhie vizuală între nivel 1 și nivel 2, mutarea `<ConfigurareGhidata>` în fila *Normă și structură*, etichete ARIA distincte + `aria-label` pe `↑`/`↓`, curățare CSS mort. |
| `F16-T67` | `I165` | Montare la cerere per filă în *General*, înregistrare `semnaleazaModificari` în *Export salarizare*, *Normă* și *Nomenclatoare*, sincronizare `sectieDepartament`. |
