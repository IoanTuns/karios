import {useEffect, useMemo, useState, type ChangeEvent, type FormEvent} from 'react';
import {useTranslation} from 'react-i18next';
import {
    CitesteCalendar,
    DeschidePDFTipizate,
    DeschideTipizatSalvat,
    ExportaTipizateJSON,
    ImportaTipizateJSON,
    ListaTipizate,
    SalveazaFisaTipizat,
    SalveazaPDFTipizate,
    SalveazaSablonTipizat,
    SalveazaTipizateJSON,
    StergeFisaTipizat,
    StergeSablonTipizat,
} from '../wailsjs/go/main/App';
import {tipizate} from '../wailsjs/go/models';
import {useCont} from './Conturi';
import {Dialog, DialogConfirmare} from './Formulare';
import {limbaRapoarte} from './limba';
import {notifica} from './Toast';
import {
    calculeazaTotalPagini,
    genereazaPDFTipizate,
    substituieCampuri,
    type ColoanaTipizat,
    type FisaTipizat,
    type SablonTipizat,
    type ZoneTipizat,
    zoneTipizat,
} from './tipizatePdf';

interface PachetTipizate {
    sabloane: SablonTipizat[];
    fise: FisaTipizat[];
}

const zoneGoale: ZoneTipizat = {stanga: '', centru: '', dreapta: ''};

function normalizat(text: string): string {
    return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase();
}

function sablonGol(): SablonTipizat {
    return {
        id: '',
        denumire: '',
        titlu: '',
        subtitlu: 'Luna {luna} Anul {an} | {parametri} | Compartiment {compartiment} {camera}',
        cod_formular: '',
        coloane: [
            {titlu: 'Ziua', latime_procent: 10},
            {titlu: 'Nume, prenume / Semnătura', latime_procent: 45},
            {titlu: 'Observații / Valoare', latime_procent: 45},
        ],
        sigla_base64: '',
        hasureaza_weekend: true,
        activ: true,
    };
}

function fisaGoala(sablonId: string): FisaTipizat {
    return {
        id: '',
        sablon_id: sablonId,
        compartiment: '',
        denumire: '',
        camera: '',
        parametri: '',
        serie: '',
        copii_implicite: 1,
        ordine: 0,
        activ: true,
    };
}

function modelPornireJSON(): string {
    return JSON.stringify({
        sabloane: [{
            id: 'sab-exemplu-temperatura',
            denumire: 'Monitorizare temperatură',
            titlu: 'FIȘĂ DE MONITORIZARE A TEMPERATURII',
            subtitlu: 'Luna {luna} Anul {an} | {echipament} | {parametri} | {compartiment} {camera}',
            cod_formular: 'F-EX-01',
            coloane: [
                {titlu: 'Ziua', latime_procent: 10},
                {titlu: 'Ora 08:00 (°C)', latime_procent: 20},
                {titlu: 'Ora 14:00 (°C)', latime_procent: 20},
                {titlu: 'Semnătură', latime_procent: 25},
                {titlu: 'Observații', latime_procent: 25},
            ],
            sigla_base64: '',
            hasureaza_weekend: true,
            activ: true,
        }],
        fise: [{
            id: 'fisa-exemplu-1',
            sablon_id: 'sab-exemplu-temperatura',
            compartiment: 'General',
            denumire: 'Echipament exemplu',
            camera: 'Cam. 1',
            parametri: '2–8 °C',
            serie: '',
            copii_implicite: 1,
            ordine: 1,
            activ: true,
        }],
    });
}

function analizeazaJSONTipizate(text: string): {valid: true; sabloane: number; fise: number} | {valid: false} | null {
    const curat = text.trim();
    if (!curat) return null;
    try {
        const obj = JSON.parse(curat) as {sabloane?: unknown; fise?: unknown};
        if (!obj || typeof obj !== 'object') return {valid: false};
        const sab = Array.isArray(obj.sabloane) ? obj.sabloane.length : 0;
        const fise = Array.isArray(obj.fise) ? obj.fise.length : 0;
        if (sab === 0 && fise === 0) return {valid: false};
        return {valid: true, sabloane: sab, fise};
    } catch {
        return {valid: false};
    }
}

/** Ecran separat „Tipizate lunare”: selecție, număr de copii per pagină și PDF combinat A4. */
export function TipizateLunare({initial, onDeschideDefinire}: {
    initial?: {an: number; luna: number};
    onDeschideDefinire: () => void;
}) {
    const {t} = useTranslation();
    const esteAdmin = useCont()?.cont.rol === 'ADMINISTRATOR';
    const [an, setAn] = useState(initial?.an || new Date().getFullYear());
    const [luna, setLuna] = useState(initial?.luna || new Date().getMonth() + 1);
    const [marcheazaWeekend, setMarcheazaWeekend] = useState(true);
    const [sarbatori, setSarbatori] = useState<Set<string>>(new Set());
    const [pachet, setPachet] = useState<PachetTipizate>({sabloane: [], fise: []});
    const [copii, setCopii] = useState<Record<string, number>>({});
    const [filtruCompartiment, setFiltruCompartiment] = useState('');
    const [filtruSablon, setFiltruSablon] = useState('');
    const [cautare, setCautare] = useState('');
    const [incarcare, setIncarcare] = useState(true);
    const [ocupat, setOcupat] = useState(false);
    const [generand, setGenerand] = useState(false);
    const [eroare, setEroare] = useState('');
    const [caleSalvata, setCaleSalvata] = useState('');
    const [previzualizare, setPrevizualizare] = useState<{url: string; base64: string; pagini: number} | null>(null);

    useEffect(() => {
        let activ = true;
        setIncarcare(true);
        ListaTipizate().then(r => {
            if (!activ) return;
            if (r.eroare) {
                setEroare(String(t(r.eroare.cod, r.eroare.param ?? {})));
                return;
            }
            const p: PachetTipizate = {
                sabloane: r.pachet?.sabloane ?? [],
                fise: r.pachet?.fise ?? [],
            };
            setPachet(p);
            const initCopii: Record<string, number> = {};
            for (const f of p.fise) {
                if (f.activ) initCopii[f.id] = f.copii_implicite;
            }
            setCopii(initCopii);
        }).catch(() => {
            if (activ) setEroare(t('date.eroare'));
        }).finally(() => {
            if (activ) setIncarcare(false);
        });
        return () => { activ = false; };
    }, [t]);

    useEffect(() => {
        let activ = true;
        CitesteCalendar(an).then(r => {
            if (!activ || !r.calendar) return;
            const s = new Set<string>();
            for (const zi of r.calendar.sarbatori ?? []) {
                if (zi.data) s.add(zi.data);
            }
            setSarbatori(s);
        }).catch(() => {});
        return () => { activ = false; };
    }, [an]);

    useEffect(() => () => {
        if (previzualizare?.url) URL.revokeObjectURL(previzualizare.url);
    }, [previzualizare]);

    const hartaSabloane = useMemo(() => new Map(pachet.sabloane.map(s => [s.id, s])), [pachet.sabloane]);
    const fiseActive = useMemo(() => pachet.fise.filter(f => f.activ && hartaSabloane.get(f.sablon_id)?.activ !== false), [pachet.fise, hartaSabloane]);
    const compartimente = useMemo(() => Array.from(new Set(fiseActive.map(f => f.compartiment).filter(Boolean))).sort((a, b) => a.localeCompare(b)), [fiseActive]);

    const filtrate = useMemo(() => {
        const q = normalizat(cautare.trim());
        return fiseActive.filter(f => {
            if (filtruCompartiment && f.compartiment !== filtruCompartiment) return false;
            if (filtruSablon && f.sablon_id !== filtruSablon) return false;
            if (!q) return true;
            const sab = hartaSabloane.get(f.sablon_id);
            const text = normalizat([f.compartiment, f.denumire, f.camera, f.parametri, f.serie, sab?.denumire || ''].join(' '));
            return text.includes(q);
        });
    }, [fiseActive, filtruCompartiment, filtruSablon, cautare, hartaSabloane]);

    const elementeSelectate = useMemo(() => {
        return fiseActive
            .map(f => ({fisa: f, sablon: hartaSabloane.get(f.sablon_id)!, copii: copii[f.id] ?? 0}))
            .filter(e => e.sablon && e.copii > 0);
    }, [fiseActive, hartaSabloane, copii]);

    const totalPagini = useMemo(() => calculeazaTotalPagini(elementeSelectate), [elementeSelectate]);
    const filtreActive = Boolean(filtruCompartiment || filtruSablon || cautare.trim());
    const iduriFiltrate = useMemo(() => new Set(filtrate.map(f => f.id)), [filtrate]);
    const paginiAscunse = useMemo(
        () => elementeSelectate.filter(e => !iduriFiltrate.has(e.fisa.id)).reduce((s, e) => s + e.copii, 0),
        [elementeSelectate, iduriFiltrate],
    );

    const reseteazaFiltre = () => {
        setFiltruCompartiment('');
        setFiltruSablon('');
        setCautare('');
    };

    const seteazaCopii = (id: string, val: number) => {
        const n = Number.isFinite(val) ? Math.max(0, Math.min(50, Math.floor(val))) : 0;
        setCopii(prev => ({...prev, [id]: n}));
    };

    const seteazaPentruFiltrate = (val: number | 'implicit') => {
        setCopii(prev => {
            const nou = {...prev};
            for (const f of filtrate) {
                nou[f.id] = val === 'implicit' ? (f.copii_implicite || 1) : val;
            }
            return nou;
        });
    };

    const numeFisierPDF = `Pontix_Tipizate_${String(an).padStart(4, '0')}_${String(luna).padStart(2, '0')}.pdf`;

    async function salveazaDinBase64(base64: string, pagini: number) {
        if (ocupat) return;
        setOcupat(true); setEroare('');
        try {
            const r = await SalveazaPDFTipizate(numeFisierPDF, base64);
            if (r.eroare) setEroare(String(t(r.eroare.cod, r.eroare.param ?? {})));
            else if (!r.anulat && r.cale) {
                setCaleSalvata(r.cale);
                notifica(t('tipizate.pdf_salvat', {cale: r.cale, pagini: String(pagini)}));
            }
        } catch {
            setEroare(t('rapoarte.eroare'));
        } finally {
            setOcupat(false);
        }
    }

    async function deschideDinBase64(base64: string, pagini: number) {
        if (ocupat) return;
        setOcupat(true); setEroare('');
        try {
            const r = await DeschidePDFTipizate(base64);
            if (r.eroare) setEroare(String(t(r.eroare.cod, r.eroare.param ?? {})));
            else notifica(t('tipizate.pdf_deschis', {pagini: String(pagini)}));
        } catch {
            setEroare(t('rapoarte.eroare'));
        } finally {
            setOcupat(false);
        }
    }

    async function deschideSalvat() {
        if (ocupat || !caleSalvata) return;
        setOcupat(true); setEroare('');
        try {
            const r = await DeschideTipizatSalvat();
            if (r.eroare) setEroare(String(t(r.eroare.cod, r.eroare.param ?? {})));
        } finally {
            setOcupat(false);
        }
    }

    async function incarcaModelPornire() {
        if (ocupat || !esteAdmin) return;
        setOcupat(true); setEroare('');
        try {
            const r = await ImportaTipizateJSON(modelPornireJSON());
            if (r.eroare) {
                setEroare(String(t(r.eroare.cod, r.eroare.param ?? {})));
                return;
            }
            const p: PachetTipizate = {
                sabloane: r.pachet?.sabloane ?? [],
                fise: r.pachet?.fise ?? [],
            };
            setPachet(p);
            const initCopii: Record<string, number> = {};
            for (const f of p.fise) {
                if (f.activ) initCopii[f.id] = f.copii_implicite;
            }
            setCopii(initCopii);
            notifica(t('tipizate.exemplu_incarcat'));
        } catch {
            setEroare(t('date.eroare'));
        } finally {
            setOcupat(false);
        }
    }

    async function genereaza() {
        if (ocupat || !elementeSelectate.length) return;
        setOcupat(true); setGenerand(true); setEroare('');
        try {
            const rez = await genereazaPDFTipizate(elementeSelectate, an, luna, {
                marcheazaWeekend,
                sarbatori,
                limba: limbaRapoarte(),
            });
            const blob = new Blob([rez.octeti.slice().buffer], {type: 'application/pdf'});
            setPrevizualizare({url: URL.createObjectURL(blob), base64: rez.base64, pagini: rez.pagini});
        } catch {
            setEroare(t('rapoarte.eroare'));
        } finally {
            setGenerand(false);
            setOcupat(false);
        }
    }

    const limbaPDF = limbaRapoarte();
    const fiseFaraCod = elementeSelectate.filter(({sablon, fisa}) => !substituieCampuri(sablon.cod_formular, fisa, an, luna, limbaPDF));
    const numarPaginiDiferit = previzualizare !== null && previzualizare.pagini !== totalPagini;

    if (incarcare) return <div className="asteptare" role="status">{t('ui.incarcare')}</div>;

    if (!pachet.sabloane.length || !fiseActive.length) {
        return <section className="panou stare-goala">
            {eroare && <div className="mesaj eroare" role="alert">{eroare}</div>}
            <h2>{t('tipizate.gol_titlu')}</h2>
            <p>{t('tipizate.gol_descriere')}</p>
            <div className="actiuni-stare-goala">
                <button type="button" className="buton primar" onClick={onDeschideDefinire}>{t('ui.definire_tipizate')}</button>
                {esteAdmin && <button type="button" className="buton secundar" disabled={ocupat} onClick={() => void incarcaModelPornire()}>{t('tipizate.incarca_exemplu')}</button>}
            </div>
        </section>;
    }

    return <section className="tipizate-lunare">
        {eroare && !previzualizare && <div className="mesaj eroare" role="alert">{eroare}</div>}
        <div className="panou bara-tipizate">
            <div className="unelte-tipizate-perioada">
                <label>{t('sarbatori.an')}<input type="number" min="2000" max="2100" value={an} disabled={ocupat} onChange={e => setAn(Number(e.target.value) || new Date().getFullYear())}/></label>
                <label>{t('pontaj.luna')}<select value={luna} disabled={ocupat} onChange={e => setLuna(Number(e.target.value))}>
                    {Array.from({length: 12}, (_, i) => <option key={i + 1} value={i + 1}>{t(`rapoarte.luna_${String(i + 1).padStart(2, '0')}`)}</option>)}
                </select></label>
                <label className="bifa"><input type="checkbox" checked={marcheazaWeekend} disabled={ocupat} onChange={e => setMarcheazaWeekend(e.target.checked)}/>{t('tipizate.marcheaza_weekend')}</label>
            </div>
            <div className="unelte-tipizate-actiuni">
                <span className="sumar-pagini-tipizate" role="status">
                    {generand
                        ? t('tipizate.generare_in_curs', {pagini: String(totalPagini)})
                        : <>
                            {t('tipizate.sumar_selectie', {fise: String(elementeSelectate.length), pagini: String(totalPagini)})}
                            {paginiAscunse > 0 && <span className="nota-ascunse-tipizate"> ({t('tipizate.pagini_ascunse', {ascunse: String(paginiAscunse)})})</span>}
                        </>}
                </span>
                <button type="button" className="buton primar" disabled={ocupat || !totalPagini} onClick={() => void genereaza()}>{t('tipizate.verifica_lot')}</button>
                {caleSalvata && <button type="button" className="buton secundar" disabled={ocupat} onClick={() => void deschideSalvat()}>{t('tipizate.deschide_salvat')}</button>}
            </div>
        </div>

        <div className="panou">
            <div className="unelte">
                <label className="cautare"><span className="doar-cititor">{t('ui.cautare')}</span>
                    <input value={cautare} onChange={e => setCautare(e.target.value)} placeholder={t('tipizate.cauta_placeholder')}/>
                </label>
                <select aria-label={t('tipizate.compartiment')} value={filtruCompartiment} onChange={e => setFiltruCompartiment(e.target.value)}>
                    <option value="">{t('tipizate.toate_compartimentele')}</option>
                    {compartimente.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select aria-label={t('tipizate.sablon')} value={filtruSablon} onChange={e => setFiltruSablon(e.target.value)}>
                    <option value="">{t('tipizate.toate_sabloanele')}</option>
                    {pachet.sabloane.filter(s => s.activ).map(s => <option key={s.id} value={s.id}>{s.denumire}</option>)}
                </select>
                <button type="button" className="buton secundar mic" disabled={ocupat} onClick={() => seteazaPentruFiltrate('implicit')}>{t('tipizate.selecteaza_filtrate')}</button>
                <button type="button" className="buton secundar mic" disabled={ocupat} onClick={() => seteazaPentruFiltrate(0)}>{t('tipizate.deselecteaza_filtrate')}</button>
                <button type="button" className="legatura" onClick={onDeschideDefinire}>{t('ui.definire_tipizate')}</button>
            </div>
            {filtreActive && <div className="rezumat-filtre-tipizate" role="status">
                <span>{t('filtre_comune.rezumat', {numar: `${filtrate.length} / ${fiseActive.length}`})}</span>
                <button type="button" className="legatura" onClick={reseteazaFiltre}>{t('filtre_comune.reseteaza')}</button>
            </div>}

            <div className="tabel-derulant">
                <table className="tabel-tipizate">
                    <thead><tr>
                        <th>{t('tipizate.includere')}</th>
                        <th>{t('tipizate.compartiment')}</th>
                        <th>{t('tipizate.fisa')}</th>
                        <th>{t('tipizate.sablon')}</th>
                        <th>{t('tipizate.detalii')}</th>
                        <th>{t('tipizate.copii')}</th>
                    </tr></thead>
                    <tbody>
                        {filtrate.map(f => {
                            const nr = copii[f.id] ?? 0;
                            const sab = hartaSabloane.get(f.sablon_id);
                            return <tr key={f.id} className={nr === 0 ? 'rand-omis' : ''}>
                                <td><input type="checkbox" aria-label={f.denumire} checked={nr > 0} disabled={ocupat}
                                    onChange={e => seteazaCopii(f.id, e.target.checked ? (f.copii_implicite || 1) : 0)}/></td>
                                <td>{f.compartiment || '—'}</td>
                                <td><strong>{f.denumire}</strong></td>
                                <td>{sab?.denumire || '—'}</td>
                                <td>{[f.camera, f.parametri, f.serie].filter(Boolean).join(' · ') || '—'}</td>
                                <td>
                                    <div className="control-copii">
                                        <button type="button" className="buton secundar mic" aria-label={t('tipizate.scade_copii')} disabled={ocupat || nr <= 0} onClick={() => seteazaCopii(f.id, nr - 1)}>−</button>
                                        <input type="number" min="0" max="50" aria-label={t('tipizate.copii_pentru', {nume: f.denumire})} value={nr} disabled={ocupat} onChange={e => seteazaCopii(f.id, Number(e.target.value))}/>
                                        <button type="button" className="buton secundar mic" aria-label={t('tipizate.creste_copii')} disabled={ocupat || nr >= 50} onClick={() => seteazaCopii(f.id, nr + 1)}>+</button>
                                    </div>
                                </td>
                            </tr>;
                        })}
                    </tbody>
                </table>
                {filtrate.length === 0 && <p className="fara-rezultate">{t('tipizate.fara_rezultate')}</p>}
            </div>
        </div>

        {previzualizare && <Dialog titlu={`${t('ui.tipizate_lunare')} · ${previzualizare.pagini} ${t('tipizate.pagini')}`} ocupat={ocupat} clasa="dialog-previzualizare-raport" maximizatInitial={true} inchide={() => setPrevizualizare(null)}>
            {eroare && <div className="mesaj eroare" role="alert">{eroare}</div>}
            {numarPaginiDiferit && <p className="mesaj eroare" role="alert">{t('tipizate.pagini_diferite', {asteptate: totalPagini, obtinute: previzualizare.pagini})}</p>}
            <details className="sumar-lot-tipizate">
                <summary>{t('tipizate.recapitulare_lot', {luna: t(`rapoarte.luna_${String(luna).padStart(2, '0')}`), an, fise: elementeSelectate.length, pagini: previzualizare.pagini})}</summary>
                <ul>
                    {elementeSelectate.map(({fisa, copii}) => <li key={fisa.id}>
                        {[fisa.compartiment, fisa.denumire, fisa.camera, fisa.serie].filter(Boolean).join(' · ')} · {t('tipizate.copii_lot', {numar: copii})}
                        {!iduriFiltrate.has(fisa.id) && <> · {t('tipizate.fisa_ascunsa')}</>}
                    </li>)}
                </ul>
            </details>
            {fiseFaraCod.length > 0 && <p className="mesaj avertisment" role="status">
                {t('tipizate.fise_fara_cod', {numar: fiseFaraCod.length, fise: fiseFaraCod.map(({fisa}) => [fisa.compartiment, fisa.denumire].filter(Boolean).join(' / ')).join(', ')})}
            </p>}
            <iframe className="previzualizare-pdf" src={previzualizare.url} title={t('ui.tipizate_lunare')}/>
            <footer className="subsol-dialog">
                <button type="button" className="buton secundar" disabled={ocupat} onClick={() => setPrevizualizare(null)}>{t('ui.inchide')}</button>
                <button type="button" className="buton secundar" disabled={ocupat || numarPaginiDiferit} onClick={() => void salveazaDinBase64(previzualizare.base64, previzualizare.pagini)}>{t('tipizate.salveaza_pdf')}</button>
                {caleSalvata && <button type="button" className="buton secundar" disabled={ocupat} onClick={() => void deschideSalvat()}>{t('tipizate.deschide_salvat')}</button>}
                <button type="button" className="buton primar" disabled={ocupat || numarPaginiDiferit} onClick={() => void deschideDinBase64(previzualizare.base64, previzualizare.pagini)}>{t('tipizate.tipareste')}</button>
            </footer>
        </Dialog>}
    </section>;
}

/** Secțiune separată în Setări: „Definire tipizate” (șabloane, fișe, Import/Export JSON). */
export function DefinireTipizate() {
    const {t} = useTranslation();
    const esteAdmin = useCont()?.cont.rol === 'ADMINISTRATOR';
    const [fila, setFila] = useState<'fise' | 'sabloane' | 'json'>('fise');
    const [pachet, setPachet] = useState<PachetTipizate>({sabloane: [], fise: []});
    const [sablonEdit, setSablonEdit] = useState<SablonTipizat | null>(null);
    const [sablonInitial, setSablonInitial] = useState('');
    const [fisaEdit, setFisaEdit] = useState<FisaTipizat | null>(null);
    const [fisaInitial, setFisaInitial] = useState('');
    const [textJSON, setTextJSON] = useState('');
    const [ocupat, setOcupat] = useState(false);
    const [eroare, setEroare] = useState('');
    const [confirmare, setConfirmare] = useState<{mesaj: string; actiune: () => void} | null>(null);
    const [previzualizareSablon, setPrevizualizareSablon] = useState<{url: string; pagini: number} | null>(null);
    const [eroarePrevizualizare, setEroarePrevizualizare] = useState('');

    useEffect(() => () => {
        if (previzualizareSablon) URL.revokeObjectURL(previzualizareSablon.url);
    }, [previzualizareSablon]);

    const deschideSablon = (s: SablonTipizat) => {
        setSablonEdit(s);
        setSablonInitial(JSON.stringify(s));
        setEroarePrevizualizare('');
    };
    const deschideFisa = (f: FisaTipizat) => {
        setFisaEdit(f);
        setFisaInitial(JSON.stringify(f));
    };
    const inchideSablon = () => {
        if (!sablonEdit || JSON.stringify(sablonEdit) === sablonInitial) {
            setSablonEdit(null);
            return;
        }
        setConfirmare({mesaj: t('ui.renunta'), actiune: () => setSablonEdit(null)});
    };
    const inchideFisa = () => {
        if (!fisaEdit || JSON.stringify(fisaEdit) === fisaInitial) {
            setFisaEdit(null);
            return;
        }
        setConfirmare({mesaj: t('ui.renunta'), actiune: () => setFisaEdit(null)});
    };

    const sumarJSON = useMemo(() => analizeazaJSONTipizate(textJSON), [textJSON]);
    const totalProcenteSablon = useMemo(
        () => (sablonEdit?.coloane ?? []).reduce((s, c) => s + (Number(c.latime_procent) || 0), 0),
        [sablonEdit],
    );

    const aplica = (r: {pachet?: PachetTipizate; eroare?: {cod: string; param?: Record<string, string>}}) => {
        if (r.eroare) { setEroare(t(r.eroare.cod, r.eroare.param ?? {})); return false; }
        if (r.pachet) setPachet({sabloane: r.pachet.sabloane ?? [], fise: r.pachet.fise ?? []});
        return true;
    };

    useEffect(() => {
        ListaTipizate().then(aplica).catch(() => setEroare(t('date.eroare')));
    }, []);

    async function verificaSablon() {
        if (!sablonEdit || ocupat) return;
        const acum = new Date();
        const an = acum.getFullYear();
        const luna = acum.getMonth() + 1;
        const fisa = pachet.fise.find(f => f.sablon_id === sablonEdit.id && f.activ)
            ?? {...fisaGoala(sablonEdit.id), denumire: sablonEdit.denumire, compartiment: t('tipizate.fisa_exemplu')};
        setOcupat(true);
        setEroarePrevizualizare('');
        try {
            const calendar = sablonEdit.hasureaza_weekend ? await CitesteCalendar(an) : null;
            const sarbatori = new Set((calendar?.calendar?.sarbatori ?? []).map(zi => zi.data));
            const rez = await genereazaPDFTipizate([{sablon: sablonEdit, fisa, copii: 1}], an, luna, {limba: limbaRapoarte(), sarbatori});
            const blob = new Blob([rez.octeti.slice().buffer], {type: 'application/pdf'});
            setPrevizualizareSablon({url: URL.createObjectURL(blob), pagini: rez.pagini});
        } catch {
            setEroarePrevizualizare(t('rapoarte.eroare'));
        } finally {
            setOcupat(false);
        }
    }

    async function salveazaSablon(e: FormEvent) {
        e.preventDefault();
        if (!sablonEdit || ocupat) return;
        setOcupat(true); setEroare('');
        try {
            if (aplica(await SalveazaSablonTipizat(tipizate.Sablon.createFrom(sablonEdit)))) {
                setSablonEdit(null);
                notifica(t('ui.salvat'));
            }
        } catch { setEroare(t('date.eroare')); }
        finally { setOcupat(false); }
    }

    async function salveazaFisa(e: FormEvent) {
        e.preventDefault();
        if (!fisaEdit || ocupat) return;
        setOcupat(true); setEroare('');
        try {
            if (aplica(await SalveazaFisaTipizat(tipizate.Fisa.createFrom(fisaEdit)))) {
                setFisaEdit(null);
                notifica(t('ui.salvat'));
            }
        } catch { setEroare(t('date.eroare')); }
        finally { setOcupat(false); }
    }

    function incarcaSigla(ev: ChangeEvent<HTMLInputElement>) {
        const fisier = ev.target.files?.[0];
        if (!fisier || !sablonEdit) return;
        const reader = new FileReader();
        reader.onload = () => {
            const rez = String(reader.result || '');
            setSablonEdit({...sablonEdit, sigla_base64: rez});
        };
        reader.readAsDataURL(fisier);
    }

    function incarcaFisierJSON(ev: ChangeEvent<HTMLInputElement>) {
        const fisier = ev.target.files?.[0];
        if (!fisier) return;
        const reader = new FileReader();
        reader.onload = () => setTextJSON(String(reader.result || ''));
        reader.readAsText(fisier, 'utf-8');
    }

    const hartaSabloane = useMemo(() => new Map(pachet.sabloane.map(s => [s.id, s])), [pachet.sabloane]);

    return <section className="definire-tipizate">
        {eroare && <div className="mesaj eroare" role="alert">{eroare}</div>}
        <div className="file-setari-generale taburi-sectiuni" role="group" aria-label={t('ui.definire_tipizate')}>
            <button type="button" className={`buton-tab ${fila === 'fise' ? 'activ' : ''}`} aria-pressed={fila === 'fise'} onClick={() => setFila('fise')}>{t('tipizate.tab_fise')} ({pachet.fise.length})</button>
            <button type="button" className={`buton-tab ${fila === 'sabloane' ? 'activ' : ''}`} aria-pressed={fila === 'sabloane'} onClick={() => setFila('sabloane')}>{t('tipizate.tab_sabloane')} ({pachet.sabloane.length})</button>
            <button type="button" className={`buton-tab ${fila === 'json' ? 'activ' : ''}`} aria-pressed={fila === 'json'} onClick={() => setFila('json')}>{t('tipizate.tab_import_export')}</button>
        </div>

        {fila === 'fise' && <div className="panou card-setari">
            <div className="unelte-calendar">
                <h2>{t('tipizate.tab_fise')}</h2>
                <button type="button" className="buton primar" disabled={ocupat || !esteAdmin || !pachet.sabloane.length} onClick={() => deschideFisa(fisaGoala(pachet.sabloane[0]?.id || ''))}>{t('tipizate.adauga_fisa')}</button>
            </div>
            {!pachet.sabloane.length && <p className="text-discret">{t('tipizate.creeaza_sablon_intai')}</p>}
            <div className="tabel-derulant"><table className="tabel-tipizate">
                <thead><tr><th>{t('tipizate.compartiment')}</th><th>{t('tipizate.fisa')}</th><th>{t('tipizate.sablon')}</th><th>{t('tipizate.detalii')}</th><th>{t('tipizate.copii')}</th><th>{t('ui.actiuni')}</th></tr></thead>
                <tbody>{pachet.fise.map(f => <tr key={f.id}>
                    <td>{f.compartiment || '—'}</td>
                    <td><strong>{f.denumire}</strong> {!f.activ && <small>({t('ui.inactiv')})</small>}</td>
                    <td>{hartaSabloane.get(f.sablon_id)?.denumire || '—'}</td>
                    <td>{[f.camera, f.parametri, f.serie].filter(Boolean).join(' · ') || '—'}</td>
                    <td>{f.copii_implicite}</td>
                    <td>
                        <button type="button" className="legatura" disabled={ocupat || !esteAdmin} onClick={() => deschideFisa({...f})}>{t('ui.editeaza')}</button>{' '}
                        <button type="button" className="legatura discreta" disabled={ocupat || !esteAdmin} onClick={() => setConfirmare({mesaj: t('tipizate.confirma_stergere', {nume: f.denumire}), actiune: async () => {
                            setOcupat(true); setEroare('');
                            try { if (aplica(await StergeFisaTipizat(f.id))) notifica(t('ui.salvat')); } finally { setOcupat(false); }
                        }})}>{t('ui.sterge')}</button>
                    </td>
                </tr>)}</tbody>
            </table></div>
        </div>}

        {fila === 'sabloane' && <div className="panou card-setari">
            <div className="unelte-calendar">
                <h2>{t('tipizate.tab_sabloane')}</h2>
                <button type="button" className="buton primar" disabled={ocupat || !esteAdmin} onClick={() => deschideSablon(sablonGol())}>{t('tipizate.adauga_sablon')}</button>
            </div>
            <div className="tabel-derulant"><table className="tabel-tipizate">
                <thead><tr><th>{t('tipizate.sablon')}</th><th>{t('tipizate.cod_formular')}</th><th>{t('tipizate.coloane')}</th><th>{t('ui.actiuni')}</th></tr></thead>
                <tbody>{pachet.sabloane.map(s => <tr key={s.id}>
                    <td><strong>{s.denumire}</strong></td>
                    <td>{s.cod_formular || '—'}</td>
                    <td>{s.coloane.length}</td>
                    <td>
                        <button type="button" className="legatura" disabled={ocupat || !esteAdmin} onClick={() => deschideSablon({...s, coloane: s.coloane.map(c => ({...c}))})}>{t('ui.editeaza')}</button>{' '}
                        <button type="button" className="legatura discreta" disabled={ocupat || !esteAdmin} onClick={() => setConfirmare({mesaj: t('tipizate.confirma_stergere', {nume: s.denumire}), actiune: async () => {
                            setOcupat(true); setEroare('');
                            try { if (aplica(await StergeSablonTipizat(s.id))) notifica(t('ui.salvat')); } finally { setOcupat(false); }
                        }})}>{t('ui.sterge')}</button>
                    </td>
                </tr>)}</tbody>
            </table></div>
        </div>}

        {fila === 'json' && <div className="panou card-setari">
            <h2>{t('tipizate.tab_import_export')}</h2>
            <p>{t('tipizate.json_indiciu')}</p>
            <div className="unelte-calendar">
                <label className="buton secundar">{t('tipizate.alege_fisier_json')}<input type="file" accept=".json,application/json" style={{display: 'none'}} onChange={incarcaFisierJSON}/></label>
                <button type="button" className="buton primar" disabled={ocupat || !esteAdmin || !sumarJSON || !sumarJSON.valid} onClick={() => {
                    if (!sumarJSON || !sumarJSON.valid) return;
                    const executaImport = async () => {
                        setOcupat(true); setEroare('');
                        try {
                            if (aplica(await ImportaTipizateJSON(textJSON))) {
                                setTextJSON('');
                                notifica(t('tipizate.import_reusit'));
                            }
                        } catch { setEroare(t('date.eroare')); }
                        finally { setOcupat(false); }
                    };
                    if (pachet.sabloane.length || pachet.fise.length) {
                        setConfirmare({
                            mesaj: t('tipizate.json_confirma_import', {sabloane: String(sumarJSON.sabloane), fise: String(sumarJSON.fise)}),
                            actiune: () => void executaImport(),
                        });
                    } else {
                        void executaImport();
                    }
                }}>{t('tipizate.importa_json')}</button>
                <button type="button" className="buton secundar" disabled={ocupat} onClick={async () => {
                    setOcupat(true); setEroare('');
                    try {
                        if (typeof SalveazaTipizateJSON === 'function') {
                            const r = await SalveazaTipizateJSON();
                            if (r.eroare) setEroare(String(t(r.eroare.cod, r.eroare.param ?? {})));
                            else if (!r.anulat && r.cale) notifica(t('tipizate.json_salvat', {cale: r.cale}));
                            return;
                        }
                        const r = await ExportaTipizateJSON();
                        if (r.eroare) setEroare(String(t(r.eroare.cod, r.eroare.param ?? {})));
                        else if (r.json) {
                            const blob = new Blob([r.json], {type: 'application/json'});
                            const a = document.createElement('a');
                            a.href = URL.createObjectURL(blob);
                            a.download = 'pontix-tipizate.json';
                            a.click();
                            URL.revokeObjectURL(a.href);
                        }
                    } finally { setOcupat(false); }
                }}>{t('tipizate.exporta_json')}</button>
            </div>
            {sumarJSON && (sumarJSON.valid
                ? <p className="sumar-json-tipizate" role="status">{t('tipizate.json_sumar', {sabloane: String(sumarJSON.sabloane), fise: String(sumarJSON.fise)})}</p>
                : <p className="mesaj eroare sumar-json-tipizate" role="alert">{t('tipizate.json_invalid')}</p>)}
            <label>{t('tipizate.continut_json')}<textarea rows={8} value={textJSON} onChange={e => setTextJSON(e.target.value)} placeholder='{"sabloane": [...], "fise": [...]}'/></label>
        </div>}

        {sablonEdit && <Dialog titlu={t(sablonEdit.id ? 'tipizate.editeaza_sablon' : 'tipizate.adauga_sablon')} ocupat={ocupat} inchide={inchideSablon}>
            <form onSubmit={salveazaSablon}><div className="corp-dialog">
                {eroarePrevizualizare && <p className="mesaj eroare" role="alert">{eroarePrevizualizare}</p>}
                <fieldset className="campuri" disabled={ocupat}>
                    <label>{t('tipizate.sablon')} *<input required value={sablonEdit.denumire} onChange={e => setSablonEdit({...sablonEdit, denumire: e.target.value})}/></label>
                    {(['antet', 'subsol'] as const).map(bloc => <fieldset className="componenta-raport latime-completa" key={bloc}>
                        <legend>{t(`rapoarte.${bloc}`)}</legend>
                        <p className="text-discret">{t('tipizate.campuri_indiciu')}</p>
                        <div className="zone-raport">{zoneTipizat.map(zona => <label key={zona}>{t(`rapoarte.${zona}`)}
                            <textarea rows={2} maxLength={180} value={sablonEdit.antet_subsol?.[bloc]?.[zona] ?? ''} onChange={e => {
                                const incadrare = sablonEdit.antet_subsol ?? {antet: zoneGoale, subsol: zoneGoale};
                                setSablonEdit({...sablonEdit, antet_subsol: {...incadrare, [bloc]: {...incadrare[bloc], [zona]: e.target.value}}});
                            }}/>
                        </label>)}</div>
                        {bloc === 'subsol' && <label>{t('tipizate.cod_formular')}
                            <input maxLength={160} value={sablonEdit.cod_formular} onChange={e => setSablonEdit({...sablonEdit, cod_formular: e.target.value})}/>
                            <small>{t('tipizate.cod_sub_zone')}</small>
                        </label>}
                    </fieldset>)}
                    <label className="latime-completa">{t('tipizate.titlu_pdf')} *<input required value={sablonEdit.titlu} onChange={e => setSablonEdit({...sablonEdit, titlu: e.target.value})}/></label>
                    <label className="latime-completa">{t('tipizate.subtitlu_pdf')}<input value={sablonEdit.subtitlu} onChange={e => setSablonEdit({...sablonEdit, subtitlu: e.target.value})}/><small>{t('tipizate.campuri_indiciu')}</small></label>
                    <label className="latime-completa">{t('tipizate.sigla_antet')}<input type="file" accept="image/png,image/jpeg" onChange={incarcaSigla}/>
                        {sablonEdit.sigla_base64 && <>
                            <img className="miniatura-sigla-tipizat" src={sablonEdit.sigla_base64} alt={t('tipizate.sigla_antet')}/>
                            <button type="button" className="legatura" onClick={() => setSablonEdit({...sablonEdit, sigla_base64: ''})}>{t('ui.sterge')}</button>
                        </>}
                    </label>
                    <label className="bifa"><input type="checkbox" checked={sablonEdit.hasureaza_weekend} onChange={e => setSablonEdit({...sablonEdit, hasureaza_weekend: e.target.checked})}/>{t('tipizate.marcheaza_weekend')}</label>
                    <label className="bifa"><input type="checkbox" checked={sablonEdit.activ} onChange={e => setSablonEdit({...sablonEdit, activ: e.target.checked})}/>{t('ui.activ_indiciu')}</label>
                </fieldset>
                <h3>{t('tipizate.coloane')}<span className="sumar-procente-tipizate">{t('tipizate.total_procente', {total: String(totalProcenteSablon)})}</span></h3>
                <div className="tabel-derulant"><table className="tabel-coloane-export">
                    <thead><tr><th>#</th><th>{t('export_salarizare.titlu_coloana')}</th><th>%</th><th>{t('export_salarizare.valoare_fixa')}</th><th>{t('ui.actiuni')}</th></tr></thead>
                    <tbody>{sablonEdit.coloane.map((c: ColoanaTipizat, i: number) => <tr key={i}>
                        <td>{i + 1}</td>
                        <td><input required value={c.titlu} onChange={e => setSablonEdit({...sablonEdit, coloane: sablonEdit.coloane.map((x, j) => j === i ? {...x, titlu: e.target.value} : x)})}/></td>
                        <td><input type="number" min="5" max="90" value={c.latime_procent} onChange={e => setSablonEdit({...sablonEdit, coloane: sablonEdit.coloane.map((x, j) => j === i ? {...x, latime_procent: Number(e.target.value)} : x)})}/></td>
                        <td><input value={c.valoare_fixa || ''} onChange={e => setSablonEdit({...sablonEdit, coloane: sablonEdit.coloane.map((x, j) => j === i ? {...x, valoare_fixa: e.target.value} : x)})}/></td>
                        <td><button type="button" className="legatura" disabled={sablonEdit.coloane.length <= 1} onClick={() => setSablonEdit({...sablonEdit, coloane: sablonEdit.coloane.filter((_, j) => j !== i)})}>{t('ui.sterge')}</button></td>
                    </tr>)}</tbody>
                </table></div>
                <button type="button" className="buton secundar mic" onClick={() => setSablonEdit({...sablonEdit, coloane: [...sablonEdit.coloane, {titlu: '', latime_procent: 15}]})}>{t('export_salarizare.adauga_coloana')}</button>
            </div><footer className="subsol-dialog">
                <button type="button" className="buton secundar" disabled={ocupat} onClick={inchideSablon}>{t('ui.anuleaza')}</button>
                <button type="button" className="buton secundar" disabled={ocupat || !sablonEdit.titlu.trim() || !sablonEdit.coloane.length} onClick={() => void verificaSablon()}>{t('tipizate.previzualizeaza_sablon')}</button>
                <button type="submit" className="buton primar" disabled={ocupat}>{t('ui.salveaza')}</button>
            </footer></form>
        </Dialog>}

        {previzualizareSablon && <Dialog titlu={t('tipizate.previzualizeaza_sablon')} ocupat={false} clasa="dialog-previzualizare-raport" maximizatInitial={true} inchide={() => setPrevizualizareSablon(null)}>
            {previzualizareSablon.pagini !== 1 && <p className="mesaj eroare" role="alert">{t('tipizate.pagini_diferite', {asteptate: 1, obtinute: previzualizareSablon.pagini})}</p>}
            <iframe className="previzualizare-pdf" src={previzualizareSablon.url} title={t('tipizate.previzualizeaza_sablon')}/>
        </Dialog>}

        {fisaEdit && <Dialog titlu={t(fisaEdit.id ? 'tipizate.editeaza_fisa' : 'tipizate.adauga_fisa')} ocupat={ocupat} inchide={inchideFisa}>
            <form onSubmit={salveazaFisa}><div className="corp-dialog">
                <fieldset className="campuri" disabled={ocupat}>
                    <label>{t('tipizate.sablon')} *<select required value={fisaEdit.sablon_id} onChange={e => setFisaEdit({...fisaEdit, sablon_id: e.target.value})}>
                        {pachet.sabloane.map(s => <option key={s.id} value={s.id}>{s.denumire}</option>)}
                    </select></label>
                    <label>{t('tipizate.compartiment')}<input value={fisaEdit.compartiment} onChange={e => setFisaEdit({...fisaEdit, compartiment: e.target.value})}/></label>
                    <label className="latime-completa">{t('tipizate.fisa')} *<input required value={fisaEdit.denumire} onChange={e => setFisaEdit({...fisaEdit, denumire: e.target.value})}/></label>
                    <label>{t('tipizate.camera')}<input value={fisaEdit.camera} onChange={e => setFisaEdit({...fisaEdit, camera: e.target.value})}/></label>
                    <label>{t('tipizate.parametri')}<input value={fisaEdit.parametri} onChange={e => setFisaEdit({...fisaEdit, parametri: e.target.value})}/></label>
                    <label>{t('tipizate.serie')}<input value={fisaEdit.serie} onChange={e => setFisaEdit({...fisaEdit, serie: e.target.value})}/></label>
                    <label>{t('tipizate.copii_implicite')}<input type="number" min="0" max="50" value={fisaEdit.copii_implicite} onChange={e => setFisaEdit({...fisaEdit, copii_implicite: Number(e.target.value)})}/></label>
                    <label>{t('structura.ordine')}<input type="number" min="0" max="10000" value={fisaEdit.ordine} onChange={e => setFisaEdit({...fisaEdit, ordine: Number(e.target.value)})}/></label>
                    <label className="bifa"><input type="checkbox" checked={fisaEdit.activ} onChange={e => setFisaEdit({...fisaEdit, activ: e.target.checked})}/>{t('ui.activ_indiciu')}</label>
                </fieldset>
            </div><footer className="subsol-dialog">
                <button type="button" className="buton secundar" disabled={ocupat} onClick={inchideFisa}>{t('ui.anuleaza')}</button>
                <button type="submit" className="buton primar" disabled={ocupat}>{t('ui.salveaza')}</button>
            </footer></form>
        </Dialog>}

        {confirmare && <DialogConfirmare mesaj={confirmare.mesaj} ocupat={ocupat} inchide={() => setConfirmare(null)} confirma={() => { const act = confirmare.actiune; setConfirmare(null); act(); }}/>}
    </section>;
}
