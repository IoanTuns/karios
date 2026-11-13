# D116 · Restanțe UI/UX implementate secvențial

Stare: propusă · Data: 2026-11-13 · Taskuri: F16-T59/T60/T61/T62

Utilizatorul a autorizat tratarea tuturor restanțelor enumerate, una câte una. Fiecare pas are ramură, verificări, versiune și commit proprii. Buildul local final poate reuni pașii succesivi; nu se face push/merge/publicare. Proba reală DPI/operator F16-T57 rămâne separată.

1. Schimburi: lista și filtrele primele; clasificările și precompletarea într-o zonă expandabilă separată. Se păstrează handler-ele și condițiile operațiilor.
2. Rapoarte: parametri grupați în Date și persoane, Model și limbă, Paginare. Nu se schimbă cererea, rezultatul sau numărul de ore din documente.
3. AI: persoanele afectate și domeniul complet al aplicării/exportului sunt explicite, independent de filtrele locale ale previzualizării. Filtrarea nu schimbă propunerea.
4. Recuperare: după anulări reușite, acces către persoana și ziua cunoscute în Pontaj, cu perioada și ținta explicite și aceeași protecție a modificărilor nesalvate. Nu se inventează restaurarea programelor vechi sau date exacte pentru rezultate care nu le furnizează.

Alternativele nealese sunt reorganizarea fluxurilor prin operații automate, modificarea rapoartelor pentru a include etichete vizuale și presupunerea că filtrul previzualizării restrânge aplicarea. Fără reguli de calcul noi, biblioteci sau migrări. Decizia rămâne propusă până la acceptarea explicită de către un om.
