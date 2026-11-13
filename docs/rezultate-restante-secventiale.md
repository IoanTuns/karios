# Restanțe tratate una câte una · F16-T59–T62

Autorizare: utilizator, 2026-11-13. Responsabil: Codex. [D116](decizii/D116-restante-secventiale-ui-ux.md) rămâne propusă. Fiecare pas are versiune, ramură și verificări separate; nu se face push/merge/publicare.

| Pas | Stare | Rezultat |
| --- | --- | --- |
| F16-T59 · Schimburi | implementat, 1.0.9 | Lista/filtrele înaintea administrării expandabile; precompletarea și cele trei clasificări separate de afișare. |
| F16-T60 · Rapoarte | implementat, 1.0.10 | Date/persoane, model/limbă, paginare; cererea și blocarea copiei păstrate. |
| F16-T61 · Previzualizare AI | de făcut | Domeniul complet al aplicării/exportului separat de rândurile filtrate. |
| F16-T62 · Recuperare | de făcut | Acces la persoana/ziua cunoscute după anulare, fără restaurare inventată. |
| F16-T57 · DPI/operator real | de făcut | [Fișa existentă](proba-lizibilitate-operator.md); necesită participare umană. |

## F16-T59

Ramura `F16-T59-schimburi-organizare`. Versiune 1.0.9, manual 1.83, ro/en. Reorganizare de prezentare: aceiași parametri și handler-e de adăugare/precompletare/clasificare. Proba `--restante` ro și en/dark verifică ordinea DOM, administrarea închisă inițial, cele trei editoare, lipsa scrierii la filtrare și precompletarea cu LAB chiar când categoria afișată este CUSTOM. Fără depășire orizontală la 1024×640. Build frontend trecut; gofmt, go vet și toate testele Go trecute. Dependențe declarate la zi, Go stabil 1.27.4, npm fără actualizări. Fără calcul, migrări sau referințe modificate.

## F16-T60

Ramura `F16-T60-rapoarte-parametri`. Versiune 1.0.10, manual 1.84, ro/en. Aceleași controale și handler-e în trei fieldset-uri; criteriile profesionale sunt în Date și persoane. Modelul este ales primul pentru a determina parametrii dependenți. Proba `--restante --pasi=2` verifică grupurile, anul/luna/limba cererii și blocarea tuturor selectoarelor cât copia este editată. Primul script de instrumentare reutiliza o constantă globală, corectat numele și reluat cu succes. Build frontend, gofmt/go vet și toate testele Go trecute. Dependențe declarate reverificate, fără actualizări, Go 1.27.4. Nu se schimbă generatoarele, numărul de ore, conținutul sau versiunile rapoartelor.

Utilizatorul a cerut suplimentar căutare în selectorul Angajat din Absențe; se tratează în F16-T63 înainte de reluarea F16-T61/T62, fără anularea lor.
