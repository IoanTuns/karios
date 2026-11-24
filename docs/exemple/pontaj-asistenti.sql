-- SQL pentru sursa Raport SQL personalizat, Pontix 1.0.15.
-- Bifati ambele optiuni de includere a zilelor libere: la inceputul si la finalul lunii.
-- In Rapoarte: toate sectiile/compartimentele, Toti angajatii, fara alte filtre.
-- Asistentii sunt selectati AICI dupa functie, inclusiv marca asociata
-- fara functie proprie, care preia functia marcii principale.
-- In luna: celulele calculate de Pontaj. La margini: E = ore efective,
-- P = ore planificate, N/D = lipsa sursei. Ciornele lunilor vecine nu sunt
-- expuse SQL; E/P nu pretind sa le reproduca eventualele corectii manuale.
-- Intervalele efective folosesc fusul local Windows; acesta trebuie sa fie
-- cel de lucru (Bucuresti), inclusiv regulile orei de vara.
-- Grila are blocuri de 40 de date, fiecare precedat de un rand DATA.
WITH
asistenti AS (
    SELECT a.angajat_id, a.angajat, a.marca
    FROM angajati a
    LEFT JOIN angajati principal
        ON principal.angajat_id = a.angajat_principal_id
    WHERE lower(coalesce(nullif(trim(a.functie), ''), principal.functie, ''))
          LIKE '%asistent%'
),
zile AS (
    SELECT data, CAST(julianday(data) - julianday(:de_la) AS INTEGER) AS indice
    FROM calendar
    WHERE data >= :de_la AND data < :pana_la
),
efectiv AS (
    SELECT e.angajat_id, z.data,
           round(sum((
               min(julianday(e.sfarsit), julianday(z.data, '+1 day', 'utc'))
               - max(julianday(e.inceput), julianday(z.data, 'utc'))
           ) * 24), 2) AS ore
    FROM pontaj_efectiv e
    JOIN asistenti a ON a.angajat_id = e.angajat_id
    JOIN zile z
      ON julianday(e.inceput) < julianday(z.data, '+1 day', 'utc')
     AND julianday(e.sfarsit) > julianday(z.data, 'utc')
    GROUP BY e.angajat_id, z.data
),
intervale_plan AS (
    SELECT p.angajat_id,
           datetime(p.data, printf('+%d minutes', g.start_minute)) AS inceput,
           datetime(p.data, printf('+%d minutes', g.start_minute + g.durata_minute)) AS sfarsit
    FROM planificare p
    JOIN programe g ON g.id = p.schimb_id
    JOIN asistenti a ON a.angajat_id = p.angajat_id
    WHERE p.activ = 1
      AND NOT EXISTS (
          SELECT 1 FROM pontaj_efectiv e
          WHERE e.angajat_id = p.angajat_id AND e.data = p.data
      )
),
plan AS (
    SELECT p.angajat_id, z.data,
           round(sum((
               min(julianday(p.sfarsit), julianday(z.data, '+1 day'))
               - max(julianday(p.inceput), julianday(z.data))
           ) * 24), 2) AS ore
    FROM intervale_plan p
    JOIN zile z
      ON julianday(p.inceput) < julianday(z.data, '+1 day')
     AND julianday(p.sfarsit) > julianday(z.data)
    GROUP BY p.angajat_id, z.data
),
celule AS (
    SELECT a.angajat_id, a.angajat, a.marca, z.data, z.indice,
           CASE
             WHEN strftime('%Y-%m', z.data) = printf('%04d-%02d', :an, :luna)
             THEN coalesce(CASE CAST(strftime('%d', z.data) AS INTEGER)
                 WHEN 1 THEN p.z01 WHEN 2 THEN p.z02 WHEN 3 THEN p.z03
                 WHEN 4 THEN p.z04 WHEN 5 THEN p.z05 WHEN 6 THEN p.z06
                 WHEN 7 THEN p.z07 WHEN 8 THEN p.z08 WHEN 9 THEN p.z09
                 WHEN 10 THEN p.z10 WHEN 11 THEN p.z11 WHEN 12 THEN p.z12
                 WHEN 13 THEN p.z13 WHEN 14 THEN p.z14 WHEN 15 THEN p.z15
                 WHEN 16 THEN p.z16 WHEN 17 THEN p.z17 WHEN 18 THEN p.z18
                 WHEN 19 THEN p.z19 WHEN 20 THEN p.z20 WHEN 21 THEN p.z21
                 WHEN 22 THEN p.z22 WHEN 23 THEN p.z23 WHEN 24 THEN p.z24
                 WHEN 25 THEN p.z25 WHEN 26 THEN p.z26 WHEN 27 THEN p.z27
                 WHEN 28 THEN p.z28 WHEN 29 THEN p.z29 WHEN 30 THEN p.z30
                 WHEN 31 THEN p.z31 END, 'N/D')
             WHEN e.ore IS NOT NULL THEN printf('%g E', e.ore)
             WHEN pl.ore IS NOT NULL THEN printf('%g P', pl.ore)
             ELSE 'N/D'
           END AS valoare
    FROM asistenti a
    CROSS JOIN zile z
    LEFT JOIN pontaj_lunar p ON p.marca = a.marca AND p.grup = 0
    LEFT JOIN efectiv e ON e.angajat_id = a.angajat_id AND e.data = z.data
    LEFT JOIN plan pl ON pl.angajat_id = a.angajat_id AND pl.data = z.data
),
linii AS (
    SELECT CAST(indice / 40 AS INTEGER) AS bloc, indice % 40 AS pozitie,
           0 AS ordine, '' AS angajat_id, '' AS angajat, '' AS marca, data,
           strftime('%d', data) || '
' || strftime('%m', data) AS valoare
    FROM zile
    UNION ALL
    SELECT CAST(indice / 40 AS INTEGER), indice % 40,
           1, angajat_id, angajat, marca, data, valoare
    FROM celule
)
SELECT
    CASE WHEN ordine = 0
         THEN 'DATA: ' || strftime('%d.%m.%Y', min(data)) || ' - '
                      || strftime('%d.%m.%Y', max(data))
         ELSE angajat END AS angajat,
    marca,
    coalesce(max(CASE WHEN pozitie = 0 THEN valoare END), '') AS zi01,
    coalesce(max(CASE WHEN pozitie = 1 THEN valoare END), '') AS zi02,
    coalesce(max(CASE WHEN pozitie = 2 THEN valoare END), '') AS zi03,
    coalesce(max(CASE WHEN pozitie = 3 THEN valoare END), '') AS zi04,
    coalesce(max(CASE WHEN pozitie = 4 THEN valoare END), '') AS zi05,
    coalesce(max(CASE WHEN pozitie = 5 THEN valoare END), '') AS zi06,
    coalesce(max(CASE WHEN pozitie = 6 THEN valoare END), '') AS zi07,
    coalesce(max(CASE WHEN pozitie = 7 THEN valoare END), '') AS zi08,
    coalesce(max(CASE WHEN pozitie = 8 THEN valoare END), '') AS zi09,
    coalesce(max(CASE WHEN pozitie = 9 THEN valoare END), '') AS zi10,
    coalesce(max(CASE WHEN pozitie = 10 THEN valoare END), '') AS zi11,
    coalesce(max(CASE WHEN pozitie = 11 THEN valoare END), '') AS zi12,
    coalesce(max(CASE WHEN pozitie = 12 THEN valoare END), '') AS zi13,
    coalesce(max(CASE WHEN pozitie = 13 THEN valoare END), '') AS zi14,
    coalesce(max(CASE WHEN pozitie = 14 THEN valoare END), '') AS zi15,
    coalesce(max(CASE WHEN pozitie = 15 THEN valoare END), '') AS zi16,
    coalesce(max(CASE WHEN pozitie = 16 THEN valoare END), '') AS zi17,
    coalesce(max(CASE WHEN pozitie = 17 THEN valoare END), '') AS zi18,
    coalesce(max(CASE WHEN pozitie = 18 THEN valoare END), '') AS zi19,
    coalesce(max(CASE WHEN pozitie = 19 THEN valoare END), '') AS zi20,
    coalesce(max(CASE WHEN pozitie = 20 THEN valoare END), '') AS zi21,
    coalesce(max(CASE WHEN pozitie = 21 THEN valoare END), '') AS zi22,
    coalesce(max(CASE WHEN pozitie = 22 THEN valoare END), '') AS zi23,
    coalesce(max(CASE WHEN pozitie = 23 THEN valoare END), '') AS zi24,
    coalesce(max(CASE WHEN pozitie = 24 THEN valoare END), '') AS zi25,
    coalesce(max(CASE WHEN pozitie = 25 THEN valoare END), '') AS zi26,
    coalesce(max(CASE WHEN pozitie = 26 THEN valoare END), '') AS zi27,
    coalesce(max(CASE WHEN pozitie = 27 THEN valoare END), '') AS zi28,
    coalesce(max(CASE WHEN pozitie = 28 THEN valoare END), '') AS zi29,
    coalesce(max(CASE WHEN pozitie = 29 THEN valoare END), '') AS zi30,
    coalesce(max(CASE WHEN pozitie = 30 THEN valoare END), '') AS zi31,
    coalesce(max(CASE WHEN pozitie = 31 THEN valoare END), '') AS zi32,
    coalesce(max(CASE WHEN pozitie = 32 THEN valoare END), '') AS zi33,
    coalesce(max(CASE WHEN pozitie = 33 THEN valoare END), '') AS zi34,
    coalesce(max(CASE WHEN pozitie = 34 THEN valoare END), '') AS zi35,
    coalesce(max(CASE WHEN pozitie = 35 THEN valoare END), '') AS zi36,
    coalesce(max(CASE WHEN pozitie = 36 THEN valoare END), '') AS zi37,
    coalesce(max(CASE WHEN pozitie = 37 THEN valoare END), '') AS zi38,
    coalesce(max(CASE WHEN pozitie = 38 THEN valoare END), '') AS zi39,
    coalesce(max(CASE WHEN pozitie = 39 THEN valoare END), '') AS zi40
FROM linii
GROUP BY bloc, ordine, angajat_id, angajat, marca
ORDER BY bloc, ordine, angajat, marca
