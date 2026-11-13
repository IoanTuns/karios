# D114 · Lizibilitate și probe de scalare

Stare: propusă · Data: 2026-11-13 · Task: F16-T56

Lotul 6 autorizat verifică ecranele, comenzile și dialogurile în ambele teme. Măsurăm separat densitatea pixelilor emulată în Edge (aria CSS echivalentă unei ferestre fizice 1920×1080 la 100/125/150/200%) și zoomul propriu al aplicației (100/125/150/200%, fereastră 1440×900). Acestea nu dovedesc comportamentul DPI Windows/WebView2 real. Proba pe Windows și observația operatorului au fișă distinctă, necompletată automat.

Propunerea implementată pentru probă: culori din tema curentă pentru comenzile mici și stările hover, contur de focus cu accentul temei, minimum 12 px pentru legendele și informațiile necesare operării, suprafețe de minimum 24 px pentru legături și butonul sumarului. Păstrăm densitățile grilei și nu mărim toate textele sau toate rândurile nediferențiat. Verificăm regresia celor cinci persoane vizibile la 1024×640.

Contrastul măsurat privește culorile solide ale textelor/comenzilor active. Elementele decorative aria-hidden, controalele dezactivate, gradientele și grupurile transparente nu intră în acest rezultat. Nu declarăm conformitate integrală de accesibilitate pe baza acestei probe.

Alternative: mărirea globală a fonturilor ar reduce inutil grila; ascunderea comenzilor sau tăierea depășirilor ar masca problemele. Proba automată în locul unui operator nu poate demonstra că acesta descoperă exportul sau înțelege stările.

Fără biblioteci noi, schimbări de calcul, date sau rapoarte. Decizia rămâne propusă până la acceptarea explicită a unui om.
