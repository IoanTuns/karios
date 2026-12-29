package flexibil

// Versiune identifica raportul configurabil SQL, Markdown, pozitionare libera
// si sablon vizual pdfme (6, D087), cu fonturi Windows (7, D088), prefix (8)
// si stiluri pe rand/celula in tabelul pdfme (9, F09-T22), tabele standard
// calculate in SQL (10, D090), culori, titluri din raport si zile 29-31 ascunse
// in PDF-ul pdfme (11), toate rapoartele pe editorul vizual dupa conversie (12), antet si titlu
// repetate pe fiecare pagina (13), diacritice corectate in legenda (18),
// coloana culoare in date si fundal din coloana (19, D099), istoricul normei si al
// concediului (tabelul istoric_contract, norma la inceputul lunii, dreptul pe an; 20, D101),
// optiunea pentru turele din noptile cu schimbarea orei (21, D102),
// coloana os (ore suplimentare) in pontaj_totaluri si zilele libere din ZNL (22, D107),
// total_OS in tabelul de date pontaj_detaliat (23, F09-T37).
// 27 adauga afisarea zerourilor, numarul curent si campurile lunii (F09-T47).
// 28 preia pontajul efectiv pentru pontaj_detaliat in luna inchisa (D127).
// 30 afiseaza cele trei zone de subsol si codul formularului.
// 31 aplică perioada contractului.
// 32 include imaginile alese în formularul de raport.
// 33 permite alegerea zonei codului din subsol (F09-T54).
const Versiune = 33
