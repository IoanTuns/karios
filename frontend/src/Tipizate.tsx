import {useEffect, useMemo, useState, type ChangeEvent, type FormEvent} from 'react';
import {useTranslation} from 'react-i18next';
import {
    CitesteCalendar,
    DeschidePDFTipizate,
    ExportaTipizateJSON,
    ImportaTipizateJSON,
    ListaTipizate,
    SalveazaFisaTipizat,
    SalveazaPDFTipizate,
    SalveazaSablonTipizat,
    StergeFisaTipizat,
    StergeSablonTipizat,
} from '../wailsjs/go/main/App';
import {useCont} from './Conturi';
import {Dialog, DialogConfirmare} from './Formulare';
import {limbaRapoarte} from './limba';
import {notifica} from './Toast';
import {
    calculeazaTotalPagini,
    genereazaPDFTipizate,
    type ColoanaTipizat,
    type FisaTipizat,
    type SablonTipizat,
} from './tipizatePdf';

interface PachetTipizate {
    sabloane: SablonTipizat[];
    fise: FisaTipizat[];
}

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

/** Ecran separat „Tipizate lunare”: selecție, număr de copii per pagină și PDF combinat A4. */
export function TipizateLunare({initial, onDeschideDefinire}: {
    initial?: {an: number; luna: number};
    onDeschideDefinire: () => void;
}) {
    const {t} = useTranslation();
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
    const [eroare, setEroare] = useState('');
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

    async function genereaza(mod: 'previzualizare' | 'salveaza' | 'tipareste') {
        if (ocupat || !elementeSelectate.length) return;
        setOcupat(true); setEroare('');
        try {
            const rez = await genereazaPDFTipizate(elementeSelectate, an, luna, {
                marcheazaWeekend,
                sarbatori,
                limba: limbaRapoarte(),
            });
            if (mod === 'previzualizare') {
                if (previzualizare?.url) URL.revokeObjectURL(previzualizare.url);
                const blob = new Blob([rez.octeti.slice().buffer], {type: 'application/pdf'});
                setPrevizualizare({url: URL.createObjectURL(blob), base64: rez.base64, pagini: rez.pagini});
            } else if (mod === 'salveaza') {
                const r = await SalveazaPDFTipizate(numeFisierPDF, rez.base64);
                if (r.eroare) setEroare(String(t(r.eroare.cod, r.eroare.param ?? {})));
                else if (!r.anulat && r.cale) notifica(t('tipizate.pdf_salvat', {cale: r.cale, pagini: String(rez.pagini)}));
            } else {
                const r = await DeschidePDFTipizate(rez.base64);
                if (r.eroare) setEroare(String(t(r.eroare.cod, r.eroare.param ?? {})));
                else notifica(t('tipizate.pdf_deschis', {pagini: String(rez.pagini)}));
            }
        } catch {
            setEroare(t('rapoarte.eroare'));
        } finally {
            setOcupat(false);
        }
    }

    if (incarcare) return <div className="asteptare" role="status">{t('ui.incarcare')}</div>;

    if (!pachet.sabloane.length || !fiseActive.length) {
        return <section className="panou stare-goala">
            <h2>{t('tipizate.gol_titlu')}</h2>
            <p>{t('tipizate.gol_descriere')}</p>
            <button type="button" className="buton primar" onClick={onDeschideDefinire}>{t('ui.definire_tipizate')}</button>
        </section>;
    }

    return <section className="tipizate-lunare">
        {eroare && <div className="mesaj eroare" role="alert">{eroare}</div>}
        <div className="panou bara-tipizate">
            <div className="unelte-tipizate-perioada">
                <label>{t('sarbatori.an')}<input type="number" min="2000" max="2100" value={an} disabled={ocupat} onChange={e => setAn(Number(e.target.value) || new Date().getFullYear())}/></label>
                <label>{t('pontaj.luna')}<select value={luna} disabled={ocupat} onChange={e => setLuna(Number(e.target.value))}>
                    {Array.from({length: 12}, (_, i) => <option key={i + 1} value={i + 1}>{t(`rapoarte.luna_${String(i + 1).padStart(2, '0')}`)}</option>)}
                </select></label>
                <label className="bifa"><input type="checkbox" checked={marcheazaWeekend} disabled={ocupat} onChange={e => setMarcheazaWeekend(e.target.checked)}/>{t('tipizate.marcheaza_weekend')}</label>
            </div>
            <div className="unelte-tipizate-actiuni">
                <span className="sumar-pagini-tipizate" role="status">{t('tipizate.sumar_selectie', {fise: String(elementeSelectate.length), pagini: String(totalPagini)})}</span>
                <button type="button" className="buton secundar" disabled={ocupat || !totalPagini} onClick={() => void genereaza('previzualizare')}>{t('tipizate.previzualizeaza')}</button>
                <button type="button" className="buton secundar" disabled={ocupat || !totalPagini} onClick={() => void genereaza('salveaza')}>{t('tipizate.salveaza_pdf')}</button>
                <button type="button" className="buton primar" disabled={ocupat || !totalPagini} onClick={() => void genereaza('tipareste')}>🖨️ {t('tipizate.tipareste')}</button>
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
            <iframe className="previzualizare-pdf" src={previzualizare.url} title={t('ui.tipizate_lunare')}/>
            <footer className="subsol-dialog">
                <button type="button" className="buton secundar" disabled={ocupat} onClick={() => setPrevizualizare(null)}>{t('ui.inchide')}</button>
                <button type="button" className="buton secundar" disabled={ocupat} onClick={async () => {
                    const r = await SalveazaPDFTipizate(numeFisierPDF, previzualizare.base64);
                    if (r.eroare) setEroare(t(r.eroare.cod, r.eroare.param ?? {}));
                    else if (!r.anulat && r.cale) notifica(t('tipizate.pdf_salvat', {cale: r.cale, pagini: String(previzualizare.pagini)}));
                }}>{t('tipizate.salveaza_pdf')}</button>
                <button type="button" className="buton primar" disabled={ocupat} onClick={async () => {
                    const r = await DeschidePDFTipizate(previzualizare.base64);
                    if (r.eroare) setEroare(t(r.eroare.cod, r.eroare.param ?? {}));
                    else notifica(t('tipizate.pdf_deschis', {pagini: String(previzualizare.pagini)}));
                }}>🖨️ {t('tipizate.tipareste')}</button>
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
    const [fisaEdit, setFisaEdit] = useState<FisaTipizat | null>(null);
    const [textJSON, setTextJSON] = useState('');
    const [ocupat, setOcupat] = useState(false);
    const [eroare, setEroare] = useState('');
    const [confirmare, setConfirmare] = useState<{mesaj: string; actiune: () => void} | null>(null);

    const aplica = (r: {pachet?: PachetTipizate; eroare?: {cod: string; param?: Record<string, string>}}) => {
        if (r.eroare) { setEroare(t(r.eroare.cod, r.eroare.param ?? {})); return false; }
        if (r.pachet) setPachet({sabloane: r.pachet.sabloane ?? [], fise: r.pachet.fise ?? []});
        return true;
    };

    useEffect(() => {
        ListaTipizate().then(aplica).catch(() => setEroare(t('date.eroare')));
    }, []);

    async function salveazaSablon(e: FormEvent) {
        e.preventDefault();
        if (!sablonEdit || ocupat) return;
        setOcupat(true); setEroare('');
        try {
            if (aplica(await SalveazaSablonTipizat(sablonEdit))) {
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
            if (aplica(await SalveazaFisaTipizat(fisaEdit))) {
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
                <button type="button" className="buton primar" disabled={ocupat || !esteAdmin || !pachet.sabloane.length} onClick={() => setFisaEdit(fisaGoala(pachet.sabloane[0]?.id || ''))}>{t('tipizate.adauga_fisa')}</button>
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
                        <button type="button" className="legatura" disabled={ocupat || !esteAdmin} onClick={() => setFisaEdit({...f})}>{t('ui.editeaza')}</button>{' '}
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
                <button type="button" className="buton primar" disabled={ocupat || !esteAdmin} onClick={() => setSablonEdit(sablonGol())}>{t('tipizate.adauga_sablon')}</button>
            </div>
            <div className="tabel-derulant"><table className="tabel-tipizate">
                <thead><tr><th>{t('tipizate.sablon')}</th><th>{t('tipizate.cod_formular')}</th><th>{t('tipizate.coloane')}</th><th>{t('ui.actiuni')}</th></tr></thead>
                <tbody>{pachet.sabloane.map(s => <tr key={s.id}>
                    <td><strong>{s.denumire}</strong></td>
                    <td>{s.cod_formular || '—'}</td>
                    <td>{s.coloane.length}</td>
                    <td>
                        <button type="button" className="legatura" disabled={ocupat || !esteAdmin} onClick={() => setSablonEdit({...s, coloane: s.coloane.map(c => ({...c}))})}>{t('ui.editeaza')}</button>{' '}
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
                <button type="button" className="buton primar" disabled={ocupat || !esteAdmin || !textJSON.trim()} onClick={async () => {
                    setOcupat(true); setEroare('');
                    try {
                        if (aplica(await ImportaTipizateJSON(textJSON))) {
                            setTextJSON('');
                            notifica(t('tipizate.import_reusit'));
                        }
                    } catch { setEroare(t('date.eroare')); }
                    finally { setOcupat(false); }
                }}>{t('tipizate.importa_json')}</button>
                <button type="button" className="buton secundar" disabled={ocupat} onClick={async () => {
                    setOcupat(true); setEroare('');
                    try {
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
            <label>{t('tipizate.continut_json')}<textarea rows={8} value={textJSON} onChange={e => setTextJSON(e.target.value)} placeholder='{"sabloane": [...], "fise": [...]}'/></label>
        </div>}

        {sablonEdit && <Dialog titlu={t(sablonEdit.id ? 'tipizate.editeaza_sablon' : 'tipizate.adauga_sablon')} ocupat={ocupat} inchide={() => setSablonEdit(null)}>
            <form onSubmit={salveazaSablon}><div className="corp-dialog">
                <fieldset className="campuri" disabled={ocupat}>
                    <label>{t('tipizate.sablon')} *<input required value={sablonEdit.denumire} onChange={e => setSablonEdit({...sablonEdit, denumire: e.target.value})}/></label>
                    <label>{t('tipizate.cod_formular')}<input value={sablonEdit.cod_formular} onChange={e => setSablonEdit({...sablonEdit, cod_formular: e.target.value})}/></label>
                    <label className="latime-completa">{t('tipizate.titlu_pdf')} *<input required value={sablonEdit.titlu} onChange={e => setSablonEdit({...sablonEdit, titlu: e.target.value})}/></label>
                    <label className="latime-completa">{t('tipizate.subtitlu_pdf')}<input value={sablonEdit.subtitlu} onChange={e => setSablonEdit({...sablonEdit, subtitlu: e.target.value})}/><small>{t('tipizate.campuri_indiciu')}</small></label>
                    <label className="latime-completa">{t('tipizate.sigla_antet')}<input type="file" accept="image/png,image/jpeg" onChange={incarcaSigla}/>
                        {sablonEdit.sigla_base64 && <button type="button" className="legatura" onClick={() => setSablonEdit({...sablonEdit, sigla_base64: ''})}>{t('ui.sterge')}</button>}
                    </label>
                    <label className="bifa"><input type="checkbox" checked={sablonEdit.hasureaza_weekend} onChange={e => setSablonEdit({...sablonEdit, hasureaza_weekend: e.target.checked})}/>{t('tipizate.marcheaza_weekend')}</label>
                    <label className="bifa"><input type="checkbox" checked={sablonEdit.activ} onChange={e => setSablonEdit({...sablonEdit, activ: e.target.checked})}/>{t('ui.activ_indiciu')}</label>
                </fieldset>
                <h3>{t('tipizate.coloane')}</h3>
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
                <button type="button" className="buton secundar" disabled={ocupat} onClick={() => setSablonEdit(null)}>{t('ui.anuleaza')}</button>
                <button type="submit" className="buton primar" disabled={ocupat}>{t('ui.salveaza')}</button>
            </footer></form>
        </Dialog>}

        {fisaEdit && <Dialog titlu={t(fisaEdit.id ? 'tipizate.editeaza_fisa' : 'tipizate.adauga_fisa')} ocupat={ocupat} inchide={() => setFisaEdit(null)}>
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
                <button type="button" className="buton secundar" disabled={ocupat} onClick={() => setFisaEdit(null)}>{t('ui.anuleaza')}</button>
                <button type="submit" className="buton primar" disabled={ocupat}>{t('ui.salveaza')}</button>
            </footer></form>
        </Dialog>}

        {confirmare && <DialogConfirmare mesaj={confirmare.mesaj} ocupat={ocupat} inchide={() => setConfirmare(null)} confirma={() => { const act = confirmare.actiune; setConfirmare(null); act(); }}/>}
    </section>;
}
