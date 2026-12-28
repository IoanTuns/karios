import {RezumatFiltre,descrieFiltreProfesionale} from './FiltreAfisare';
import {DialogParasire,confirmaParasire} from './Parasire';
import {PanouLunar} from './PanouLunar';
import {DialogVerificaLuna, type TintaCorectie} from './VerificaLuna';
import {areModificariNesalvate} from './modificariNesalvate';
import {corespundeVerificare,type VerificareConfigurare} from './verificariConfigurare';
import {ConfigurareGhidata} from './ConfigurareGhidata';
import {AccesTabele} from './AccesTabele';
import {numeAngajat} from './numeAngajat';
import {ZoomInterfata} from './ZoomInterfata';
import {FiltreProfesionale,filtruProfesionalGol,corespundeProfesional} from './FiltreProfesionale';
import {PanouAjutor} from './Ajutor';
import {lazy, Suspense, useCallback, useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {AdaugaDepartament, AdaugaSectie, SeteazaLimbaInterfata, AtribuieCategorieProgramLot, DateInitiale, IncarcaDemo, Informatii, Limbi, RedenumesteDepartament, RedenumesteSectie, SalveazaAngajat, SalveazaCategorieProgram, SalveazaNormaIntreaga, SchimbaActivAngajat} from '../wailsjs/go/main/App';
import {datebaza, main} from '../wailsjs/go/models';
import {Dialog, DialogDemo, FormularAngajat, durata, denumireSectie, denumireDepartament} from './Formulare';
import type {FilaSetari} from './Setari';
import {cautaTinteSetari} from './cautareSetari';
import {DialogImportAngajati} from './ImportDialogs';
import {ErrorBoundary} from './ErrorBoundary';
import {BannerAudit, BannerDoarCitire} from './Audit';
import {DialogContulMeu, EcranConturi, useCont} from './Conturi';
import type {CerereConcediu} from './cerereConcediu';
import {initializeazaSesiuneAI, useSesiuneAI} from './asistentSesiune';
import {ToastContainer} from './Toast';
import type {ContextPontaj} from './Pontaj';
import {cheieTema, temaInitiala, type Tema} from './tema';
import {DialogRaportare} from './Raportare';
import {alegeLimbaInterfata} from './limba';

const Pontaj = lazy(() => import('./Pontaj').then(m => ({ default: m.Pontaj })));
const Planificare = lazy(() => import('./Planificare').then(m => ({ default: m.Planificare })));
const Absente = lazy(() => import('./Absente').then(m => ({ default: m.Absente })));
const GenerareRapoarte = lazy(() => import('./Rapoarte').then(m => ({ default: m.GenerareRapoarte })));
const DefinireRapoarte = lazy(() => import('./Rapoarte').then(m => ({ default: m.DefinireRapoarte })));
const AsistentAI = lazy(() => import('./AsistentAI').then(m => ({ default: m.AsistentAI })));
const Sarbatori = lazy(() => import('./Sarbatori').then(m => ({ default: m.Sarbatori })));
const Schimburi = lazy(() => import('./Schimburi').then(m => ({ default: m.Schimburi })));
const CategoriiProgram = lazy(() => import('./CategoriiProgram').then(m => ({ default: m.CategoriiProgram })));
const ReguliPontaj = lazy(() => import('./ReguliPontaj').then(m => ({ default: m.ReguliPontaj })));
const Jurnal = lazy(() => import('./Jurnal').then(m => ({ default: m.Jurnal })));
const Setari = lazy(() => import('./Setari').then(m => ({ default: m.Setari })));
const TipizateLunare = lazy(() => import('./Tipizate').then(m => ({ default: m.TipizateLunare })));
const DefinireTipizate = lazy(() => import('./Tipizate').then(m => ({ default: m.DefinireTipizate })));

type Ecran = 'angajati' | 'pontaj' | 'planificare' | 'sarbatori' | 'schimburi' | 'categorii_program' | 'absente' | 'definire_rapoarte' | 'definire_tipizate' | 'rapoarte' | 'tipizate_lunare' | 'asistent_ai' | 'reguli_pontaj' | 'jurnal_modificari' | 'conturi' | 'setari';
type PerioadaLucru = {an:number;luna:number};
type OptiuniNavigare = {perioada?:PerioadaLucru;angajatId?:string;data?:string;codProgram?:string;aprobare?:string;dupa?:()=>void};
const ecranePrincipale: Ecran[] = ['angajati', 'pontaj', 'planificare', 'absente', 'rapoarte', 'tipizate_lunare', 'asistent_ai', 'setari'];
const sectiuniSetari: Ecran[] = ['setari', 'sarbatori', 'schimburi', 'categorii_program', 'reguli_pontaj', 'definire_rapoarte', 'definire_tipizate', 'jurnal_modificari', 'conturi'];

function normalizat(text: string): string {
    return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase();
}

function Simbol({tip}: {tip: Ecran}) {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        {tip === 'angajati'
            ? <><circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M18 15a5 5 0 0 1 3 5"/></>
            : tip === 'absente' ? <><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/></>
            : tip === 'sarbatori' ? <><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 14h3M8 17h3M14 14h3"/></>
            : tip === 'schimburi' ? <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>
            : tip === 'pontaj' ? <><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M9 9v12M15 9v12M3 15h18"/></>
            : tip === 'planificare' ? <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 15l3 3 5-5"/></>
            : tip === 'rapoarte' ? <><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></>
            : tip === 'tipizate_lunare' ? <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h6M9 19h4"/></>
            : tip === 'definire_tipizate' ? <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16M9 8v13"/></>
            : tip === 'asistent_ai' ? <><path d="M12 2a4 4 0 0 1 4 4v1a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4zM6 10h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM9 15h.01M15 15h.01"/></>
            : tip === 'definire_rapoarte' ? <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16M4 16h16M9 8v8"/></>
            : tip === 'conturi' ? <><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/></>
            : tip === 'jurnal_modificari' ? <><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 11h6M9 15h6M9 19h3"/></>
            : tip === 'setari' ? <><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/></>
            : <><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3" fill="currentColor"/><circle cx="15" cy="17" r="3" fill="currentColor"/></>}
    </svg>;
}

function App() {
    const {t, i18n} = useTranslation();
    const [ajutor, setAjutor] = useState<{ecran: string; id?: string; versiune?: string} | null>(null);
    useEffect(()=>{const ajutorContextual=(e:Event)=>{const d=(e as CustomEvent<string>).detail;setAjutor({ecran:d||'setari'});};window.addEventListener('pontix-ajutor-contextual',ajutorContextual);return()=>window.removeEventListener('pontix-ajutor-contextual',ajutorContextual);},[]);
    const [intrebareAjutor, setIntrebareAjutor] = useState<{text: string; id: number}>();
    const [revizieNavigare,setRevizieNavigare]=useState(0);
    const [panouLunar,setPanouLunar]=useState(false);
    const [verificare,setVerificare]=useState<VerificareConfigurare>('');
    const [perioadaLucru,setPerioadaLucru]=useState<PerioadaLucru>(()=>({an:new Date().getFullYear(),luna:new Date().getMonth()+1}));
    const actualizeazaPerioada=useCallback((p:PerioadaLucru)=>{
        if(!Number.isInteger(p.an)||p.an<1||p.an>9999||!Number.isInteger(p.luna)||p.luna<1||p.luna>12)return;
        setPerioadaLucru(v=>v.an===p.an&&v.luna===p.luna?v:p);
    },[]);
    const [verificareDeschisa,setVerificareDeschisa]=useState<PerioadaLucru|null>(null);
    const [revenireVerificare,setRevenireVerificare]=useState<PerioadaLucru|null>(null);
    const verificareAFostDeschisa=useRef(false);
    useEffect(()=>{
        const inchisa=verificareAFostDeschisa.current&&!verificareDeschisa;
        verificareAFostDeschisa.current=Boolean(verificareDeschisa);
        if(!inchisa)return;
        const cadru=requestAnimationFrame(()=>{
            if(document.querySelector('dialog[open]'))return;
            document.querySelector<HTMLElement>('.banda-revenire-verificare button, .pontaj-lunar .meniu-mai-multe summary')?.focus();
        });
        return()=>cancelAnimationFrame(cadru);
    },[verificareDeschisa]);
    const [anCalendar,setAnCalendar]=useState<number>();
    const [codSchimb,setCodSchimb]=useState('');
    const [ecran, setEcran] = useState<Ecran>('angajati');
    const [date, setDate] = useState<datebaza.Date | null>(null);
    const [versiune, setVersiune] = useState('');
    const [incarcare, setIncarcare] = useState(true);
    const [ocupat, setOcupat] = useState(false);
    const blocat = useRef(false);
    const [eroare, setEroare] = useState('');
    const [mesaj, setMesaj] = useState('');
    const [cautare, setCautare] = useState('');
    const [stare, setStare] = useState('activi');
    const [filtruProfesional,setFiltruProfesional]=useState({...filtruProfesionalGol});
    const [sectie, setSectie] = useState('');
    const [departament, setDepartament] = useState('');
    const [editare, setEditare] = useState<datebaza.Angajat | null>(null);
    const [demo, setDemo] = useState(false);
    const [importAngajati, setImportAngajati] = useState(false);
    const [selectati, setSelectati] = useState<string[]>([]);
    const [categorieLot, setCategorieLot] = useState<string>('');
    const [confirmareCategorie, setConfirmareCategorie] = useState<{persoane: datebaza.Angajat[]; categorie: string; ascunse: string[]} | null>(null);
    const [pontajModificat, setPontajModificat] = useState(false);
    const [pontajOcupat, setPontajOcupat] = useState(false);
    const contextPontaj = useRef<ContextPontaj | null>(null);
    const [filtruAbsente, setFiltruAbsente] = useState<{an: number; angajatId: string;luna?:number;aprobare?:string} | null>(null);
    const [cerereConcediu, setCerereConcediu] = useState<CerereConcediu | null>(null);
    const [sidebarCompact, setSidebarCompact] = useState(() => localStorage.getItem('pontix_sidebar_compact') === 'true');
    const sistemIntunecat = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    const [temaAleasa, setTemaAleasa] = useState(() => { try { return localStorage.getItem(cheieTema) !== null; } catch { return false; } });
    const [tema, setTema] = useState<Tema>(() => { try { return temaInitiala(localStorage.getItem(cheieTema), sistemIntunecat()); } catch { return temaInitiala(null, sistemIntunecat()); } });

    const sesiuneAI = useSesiuneAI();
    const cont = useCont();
    const [dialogCont, setDialogCont] = useState(false);
    const [dialogRaportare, setDialogRaportare] = useState(false);
    const [limbiDisponibile, setLimbiDisponibile] = useState<string[]>(['ro', 'en']);
    const [cautareSetariText, setCautareSetariText] = useState('');
    const [filaSetariTintita, setFilaSetariTintita] = useState<{fila: FilaSetari; revizie: number} | undefined>(undefined);
    // Conturile se administrează doar de administrator (D045 punctul 3).
    const sectiuniVizibile = sectiuniSetari.filter(s => s !== 'conturi' || cont?.cont.rol === 'ADMINISTRATOR');
    useEffect(() => {
        initializeazaSesiuneAI();
        SeteazaLimbaInterfata(i18n.language).catch(() => {});
        const incarcaLimbi = () => { Limbi().then(l => { if (l?.length) setLimbiDisponibile(l); }).catch(() => {}); };
        incarcaLimbi();
        window.addEventListener('pontix-limbi-actualizate', incarcaLimbi);
        return () => window.removeEventListener('pontix-limbi-actualizate', incarcaLimbi);
    }, []);

    useEffect(() => { document.documentElement.setAttribute('data-theme', tema); }, [tema]);
    // Fără o alegere salvată, tema se schimbă odată cu cea din Windows (UI-1).
    useEffect(() => {
        if (temaAleasa || !window.matchMedia) return;
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const schimba = () => setTema(mq.matches ? 'dark' : 'light');
        mq.addEventListener('change', schimba);
        return () => mq.removeEventListener('change', schimba);
    }, [temaAleasa]);

    // Comutatorul salvează alegerea; de atunci tema nu mai urmează sistemul.
    const comutaTema = () => {
        const noua: Tema = tema === 'light' ? 'dark' : 'light';
        setTema(noua);
        setTemaAleasa(true);
        try { localStorage.setItem(cheieTema, noua); } catch { /* fără stocare: alegerea ține până la închidere */ }
    };

    const comutaSidebar = () => {
        setSidebarCompact(prev => {
            const nou = !prev;
            localStorage.setItem('pontix_sidebar_compact', String(nou));
            return nou;
        });
    };

    function aplica(raspuns: main.RaspunsDate): boolean {
        if (raspuns.eroare) {
            setEroare(t(raspuns.eroare.cod, raspuns.eroare.param ?? {}));
            return false;
        }
        if (!raspuns.date) { setEroare(t('date.eroare')); return false; }
        setDate(raspuns.date);
        return true;
    }

    useEffect(() => {
        let activ = true;
        Informatii().then(info => { if (activ) setVersiune(info.versiune); }).catch(() => {});
        DateInitiale().then(raspuns => { if (activ) aplica(raspuns); })
            .catch(() => { if (activ) setEroare(t('date.eroare')); })
            .finally(() => { if (activ) setIncarcare(false); });
        return () => { activ = false; };
    }, []);

    async function executa(actiune: () => Promise<main.RaspunsDate>, succes = 'ui.salvat'): Promise<boolean> {
        if (blocat.current) return false;
        blocat.current = true;
        setOcupat(true); setEroare(''); setMesaj('');
        try {
            if (!aplica(await actiune())) return false;
            if (succes) setMesaj(t(succes));
            return true;
        } catch { setEroare(t('date.eroare')); return false; }
        finally { blocat.current = false; setOcupat(false); }
    }

    function deschide(angajat?: datebaza.Angajat) {
        setEroare(''); setMesaj('');
        setEditare(angajat ?? new datebaza.Angajat({id: '', nume: '', prenume: '', marca: '', functie: '',
            sectie_id: '', departament_id: '', tip_contract: 'INTREAGA', norma_partiala_minute: null, norma_minute: 0,
            concediu_zile_an: null, activ: true}));
    }

    const lista = date?.angajati ?? [];
    const vizibili = lista.filter(a => corespundeVerificare(a,verificare)&&corespundeProfesional(a,filtruProfesional)&& normalizat(`${numeAngajat(a)} ${a.marca}`).includes(normalizat(cautare.trim()))
        && (stare === 'toti' || (stare === 'activi' ? a.activ : !a.activ)) && (!sectie || a.sectie_id === sectie) && (!departament || a.departament_id === departament));
    const sectiePentru = (id: string) => {
        const gasita = date?.sectii.find(s => s.id === id);
        return gasita ? denumireSectie(gasita, i18n.language) : t('ui.fara_sectie');
    };
    const departamentPentru = (id: string) => {
        const gasit = (date?.departamente ?? []).find(d => d.id === id);
        return gasit ? denumireDepartament(gasit, i18n.language) : t('ui.fara_departament');
    };
    const esteInSetari = sectiuniSetari.includes(ecran);
    function schimbaEcran(item: Ecran,optiuni?:OptiuniNavigare): boolean {
        if (ocupat || pontajOcupat || (item === 'conturi' && cont?.cont.rol !== 'ADMINISTRATOR')) return false;
        if(item===ecran&&!optiuni)return true;
        const continua=()=>{
            const p=optiuni?.perioada??perioadaLucru;
            actualizeazaPerioada(p);
            if(item==='pontaj'){
                const vechi=contextPontaj.current;
                const aceeasi=vechi?.an===p.an&&vechi.luna===p.luna;
                contextPontaj.current={
                    an:p.an,luna:p.luna,
                    sectie:optiuni?'':vechi?.sectie||'',
                    departament:optiuni?'':vechi?.departament||'',
                    categorieProgram:optiuni?'':vechi?.categorieProgram||'',
                    cautare:optiuni?'':vechi?.cautare||'',
                    filtruRanduri:optiuni?'':vechi?.filtruRanduri||'',
                    selectie:aceeasi&&!optiuni?vechi?.selectie??null:null,
                    derulareX:aceeasi&&!optiuni?vechi?.derulareX??0:0,
                    derulareY:aceeasi&&!optiuni?vechi?.derulareY??0:0,
                    ...(optiuni?.angajatId?{angajatId:optiuni.angajatId,stareInitiala:'TOATE' as const}:{}),
                    ...(!optiuni&&vechi?.angajatId?{angajatId:vechi.angajatId,stareInitiala:vechi.stareInitiala}:{}),
                };
                if(optiuni?.angajatId&&optiuni.data?.startsWith(String(p.an).padStart(4,'0')+'-'+String(p.luna).padStart(2,'0')+'-')){
                    const tinta={angajatId:optiuni.angajatId,data:optiuni.data};
                    contextPontaj.current.selectie={inceput:tinta,sfarsit:tinta};contextPontaj.current.focalizeazaTinta=true;
                }
            }
            if(item==='absente'&&optiuni)setFiltruAbsente({an:p.an,angajatId:optiuni.angajatId||'',luna:p.luna,aprobare:optiuni.aprobare});
            if(item==='sarbatori')setAnCalendar(p.an);
            if(item==='schimburi')setCodSchimb(optiuni?.codProgram||'');
            if(optiuni)setRevizieNavigare(v=>v+1);
            setPontajModificat(false);setEcran(item);setEroare('');setMesaj('');optiuni?.dupa?.();
        };
        if(pontajModificat||areModificariNesalvate()){void confirmaParasire().then(da=>{if(da)continua();});return false;}
        continua();
        return true;
    }
    function corecteazaDinVerificare(tinta:TintaCorectie){
        if(!verificareDeschisa)return;
        const origine=verificareDeschisa;
        schimbaEcran(tinta.ecran,{perioada:origine,angajatId:tinta.angajatId,codProgram:tinta.codProgram,aprobare:tinta.aprobare,dupa:()=>{setRevenireVerificare(origine);setVerificareDeschisa(null);}});
    }
    useEffect(()=>{const sursa=(event:Event)=>{const e=(event as CustomEvent<string>).detail;if([...ecranePrincipale,...sectiuniSetari].includes(e as Ecran))schimbaEcran(e as Ecran);};window.addEventListener('pontix-configurare',sursa);return()=>window.removeEventListener('pontix-configurare',sursa);},[ecran,ocupat,pontajOcupat,pontajModificat,cont,t,perioadaLucru]);


    return <div className={`aplicatie ${sidebarCompact ? 'sidebar-compact' : ''}`}>
        <aside className="bara-laterala">
            <div className="marca-aplicatie">
                <span className="sigla" aria-hidden="true">p<span>·</span></span>
                <strong>{t('aplicatie.titlu')}</strong>
                <button
                    type="button"
                    className="buton-pliere-sidebar"
                    onClick={comutaSidebar}
                    title={t(sidebarCompact ? 'ui.extinde_meniul' : 'ui.restrange_meniul')}
                    aria-label={t(sidebarCompact ? 'ui.extinde_meniul' : 'ui.restrange_meniul')}
                >
                    {sidebarCompact ? "▶" : "◀"}
                </button>
            </div>
            <p className="eticheta-meniu">{t('ui.date_baza')}</p>
            <nav aria-label={t('ui.date_baza')}>
                {ecranePrincipale.map(item => {
                    const activ = item === 'setari' ? esteInSetari : ecran === item;
                    return <div key={item} className="grup-navigare">
                        <button className={`navigare ${item === 'setari' ? 'navigare-setari' : ''} ${activ ? 'selectat' : ''}`}
                            aria-current={activ ? 'page' : undefined} disabled={ocupat || pontajOcupat}
                            title={t(`ui.${item}`)}
                            onClick={() => schimbaEcran(item)}>
                            <Simbol tip={item}/><span className="text-navigare">{t(`ui.${item}`)}</span>
                            {item === 'asistent_ai' && (sesiuneAI.necitit || sesiuneAI.sarcina) && <span
                                className={`semnal-navigare ${sesiuneAI.necitit ? 'necitit' : 'in-lucru'}`}
                                title={t(sesiuneAI.necitit ? 'ai.sarcina_terminata' : 'ai.sarcina_in_lucru')}
                                aria-label={t(sesiuneAI.necitit ? 'ai.sarcina_terminata' : 'ai.sarcina_in_lucru')}/>}</button>

                    </div>;
                })}
            </nav>
            <div className="subsol-meniu">
                {cont && <div className="cont-curent">
                    <span className="nume-cont" title={cont.cont.nume}>👤 {cont.cont.nume_afisat || cont.cont.nume}</span>
                    <button type="button" className="buton-text" onClick={() => setDialogCont(true)}>{t('cont.contul_meu')}</button>
                    <button type="button" className="buton-text" disabled={ocupat || pontajOcupat || pontajModificat}
                        title={pontajModificat ? t('cont.salveaza_inainte_de_iesire') : undefined} onClick={() => void cont.iesire()}>{t('cont.iesire')}</button>
                </div>}
                {dialogCont && <DialogContulMeu inchide={() => setDialogCont(false)}/>}
                <button type="button" className="buton-text buton-raportare" onClick={() => setDialogRaportare(true)}>🐞 {t('raportare.buton')}</button>
                {dialogRaportare && <DialogRaportare ecran={ecran} inchide={() => setDialogRaportare(false)}/>}
                <div className="semnatura-dezvoltator" title={t('aplicatie.autor', {autor: 'Ioan Tuns'})}>
                    <span className="autor-text">{t('aplicatie.dezvoltat_de', {autor: 'Ioan Tuns'})}</span>
                </div>
                <div className="rand-subsol-info">
                    <span className="punct-local"/>{t('ui.local')}
                    {versiune && <span className="versiune">{t('aplicatie.versiune', {versiune})}</span>}
                    <button
                        type="button"
                        className="buton-comutator-tema"
                        onClick={comutaTema}
                        title={t(tema === 'dark' ? 'ui.tema_luminoasa' : 'ui.tema_intunecata')}
                        aria-label={t('ui.comuta_tema')}
                    >
                        {tema === 'dark' ? `☀️ ${t('ui.tema_zi')}` : `🌙 ${t('ui.tema_noapte')}`}
                    </button>
                    <select name="limba_interfata" className="selector-limba" aria-label={t('ui.limba_interfata')} value={limbiDisponibile.includes(i18n.language) ? i18n.language : 'ro'}
                        onChange={e => alegeLimbaInterfata(e.target.value)}>
                        {limbiDisponibile.map(l => <option key={l} value={l}>{i18n.exists(`rapoarte.${l}`) ? t(`rapoarte.${l}`) : l}</option>)}
                    </select>
                </div>
            </div>
        </aside>
        <main className={`continut ${ecran === 'pontaj' ? 'continut-pontaj' : ''} ${ecran === 'planificare' ? 'continut-planificare' : ''} ${esteInSetari ? 'continut-setari' : ''}`}>
            <header className="antet">
                <DialogParasire/>{panouLunar&&date&&<PanouLunar date={date} initial={perioadaLucru} nesalvat={pontajModificat} inchide={()=>setPanouLunar(false)} navigheaza={(e,an,luna)=>schimbaEcran(e as Ecran,{perioada:{an,luna},dupa:()=>setPanouLunar(false)})}/>}
                <AccesTabele/>
                <div className="titlu-antet"><p className="fir-navigare">{t('ui.date_baza')} <span aria-hidden="true">/</span> {esteInSetari && ecran !== 'setari' ? <>{t('ui.setari')} <span aria-hidden="true">/</span> </> : null}{t(`ui.${ecran}`)}</p>
                    <h1>{t(`ui.${ecran}`)}</h1><p className="descriere">{t(`ui.${ecran}_descriere`)}</p></div>
                <div className="unelte-antet">
                {['pontaj','planificare','rapoarte'].includes(ecran)&&<span className="perioada-context" data-perioada-lucru>{t('continuitate.luna_lucru',{perioada:String(perioadaLucru.luna).padStart(2,'0')+'.'+perioadaLucru.an})}</span>}
                {ecran === 'angajati' && date && <div className="actiuni-antet">
                    <button type="button" className="buton secundar" disabled={ocupat} onClick={() => { setEroare(''); setImportAngajati(true); }}>
                        <span aria-hidden="true">📁</span>{t('ui.importa')}</button>
                    <button type="button" className="buton primar" disabled={ocupat} onClick={() => deschide()}>
                        <span aria-hidden="true">＋</span>{t('ui.adauga_angajat')}</button>
                </div>}
                    {!esteInSetari && <button type="button" className="buton secundar" onClick={()=>setPanouLunar(true)}>{t('ux30.panou_lunar')}</button>}
                    <button type="button" className="buton secundar ajutor-antet" onClick={() => setAjutor({ecran})}>{t('ajutor.buton')}</button>
                    <ZoomInterfata/>
                </div>
            </header>
            {esteInSetari && <div className="bara-setari-sus">
                <nav className="taburi-sectiuni taburi-setari" aria-label={t('ui.setari')}>
                    {sectiuniVizibile.map(sub => <button key={sub} type="button" className={`buton-tab ${ecran === sub ? 'activ' : ''}`}
                        aria-pressed={ecran === sub} disabled={ocupat || pontajOcupat}
                        onClick={() => schimbaEcran(sub)}>{t(sub === 'setari' ? 'ui.setari_general' : `ui.${sub}`)}</button>)}
                </nav>
                <div className="cautare-setari">
                    <input
                        type="search"
                        name="cautare_setari"
                        value={cautareSetariText}
                        onChange={e => setCautareSetariText(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Escape') setCautareSetariText(''); }}
                        placeholder={t('setari.cauta_placeholder')}
                        aria-label={t('setari.cauta_eticheta')}
                    />
                    {cautareSetariText.trim() && (() => {
                        const rezultate = cautaTinteSetari(cautareSetariText, cont?.cont.rol === 'ADMINISTRATOR', k => t(k));
                        return <ul className="rezultate-cautare-setari" role="listbox" aria-label={t('setari.cauta_eticheta')}>
                            {rezultate.length ? rezultate.map(r => <li key={r.id}>
                                <button type="button" onClick={() => {
                                    if (r.fila) setFilaSetariTintita(v => ({fila: r.fila!, revizie: (v?.revizie ?? 0) + 1}));
                                    schimbaEcran(r.ecran);
                                    setCautareSetariText('');
                                }}>
                                    <strong>{t(r.cheieTitlu)}</strong>
                                    {r.cheieGrup && <small>{t('ui.setari')} › {t(r.cheieGrup)}</small>}
                                </button>
                            </li>) : <li className="fara-rezultate-setari">{t('setari.fara_rezultate')}</li>}
                        </ul>;
                    })()}
                </div>
            </div>}
            {revenireVerificare&&!verificareDeschisa&&<div className="banda-revenire-verificare" role="status"><span>{t('continuitate.verificare_origine',{perioada:String(revenireVerificare.luna).padStart(2,'0')+'.'+revenireVerificare.an})}</span><button type="button" className="legatura" onClick={()=>setVerificareDeschisa(revenireVerificare)}>{t('continuitate.reverifica')}</button><button type="button" className="legatura discreta" onClick={()=>setRevenireVerificare(null)}>{t('continuitate.incheie_verificarea')}</button></div>}
            <BannerDoarCitire/>
            <BannerAudit/>
            {!editare && !demo && eroare && <div className="mesaj eroare" role="alert">{eroare}</div>}
            {mesaj && <div className="mesaj succes" role="status">{mesaj}</div>}
            {incarcare ? <div className="asteptare" role="status">{t('ui.incarcare')}</div>
                : !date ? <button className="buton secundar" disabled={ocupat} onClick={() => executa(DateInitiale, '')}>{t('ui.reincearca')}</button>
                : <ErrorBoundary key={ecran} numeModul={ecran}>
                    <Suspense fallback={<div className="asteptare" role="status">{t('ui.incarcare')}</div>}>
                    {ecran === 'pontaj' ? <Pontaj onCorectie={(an,luna,angajatId,data)=>schimbaEcran('pontaj',{perioada:{an,luna},angajatId,data})} key={revizieNavigare} onPerioada={actualizeazaPerioada} onVerificaLuna={(an,luna)=>setVerificareDeschisa({an,luna})} onAjutor={(id,versiune)=>setAjutor({ecran:'pontaj',id,versiune})} date={date} context={contextPontaj} onModificari={setPontajModificat} onOcupat={setPontajOcupat} onDeschideAbsente={(an,angajatId)=>schimbaEcran('absente',{perioada:{an,luna:perioadaLucru.luna},angajatId})}/>
                    : ecran === 'planificare' ? <Planificare onPerioada={actualizeazaPerioada} key={revizieNavigare} date={date} onModificari={setPontajModificat} initial={perioadaLucru} onOcupat={setPontajOcupat} onDeschidePontaj={(an,luna,angajatId,data)=>schimbaEcran('pontaj',{perioada:{an,luna},angajatId,data})}/>
                    : ecran === 'sarbatori' ? <Sarbatori key={revizieNavigare} anInitial={anCalendar}/>
                    : ecran === 'schimburi' ? <Schimburi key={revizieNavigare} date={date} onDate={setDate} codInitial={codSchimb}/>
                    : ecran === 'categorii_program' ? <CategoriiProgram date={date} ocupat={ocupat} eroare={eroare} salveaza={c=>executa(()=>SalveazaCategorieProgram(c))} reincarca={()=>executa(DateInitiale,'')} curataEroare={()=>setEroare('')}/>
                    : ecran === 'absente' ? <Absente onDeschidePontaj={(an,luna,angajatId,data)=>schimbaEcran('pontaj',{perioada:{an,luna},angajatId,data})} key={revizieNavigare} date={date} filtruInitial={filtruAbsente} cerereConcediu={cerereConcediu} onCerereDeschisa={() => setCerereConcediu(null)}/>
                    : ecran === 'jurnal_modificari' ? <Jurnal date={date}/>
                    : ecran === 'conturi' ? <EcranConturi/>
                    : ecran === 'reguli_pontaj' ? <ReguliPontaj date={date} onModificari={setPontajModificat} onOcupat={setPontajOcupat}/>
                    : ecran === 'definire_rapoarte' ? <DefinireRapoarte date={date}/>
                    : ecran === 'definire_tipizate' ? <DefinireTipizate/>
                    : ecran === 'tipizate_lunare' ? <TipizateLunare initial={perioadaLucru} onDeschideDefinire={() => schimbaEcran('definire_tipizate')}/>
                    : ecran === 'rapoarte' ? <GenerareRapoarte onPerioada={actualizeazaPerioada} onModificari={setPontajModificat} onOcupat={setPontajOcupat} key={revizieNavigare} initial={perioadaLucru} date={date}/>
                    : ecran === 'asistent_ai' ? <AsistentAI intrebareAjutor={intrebareAjutor} onAjutor={(id,versiune)=>setAjutor({ecran:'asistent_ai',id,versiune})} date={date} perioadaEcran={perioadaLucru} onDeschideConcediu={c=>schimbaEcran('absente',{perioada:{an:Number(c.deLa.slice(0,4)),luna:Number(c.deLa.slice(5,7))},angajatId:c.angajatId,dupa:()=>setCerereConcediu(c)})} onDeschidePontaj={(an,luna,angajatId,data)=>schimbaEcran('pontaj',{perioada:{an,luna},angajatId,data})}/>
                    : ecran === 'setari' ? <Setari onDate={setDate} date={date} ocupat={ocupat}
                        filaInitiala={filaSetariTintita}
                        verificareConfigurare={<ConfigurareGhidata date={date} navigheaza={(e,v)=>{if(['angajati','schimburi','categorii_program','reguli_pontaj'].includes(e)&&schimbaEcran(e as Ecran)){setVerificare(v||'');setCautare('');setSectie('');setDepartament('');setStare('activi');setFiltruProfesional({...filtruProfesionalGol});setSelectati([]);}}}/>}
                        salveazaNorma={minute => executa(() => SalveazaNormaIntreaga(minute))}
                        adaugaSectie={denumire => executa(() => AdaugaSectie({[i18n.language]: denumire}))}
                        adaugaDepartament={(sectieID, denumire) => executa(() => AdaugaDepartament(sectieID, {[i18n.language]: denumire}))}
                        redenumesteSectie={(id, denumire) => executa(() => RedenumesteSectie(id, {[i18n.language]: denumire}))}
                        redenumesteDepartament={(id, denumire) => executa(() => RedenumesteDepartament(id, {[i18n.language]: denumire}))}/>
                    : <>
                        <section className="indicatori" aria-label={t('ui.angajati')}>
                            {[['ui.total', lista.length], ['ui.activi', lista.filter(a => a.activ).length],
                                ['ui.partiali', lista.filter(a => a.tip_contract === 'PARTIALA').length]].map(([cheie, numar]) =>
                                <div className="indicator" key={cheie}><span>{t(String(cheie))}</span><strong>{numar}</strong><span className="accent-indicator"/></div>)}
                        </section>
                        <section className="panou lista-angajati" aria-label={t('ui.angajati')}>{verificare&&<p role="status">{t('ux30.verificare_activa',{criteriu:t('ui28.verifica_'+verificare,{numar:vizibili.length})})} <button onClick={()=>setVerificare('')}>{t('structura.reseteaza')}</button> <button onClick={()=>schimbaEcran('setari')}>{t('ux30.inapoi_verificari')}</button></p>}<FiltreProfesionale numarRezultate={vizibili.length} date={date} value={filtruProfesional} onChange={setFiltruProfesional}/>
                            <div className="unelte">
                                <label className="cautare"><span className="doar-cititor">{t('ui.cautare')}</span>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg>
                                    <input name="cautare_angajati" value={cautare} onChange={e => setCautare(e.target.value)} placeholder={t('ui.cautare_indiciu')}/></label>
                                <select aria-label={t('ui.stare')} value={stare} onChange={e => {setStare(e.target.value);setSelectati([]);}}>
                                    <option value="toti">{t('ui.toti')}</option><option value="activi">{t('ui.doar_activi')}</option><option value="inactivi">{t('ui.doar_inactivi')}</option>
                                </select>
                                <select aria-label={t('ui.sectie')} value={sectie} onChange={e => { setSectie(e.target.value); setDepartament(''); }}>
                                    <option value="">{t('ui.toate_sectiile')}</option>
                                    {date.sectii.map(s => <option key={s.id} value={s.id}>{denumireSectie(s, i18n.language)}</option>)}
                                </select>
                                <select aria-label={t('ui.departament')} value={departament} onChange={e => setDepartament(e.target.value)}><option value="">{t('ui.toate_departamentele')}</option>
                                    {(date.departamente ?? []).filter(d => !sectie || d.sectie_id === sectie).map(d => <option key={d.id} value={d.id}>{!sectie ? `${sectiePentru(d.sectie_id)} / ` : ''}{denumireDepartament(d, i18n.language)}</option>)}</select>
                            </div>
                            <RezumatFiltre numar={vizibili.length} valori={[
                                cautare.trim()&&`${t('ui.cautare')}: ${cautare.trim()}`,
                                stare!=='activi'&&`${t('ui.stare')}: ${t(stare==='toti'?'ui.toti':'ui.doar_inactivi')}`,
                                sectie&&`${t('ui.sectie')}: ${sectiePentru(sectie)}`,
                                departament&&`${t('ui.departament')}: ${departamentPentru(departament)}`,
                                verificare&&t('ui28.verifica_'+verificare,{numar:vizibili.length}),
                                ...descrieFiltreProfesionale(date,filtruProfesional,i18n.language,t),
                            ]} reseteaza={()=>{setCautare('');setSectie('');setDepartament('');setStare('activi');setVerificare('');setFiltruProfesional({...filtruProfesionalGol});}}/>
                            {selectati.length > 0 && (
                                <div className="bara-actiuni-lot" role="region" aria-label={t('ui.actiuni_lot')}>
                                    <span className="numar-selectati" role="status"><strong>{t('domeniu.selectie_lot', {total: selectati.length, vizibile: vizibili.filter(a => selectati.includes(a.id)).length, ascunse: selectati.filter(id => !vizibili.some(a => a.id === id)).length})}</strong></span>
                                    <div className="grup-comenzi-lot">
                                        <span className="eticheta-lot">{t('ui.atribuie_categorie_lot')}:</span>
                                        <select
                                            aria-label={t('ui.atribuie_categorie_lot')}
                                            value={categorieLot}
                                            onChange={e => setCategorieLot(e.target.value)}
                                        >
                                            <option value="">{t('ui.fara_categorie_program')}</option>
                                            {(date.categorii_program ?? []).filter(c => c.activ).map(c => (
                                                <option key={c.id} value={c.id}>
                                                    {c.denumire[i18n.language] || c.denumire.ro}
                                                </option>
                                            ))}
                                        </select>
                                        <button
                                            type="button"
                                            className="buton primar mic"
                                            disabled={ocupat}
                                            onClick={() => {
                                                setEroare('');
                                                setConfirmareCategorie({persoane: lista.filter(a => selectati.includes(a.id)), categorie: categorieLot, ascunse: selectati.filter(id => !vizibili.some(a => a.id === id))});
                                            }}
                                        >
                                            {t('domeniu.verifica_lot')}
                                        </button>
                                        <button
                                            type="button"
                                            className="buton secundar mic"
                                            disabled={ocupat}
                                            onClick={() => setSelectati([])}
                                        >
                                            {t('ui.deselecteaza_tot')}
                                        </button>
                                    </div>
                                </div>
                            )}
                            {lista.length === 0 ? <div className="stare-goala">
                                <span className="simbol-gol" aria-hidden="true"><Simbol tip="angajati"/></span>
                                <h2>{t('ui.gol_titlu')}</h2><p>{t('ui.gol_descriere')}</p>
                                {date.demo_disponibil && <button className="buton secundar" disabled={ocupat} onClick={() => { setEroare(''); setDemo(true); }}>{t('ui.demo')}</button>}
                            </div> : <div className="tabel-derulant tabel-angajati"><table>
                                <thead><tr>
                                    <th scope="col" className="coloana-selectie">
                                        <input
                                            type="checkbox"
                                            aria-label={t('ui.selecteaza_toti')}
                                            checked={vizibili.length > 0 && vizibili.every(a => selectati.includes(a.id))}
                                            onChange={e => {
                                                if (e.target.checked) {
                                                    setSelectati(Array.from(new Set([...selectati, ...vizibili.map(a => a.id)])));
                                                } else {
                                                    setSelectati(selectati.filter(id => !vizibili.some(a => a.id === id)));
                                                }
                                            }}
                                        />
                                    </th>
                                    {['angajat', 'marca', 'sectie', 'departament', 'contract', 'norma', 'concediu', 'stare', 'actiuni'].map(c => <th key={c} scope="col">{t(`ui.${c}`)}</th>)}
                                </tr></thead>
                                <tbody>{vizibili.map(a => <tr key={a.id} className={`${a.activ ? '' : 'rand-inactiv'} ${selectati.includes(a.id) ? 'rand-selectat' : ''}`}>
                                    <td className="coloana-selectie">
                                        <input
                                            type="checkbox"
                                            aria-label={t('ui.selecteaza_angajat', {nume: `${numeAngajat(a)}`})}
                                            checked={selectati.includes(a.id)}
                                            onChange={e => {
                                                if (e.target.checked) {
                                                    setSelectati([...selectati, a.id]);
                                                } else {
                                                    setSelectati(selectati.filter(id => id !== a.id));
                                                }
                                            }}
                                        />
                                    </td>
                                    <td><div className="identitate"><span className="avatar" aria-hidden="true">{a.prenume.charAt(0)}{a.nume.charAt(0)}</span>
                                        <span><strong>{numeAngajat(a)}</strong>{a.functie && <small>{a.functie}</small>}{a.angajat_principal_id && <small>{t('ui28.marca_principala')} · {date?.angajati.find(p=>p.id===a.angajat_principal_id)?.marca}</small>}{a.garda&&!a.angajat_principal_id&&<small>{t('ui28.garda_independenta')}</small>}</span></div></td>
                                    <td className="marca-angajat">{a.marca}</td><td>{sectiePentru(a.sectie_id)}</td><td>{departamentPentru(a.departament_id)}</td>
                                    <td><span className={`eticheta-contract ${a.tip_contract === 'PARTIALA' ? 'partial' : ''}`}>{(()=>{const c=date.tipuri_contract?.find(c=>c.id===(a.contract_id||a.tip_contract));return c?(c.denumire[i18n.language]||c.denumire.ro):t(a.tip_contract==='PARTIALA'?'ui.partiala':'ui.intreaga')})()}</span>{a.categorie_program_id&&<small className="categorie-angajat">{date.categorii_program?.find(c=>c.id===a.categorie_program_id)?.denumire[i18n.language]||date.categorii_program?.find(c=>c.id===a.categorie_program_id)?.denumire.ro}</small>}</td>
                                    <td className="durata">{a.norma_definita===false?t(date.tipuri_contract?.find(c=>c.id===a.contract_id)?.normare==='LUNARA'?'structura.normare_LUNARA':'structura.normare_FARA'):durata(a.norma_minute, t)}</td><td>{a.concediu_zile_an == null ? <span className="text-discret">{t('ui.necompletat')}</span> : t('ui.zile', {numar: a.concediu_zile_an})}</td>
                                    <td><span className={`stare-angajat ${a.activ ? 'activ' : ''}`}><i/>{t(a.activ ? 'ui.activ' : 'ui.inactiv')}</span></td>
                                    <td><div className="actiuni-rand"><button className="legatura" disabled={ocupat} aria-label={t('ui.editare_pentru', {nume: `${numeAngajat(a)}`})} onClick={() => deschide(a)}>{t('ui.editeaza')}</button>
                                        <button className="legatura discreta" disabled={ocupat} aria-label={`${t(a.activ ? 'ui.dezactiveaza' : 'ui.reactiveaza')} ${numeAngajat(a)}`}
                                            onClick={() => executa(() => SchimbaActivAngajat(a.id, !a.activ))}>{t(a.activ ? 'ui.dezactiveaza' : 'ui.reactiveaza')}</button></div></td>
                                </tr>)}</tbody>
                            </table>{vizibili.length === 0 && <p className="fara-rezultate">{t('ui.fara_rezultate')}</p>}</div>}
                            <footer className="subsol-tabel">{t('ui.rezultate', {vizibile: vizibili.length, total: lista.length})}</footer>
                        </section>
                    </>}
                    </Suspense>
                  </ErrorBoundary>}
        </main>
        {verificareDeschisa&&date&&<DialogVerificaLuna an={verificareDeschisa.an} luna={verificareDeschisa.luna} nesalvate={pontajModificat?1:0} angajati={date.angajati} corecteaza={corecteazaDinVerificare} inchide={()=>setVerificareDeschisa(null)} incheie={()=>{setVerificareDeschisa(null);setRevenireVerificare(null);}}/>}
        {confirmareCategorie && date && <Dialog titlu={t('domeniu.verifica_lot')} ocupat={ocupat} inchide={() => { setConfirmareCategorie(null); setEroare(''); }}>
            <div className="corp-dialog" data-domeniu="categorie">
                <p>{t('domeniu.categorie_aleasa', {categorie: confirmareCategorie.categorie ? date.categorii_program?.find(c => c.id === confirmareCategorie.categorie)?.denumire[i18n.language] || date.categorii_program?.find(c => c.id === confirmareCategorie.categorie)?.denumire.ro || confirmareCategorie.categorie : t('ui.fara_categorie_program')})}</p>
                <p role="status">{t('domeniu.selectie_lot', {total: confirmareCategorie.persoane.length, vizibile: confirmareCategorie.persoane.length - confirmareCategorie.ascunse.length, ascunse: confirmareCategorie.ascunse.length})}</p>
                <p>{t('domeniu.categorie_indiciu')}</p>
                <ul>{confirmareCategorie.persoane.map(a => <li key={a.id}>{numeAngajat(a)} ({a.marca}){confirmareCategorie.ascunse.includes(a.id) && <strong> · {t('domeniu.ascuns_filtre')}</strong>}</li>)}</ul>
                {eroare && <p className="mesaj eroare" role="alert">{eroare}</p>}
            </div>
            <footer className="subsol-dialog">
                <button type="button" className="buton secundar" disabled={ocupat} onClick={() => { setConfirmareCategorie(null); setEroare(''); }}>{t('ui.anuleaza')}</button>
                <button type="button" className="buton primar" disabled={ocupat || !confirmareCategorie.persoane.length} onClick={async () => {
                    if (await executa(() => AtribuieCategorieProgramLot(confirmareCategorie.persoane.map(a => a.id), confirmareCategorie.categorie), 'ui.categorie_lot_aplicata')) {
                        setSelectati([]); setConfirmareCategorie(null);
                    }
                }}>{t('domeniu.confirma_categorie')}</button>
            </footer>
        </Dialog>}
        {editare && date && <FormularAngajat key={editare.id || 'nou'} angajat={editare} date={date} ocupat={ocupat} eroare={eroare}
            inchide={() => { setEditare(null); setEroare(''); }}
            salveaza={async a => { if (await executa(() => SalveazaAngajat(a))) setEditare(null); }}/>}
        {ajutor && <PanouAjutor ecran={ajutor.ecran} articolId={ajutor.id} versiuneCeruta={ajutor.versiune} inchide={() => setAjutor(null)}
            navigheaza={dest => [...ecranePrincipale, ...sectiuniSetari].includes(dest as Ecran) && schimbaEcran(dest as Ecran)}
            intreaba={text => {if (!schimbaEcran('asistent_ai')) return false; setIntrebareAjutor({text, id: Date.now()}); return true;}}/>}
        {demo && <DialogDemo ocupat={ocupat} eroare={eroare} inchide={() => { setDemo(false); setEroare(''); }}
            confirma={async () => { if (await executa(IncarcaDemo, 'ui.demo_salvat')) setDemo(false); }}/>}
        {importAngajati && <DialogImportAngajati angajati={date?.angajati}
            inchide={() => setImportAngajati(false)}
            laSucces={(dateNoi, msg) => {
                setDate(dateNoi);
                setMesaj(msg);
                setEroare('');
            }}/>}
        <ToastContainer />
    </div>;
}

export default App;
