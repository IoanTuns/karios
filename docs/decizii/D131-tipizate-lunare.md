# D131 · Zonă separată de Tipizate lunare cu generare PDF combinată și copii per pagină

Stare: propusă · Data: 2026-12-06 · Propune: Antigravity · Cerere: utilizator · Legături: [I178](../idei.md), [F09-T49](../functionalitati/F09-rapoarte-pdf.md)

## Context

Utilizatorul generează și tipărește lunar zeci de tabele repetitive de monitorizare/evidență (temperaturi frigidere/incinte, umiditate, lămpi UV, programe de dezinfecție) care nu țin de pontajul angajaților, dar necesită completarea automată a lunii, anului și numărului exact de zile (28/29/30/31), încadrare garantată pe o singură pagină A4 și posibilitatea de a alege numărul de copii pentru fiecare fișă din PDF-ul combinat.

## Decizie

1. **Separare completă de rapoartele de pontaj:**
   - Ecran dedicat în bara laterală: **Tipizate lunare** (pentru selecție, setarea numărului de copii per fișă și generarea unui singur PDF combinat A4).
   - Secțiune dedicată în **Setări**: **Definire tipizate** (în oglindă cu *Definire rapoarte*), pentru administrarea șabloanelor, a fișelor și a operațiilor de Import/Export JSON.
2. **Stocare generică în baza criptată (migrarea `0043_tipizate_lunare.sql`):**
   - `tipizate_sabloane`: definiția șablonului (denumire, titlu, subtitlu cu câmpuri `{luna}`, `{an}`, `{compartiment}`, `{camera}`, `{echipament}`, `{parametri}`, `{serie}`, cod formular/ediție, coloanele tabelului, siglă opțională base64, opțiune de hașurare weekend/sărbători, stare activă).
   - `tipizate_fise`: instanțele lunare (șablon asociat, compartiment/grup, denumire, cameră, parametri, serie, număr implicit de copii, ordine, stare activă).
   - Aplicația și repo-ul public rămân 100% generice; seturile reale (siglă, camere, serii echipamente) se importă local prin JSON în baza criptată.
3. **Generare PDF combinată fără dependențe noi:**
   - Folosește `@pdfme/generator` și `@pdfme/schemas` deja existente în frontend, cu fonturile Go încorporate (`fonturiPdfme()`).
   - Fiecare fișă selectată cu `copii >= 1` produce exact `copii` pagini A4 consecutive în PDF-ul final, fiecare cu 28/29/30/31 rânduri încadrate garantat pe 1 pagină A4.
   - Salvare cu dialog nativ (`SalveazaPDFTipizate`) și deschidere directă pentru tipărire (`DeschidePDFTipizate`).

## Consecințe

- Fluxul lunar de tipărire se reduce de la deschiderea și editarea manuală a zeci de fișiere Word la 2 click-uri (alegerea lunii + tipărirea unui singur PDF combinat).
- Rapoartele de pontaj și motorul de calcul rămân complet neatinse.
