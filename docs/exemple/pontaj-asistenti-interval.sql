-- Sursa: Raport SQL personalizat. Grup profesional: Asistenti.
-- Angajat: Toti angajatii. Sectie/compartiment: toate.
-- Bifati: Include grupurile de zile libere la ambele margini ale lunii.
-- Coloane ascunse: rand, grup. Tabel pdfme adaptiv (pontixTitluri).
-- zi_001 etc. sunt pozitii in interval; antetul contine data completa.
-- Orele si codurile absentelor sunt cele din Pontaj, nu ture deduse din planificare.
SELECT *
FROM pontaj_interval
WHERE grup = 0
ORDER BY rand
