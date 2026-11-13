# F16-T56 · Lizibilitate și scalare, partea automată a lotului 6

Data: 2026-11-13. Responsabil: Codex. Versiune: 1.0.7. Ramura: `F16-T56-lizibilitate-scalare`. Autorizat de utilizator. [D114](decizii/D114-lizibilitate-scalare-si-probe.md) rămâne propusă.

## Implementat

- [x] Legendele grilelor, domeniul publicării, rezumatul filtrelor, starea modificărilor, perioada și indiciile grilei: minimum 12 px. Densitățile celulelor rămân disponibile separat.
- [x] Legături de minimum 12 px și suprafață de minimum 24 px înălțime; butonul sumarului are minimum 24×24 px și etichetă accesibilă.
- [x] Butonul sumarului Planificării folosește suprafața/textul/conturul temei; eliminat fondul luminos cu text aproape alb din tema întunecată.
- [x] Navigarea Setări și hover-ul butonului de pliere folosesc perechile de culori ale temei. Conturul de focus folosește accentul temei.
- [x] Simbolul decorativ al propunerilor AI nu este citit separat de descriere.
- [x] Poziționarea butonului sumarului păstrează înălțimea rândului în Planificare; proba celor cinci persoane la 1024×640 a fost reluată.
- [x] Scenariu automat separat pentru densitate/zoom, contrast pe culori solide, dialoguri și focus.
- [x] [Fișă reproductibilă pentru DPI Windows și operator](proba-lizibilitate-operator.md), F16-T57 **de făcut**. Nu există observații sau timpi umani compleți în acest lot.

## Ce măsoară proba

`node verificari/interfata.mjs --lizibilitate --strict`, reluat cu `--en`, folosește Edge headless, date fictive și punte Wails simulată:

- 112 cazuri: 14 ecrane × două teme × 100/125/150/200% densitate emulată. Fereastră fizică de referință 1920×1080; viewporturi CSS 1920×1080, 1536×864, 1280×720 și 960×540. `deviceScaleFactor` corespunde nivelului.
- 28 cazuri: cele șapte ecrane principale × zoom Pontix 100/125/150/200%, viewport 1440×900, DPR 1. Această serie este în tema întunecată și rămâne distinctă de densitate.
- 12 cazuri: formularul de angajat și meniurile Pontaj/Planificare în ambele teme, separat la densitate 200% și zoom Pontix 200%. Se verifică accesul la ultima comandă prin focus, conturul și Escape.

În total 152 de măsurători per limbă. Lipsa depășirii orizontale a paginii nu interzice derularea locală a tabelelor sau derularea verticală necesară la mărire. Dialogurile sunt măsurate separat față de viewport.

Contrastul este calculat din culorile CSS solide, cu suprapunerea fundalurilor transparente. Se așteaptă încheierea tranzițiilor de culoare. Nu se măsoară textul inert din spatele unui dialog, elementele decorative aria-hidden, controalele dezactivate, gradientele, imaginile sau grupurile cu opacitate redusă. Pragul probei este 4,5:1 pentru textele active măsurate. Nu reprezintă certificare integrală de accesibilitate, măsurarea randării fiecărui pixel sau test de cititor de ecran.

## Probleme găsite în lucru

1. Contrast foarte mic al butonului de sumar în tema întunecată și contrast insuficient la hover în navigarea Setări; corectate culorile. Unele rezultate intermediare erau false pozitive în timpul tranzițiilor sau pe fundalul inert al dialogului; corectată metodologia.
2. Mărirea butonului de sumar a crescut rândul de la 41 la 47 px și a redus grila la patru persoane. Corectată poziționarea butonului, fără micșorarea textelor sau reducerea țintei de apăsare; proba compactă reluată.
3. Prima serie a dialogurilor la zoom număra patru pași de la 100% și ajungea la 175%. Corectată la 200% și adăugată verificarea explicită a factorului efectiv înaintea măsurării.
4. În meniurile grupate, selectorul CSS `button:last-child` desemna ultima comandă din primul grup, nu ultima comandă a meniului. Proba folosește acum ultimul buton din lista completă și verifică revenirea focusului pe Mai multe la Escape.

`npm test -- --run`: 56 teste trecute, unul sărit. `npm run build`: trecut, cu avertismentele existente despre module Node externalizate în dependența PDF și pachete mari. `gofmt -l -w .`, `go vet ./...` și `go test ./...`: trecute. Regresii Edge meniuri/filtre, UX30 și Planificare compactă ro/en: trecute. Probele stricte de lizibilitate au trecut în ambele limbi: 152 cazuri per limbă, fără depășiri orizontale ale paginii, contraste sub prag pentru textele active măsurate sau dialoguri/comenzi finale inaccesibile prin focus. Capturi inspectate: formular întunecat la zoom 200% și meniul Planificării în engleză la densitate emulată 200%.

Artefacte locale finale în `build/bin/`: `verificare-ui-2026-11-13T14-30-46-569Z` (lizibilitate ro), `verificare-ui-2026-11-13T14-30-46-563Z` (en), fiecare cu `masuri-lizibilitate.json` și capturi. Regresii: `verificare-ui-2026-11-13T14-30-46-847Z` (Planificare compactă ro), `verificare-ui-2026-11-13T14-28-15-366Z` (compactă en), `verificare-ui-2026-11-13T14-28-17-496Z` (meniuri/filtre), `verificare-ui-2026-11-13T14-28-17-450Z` (UX30). Sunt probe cu punte simulată, nu cu baza operațională.

Nu s-au schimbat calcule, reguli de plată, rapoarte, migrări sau teste contabile de referință.

Build desktop complet din commitul local `79f53d9`, prin `build.ps1` și CLI Wails 2.17.1 exact, folosind funcție PowerShell temporară cu `go run`, fără instalare globală. Pachet: `build/bin/pontix-1.0.7-20261113-163233-ad74ff9bded24590aa5b2803c4beffd4.zip`. Directorul cu același nume conține executabilul și manualele MD/HTML/PDF 1.0.7, ediția 1.81. Scriptul a verificat proprietățile Windows ale executabilului, versiunea/commitul manualelor și sumele fișierelor; manifest complet, arbore Git curat după build. Pachet local pentru proba F16-T57.

## Dependențe și predare

Go stabil verificat la go.dev: 1.27.4, identic cu toolchain. `npm outdated`: fără actualizări; `go list -m -u all` filtrat după cerințele din go.mod: fără actualizări declarate. Fără dependențe noi/actualizate. Modulele mai noi din graful extins al uneltelor nu se adaugă artificial.

Nu s-au schimbat scalarea Windows, setările monitorului sau instalările sistemului. Emularea Edge nu verifică trecerea între monitoare, DPI nativ WebView2, claritatea fizică a ecranului sau folosirea de către operatori. F16-T57 rămâne de făcut; UI100-05 este parțial, UI100-09 și UX100-10 rămân deschise. Următorul pas este completarea fișei în mediul real și transformarea constatărilor noi în taskuri. Fără push, merge sau publicare.
