import {useEffect, useState, type FormEvent, type ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import {CitesteUltimeleLiniiJurnal, CreeazaBackup, DeschideFolderJurnale, DetaliiDezvoltare, Informatii} from '../wailsjs/go/main/App';
import {datebaza, main} from '../wailsjs/go/models';
import {useCont} from './Conturi';
import {SetariExportSalarizare} from './ExportSalarizare';
import {Dialog, denumireDepartament, denumireSectie, minuteDinOre} from './Formulare';
import {semnaleazaModificari} from './modificariNesalvate';
import {EditorNomenclator} from './Nomenclatoare';
import {RestaurareBackup} from './Restaurare';
import {SetariLimba} from './SetariLimba';
import {notifica} from './Toast';

export type FilaSetari = 'structura' | 'nomenclatoare' | 'backup' | 'limba' | 'export' | 'despre';
const fileSetari: readonly FilaSetari[] = ['structura', 'nomenclatoare', 'backup', 'limba', 'export', 'despre'];

export function Setari({date, onDate, ocupat, verificareConfigurare, filaInitiala, salveazaNorma, adaugaSectie, adaugaDepartament, redenumesteSectie, redenumesteDepartament}: {
    onDate: (date: datebaza.Date) => void;
    date: datebaza.Date;
    ocupat: boolean;
    verificareConfigurare?: ReactNode;
    filaInitiala?: {fila: FilaSetari; revizie: number};
    salveazaNorma: (minute: number) => Promise<boolean>;
    adaugaSectie: (denumire: string) => Promise<boolean>;
    adaugaDepartament: (sectieID: string, denumire: string) => Promise<boolean>;
    redenumesteSectie?: (id: string, denumire: string) => Promise<boolean>;
    redenumesteDepartament?: (id: string, denumire: string) => Promise<boolean>;
}) {
    const {t, i18n} = useTranslation();
    const [ore, setOre] = useState(String(date.norma_intreaga_minute / 60));
    const [sectie, setSectie] = useState('');
    const [sectieEditata, setSectieEditata] = useState<{id: string; text: string} | null>(null);
    const [sectieDepartament, setSectieDepartament] = useState(date.sectii[0]?.id || '');
    const [numeDepartament, setNumeDepartament] = useState('');
    const [departamentEditat, setDepartamentEditat] = useState<{id: string; text: string} | null>(null);
    const [validare, setValidare] = useState('');
    const [ocupatBackup, setOcupatBackup] = useState(false);
    const [mesajBackup, setMesajBackup] = useState('');
    const [backupuriCreate, setBackupuriCreate] = useState(0);
    const esteAdministrator = useCont()?.cont.rol === 'ADMINISTRATOR';
    const [eroareBackup, setEroareBackup] = useState('');
    const [dialogDezvoltare, setDialogDezvoltare] = useState(false);
    const [versiuneCurenta, setVersiuneCurenta] = useState('');

    // R6 / F16-T67: General pe file; sub-filele cu apeluri RPC (backup/limba/export) se monteaza la prima deschidere.
    const [fila, setFilaStare] = useState<FilaSetari>(() => {
        if (filaInitiala?.fila && fileSetari.includes(filaInitiala.fila)) return filaInitiala.fila;
        try {
            const v = localStorage.getItem('pontix-setari-fila');
            return fileSetari.includes(v as FilaSetari) ? v as FilaSetari : 'structura';
        } catch {
            return 'structura';
        }
    });
    const [fileVizitate, setFileVizitate] = useState<Record<string, boolean>>(() => ({[fila]: true}));
    const setFila = (f: FilaSetari) => {
        setFilaStare(f);
        setFileVizitate(v => v[f] ? v : {...v, [f]: true});
        try { localStorage.setItem('pontix-setari-fila', f); } catch { /* doar in sesiune */ }
    };
    useEffect(() => {
        if (filaInitiala?.fila && fileSetari.includes(filaInitiala.fila)) {
            setFila(filaInitiala.fila);
        }
    }, [filaInitiala?.fila, filaInitiala?.revizie]);

    const normaModificata = ore !== String(date.norma_intreaga_minute / 60);
    useEffect(() => semnaleazaModificari('setari_norma', normaModificata || Boolean(sectieEditata) || Boolean(departamentEditat)), [normaModificata, sectieEditata, departamentEditat]);
    useEffect(() => { setOre(String(date.norma_intreaga_minute / 60)); }, [date.norma_intreaga_minute]);
    useEffect(() => { if (!sectieDepartament && date.sectii.length) setSectieDepartament(date.sectii[0].id); }, [date.sectii, sectieDepartament]);
    useEffect(() => {
        if (!fileVizitate.despre) return;
        let activ = true;
        Informatii().then(info => { if (activ) setVersiuneCurenta(info.versiune); }).catch(() => {});
        return () => { activ = false; };
    }, [fileVizitate.despre]);

    async function trimiteNorma(e: FormEvent) {
        e.preventDefault();
        const minute = minuteDinOre(ore);
        if (minute === null) { setValidare(t('date.norma_invalida')); return; }
        setValidare('');
        await salveazaNorma(minute);
    }

    async function creeazaBackup() {
        if (ocupat || ocupatBackup) return;
        setOcupatBackup(true); setMesajBackup(''); setEroareBackup('');
        try {
            const r = await CreeazaBackup();
            if (r.eroare) setEroareBackup(t(r.eroare.cod, r.eroare.param ?? {}));
            else if (r.cale) { setMesajBackup(t('ui.backup_creat', {cale: r.cale})); setBackupuriCreate(n => n + 1); }
            else setEroareBackup(t('date.eroare'));
        } catch {
            setEroareBackup(t('date.eroare'));
        } finally {
            setOcupatBackup(false);
        }
    }

    return <div className="setari">
        <div className="file-setari-generale taburi-sectiuni" role="group" aria-label={t('setari.sectiuni_general')}>
            {fileSetari.map(f => <button key={f} type="button" className={`buton-tab ${fila === f ? 'activ' : ''}`} aria-pressed={fila === f} onClick={() => setFila(f)}>{t(`setari.fila_${f}`)}</button>)}
        </div>
        <div className="sectiune-setari" hidden={fila !== 'structura'}>{verificareConfigurare}</div>
        <div className="sectiune-setari" hidden={fila !== 'structura'}>
            <section className="panou card-setari"><h2>{t('ui.norma_titlu')}</h2><p>{t('ui.norma_descriere')}</p>
                <form onSubmit={trimiteNorma}>
                    <label>{t('ui.ore_pe_zi')}<input type="number" min="0" max="24" step="any" required value={ore} disabled={ocupat} onChange={e => setOre(e.target.value)}/></label>
                    {validare && <p className="mesaj eroare" role="alert">{validare}</p>}
                    <button className="buton primar" disabled={ocupat}>{t(ocupat ? 'ui.salvare' : 'ui.salveaza')}</button>
                </form><p className="nota">{t('ui.norma_istoric')}</p>
            </section>
            <section className="panou card-setari"><h2>{t('ui.sectii_titlu')}</h2><p>{t('ui.sectii_descriere')}</p>
                {date.sectii.length ? <ul className="lista-sectii">{date.sectii.map(s => <li key={s.id} className="rand-structura">
                    {sectieEditata?.id === s.id ? <form className="editare-inline-structura" onSubmit={async e => {
                        e.preventDefault();
                        if (sectieEditata.text.trim() && redenumesteSectie && await redenumesteSectie(s.id, sectieEditata.text.trim())) setSectieEditata(null);
                    }}>
                        <input aria-label={t('ui.sectie')} autoFocus required value={sectieEditata.text} disabled={ocupat} onChange={e => setSectieEditata({...sectieEditata, text: e.target.value})}/>
                        <button type="submit" className="buton primar mic" disabled={ocupat || !sectieEditata.text.trim()}>{t('ui.salveaza')}</button>
                        <button type="button" className="buton secundar mic" disabled={ocupat} onClick={() => setSectieEditata(null)}>{t('ui.anuleaza')}</button>
                    </form> : <>
                        <span>{denumireSectie(s, i18n.language)}</span>
                        {redenumesteSectie && <button type="button" className="legatura" disabled={ocupat} onClick={() => setSectieEditata({id: s.id, text: denumireSectie(s, i18n.language)})}>{t('ui.editeaza')}</button>}
                    </>}
                </li>)}</ul> : <p className="text-discret">{t('ui.fara_sectii')}</p>}
                <form onSubmit={async e => { e.preventDefault(); if (sectie.trim() && await adaugaSectie(sectie)) setSectie(''); }}>
                    <label>{t('ui.sectie_noua')}<input required value={sectie} disabled={ocupat} onChange={e => setSectie(e.target.value)}/></label>
                    <button className="buton secundar" disabled={ocupat || !sectie.trim()}>{t('ui.adauga_sectie')}</button>
                </form>
            </section>
            <section className="panou card-setari card-departamente"><h2>{t('ui.departamente')}</h2><p>{t('ui.departamente_descriere')}</p>
                <div className="organizare-departamente"><div>
                    {date.sectii.length ? <ul className="arbore-departamente">{date.sectii.map(s => <li key={s.id}><strong>{denumireSectie(s, i18n.language)}</strong>
                        <ul>{(date.departamente ?? []).filter(d => d.sectie_id === s.id).map(d => <li key={d.id} className="rand-structura">
                            {departamentEditat?.id === d.id ? <form className="editare-inline-structura" onSubmit={async e => {
                                e.preventDefault();
                                if (departamentEditat.text.trim() && redenumesteDepartament && await redenumesteDepartament(d.id, departamentEditat.text.trim())) setDepartamentEditat(null);
                            }}>
                                <input aria-label={t('ui.departament')} autoFocus required value={departamentEditat.text} disabled={ocupat} onChange={e => setDepartamentEditat({...departamentEditat, text: e.target.value})}/>
                                <button type="submit" className="buton primar mic" disabled={ocupat || !departamentEditat.text.trim()}>{t('ui.salveaza')}</button>
                                <button type="button" className="buton secundar mic" disabled={ocupat} onClick={() => setDepartamentEditat(null)}>{t('ui.anuleaza')}</button>
                            </form> : <>
                                <span>{denumireDepartament(d, i18n.language)}</span>
                                {redenumesteDepartament && <button type="button" className="legatura" disabled={ocupat} onClick={() => setDepartamentEditat({id: d.id, text: denumireDepartament(d, i18n.language)})}>{t('ui.editeaza')}</button>}
                            </>}
                        </li>)}
                            {!(date.departamente ?? []).some(d => d.sectie_id === s.id) && <li className="text-discret">{t('ui.fara_departamente')}</li>}</ul></li>)}</ul> : <p>{t('ui.fara_sectii')}</p>}
                </div><form onSubmit={async e => { e.preventDefault(); if (numeDepartament.trim() && sectieDepartament && await adaugaDepartament(sectieDepartament, numeDepartament)) setNumeDepartament(''); }}>
                    <label>{t('ui.sectie')}<select required aria-label={t('ui.sectie_departament')} disabled={ocupat} value={sectieDepartament} onChange={e => setSectieDepartament(e.target.value)}><option value="">{t('ui.alege_sectia')}</option>{date.sectii.map(s => <option value={s.id} key={s.id}>{denumireSectie(s, i18n.language)}</option>)}</select></label>
                    <label>{t('ui.departament_nou')}<input required aria-label={t('ui.departament_nou')} value={numeDepartament} disabled={ocupat} onChange={e => setNumeDepartament(e.target.value)}/></label>
                    <button className="buton secundar" disabled={ocupat || !sectieDepartament || !numeDepartament.trim()}>{t('ui.adauga_departament')}</button>
                </form></div>
            </section>
        </div>
        <div className="sectiune-setari" hidden={fila !== 'backup'}>
            <section className="panou card-setari card-backup"><h2>{t('ui.backup_titlu')}</h2><p>{t('ui.backup_descriere')}</p>
                {eroareBackup && <p className="mesaj eroare" role="alert">{eroareBackup}</p>}
                {mesajBackup && <p className="mesaj succes" role="status">{mesajBackup}</p>}
                <button type="button" className="buton secundar" disabled={ocupat || ocupatBackup} onClick={creeazaBackup}>{t(ocupatBackup ? 'ui.salvare' : 'ui.creeaza_backup')}</button>
                {esteAdministrator && fileVizitate.backup && <RestaurareBackup reimprospatare={backupuriCreate} ocupat={ocupat || ocupatBackup}/>}
            </section>
        </div>
        <div className="sectiune-setari" hidden={fila !== 'nomenclatoare'}>
            <EditorNomenclator tip="grupuri" lista={date.grupuri_profesionale ?? []} onDate={onDate} date={date}/>
            <EditorNomenclator tip="functii" lista={date.functii ?? []} onDate={onDate} date={date}/>
            <EditorNomenclator tip="prefixe" lista={date.prefixe ?? []} onDate={onDate} date={date}/>
            <EditorNomenclator tip="contracte" lista={date.tipuri_contract ?? []} onDate={onDate} date={date}/>
        </div>
        <div className="sectiune-setari" hidden={fila !== 'limba'}>{fileVizitate.limba && <SetariLimba/>}</div>
        <div className="sectiune-setari" hidden={fila !== 'export'}>{fileVizitate.export && <SetariExportSalarizare/>}</div>
        <div className="sectiune-setari" hidden={fila !== 'despre'}>
            <section className="panou card-setari card-despre">
                <h2>{t('ui.despre_titlu')}</h2>
                <p>{t('ui.despre_descriere')}</p>
                <div className="despre-continut">
                    <p><strong>{t('aplicatie.titlu')}</strong> — {t('aplicatie.subtitlu')}</p>
                    <div className="insigne-sumar-despre">
                        <span className="cip-info">Repo: <strong>karios</strong></span>
                        <span className="cip-info">{t('ui.cip_versiune')} <strong>v{versiuneCurenta || '...'}</strong></span>
                        <span className="cip-info">{t('ui.cip_licenta')} <strong>Apache-2.0</strong></span>
                        <span className="cip-info">{t('ui.cip_offline')}</span>
                        <span className="cip-info">Model: <strong>Qwen2.5 / llama.cpp</strong></span>
                    </div>
                    <p className="semnatura-dezvoltator-card">{t('aplicatie.dezvoltat_de', {autor: 'Ioan Tuns'})}</p>
                    <p className="drepturi-autor">© 2026 Ioan Tuns · {t('aplicatie.licenta_descriere')}</p>
                    <div className="actiuni-despre">
                        <button
                            type="button"
                            className="buton primar"
                            onClick={() => setDialogDezvoltare(true)}
                        >
                            ℹ️ {t('ui.buton_detalii_dezvoltare')}
                        </button>
                    </div>
                </div>
            </section>
        </div>
        {dialogDezvoltare && <DialogDetaliiDezvoltare inchide={() => setDialogDezvoltare(false)} />}
    </div>;
}

export function DialogDetaliiDezvoltare({inchide}: {inchide: () => void}) {
    const {t, i18n} = useTranslation();
    const [detalii, setDetalii] = useState<main.DetaliiDezvoltare | null>(null);
    const [incarcare, setIncarcare] = useState(true);
    const [copiat, setCopiat] = useState(false);

    useEffect(() => {
        let activ = true;
        DetaliiDezvoltare(i18n.language).then(d => {
            if (activ) {
                setDetalii(d);
                setIncarcare(false);
            }
        }).catch(() => {
            if (activ) setIncarcare(false);
        });
        return () => { activ = false; };
    }, []);

    const copiazaRaport = () => {
        if (!detalii) return;
        const e = (k: string) => t(`dezvoltare.${k}`);
        const sd = detalii.statistici_diagnoza;
        const text = [
            `# ${e('titlu')} — ${detalii.nume_aplicatie}`,
            `- ${e('repo')}: ${detalii.nume_repo}`,
            `- ${e('versiune')}: v${detalii.versiune}`,
            `- ${e('commit')}: ${detalii.commit}`,
            `- ${e('arhitectura')}: ${detalii.arhitectura}`,
            `- ${e('compilator')}: Go ${detalii.versiune_go} | Wails ${detalii.versiune_wails}`,
            `- ${e('cale_binar')}: ${detalii.cale_executabil}`,
            `- ${e('sha256')}: ${detalii.checksum_exe}`,
            `- ${e('autor')}: ${detalii.autor}`,
            `- ${e('licenta')}: ${detalii.licenta}`,
            `- ${e('securitate_date')}: ${detalii.confidentialitate}`,
            '',
            `## ${e('titlu_cerinte')}`,
            `- ${e('sistem_operare')}: ${detalii.cerinte_minime.sistem_operare}`,
            `- ${e('procesor')}: ${detalii.cerinte_minime.procesor}`,
            `- ${e('ram_minim')}: ${detalii.cerinte_minime.ram_minim}`,
            `- ${e('ram_recomandat')}: ${detalii.cerinte_minime.ram_recomandat}`,
            `- ${e('spatiu_disc')}: ${detalii.cerinte_minime.spatiu_disc}`,
            `- ${e('dependinte')}: ${detalii.cerinte_minime.dependinte}`,
            `- ${e('retea')}: ${detalii.cerinte_minime.retea}`,
            '',
            `## ${e('titlu_ai')}`,
            `- ${e('model')}: ${detalii.detalii_llm.nume_model} (${detalii.detalii_llm.dimensiune_model})`,
            `- ${e('format_model')}: ${detalii.detalii_llm.format}`,
            `- ${e('motor')}: ${detalii.detalii_llm.motor_inferenta}`,
            `- ${e('context')}: ${detalii.detalii_llm.fereastra_context}`,
            `- ${e('port')}: ${detalii.detalii_llm.port_local} (127.0.0.1)`,
            `- ${e('stare_motor')}: ${detalii.detalii_llm.stare}`,
            `- ${e('izolare')}: ${detalii.detalii_llm.izolare_retea}`,
            '',
            `## ${e('titlu_diagnoza')}`,
            `- ${e('erori')}: ${sd?.numar_erori || 0}`,
            `- ${e('interogari')}: ${sd?.total_interogari || 0}`,
            `- ${e('timp_mediu')}: ${(sd?.timp_mediu_ms || 0).toFixed(2)} ms`,
            `- ${e('timp_maxim')}: ${(sd?.timp_maxim_ms || 0).toFixed(2)} ms`,
            `- ${e('interogare_lenta')}: ${sd?.lenta_interogare || e('fara_lente')}`,
            `- ${e('fisier_jurnal')}: ${sd?.fisier_jurnal_curent || '—'}`,
            `- ${e('director_jurnale')}: ${sd?.cale_folder_jurnale || '—'}`,
        ].join('\n') + '\n';
        navigator.clipboard.writeText(text).then(() => {
            setCopiat(true);
            setTimeout(() => setCopiat(false), 2500);
        });
    };

    return (
        <Dialog titlu={`ℹ️ ${t('dezvoltare.titlu')}`} permiteMaximizare={true} ocupat={false} inchide={inchide}>
            <div className="corp-dialog detalii-dezvoltare-dialog" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
                {incarcare ? (
                    <p className="incarcare">{t('dezvoltare.incarcare')}</p>
                ) : !detalii ? (
                    <p className="mesaj eroare">{t('dezvoltare.eroare')}</p>
                ) : (
                    <div className="continut-raport-dezvoltare">
                        <section className="sectiune-raport">
                            <h3>📦 {t('dezvoltare.titlu_identificare')}</h3>
                            <div className="tabel-proprietati-tehnice">
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.repo')}:</span>
                                    <strong className="valoare-prop cod-evidential">{detalii.nume_repo}</strong>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.aplicatie')}:</span>
                                    <strong className="valoare-prop">{detalii.nume_aplicatie}</strong>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.versiune')}:</span>
                                    <span className="valoare-prop insigna-versiune">v{detalii.versiune}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.commit')}:</span>
                                    <span className="valoare-prop cod-evidential" title={t('dezvoltare.commit_indiciu')}>{detalii.commit}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.arhitectura')}:</span>
                                    <span className="valoare-prop">{detalii.arhitectura}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.compilator')}:</span>
                                    <span className="valoare-prop">{detalii.versiune_go} · Wails {detalii.versiune_wails}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.licenta')}:</span>
                                    <strong className="valoare-prop">{detalii.licenta}</strong>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.autor')}:</span>
                                    <span className="valoare-prop">{detalii.autor} (© 2026)</span>
                                </div>
                            </div>
                        </section>

                        <section className="sectiune-raport">
                            <h3>🛡️ {t('dezvoltare.titlu_integritate')}</h3>
                            <div className="tabel-proprietati-tehnice">
                                <div className="linie-proprietate coloana-completa">
                                    <span className="eticheta-prop">{t('dezvoltare.cale_binar')}:</span>
                                    <span className="valoare-prop cale-fisier" title={detalii.cale_executabil}>{detalii.cale_executabil}</span>
                                </div>
                                <div className="linie-proprietate coloana-completa">
                                    <span className="eticheta-prop">{t('dezvoltare.sha256')}:</span>
                                    <span className="valoare-prop hash-integritate" title={t('dezvoltare.sha256_indiciu')}>{detalii.checksum_exe}</span>
                                </div>
                                <div className="linie-proprietate coloana-completa">
                                    <span className="eticheta-prop">{t('dezvoltare.securitate_date')}:</span>
                                    <span className="valoare-prop">{detalii.confidentialitate}</span>
                                </div>
                            </div>
                        </section>

                        <section className="sectiune-raport">
                            <h3>💻 {t('dezvoltare.titlu_cerinte')}</h3>
                            <div className="tabel-proprietati-tehnice">
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.sistem_operare')}:</span>
                                    <span className="valoare-prop">{detalii.cerinte_minime.sistem_operare}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.procesor')}:</span>
                                    <span className="valoare-prop">{detalii.cerinte_minime.procesor}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.ram_minim')}:</span>
                                    <span className="valoare-prop">{detalii.cerinte_minime.ram_minim}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.ram_recomandat')}:</span>
                                    <strong className="valoare-prop">{detalii.cerinte_minime.ram_recomandat}</strong>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.spatiu_disc')}:</span>
                                    <span className="valoare-prop">{detalii.cerinte_minime.spatiu_disc}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.dependinte')}:</span>
                                    <span className="valoare-prop">{detalii.cerinte_minime.dependinte}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.retea')}:</span>
                                    <strong className="valoare-prop">{detalii.cerinte_minime.retea}</strong>
                                </div>
                            </div>
                        </section>

                        <section className="sectiune-raport">
                            <h3>🤖 {t('dezvoltare.titlu_ai')}</h3>
                            <div className="tabel-proprietati-tehnice">
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.model')}:</span>
                                    <strong className="valoare-prop">{detalii.detalii_llm.nume_model}</strong>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.dimensiune_model')}:</span>
                                    <span className="valoare-prop">{detalii.detalii_llm.dimensiune_model}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.format_model')}:</span>
                                    <span className="valoare-prop">{detalii.detalii_llm.format}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.motor')}:</span>
                                    <span className="valoare-prop">{detalii.detalii_llm.motor_inferenta}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.context')}:</span>
                                    <span className="valoare-prop">{detalii.detalii_llm.fereastra_context} tokeni</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.port')}:</span>
                                    <span className="valoare-prop">{detalii.detalii_llm.port_local} (127.0.0.1)</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.stare_motor')}:</span>
                                    <span className="valoare-prop insigna-stare-ai">{detalii.detalii_llm.stare}</span>
                                </div>
                                <div className="linie-proprietate coloana-completa">
                                    <span className="eticheta-prop">{t('dezvoltare.izolare')}:</span>
                                    <span className="valoare-prop">{detalii.detalii_llm.izolare_retea}</span>
                                </div>
                            </div>
                        </section>

                        <section className="sectiune-raport">
                            <h3>📊 {t('dezvoltare.titlu_diagnoza')}</h3>
                            <div className="tabel-proprietati-tehnice">
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.erori')}:</span>
                                    <span className="valoare-prop" style={{ fontWeight: 600, color: (detalii.statistici_diagnoza?.numar_erori || 0) > 0 ? '#b02a24' : '#1e7040' }}>
                                        {detalii.statistici_diagnoza?.numar_erori || 0} erori înregistrate
                                    </span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.interogari')}:</span>
                                    <span className="valoare-prop">{detalii.statistici_diagnoza?.total_interogari || 0}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.timp_mediu')}:</span>
                                    <strong className="valoare-prop">{(detalii.statistici_diagnoza?.timp_mediu_ms || 0).toFixed(2)} ms</strong>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.timp_maxim')}:</span>
                                    <span className="valoare-prop">{(detalii.statistici_diagnoza?.timp_maxim_ms || 0).toFixed(2)} ms</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.interogare_lenta')}:</span>
                                    <span className="valoare-prop cod-evidential">{detalii.statistici_diagnoza?.lenta_interogare || t('dezvoltare.fara_lente')}</span>
                                </div>
                                <div className="linie-proprietate">
                                    <span className="eticheta-prop">{t('dezvoltare.fisier_jurnal')}:</span>
                                    <span className="valoare-prop">{detalii.statistici_diagnoza?.fisier_jurnal_curent || '—'} ({detalii.statistici_diagnoza?.dimensiune_jurnal || '0 B'})</span>
                                </div>
                                <div className="linie-proprietate coloana-completa">
                                    <span className="eticheta-prop">{t('dezvoltare.director_jurnale')}:</span>
                                    <span className="valoare-prop cale-fisier">{detalii.statistici_diagnoza?.cale_folder_jurnale || '—'}</span>
                                </div>
                                {detalii.statistici_diagnoza?.ultima_eroare && (
                                    <div className="linie-proprietate coloana-completa">
                                        <span className="eticheta-prop">{t('dezvoltare.ultima_eroare')}:</span>
                                        <span className="valoare-prop cod-evidential" style={{ color: '#b02a24' }}>
                                            {detalii.statistici_diagnoza.ultima_eroare}
                                        </span>
                                    </div>
                                )}
                            </div>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap' }}>
                                <button
                                    type="button"
                                    className="buton secundar"
                                    onClick={() => DeschideFolderJurnale()}
                                >
                                    📁 {t('dezvoltare.deschide_jurnale')}
                                </button>
                                <button
                                    type="button"
                                    className="buton secundar"
                                    onClick={async () => {
                                        const linii = await CitesteUltimeleLiniiJurnal(100);
                                        await navigator.clipboard.writeText(linii);
                                        notifica(t('dezvoltare.linii_copiate'), 'info');
                                    }}
                                >
                                    📋 {t('dezvoltare.copiaza_linii')}
                                </button>
                            </div>
                        </section>
                    </div>
                )}
            </div>
            <footer className="subsol-dialog">
                <button type="button" className="buton secundar" onClick={inchide}>{t('ui.inchide')}</button>
                <button type="button" className="buton primar" disabled={!detalii} onClick={copiazaRaport}>
                    {copiat ? `✓ ${t('dezvoltare.raport_copiat')}` : `📋 ${t('dezvoltare.copiaza_raport')}`}
                </button>
            </footer>
        </Dialog>
    );
}
