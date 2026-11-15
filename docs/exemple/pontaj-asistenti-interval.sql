-- Compatibil cu Pontix 1.0.15, fara pontaj_interval.
-- In Rapoarte: alegeti luna/anul, Grup profesional = Asistenti,
-- toate sectiile/compartimentele si Toti angajatii.
-- Coloana ascunsa: rand. Pastrati tabelul adaptiv al modelului Pontaj lunar.
-- LIMITARE: pontaj_lunar contine numai luna aleasa; nu contine orele
-- calculate din lunile vecine. Bifa extinderii nu extinde acest tabel.
SELECT
    rand,
    angajat,
    marca,
    z01,
    z02,
    z03,
    z04,
    z05,
    z06,
    z07,
    z08,
    z09,
    z10,
    z11,
    z12,
    z13,
    z14,
    z15,
    z16,
    z17,
    z18,
    z19,
    z20,
    z21,
    z22,
    z23,
    z24,
    z25,
    z26,
    z27,
    z28,
    z29,
    z30,
    z31
FROM pontaj_lunar
WHERE grup = 0
ORDER BY rand
