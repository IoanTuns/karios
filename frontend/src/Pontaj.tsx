import {inContract, ziContract} from './intervalContract';
import type {DeschideCorectiePontaj} from './CorecturiPontaj';
import {RezumatFiltre,descrieFiltreProfesionale} from './FiltreAfisare';
import {useSalvareParasire,confirmaParasire} from './Parasire';
import type {TFunction} from 'i18next';
import {SelectieRezumat} from './SelectieRezumat';
import {FiltruStare,corespundeStare,type StareLista} from './FiltruStare';
import {FormularAbsente} from './Absente';
import {numeAngajatFaraPrefix} from './numeAngajat';
import {factorZoomInterfata} from './ZoomInterfata';
import {FiltreProfesionale,filtruProfesionalGol,corespundeProfesional} from './FiltreProfesionale';
import {memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type ClipboardEvent, type CSSProperties, type KeyboardEvent, type MouseEvent, type RefObject} from 'react';
import {useTranslation} from 'react-i18next';
import {autorJurnal} from './autorJurnal';
import {semnaleazaModificari} from './modificariNesalvate';
import {CitesteAbsente, InlocuiestePontajCuAbsente, UltimaModificareCelula, CitesteCalendar, CitesteSchita, ListaSchimburi, SalveazaSchita, PrevizualizeazaSchita, PrevizualizeazaPrecompletare, ExportaPontajExcelCuExcluderi, CitesteStareLuna, SeteazaStareLuna} from '../wailsjs/go/main/App';
import {ExcluderiPontaj} from './ExcluderiPontaj';
import {calcul, datebaza} from '../wailsjs/go/models';
import {AmprentaLuna} from './Audit';
import {Dialog, denumireSectie, denumireDepartament} from './Formulare';
import {programPlanificat} from './Planificare';
import {programSpecial} from './eligibilitateProgram';
import {notifica} from './Toast';
import {formatData, dataAfisata} from './formatare';
import {AsistentAI} from './AsistentAI';
import {DialogExportSalarizare} from './ExportSalarizare';
import {limbaRapoarte} from './limba';

type Pozitie = {rand: number; zi: number};
type Selectie = {inceput: Pozitie; sfarsit: Pozitie};
export type ContextPontaj = {
    angajatId?: string; stareInitiala?: StareLista; focalizeazaTinta?:boolean;
    an: number; luna: number; sectie: string; departament: string; categorieProgram: string; cautare: string; filtruRanduri: string;
    selectie: {inceput: {angajatId: string; data: string}; sfarsit: {angajatId: string; data: string}} | null;
    derulareX: number; derulareY: number;
};
// D092: grila pastreaza doar aceste coloane; TZLN, TOCN si coloanele vechi raman in calcul si rapoarte.
const totaluri = ['OL', 'OS', 'CO', 'CM', 'CFP', 'CVE', 'DLG', 'FMP'];

// motivTotal: de ce un total nu se calculeaza si ce se poate face (F05-T20, I049).
// Motivul vine din calcul; fara el (de exemplu fara date) ramane regula coloanei.
function motivTotal(v: {motiv?: string} | undefined, sursaRegula: string | undefined): string {
    return v?.motiv || (sursaRegula === 'NEDEFINITA' ? 'regula_nedefinita' : '');
}
// F16-T47: butonul care a deschis panoul poate sta in meniul „Mai multe”, inchis intre timp;
// atunci focusul revine pe meniu, nu se pierde pe pagina.
function focusPeButonPanou(buton: HTMLButtonElement | null | undefined) {
    const meniu = buton?.closest('details');
    if (meniu && !meniu.open) meniu.querySelector('summary')?.focus();
    else buton?.focus();
}

function textMotiv(t: TFunction, motiv: string, cod?: string): string {
    return motiv ? t(`pontaj.motiv_${motiv}`, {cod: cod || ''}) : t('pontaj.necalculat');
}
const cheie = (id: string, data: string) => JSON.stringify([id, data]);
const oreText = (minute: number) => String(Number((minute/60).toFixed(4)));
// F08-T18: o coloana care nu se aplica randului (nu_se_aplica) e goala; „—” = nu se poate calcula.
const valoareText = (v?: calcul.ValoarePontaj) => v?.nu_se_aplica ? '' : v?.definita ? String(Number((v.sutimi/(v.unitate==='ORE'?6000:100)).toFixed(4))) : '—';
const normalizat = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase();
function manual(text: string): string | null {
    if(!text.trim())return '';
    if(!/^\d+(?:[.,]\d+)?$/.test(text.trim()))return null;
    const ore=Number(text.trim().replace(',','.')),minute=Math.round(ore*60);
    return ore<=48&&Math.abs(ore*60-minute)<0.00001?`@M${minute}`:null;
}

// ActiuniCelula: handler-ele celulelor, ținute într-un obiect stabil (ref), ca rândurile memorate
// să nu se redeseneze doar pentru că funcțiile din Pontaj sunt noi la fiecare randare (PERF-1).
type ActiuniCelula = {
    focus: (r: number, z: number) => void;
    mouseDown: (e: MouseEvent<HTMLInputElement>, r: number, z: number) => void;
    mouseEnter: (e: MouseEvent<HTMLInputElement>, r: number, z: number) => void;
    keyDown: (e: KeyboardEvent<HTMLInputElement>, r: number, z: number) => void;
    dublu: () => void;
    contextMenu: (e: MouseEvent<HTMLInputElement>, r: number, z: number) => void;
};

type PropsRand = {
    a: datebaza.Angajat; r: number; zile: string[]; weekend: boolean[]; sarbatori: Map<string, string>;
    // selDe/selPana: zilele selectate din acest rând, -1 dacă rândul nu e în selecție; așa, un pas
    // de selecție redesenează doar rândurile care intră sau ies din ea.
    selDe: number; selPana: number;
    modificari: Map<string, datebaza.CelulaSchita>; originale: Map<string, datebaza.CelulaSchita>;
    absente: Map<string, datebaza.ZiAbsenta>; inlocuiri: Map<string, datebaza.ZiAbsenta[]>;
    oreCalculate: Map<string, calcul.OreZi>; valori?: Record<string, calcul.ValoarePontaj>;
    functie:string; reguli?: calcul.RegulaColoana[]; angajati: datebaza.Angajat[];
    ocupat: boolean; calculare: boolean; areCalcul: boolean; actiuni: RefObject<ActiuniCelula>;
    // F07-T42 (D097): codul programului (majuscule) -> culoarea afisata.
    culoriProgram: Map<string, string>; afisareCod:boolean;
};

const RandPontaj = memo(function RandPontaj({a, r, zile, weekend, sarbatori, selDe, selPana, modificari, originale, absente, inlocuiri, oreCalculate, valori, reguli, angajati, functie, ocupat, calculare, areCalcul, actiuni, culoriProgram, afisareCod}: PropsRand) {
    const {t} = useTranslation();
    const numeColeg = (id: string) => { const coleg = angajati.find(x => x.id === id); return coleg ? `${numeAngajatFaraPrefix(coleg)}` : id; };
    const valoareBruta = (z: number) => { const k = cheie(a.id, zile[z]); return modificari.get(k)?.valoare ?? originale.get(k)?.valoare ?? ''; };
    return <tr><th scope="row" className="fix-nume"><strong>{numeAngajatFaraPrefix(a)}</strong>{functie&&<small>{functie}</small>}{!a.activ && <small>{t('ui.inactiv')}</small>}</th><td className="fix-marca">{a.marca}</td>
        {zile.map((data, z) => {
            if (!inContract(a, data)) return <td key={data} className="col-zi zi-fara-contract" title={t('planificare.motiv_in_afara_contractului')}>—</td>;
            const selectata = z >= selDe && z <= selPana;
            const k = cheie(a.id, data);
            const absenta = absente.get(k);
            const stareAbsenta = absenta?.stare_aprobare || 'IN_ASTEPTARE';
            const titluAbsenta = absenta ? [t('absente.celula_protejata'), `${t(`absente.aprobare_${stareAbsenta}`)}${absenta.aprobat_de ? ` (${absenta.aprobat_de})` : ''}`, absenta.nr_inregistrare ? `${t('absente.nr_inregistrare')}: ${absenta.nr_inregistrare}` : '', absenta.inlocuitor_id && angajati.some(x => x.id === absenta.inlocuitor_id) ? `${t('absente.inlocuitor')}: ${numeColeg(absenta.inlocuitor_id)}` : ''].filter(Boolean).join(' · ') : '';
            const colegiInlocuiti = inlocuiri.get(k);
            const titluInlocuire = colegiInlocuiti?.length ? t('pontaj.inlocuieste_pe', {persoane: colegiInlocuiti.map(z => `${numeColeg(z.angajat_id)} (${z.cod})`).join(', ')}) : '';
            const calc = oreCalculate.get(k);
            const minuteZi = calc?.minute ?? 0;
            const areLucruZi = !absenta && (valoareBruta(z).trim() !== '' || minuteZi > 0);
            const dupaG24 = z > 0 && valoareBruta(z - 1).trim().toUpperCase() === 'G24' && areLucruZi;
            const peste24h = minuteZi > 1440;
            const titluAvertisment = [dupaG24 ? t('pontaj.avertisment_dupa_g24') : '', peste24h ? t('pontaj.avertisment_peste_24h', {ore: oreText(minuteZi)}) : ''].filter(Boolean).join(' · ');
            // F09-T30: zi libera intreaga (weekend/sarbatoare) fara ore: celula goala, marcata distinct,
            // chiar daca intra intr-un interval de absenta; in zilele lucratoare absenta arata codul.
            const liberaIntreaga = (weekend[z] || sarbatori.has(data)) && !calculare && minuteZi === 0 && (!calc || calc.calculabil) && (Boolean(absenta) || valoareBruta(z).trim() === '');
            const valoare = liberaIntreaga ? '' : absenta ? absenta.cod : calculare ? '…' : calc ? (calc.calculabil ? oreText(calc.minute) : '—') : areCalcul ? '' : '—';
            const codAfisat=afisareCod&&!absenta&&!liberaIntreaga&&!calculare?valoareBruta(z).split('+').map(c=>c.trim().toUpperCase()).filter(c=>culoriProgram.has(c)).join('+'):'';
            // F07-T42 (D097): celula cu program primeste culoarea primului program; absentele si zilele libere isi pastreaza marcajul.
            const culoareProgram = !absenta && !liberaIntreaga ? valoareBruta(z).split('+').map(c => culoriProgram.get(c.trim().toUpperCase())).find(Boolean) : undefined;
            return <td key={data} style={culoareProgram ? {'--culoare-program': culoareProgram} as CSSProperties : undefined} className={`col-zi ${sarbatori.has(data) ? 'zi-sarbatoare' : weekend[z] ? 'zi-weekend' : ''} ${culoareProgram ? 'celula-program' : ''} ${liberaIntreaga ? 'zi-libera-intreaga' : ''} ${selectata ? 'celula-selectata' : ''} ${modificari.has(k) ? 'celula-modificata' : ''} ${colegiInlocuiti?.length ? 'celula-inlocuitor' : ''} ${titluAvertisment ? 'celula-avertisment' : ''}`}>
            <input data-rand={r} data-zi={z} aria-label={t('pontaj.celula', {nume: `${numeAngajatFaraPrefix(a)}`, data})+(codAfisat?' '+t('pontaj.cod_program_afisat',{cod:codAfisat}):'')} title={[
                t('ui.tooltip_marca', {nume: `${numeAngajatFaraPrefix(a)}`, marca: a.marca || '—'}),
                t('ui.tooltip_data', {data}) + (weekend[z] ? ` [${t('ui.tooltip_weekend')}]` : '') + (sarbatori.has(data) ? ` [${sarbatori.get(data)}]` : ''),
                liberaIntreaga ? t('pontaj.zi_libera_intreaga') + (absenta ? ` (${absenta.cod})` : '') : '',
                t('ui.tooltip_schimb', {schimb: valoare || t('ui.tooltip_liber')}),
                titluAbsenta,
                titluInlocuire,
                titluAvertisment,
                calc?.surse.length ? t('pontaj.surse_ore', {date: calc.surse.join(', ')}) : ''
            ].filter(Boolean).join(' · ')} disabled={ocupat} readOnly className={absenta ? `celula-absenta celula-absenta-${stareAbsenta}` : ''} value={valoare}
                onFocus={() => actiuni.current.focus(r, z)}
                onMouseDown={e => actiuni.current.mouseDown(e, r, z)}
                onMouseEnter={e => actiuni.current.mouseEnter(e, r, z)}
                onKeyDown={e => actiuni.current.keyDown(e, r, z)} onDoubleClick={() => actiuni.current.dublu()}
                onContextMenu={e => actiuni.current.contextMenu(e, r, z)}/>{codAfisat&&<small className="cod-program-celula" data-cod-program={codAfisat} title={codAfisat} aria-hidden="true">{codAfisat}</small>}</td>;
        })}
        {totaluri.map(c => {const v=valori?.[c],regula=reguli?.find(r=>r.coloana===c),titluTotal=!v?.definita?textMotiv(t,motivTotal(v,regula?.sursa),v?.motiv_cod):regula?.sursa==='ORE_NORMA'?t('pontaj.ore_norm_explicatie'):t(v.unitate==='ZILE'?'pontaj.unitate_zile':'pontaj.unitate_ore');return <td key={c} className={`${!v?.definita?'total-necalculat':''} ${c==='OL'?'fix-total-t':''}`.trim()} title={titluTotal}>{calculare?'…':v?valoareText(v):areCalcul&&regula?.sursa!=='NEDEFINITA'?'0':'—'}</td>;})}</tr>;
});

export function Pontaj({date, context, onModificari, onOcupat, onDeschideAbsente, onAjutor,onPerioada,onVerificaLuna,onCorectie}: {date: datebaza.Date; onCorectie?:DeschideCorectiePontaj; context: RefObject<ContextPontaj | null>; onModificari: (modificat: boolean) => void; onOcupat: (ocupat: boolean) => void; onDeschideAbsente?: (an: number, angajatId: string) => void; onAjutor?: (id: string, versiune?: string) => void;onPerioada?:(p:{an:number;luna:number})=>void;onVerificaLuna:(an:number,luna:number)=>void}) {
    const {t, i18n} = useTranslation();
    const acum = useRef(new Date());
    const initial = useRef(context.current);
    const restaurare = useRef(Boolean(initial.current));
    const primulFiltru = useRef(true);
    const stareCurenta = useRef(context.current);
    const [stareLista,setStareLista]=useState<StareLista>(initial.current?.stareInitiala??'ACTIVE');
    const [angajatVerificare,setAngajatVerificare]=useState(initial.current?.angajatId??'');
    const [an, setAn] = useState(initial.current?.an ?? acum.current.getFullYear());
    const [luna, setLuna] = useState(initial.current?.luna ?? acum.current.getMonth() + 1);
    const [anText, setAnText] = useState(String(an));
    const [filtruProfesional,setFiltruProfesional]=useState({...filtruProfesionalGol});
    // R3 (analiza UX 0.92.59): vederea Totaluri ascunde zilele, ca OL…FMP sa se vada impreuna.
    const [vedereTotaluri, setVedereTotaluriStare] = useState(() => { try { return localStorage.getItem('pontix-pontaj-vedere') === 'totaluri'; } catch { return false; } });
    const setVedereTotaluri = (v: boolean) => { setVedereTotaluriStare(v); try { localStorage.setItem('pontix-pontaj-vedere', v ? 'totaluri' : 'zile'); } catch { /* doar in sesiune */ } };
    const [sectie, setSectie] = useState(initial.current?.sectie ?? '');
    const [departament, setDepartament] = useState(initial.current?.departament ?? '');
    const [categorieProgram,setCategorieProgram]=useState(initial.current?.categorieProgram??'');
    const [plan,setPlan]=useState<calcul.PlanPrecompletare|null>(null);
    const [numaiSelectiaPlan,setNumaiSelectiaPlan]=useState(false);
    const [cautare, setCautare] = useState(initial.current?.cautare ?? '');
    const [filtruRanduri, setFiltruRanduri] = useState(initial.current?.filtruRanduri ?? '');
    const [panou, setPanou] = useState('');
    const unelte = useRef<HTMLDivElement>(null);
    const butoanePanouri = useRef<Record<string, HTMLButtonElement | null>>({});
    const [schita, setSchita] = useState<datebaza.SchitaLuna | null>(null);
    const [conversieAbsenta,setConversieAbsenta] = useState<{date:datebaza.AbsenteAn; zile:datebaza.ZiAbsenta[]; celule:datebaza.CelulaSchita[]}|null>(null);
    const [eroareAbsenta,setEroareAbsenta] = useState('');
    const [calendar, setCalendar] = useState<datebaza.CalendarAn | null>(null);
    const [schimburi, setSchimburi] = useState<datebaza.Schimb[]>([]);
    const culoriProgram = useMemo(() => new Map(schimburi.map(s => [s.cod.toUpperCase(), s.culoare_afisata])), [schimburi]);
    const [modificari, setModificari] = useState<Map<string, datebaza.CelulaSchita>>(new Map());
    const bufferTastare = useRef<{rand: number; zi: number; cifre: string; timp: number}>({rand: -1, zi: -1, cifre: '', timp: 0});
    const [istoricInapoi, setIstoricInapoi] = useState<Map<string, datebaza.CelulaSchita>[]>([]);
    const [istoricInainte, setIstoricInainte] = useState<Map<string, datebaza.CelulaSchita>[]>([]);
    const [selectie, setSelectie] = useState<Selectie>({inceput: {rand: 0, zi: 0}, sfarsit: {rand: 0, zi: 0}});
    const [valoareCompletare, setValoareCompletare] = useState('');
    const [programCompletare,setProgramCompletare] = useState('');
    const [calculat,setCalculat] = useState<calcul.RezultatPontaj | null>(null);
    const [calculare,setCalculare] = useState(false);
    const manualInput = useRef<HTMLInputElement>(null);
    const [incarcare, setIncarcare] = useState(true);
    const [ocupat, setOcupat] = useState(false);
    const [exportSalarizare, setExportSalarizare] = useState(false);
    const [eroare, setEroare] = useState('');
    const [mesaj, setMesaj] = useState('');
    const [reincarcare, setReincarcare] = useState(0);
    const [afisareCod,setAfisareCod]=useState(()=>{try{return localStorage.getItem('pontix_pontaj_afisare_celule')==='ore_cod';}catch{return false;}});
    function schimbaAfisareCod(da:boolean){setAfisareCod(da);try{localStorage.setItem('pontix_pontaj_afisare_celule',da?'ore_cod':'ore');}catch{/* Preferinta ramane in sesiune. */}}
    const [zoomGrila, setZoomGrila] = useState<'compact' | 'normal' | 'extins'>(() => (localStorage.getItem('pontix_zoom_grila') as any) || 'normal');
    const schimbaZoom = (z: 'compact' | 'normal' | 'extins') => {
        setZoomGrila(z);
        localStorage.setItem('pontix_zoom_grila', z);
    };
    const grila = useRef<HTMLDivElement>(null);
    const ignoraFocus = useRef(false);
    const blocat = useRef(false);
    const [meniuCtx, setMeniuCtx] = useState<{x: number; y: number; rand: number; zi: number} | null>(null);
    const [drawerAI, setDrawerAI] = useState(false);
    const meniuElement = useRef<HTMLDivElement>(null);
    const origineMeniu = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (!meniuCtx) return;
        meniuElement.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus();
        const inchide = () => setMeniuCtx(null);
        const laTasta = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); setMeniuCtx(null); origineMeniu.current?.focus(); } };
        window.addEventListener('pointerdown', inchide);
        window.addEventListener('keydown', laTasta);
        return () => {
            window.removeEventListener('pointerdown', inchide);
            window.removeEventListener('keydown', laTasta);
        };
    }, [meniuCtx]);

    useEffect(()=>onPerioada?.({an,luna}),[an,luna,onPerioada]);

    // Numai contextul de navigare rămâne în sesiune; schița se reîncarcă din baza de date.
    useEffect(() => () => { context.current = stareCurenta.current; }, [context]);
    useEffect(() => {
        if (!panou) return;
        const inchide = (e: PointerEvent) => { if (!unelte.current?.contains(e.target as Node)) setPanou(''); };
        document.addEventListener('pointerdown', inchide);
        return () => document.removeEventListener('pointerdown', inchide);
    }, [panou]);

    useEffect(() => { onModificari(modificari.size > 0); }, [modificari.size, onModificari]);
    useEffect(() => semnaleazaModificari('pontaj', modificari.size > 0), [modificari.size]);

    useEffect(() => {
        let activ = true;
        setIncarcare(true); setSchita(null); setEroare(''); setMesaj(''); setModificari(new Map()); setIstoricInapoi([]); setIstoricInainte([]);
        Promise.all([CitesteSchita(an, luna), CitesteCalendar(an), ListaSchimburi()]).then(([s, c, n]) => {
            if (!activ) return;
            const err = s.eroare || c.eroare || n.eroare;
            if (err) { setEroare(t(err.cod, err.param ?? {})); return; }
            if (!s.schita || !c.calendar) { setEroare(t('date.eroare')); return; }
            setSchita(s.schita); setCalculat(s.schita.calcul); setCalendar(c.calendar); setSchimburi(n.schimburi ?? []);
        }).catch(() => { if (activ) setEroare(t('date.eroare')); }).finally(() => { if (activ) setIncarcare(false); });
        return () => { activ = false; };
    }, [an, luna, reincarcare]);

    useEffect(()=>{
        if(!schita)return;
        if(!modificari.size){setCalculat(schita.calcul);setCalculare(false);return;}
        let activ=true;setCalculare(true);
        const timer=window.setTimeout(()=>PrevizualizeazaSchita(an,luna,[...modificari.values()]).then(r=>{
            if(!activ)return;
            if(r.eroare){setEroare(t(r.eroare.cod,r.eroare.param||{}));setCalculat(null);}
            else if(r.schita)setCalculat(r.schita.calcul);
            else {setCalculat(null);setEroare(t('date.eroare'));}
        }).catch(()=>{if(activ){setEroare(t('date.eroare'));setCalculat(null);}}).finally(()=>{if(activ)setCalculare(false);}),180);
        return()=>{activ=false;window.clearTimeout(timer);};
    },[an,luna,schita,modificari]);
    const oreCalculate=useMemo(()=>new Map((calculat?.celule||[]).map(c=>[cheie(c.angajat_id,c.data),c])),[calculat]);
    const totaluriCalculate=useMemo(()=>new Map((calculat?.totaluri||[]).map(c=>[c.angajat_id,c.valori])),[calculat]);
    // Sumarul motivelor pentru valorile necalculate din luna afisata, grupate pe motiv si cod.
    const motiveNecalculate=useMemo(()=>{const grup=new Map<string,{motiv:string;cod:string;numar:number;coloane:string[]}>();for(const valori of totaluriCalculate.values())for(const c of totaluri){const v=valori?.[c];if(!v||v.definita||!v.motiv)continue;const k=v.motiv+'/'+(v.motiv_cod||'');const g=grup.get(k)??{motiv:v.motiv,cod:v.motiv_cod||'',numar:0,coloane:[]};g.numar++;if(!g.coloane.includes(c))g.coloane.push(c);grup.set(k,g);}return [...grup.values()];},[totaluriCalculate]);

    const originale = useMemo(() => new Map((schita?.celule ?? []).map(c => [cheie(c.angajat_id, c.data), c])), [schita]);
    // F08-T16 (I124): legenda culorilor (D097) pentru programele care apar in luna afisata, ca in Planificare.
    const programeFolosite = useMemo(() => {
        const coduri = new Set<string>();
        for (const m of [originale, modificari]) for (const c of m.values()) for (const p of (c.valoare || '').split('+')) coduri.add(p.trim().toUpperCase());
        return schimburi.filter(s => coduri.has(s.cod.toUpperCase())).sort((a, b) => a.cod.localeCompare(b.cod));
    }, [originale, modificari, schimburi]);
    const absente = useMemo(() => new Map((schita?.absente ?? []).filter(z => z.activ).map(z => [cheie(z.angajat_id,z.data),z])), [schita]);
    const inlocuiri = useMemo(() => {
        const harta = new Map<string, datebaza.ZiAbsenta[]>();
        for (const z of schita?.absente ?? []) {
            if (z.activ && z.inlocuitor_id && (z.stare_aprobare || 'IN_ASTEPTARE') !== 'RESPINSA') {
                const k = cheie(z.inlocuitor_id, z.data);
                harta.set(k, [...(harta.get(k) ?? []), z]);
            }
        }
        return harta;
    }, [schita]);
    const numarZile = [31, an % 400 === 0 || (an % 4 === 0 && an % 100 !== 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][luna - 1];
    // zile e memorat: altfel lista de rânduri (cu filtrele ei) se recalcula la orice randare (PERF-1).
    const zile = useMemo(() => Array.from({length: numarZile}, (_, i) => `${String(an).padStart(4, '0')}-${String(luna).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`), [an, luna, numarZile]);
    const weekend = useMemo(() => zile.map(data => [0, 6].includes(new Date(`${data}T12:00:00Z`).getUTCDay())), [zile]);
    const valBrutaId = (id: string, data: string) => {
        const k = cheie(id, data);
        return modificari.get(k)?.valoare ?? originale.get(k)?.valoare ?? '';
    };
    const randuri = useMemo(() => {
        const termen = normalizat(cautare.trim());
        return date.angajati.filter(a => {
            if (!inContract(a, zile[0], zile[zile.length-1])) return false;
            if(angajatVerificare&&a.id!==angajatVerificare)return false;
 if(!corespundeProfesional(a,filtruProfesional))return false;
            if (!corespundeStare(a.activ,stareLista) || (sectie && a.sectie_id !== sectie) || (departament && a.departament_id !== departament)) return false;
            if(categorieProgram && (categorieProgram==='__fara__'?Boolean(a.categorie_program_id):a.categorie_program_id!==categorieProgram))return false;
            if (termen && !normalizat(`${numeAngajatFaraPrefix(a)} ${a.marca}`).includes(termen)) return false;
            if (filtruRanduri === 'modificate') return zile.some(data => modificari.has(cheie(a.id, data)));
            if (filtruRanduri === 'inlocuitori') return zile.some(data => (inlocuiri.get(cheie(a.id, data))?.length ?? 0) > 0);
            if (filtruRanduri === 'avertismente') {
                return zile.some((data, z) => {
                    const k = cheie(a.id, data), min = oreCalculate.get(k)?.minute ?? 0;
                    if (min > 1440) return true;
                    const areLucru = !absente.has(k) && (valBrutaId(a.id, data).trim() !== '' || min > 0);
                    return z > 0 && valBrutaId(a.id, zile[z - 1]).trim().toUpperCase() === 'G24' && areLucru;
                });
            }
            return true;
        });
    }, [angajatVerificare,stareLista,filtruProfesional,date.angajati, schita, calculat, sectie, departament, categorieProgram, cautare, filtruRanduri, modificari, inlocuiri, totaluriCalculate, oreCalculate, absente, originale, zile]);
    const sarbatori = useMemo(() => new Map((calendar?.sarbatori ?? []).map(s => [s.data, s.denumire[i18n.language] || s.denumire.ro || Object.values(s.denumire).find(Boolean) || ''])), [calendar, i18n.language]);
    const acoperireZile = useMemo(() => {
        return zile.map((data, z) => {
            let lucratori = 0;
            let minuteTotal = 0;
            let areGarda = false;
            randuri.forEach(a => {
                if (!inContract(a, data)) return;
                const k = cheie(a.id, data);
                if (absente.has(k)) return;
                const val = modificari.get(k)?.valoare ?? originale.get(k)?.valoare ?? '';
                const calc = oreCalculate.get(k);
                const min = calc?.minute ?? 0;
                if (val.trim() !== '' || min > 0) {
                    lucratori++;
                    minuteTotal += min;
                    if (val.toUpperCase().startsWith('G') || val.toUpperCase() === 'N12') {
                        areGarda = true;
                    }
                }
            });
            const esteWeekend = weekend[z];
            const esteSarbatoare = sarbatori.has(data);
            const clasaStare = 'heat-neutru';
            return {
                data,
                zi: z,
                lucratori,
                minuteTotal,
                areGarda,
                clasaStare,
                esteWeekend,
                esteSarbatoare
            };
        });
    }, [zile, randuri, modificari, originale, absente, oreCalculate, weekend, sarbatori]);
    const numeSectie = (id: string) => { const s = date.sectii.find(s => s.id === id); return s ? denumireSectie(s, i18n.language) : t('ui.fara_sectie'); };
    const inceputRand = Math.min(selectie.inceput.rand, selectie.sfarsit.rand), sfarsitRand = Math.max(selectie.inceput.rand, selectie.sfarsit.rand);
    const inceputZi = Math.min(selectie.inceput.zi, selectie.sfarsit.zi), sfarsitZi = Math.max(selectie.inceput.zi, selectie.sfarsit.zi);
    const valoareBruta = (rand: number, zi: number) => {
        if (!randuri[rand] || !zile[zi]) return '';
        const k = cheie(randuri[rand].id, zile[zi]);
        return modificari.get(k)?.valoare ?? originale.get(k)?.valoare ?? '';
    };
    const valoare = (rand: number, zi: number) => {
        if (!randuri[rand] || !zile[zi]) return '';
        const k = cheie(randuri[rand].id, zile[zi]);
        const z=oreCalculate.get(k);
        return calculare?'…':z?(z.calculabil?oreText(z.minute):'—'):calculat?'':'—';
    };

    useEffect(() => {
        if (primulFiltru.current) { primulFiltru.current = false; return; }
        restaurare.current = false;
        setSelectie({inceput: {rand: 0, zi: 0}, sfarsit: {rand: 0, zi: 0}});
    }, [filtruProfesional,sectie, departament, categorieProgram, cautare, filtruRanduri, an, luna]);
    useLayoutEffect(() => {
        if (!schita || !restaurare.current) return;
        restaurare.current = false;
        const salvat = initial.current;
        if (salvat?.selectie) {
            const pozitie = (p: {angajatId: string; data: string}) => ({rand: Math.max(0, randuri.findIndex(a => a.id === p.angajatId)), zi: Math.max(0, zile.indexOf(p.data))});
            setSelectie({inceput: pozitie(salvat.selectie.inceput), sfarsit: pozitie(salvat.selectie.sfarsit)});
        }
        grila.current?.scrollTo(salvat?.derulareX ?? 0, salvat?.derulareY ?? 0);
        if(salvat?.focalizeazaTinta&&salvat.selectie){const r=randuri.findIndex(a=>a.id===salvat.selectie!.inceput.angajatId),z=zile.indexOf(salvat.selectie.inceput.data);if(r>=0&&z>=0)requestAnimationFrame(()=>{const input=grila.current?.querySelector<HTMLInputElement>(`input[data-rand="${r}"][data-zi="${z}"]`);input?.focus({preventScroll:true});input?.scrollIntoView({block:'nearest',inline:'nearest'});});}
    }, [schita, randuri, zile]);

    const actiuni = useRef<ActiuniCelula>(null!);
    actiuni.current = {
        focus: (r, z) => { if (ignoraFocus.current) ignoraFocus.current = false; else setSelectie({inceput: {rand: r, zi: z}, sfarsit: {rand: r, zi: z}}); },
        mouseDown: (e, r, z) => {
            if (meniuCtx) setMeniuCtx(null);
            if (e.shiftKey) { e.preventDefault(); focalizeaza({rand: r, zi: z}, true); }
            else if (e.button === 0) setSelectie({inceput: {rand: r, zi: z}, sfarsit: {rand: r, zi: z}});
        },
        mouseEnter: (e, r, z) => { if (e.buttons === 1 && !ocupat) setSelectie(s => ({...s, sfarsit: {rand: r, zi: z}})); },
        keyDown: (e, r, z) => taste(e, r, z),
        dublu: () => deschideOreManuale(),
        contextMenu: (e, r, z) => {
            e.preventDefault();
            origineMeniu.current = e.currentTarget;
            const inSel = r >= inceputRand && r <= sfarsitRand && z >= inceputZi && z <= sfarsitZi;
            if (!inSel) {
                setSelectie({inceput: {rand: r, zi: z}, sfarsit: {rand: r, zi: z}});
            }
            const x = Math.max(0, Math.min(e.clientX / factorZoomInterfata(), window.innerWidth / factorZoomInterfata() - 240));
            const y = Math.max(0, Math.min(e.clientY / factorZoomInterfata(), window.innerHeight / factorZoomInterfata() - 340));
            setMeniuCtx({x, y, rand: r, zi: z});
        },
    };

    function deschideOreManuale() {
        setPanou('completare');
        requestAnimationFrame(() => manualInput.current?.focus());
    }

    function aplicaCelule(celule: {rand: number; zi: number; text: string}[]) {
        if (lunaBlocata) { setEroare(t('pontaj.luna_inchisa')); return; }
        if (celule.some(c => !randuri[c.rand] || !zile[c.zi] || Array.from(c.text).length > (c.text.includes('+')?1024:16) || /[\0\t\r\n]/.test(c.text))) { setEroare(t('pontaj.lipire_invalida')); return; }
        if (celule.some(c => !inContract(randuri[c.rand], zile[c.zi]))) { setEroare(t('planificare.motiv_in_afara_contractului')); return; }
        if (celule.some(c => absente.has(cheie(randuri[c.rand].id,zile[c.zi])))) { setEroare(t('absente.celula_protejata')); return; }
        for(const c of celule){
            if(c.text===(originale.get(cheie(randuri[c.rand].id,zile[c.zi]))?.valoare??''))continue;
            const program=schimburi.find(s=>s.cod.toUpperCase()===c.text.trim().toUpperCase());
            const categorie=date.categorii_program?.find(p=>p.id===randuri[c.rand].categorie_program_id);
            if(program&&categorie?.activ&&!categorie.schimburi_id.includes(program.id)){setEroare(t('program.nepermis',{nume:`${numeAngajatFaraPrefix(randuri[c.rand])}`,cod:program.cod}));return;}
        }
        setIstoricInapoi(stiva => [...stiva.slice(-49), new Map(modificari)]);
        setIstoricInainte([]);
        setModificari(vechi => {
            const noi = new Map(vechi);
            for (const c of celule) {
                const id = randuri[c.rand].id, data = zile[c.zi], k = cheie(id, data), original = originale.get(k);
                if (c.text === (original?.valoare ?? '')) noi.delete(k);
                else noi.set(k, new datebaza.CelulaSchita({angajat_id: id, data, valoare: c.text, revizie: original?.revizie ?? ''}));
            }
            return noi;
        });
        setCalculare(true);
        setEroare(''); setMesaj('');
    }

    function anuleazaPas() {
        if (!istoricInapoi.length || ocupat) return;
        const anterioara = istoricInapoi[istoricInapoi.length - 1];
        setIstoricInapoi(stiva => stiva.slice(0, -1));
        setIstoricInainte(stiva => [...stiva.slice(-49), new Map(modificari)]);
        setModificari(new Map(anterioara));
        setCalculare(anterioara.size > 0);
        setEroare(''); setMesaj('');
    }

    function refaPas() {
        if (!istoricInainte.length || ocupat) return;
        const urmatoare = istoricInainte[istoricInainte.length - 1];
        setIstoricInainte(stiva => stiva.slice(0, -1));
        setIstoricInapoi(stiva => [...stiva.slice(-49), new Map(modificari)]);
        setModificari(new Map(urmatoare));
        setCalculare(urmatoare.size > 0);
        setEroare(''); setMesaj('');
    }

    function completeaza(text: string) {
        const celule = [];
        for (let r = inceputRand; r <= sfarsitRand; r++) for (let z = inceputZi; z <= sfarsitZi; z++) celule.push({rand: r, zi: z, text});
        aplicaCelule(celule);
    }

    function precompleteazaIntervalRanduri(deLaRand: number, panaLaRand: number) {
        if (!programCompletare) return;
        const ales=schimburi.find(s=>s.cod===programCompletare);
        // F11-T22: precompletarea normala ramane in Pontaj (cerinte F11-T21); doar programele speciale merg in Planificare.
        if(ales&&programSpecial(ales)){setEroare(t('planificare.foloseste_modulul'));return;}
        const celule: {rand: number; zi: number; text: string}[] = [];
        for (let r = deLaRand; r <= panaLaRand; r++) {
            if (!randuri[r]) continue;
            if(!randuri[r].activ)continue;
            const categorie=date.categorii_program?.find(p=>p.id===randuri[r].categorie_program_id);
            const program=schimburi.find(s=>s.cod===programCompletare);
            if(categorie&&(!categorie.activ||!program||!categorie.schimburi_id.includes(program.id)||program.durata_minute!==randuri[r].norma_minute))continue;
            for (let z = 0; z < zile.length; z++) {
                const data = zile[z], ziSapt = new Date(`${data}T12:00:00Z`).getUTCDay();
                if (!inContract(randuri[r], data) || ziSapt === 0 || ziSapt === 6 || sarbatori.has(data)) continue;
                const k = cheie(randuri[r].id, data);
                if (absente.has(k) || valoareBruta(r, z).trim() !== '') continue;
                celule.push({rand: r, zi: z, text: programCompletare});
            }
        }
        if (celule.length) aplicaCelule(celule);
    }

    function precompleteazaLV() { precompleteazaIntervalRanduri(0, randuri.length - 1); }
    function precompleteazaSelectieLV() { precompleteazaIntervalRanduri(inceputRand, sfarsitRand); }

    async function previzualizeazaCategorii(numaiSelectia:boolean) {
        if(blocat.current||!randuri.length)return;
        blocat.current=true;setOcupat(true);onOcupat(true);setEroare('');setMesaj('');
        try {
            const ids=(numaiSelectia?randuri.slice(inceputRand,sfarsitRand+1):randuri).map(a=>a.id);
            const r=await PrevizualizeazaPrecompletare(an,luna,ids,[...modificari.values()]);
            if(r.eroare)setEroare(t(r.eroare.cod,r.eroare.param??{}));
            else if(r.plan){setPlan(r.plan);setNumaiSelectiaPlan(numaiSelectia);setPanou('');}
            else setEroare(t('date.eroare'));
        } catch {setEroare(t('date.eroare'));}
        finally{blocat.current=false;setOcupat(false);onOcupat(false);}
    }

    function aplicaPlan() {
        if(!plan)return;
        const celule=plan.celule.map(c=>({rand:randuri.findIndex(a=>a.id===c.angajat_id),zi:zile.indexOf(c.data),text:c.valoare}));
        if(celule.some(c=>c.rand<0||c.zi<0||valoareBruta(c.rand,c.zi).trim()!=='')){setPlan(null);setEroare(t('program.plan_schimbat'));return;}
        aplicaCelule(celule);setPlan(null);
    }

    function textSelectat() {
        if(calculare || !calculat)return '';
        return Array.from({length: sfarsitRand - inceputRand + 1}, (_, r) => Array.from({length: sfarsitZi - inceputZi + 1}, (_, z) => {
            const celula=oreCalculate.get(cheie(randuri[inceputRand+r].id,zile[inceputZi+z]));
            return celula?.calculabil?String(Number((celula.minute/60).toFixed(10))):valoare(inceputRand+r,inceputZi+z);
        }).join('\t')).join('\n');
    }

    function interpreteazaValoare(text: string): string | null {
        const tCurat = text.trim();
        if (!tCurat) return '';
        const codGasit = schimburi.find(s => s.cod.toUpperCase() === tCurat.toUpperCase());
        if (codGasit) return codGasit.cod;
        if (tCurat.startsWith('@M')) return tCurat;
        const valManual = manual(tCurat);
        if (valManual !== null) return valManual;
        return null;
    }

    function proceseazaTextMatrice(text: string) {
        if (ocupat || lunaBlocata || !randuri.length) return;
        const linii = text.replace(/\r\n?/g, '\n').replace(/\n$/, '').split('\n').map(linie => linie.split('\t'));
        if (linii.flat().some(t => interpreteazaValoare(t) === null)) {
            setEroare(t('pontaj.ore_invalide'));
            return;
        }
        if (linii.length === 1 && linii[0].length === 1) {
            completeaza(interpreteazaValoare(linii[0][0])!);
            return;
        }
        const celule: {rand: number; zi: number; text: string}[] = [];
        for (let dr = 0; dr < linii.length; dr++) {
            const r = inceputRand + dr;
            if (r >= randuri.length) break;
            for (let dz = 0; dz < linii[dr].length; dz++) {
                const z = inceputZi + dz;
                if (z >= numarZile) break;
                const k = cheie(randuri[r].id, zile[z]);
                if (absente.has(k)) continue;
                celule.push({rand: r, zi: z, text: interpreteazaValoare(linii[dr][dz])!});
            }
        }
        if (celule.length) {
            aplicaCelule(celule);
            notifica(t('pontaj.celule_lipite', {numar: celule.length}), 'succes');
        }
    }

    function lipeste(e: ClipboardEvent) {
        e.preventDefault();
        proceseazaTextMatrice(e.clipboardData.getData('text/plain'));
    }

    async function lipesteDinClipboard() {
        if (ocupat || lunaBlocata || !randuri.length) return;
        try {
            const text = await navigator.clipboard.readText();
            if (text) proceseazaTextMatrice(text);
        } catch {
            setEroare(t('pontaj.clipboard'));
        }
    }

    async function copiazaSelectia() {
        if (!randuri.length) return;
        const text = textSelectat();
        if (!text) return;
        try {
            await navigator.clipboard.writeText(text);
            notifica(t('pontaj.selectie_copiata'), 'info');
        } catch {
            setEroare(t('pontaj.clipboard'));
        }
    }

    function focalizeaza(p: Pozitie, extinde: boolean) {
        const urmator = {rand: Math.max(0, Math.min(randuri.length - 1, p.rand)), zi: Math.max(0, Math.min(numarZile - 1, p.zi))};
        urmator.zi = ziContract(randuri[urmator.rand], zile, urmator.zi);
        setSelectie(s => extinde ? {...s, sfarsit: urmator} : {inceput: urmator, sfarsit: urmator});
        const input = grila.current?.querySelector<HTMLInputElement>(`input[data-rand="${urmator.rand}"][data-zi="${urmator.zi}"]`);
        ignoraFocus.current = Boolean(input && document.activeElement !== input);
        input?.focus();
        input?.scrollIntoView({block: 'nearest', inline: 'nearest'});
    }

    async function schimbaLunaRelativ(delta: number) {
        if (ocupat || !await poateAbandona()) return;
        let nouAn = an, nouaLuna = luna + delta;
        if (nouaLuna < 1) { nouAn--; nouaLuna = 12; }
        else if (nouaLuna > 12) { nouAn++; nouaLuna = 1; }
        if (nouAn < 1 || nouAn > 9999) return;
        setAn(nouAn); setAnText(String(nouAn)); setLuna(nouaLuna);
    }

    function taste(e: KeyboardEvent<HTMLInputElement>, r: number, z: number) {
        if ((e.shiftKey && e.key === 'F10') || e.key === 'ContextMenu') {
            e.preventDefault();
            origineMeniu.current = e.currentTarget;
            const rect = e.currentTarget.getBoundingClientRect();
            setSelectie({inceput: {rand:r, zi:z}, sfarsit: {rand:r, zi:z}});
            setMeniuCtx({x:Math.max(0, Math.min(rect.left / factorZoomInterfata(), innerWidth / factorZoomInterfata() - 280)), y:Math.max(0, Math.min(rect.bottom / factorZoomInterfata(), innerHeight / factorZoomInterfata() - 340)), rand:r, zi:z});
            return;
        }
        if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) refaPas(); else anuleazaPas(); return; }
        if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'y') { e.preventDefault(); refaPas(); return; }
        if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'c') { e.preventDefault(); void copiazaSelectia(); return; }
        if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'v') { e.preventDefault(); void lipesteDinClipboard(); return; }
        const directii: Record<string, [number, number]> = {ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0], Enter: [e.shiftKey ? -1 : 1, 0]};
        const esteEnter = e.key === 'Enter' || e.code === 'NumpadEnter';
        if (directii[e.key] || esteEnter) {
            e.preventDefault();
            bufferTastare.current = {rand: -1, zi: -1, cifre: '', timp: 0};
            const [dr, dz] = directii[e.key] || [e.shiftKey ? -1 : 1, 0];
            focalizeaza({rand: r + dr, zi: z + dz}, e.shiftKey && !esteEnter);
        }
        else if (e.key === 'Home') { e.preventDefault(); bufferTastare.current = {rand: -1, zi: -1, cifre: '', timp: 0}; focalizeaza({rand: r, zi: 0}, e.shiftKey); }
        else if (e.key === 'End') { e.preventDefault(); bufferTastare.current = {rand: -1, zi: -1, cifre: '', timp: 0}; focalizeaza({rand: r, zi: numarZile - 1}, e.shiftKey); }
        else if (e.key === 'PageUp') { e.preventDefault(); bufferTastare.current = {rand: -1, zi: -1, cifre: '', timp: 0}; focalizeaza({rand: Math.max(0, r - 5), zi: z}, e.shiftKey); }
        else if (e.key === 'PageDown') { e.preventDefault(); bufferTastare.current = {rand: -1, zi: -1, cifre: '', timp: 0}; focalizeaza({rand: Math.min(randuri.length - 1, r + 5), zi: z}, e.shiftKey); }
        else if (e.key === 'Tab') {
            bufferTastare.current = {rand: -1, zi: -1, cifre: '', timp: 0};
            let zi = z + (e.shiftKey ? -1 : 1), rand = r;
            if (zi < 0) { rand--; zi = numarZile - 1; } else if (zi >= numarZile) { rand++; zi = 0; }
            if (rand >= 0 && rand < randuri.length) { e.preventDefault(); focalizeaza({rand, zi}, false); }
        } else if (e.key === 'Delete' || e.key === 'Backspace') {
            e.preventDefault();
            bufferTastare.current = {rand: -1, zi: -1, cifre: '', timp: 0};
            completeaza('');
        }
        else if (e.key === 'F2') { e.preventDefault(); deschideOreManuale(); }
        else if (e.key === 'Escape') {
            e.preventDefault();
            bufferTastare.current = {rand: -1, zi: -1, cifre: '', timp: 0};
            aplicaCelule([{rand: r, zi: z, text: originale.get(cheie(randuri[r].id, zile[z]))?.valoare ?? ''}]);
        }
        else if (e.key === ' ' && !e.ctrlKey && !e.altKey && !e.metaKey) { e.preventDefault(); deschideOreManuale(); }
        else if (/^[0-9]$/.test(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey && !ocupat && !lunaBlocata) {
            e.preventDefault();
            const acumTimp = Date.now();
            let textCifre = e.key;
            if (bufferTastare.current.rand === r && bufferTastare.current.zi === z && acumTimp - bufferTastare.current.timp < 900) {
                textCifre = bufferTastare.current.cifre + e.key;
            }
            const ore = Number(textCifre);
            if (ore >= 0 && ore <= 48) {
                bufferTastare.current = {rand: r, zi: z, cifre: textCifre, timp: acumTimp};
                const val = ore === 0 ? '' : `@M${ore * 60}`;
                completeaza(val);
            }
        }
    }

    async function poateAbandona() { return !modificari.size || await confirmaParasire(); }
    const lunaBlocata = schita?.stare === 'INCHISA' || schita?.stare === 'BLOCATA';
    const [stareLuna, setStareLuna] = useState<datebaza.StareLuna | null>(null);
    useEffect(() => {
        let activ = true;
        if (!lunaBlocata) { setStareLuna(null); return; }
        CitesteStareLuna(an, luna).then(r => { if (activ && !r.eroare) setStareLuna(r.stare); }).catch(() => {});
        return () => { activ = false; };
    }, [an, luna, lunaBlocata, schita]);

    // Închiderea și redeschiderea cer un motiv scris de utilizator, care intră în jurnal (F12-T05).
    const [dialogLuna, setDialogLuna] = useState(false);
    const [dialogExcel, setDialogExcel] = useState(false);
    const [exclusiExcel, setExclusiExcel] = useState<string[]>([]);
    const [motivLuna, setMotivLuna] = useState('');
    const [eroareLuna, setEroareLuna] = useState('');

    function comutaStareLuna() {
        if (!schita || ocupat) return;
        setMotivLuna(lunaBlocata ? '' : t('pontaj.motiv_inchidere_implicit'));
        setEroareLuna('');
        setDialogLuna(true);
    }

    async function confirmaStareLuna() {
        if (!schita || ocupat) return;
        if (!motivLuna.trim()) { setEroareLuna(t('pontaj.motiv_obligatoriu')); return; }
        const esteInchisa = lunaBlocata;
        setOcupat(true); onOcupat(true); setEroare(''); setMesaj(''); setEroareLuna('');
        try {
            const resp = await SeteazaStareLuna(an, luna, esteInchisa ? 'DESCHISA' : 'INCHISA', motivLuna.trim());
            if (resp.eroare) {
                setEroareLuna(t(resp.eroare.cod, resp.eroare.param ?? {}));
            } else {
                setSchita(prev => prev ? new datebaza.SchitaLuna({...prev, stare: resp.stare.stare}) : null);
                setStareLuna(resp.stare);
                setDialogLuna(false);
                setMesaj(t(esteInchisa ? 'pontaj.luna_redeschisa' : 'pontaj.luna_inchisa_succes')+(esteInchisa?' '+t('continuitate.dupa_redeschidere'):''));
            }
        } catch {
            setEroareLuna(t('date.eroare'));
        } finally {
            setOcupat(false); onOcupat(false);
        }
    }

    async function deschideAbsentaSelectie() {
        if (ocupat || lunaBlocata || !randuri.length) return;
        const celule:datebaza.CelulaSchita[]=[];
        for(let r=inceputRand;r<=sfarsitRand;r++)for(let z=inceputZi;z<=sfarsitZi;z++) {
            if(!randuri[r]||!zile[z])continue;
            const id=randuri[r].id,data=zile[z];
            if (!inContract(randuri[r], data)) continue;
            if([0,6].includes(new Date(`${data}T12:00:00Z`).getUTCDay()) || calendar?.sarbatori.some(s=>s.data===data))continue;
            celule.push(new datebaza.CelulaSchita(originale.get(cheie(id,data))||{angajat_id:id,data,valoare:'',revizie:''}));
        }
        if(!celule.length){setEroare(t('absente.zi_nelucratoare'));return;}
        setOcupat(true);onOcupat(true);setEroare('');setEroareAbsenta('');
        try {
            const r=await CitesteAbsente(an);
            if(r.eroare){setEroare(t(r.eroare.cod,r.eroare.param||{}));return;}
            if(!r.absente){setEroare(t('date.eroare'));return;}
            const existente=new Map(r.absente.zile.map(z=>[cheie(z.angajat_id,z.data),z]));
            setConversieAbsenta({date:r.absente,celule,zile:celule.map(c=>new datebaza.ZiAbsenta(existente.get(cheie(c.angajat_id,c.data))||{angajat_id:c.angajat_id,data:c.data,cod:'',activ:true,revizie:'',stare_aprobare:'IN_ASTEPTARE'}))});
        } catch {setEroare(t('date.eroare'));}
        finally {setOcupat(false);onOcupat(false);}
    }

    async function salveazaAbsentaSelectie(zileAbsenta:datebaza.ZiAbsenta[]) {
        if(!conversieAbsenta||blocat.current)return;
        blocat.current=true;setOcupat(true);onOcupat(true);setEroareAbsenta('');
        try {
            const r=await InlocuiestePontajCuAbsente(an,luna,zileAbsenta,conversieAbsenta.celule.filter(c=>zileAbsenta.some(z=>z.angajat_id===c.angajat_id&&z.data===c.data)));
            if(r.eroare){setEroareAbsenta(t(r.eroare.cod,r.eroare.param||{}));return;}
            if(!r.schita){setEroareAbsenta(t('date.eroare'));return;}
            const inlocuite=new Set(zileAbsenta.map(c=>cheie(c.angajat_id,c.data)));
            for(const c of r.schita.celule){const k=cheie(c.angajat_id,c.data);const veche=originale.get(k);if(veche && veche.revizie!==c.revizie)inlocuite.add(k);}
            setModificari(vechi=>new Map([...vechi].filter(([k])=>!inlocuite.has(k))));
            setSchita(r.schita);setCalculat(r.schita.calcul);setIstoricInapoi([]);setIstoricInainte([]);setConversieAbsenta(null);
            setMesaj(t('pontaj.absenta_salvata'));notifica(t('pontaj.absenta_salvata'),'succes');
        }catch {setEroareAbsenta(t('date.eroare'));}
        finally {blocat.current=false;setOcupat(false);onOcupat(false);}
    }

    async function salveaza(celulaPlan?: datebaza.CelulaSchita) {
        if (lunaBlocata) { setEroare(t('pontaj.luna_inchisa')); return false; }
        if (blocat.current) return false;
        blocat.current = true; setOcupat(true); onOcupat(true); setEroare(''); setMesaj('');
        try {
            const r = await SalveazaSchita(an, luna, celulaPlan ? [celulaPlan] : [...modificari.values()]);
            if (r.eroare) { setEroare(t(r.eroare.cod, r.eroare.param ?? {})); notifica(t(r.eroare.cod, r.eroare.param ?? {}), 'eroare'); }
            else if (r.schita) { setSchita(r.schita); setCalculat(r.schita.calcul); setModificari(new Map()); setIstoricInapoi([]); setIstoricInainte([]); setMesaj(t(celulaPlan ? 'pontaj.plan_actualizat' : 'pontaj.salvat')); notifica(t(celulaPlan ? 'pontaj.plan_actualizat' : 'pontaj.salvat'), 'succes'); return true; }
            else setEroare(t('date.eroare'));
        } catch { setEroare(t('date.eroare')); }
        finally { blocat.current = false; setOcupat(false); onOcupat(false); }
        return false;
    }

    async function exportaExcel() {
        if (blocat.current || date.angajati.length === exclusiExcel.length) return;
        if (modificari.size > 0 && !await salveaza()) return;
        blocat.current = true;
        setOcupat(true); onOcupat(true); setEroare(''); setMesaj('');
        try {
            const resp = await ExportaPontajExcelCuExcluderi(an, luna, limbaRapoarte(), exclusiExcel);
            if (!resp.eroare) setDialogExcel(false);
            if (resp.eroare) {
                setEroare(t(resp.eroare.cod, resp.eroare.param ?? {}));
            } else if (resp.cale) {
                setMesaj(t('rapoarte.fisier_salvat', {cale: resp.cale}));
            } else if (!resp.anulat && resp.continut) {
                const byteCharacters = atob(resp.continut);
                const byteNumbers = new Array(byteCharacters.length);
                for (let i = 0; i < byteCharacters.length; i++) {
                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                }
                const byteArray = new Uint8Array(byteNumbers);
                const blob = new Blob([byteArray], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = resp.nume_fisier || `Pontix_Pontaj_${an}_${String(luna).padStart(2, '0')}.xlsx`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                setTimeout(()=>URL.revokeObjectURL(url),30000);
                setMesaj(t('pontaj.export_excel_succes'));
            }
        } catch {
            setEroare(t('date.eroare'));
        } finally {
            blocat.current = false;
            setOcupat(false);
            onOcupat(false);
        }
    }

    const randActiv = randuri[selectie.sfarsit.rand], dataActiva = zile[selectie.sfarsit.zi];
    const cheieActiva = randActiv && dataActiva ? cheie(randActiv.id, dataActiva) : '';
    const brutaActiva = randActiv && dataActiva ? valoareBruta(selectie.sfarsit.rand, selectie.sfarsit.zi).trim() : '';
    const absentaActiva = cheieActiva ? absente.get(cheieActiva) : undefined;
    const inlocuiriActive = cheieActiva ? inlocuiri.get(cheieActiva) : undefined;
    const calcActiva = cheieActiva ? oreCalculate.get(cheieActiva) : undefined;
    // Ultima modificare a celulei active, din jurnal (F08-T10); se recitește după salvare.
    const [ultimaModificare, setUltimaModificare] = useState<{cheie: string; intrare?: datebaza.IntrareJurnal} | null>(null);
    useEffect(() => {
        if (!randActiv || !dataActiva) return;
        let activ = true;
        const k = cheieActiva;
        const temporizator = window.setTimeout(() => {
            UltimaModificareCelula(randActiv.id, dataActiva).then(r => { if (activ && !r.eroare) setUltimaModificare({cheie: k, intrare: r.intrare}); }).catch(() => {});
        }, 200);
        return () => { activ = false; window.clearTimeout(temporizator); };
    }, [cheieActiva, schita]);
    const schimbActiv = brutaActiva && !brutaActiva.startsWith('@M') ? schimburi.find(s => s.cod.toUpperCase() === brutaActiva.toUpperCase()) : undefined;
    const textCodActiv = absentaActiva
        ? `${absentaActiva.cod} (${t(`absente.aprobare_${absentaActiva.stare_aprobare || 'IN_ASTEPTARE'}`)}${absentaActiva.nr_inregistrare ? ` · ${absentaActiva.nr_inregistrare}` : ''})`
        : brutaActiva.startsWith('@M')
            ? t('pontaj.inspectie_ore_manuale', {ore: oreText(Number(brutaActiva.slice(2)))})
            : schimbActiv
                ? `${schimbActiv.cod} (${schimbActiv.denumire[i18n.language] || schimbActiv.denumire.ro})`
                : brutaActiva
                    ? t('pontaj.inspectie_cod', {valoare: brutaActiva})
                    : t('pontaj.inspectie_gol');
    const dupaG24Activa = Boolean(randActiv && selectie.sfarsit.zi > 0 && valoareBruta(selectie.sfarsit.rand, selectie.sfarsit.zi - 1).trim().toUpperCase() === 'G24' && !absentaActiva && (brutaActiva !== '' || (calcActiva?.minute ?? 0) > 0));
    const peste24hActiva = (calcActiva?.minute ?? 0) > 1440;
    const avertismentActiv = [dupaG24Activa ? t('pontaj.avertisment_dupa_g24') : '', peste24hActiva ? t('pontaj.avertisment_peste_24h', {ore: oreText(calcActiva!.minute)}) : ''].filter(Boolean).join(' · ');

    stareCurenta.current = {angajatId:angajatVerificare,stareInitiala:stareLista,
        an, luna, sectie, departament, categorieProgram, cautare, filtruRanduri,
        selectie: schita && !restaurare.current && randuri[selectie.inceput.rand] && randActiv
            ? {inceput: {angajatId: randuri[selectie.inceput.rand].id, data: zile[selectie.inceput.zi]}, sfarsit: {angajatId: randActiv.id, data: dataActiva}}
            : stareCurenta.current?.selectie ?? null,
        derulareX: grila.current?.scrollLeft ?? stareCurenta.current?.derulareX ?? 0,
        derulareY: grila.current?.scrollTop ?? stareCurenta.current?.derulareY ?? 0,
    };
    function reseteazaFiltre(){setAngajatVerificare('');setSectie('');setDepartament('');setCategorieProgram('');setCautare('');setFiltruRanduri('');setStareLista('ACTIVE');setFiltruProfesional({...filtruProfesionalGol});}
    const valoriFiltre=[
        cautare.trim()&&`${t('ui.cautare')}: ${cautare.trim()}`,
        sectie&&`${t('ui.sectie')}: ${numeSectie(sectie)}`,
        departament&&`${t('ui.departament')}: ${date.departamente?.find(d=>d.id===departament)?.denumire[i18n.language]||date.departamente?.find(d=>d.id===departament)?.denumire.ro||departament}`,
        categorieProgram&&`${t('program.categorie')}: ${categorieProgram==='__fara__'?t('program.fara_categorie'):date.categorii_program?.find(c=>c.id===categorieProgram)?.denumire[i18n.language]||date.categorii_program?.find(c=>c.id===categorieProgram)?.denumire.ro||categorieProgram}`,
        filtruRanduri&&`${t('pontaj.filtru_randuri')}: ${t(filtruRanduri==='modificate'?'pontaj.doar_modificate':filtruRanduri==='avertismente'?'pontaj.doar_avertismente':'pontaj.doar_inlocuitori')}`,
        stareLista!=='ACTIVE'&&`${t('ui.filtru_stare_angajati')}: ${t('ui.filtru_stare_'+stareLista)}`,
        angajatVerificare&&t('continuitate.persoana_tinta',{nume:numeAngajatFaraPrefix(date.angajati.find(a=>a.id===angajatVerificare)),marca:date.angajati.find(a=>a.id===angajatVerificare)?.marca||''}),
        ...descrieFiltreProfesionale(date,filtruProfesional,i18n.language,t),
    ];
    const numarFiltre = [angajatVerificare,sectie, departament, categorieProgram, cautare.trim(), filtruRanduri, stareLista !== 'ACTIVE' ? stareLista : ''].filter(Boolean).length + Object.values(filtruProfesional).filter(Boolean).length;

    useSalvareParasire('pontaj',modificari.size,()=>salveaza(),()=>{setModificari(new Map());setIstoricInapoi([]);setIstoricInainte([]);});
    return <section className="pontaj-lunar">
        {exportSalarizare && <DialogExportSalarizare an={an} luna={luna} sectie={sectie} numeSectie={sectie ? numeSectie(sectie) : ''} inchide={() => setExportSalarizare(false)}/>}
        {dialogExcel && <Dialog titlu={t('pontaj.exporta_registrul')} ocupat={ocupat} inchide={() => setDialogExcel(false)}>
            <div className="corp-dialog">
                {eroare && <p className="mesaj eroare" role="alert">{eroare}</p>}
                <p>{t('pontaj.exporta_registrul_rezumat', {
                    luna: t(`rapoarte.luna_${String(luna).padStart(2, '0')}`),
                    an,
                    incluse: date.angajati.length - exclusiExcel.length,
                    total: date.angajati.length,
                })}</p>
                {modificari.size > 0 && <p role="status">{t('pontaj.exporta_registrul_nesalvat')}</p>}
                <fieldset disabled={ocupat}>
                    <ExcluderiPontaj angajati={date.angajati} exclusi={exclusiExcel} schimba={setExclusiExcel}/>
                </fieldset>
            </div>
            <footer className="subsol-dialog">
                <button type="button" className="buton secundar" disabled={ocupat} onClick={() => setDialogExcel(false)}>{t('ui.anuleaza')}</button>
                <button type="button" className="buton primar" disabled={ocupat || date.angajati.length === exclusiExcel.length} onClick={() => void exportaExcel()}>{t(modificari.size > 0 ? 'pontaj.salveaza_si_exporta' : 'pontaj.exporta_registrul')}</button>
            </footer>
        </Dialog>}
        <div className="unelte-calendar unelte-perioada"><form onSubmit={async e => { e.preventDefault(); const nou = Number(anText); if (!Number.isInteger(nou) || nou < 1 || nou > 9999) { setEroare(t('sarbatori.an_invalid')); return; } if (nou !== an) { if (await poateAbandona()) setAn(nou); else setAnText(String(an)); } }}>
            <label>{t('sarbatori.an')}<input aria-label={t('sarbatori.an')} type="number" min="1" max="9999" required disabled={ocupat} value={anText} onChange={e => setAnText(e.target.value)}/></label>
            <button className="buton secundar" disabled={ocupat}>{t('sarbatori.arata')}</button>
            <button type="button" className="buton secundar buton-luna-nav" aria-label={t('pontaj.luna_precedenta')} disabled={ocupat} onClick={() => schimbaLunaRelativ(-1)}>◀</button>
            <label>{t('pontaj.luna')}<select aria-label={t('pontaj.luna')} value={luna} disabled={ocupat} onChange={async e => { const l=Number(e.target.value);if (await poateAbandona()) setLuna(l); }}>
                {Array.from({length: 12}, (_, i) => <option key={i} value={i + 1}>{formatData(i18n.language, {month: 'long', timeZone: 'UTC'}).format(new Date(`2026-${String(i + 1).padStart(2, '0')}-01T12:00:00Z`))}</option>)}
            </select></label>
            <button type="button" className="buton secundar buton-luna-nav" aria-label={t('pontaj.luna_urmatoare')} disabled={ocupat} onClick={() => schimbaLunaRelativ(1)}>▶</button></form>
            <button className="buton primar" disabled={ocupat || incarcare || !modificari.size || lunaBlocata} title={lunaBlocata ? t('motiv.luna_inchisa') : !modificari.size ? t('motiv.fara_modificari') : undefined} onClick={() => void salveaza()}>{t(ocupat ? 'ui.salvare' : 'pontaj.salveaza')}</button>
            <button type="button" className={`buton ${lunaBlocata ? 'secundar' : 'buton-sigilare'}`} title={lunaBlocata ? t('pontaj.redeschide_luna') : t('pontaj.inchide_luna')} disabled={ocupat || incarcare} onClick={comutaStareLuna}>{lunaBlocata ? `🔓 ${t('pontaj.redeschide_luna')}` : `🔒 ${t('pontaj.inchide_luna')}`}</button></div>
        {lunaBlocata && (
            <div className="banner-luna-blocata" role="alert">
                <span className="simbol-lacat">🔒</span>
                <div>
                    <strong>{t('pontaj.stare_luna_inchisa_titlu')}</strong>
                    <p>{t('pontaj.stare_luna_inchisa_descriere')}</p>
                    <AmprentaLuna amprenta={stareLuna?.amprenta ?? ''} corespunde={stareLuna?.amprenta_corespunde ?? false}/>
                </div>
                <button type="button" className="buton secundar mic" disabled={ocupat} onClick={comutaStareLuna}>
                    🔓 {t('pontaj.redeschide_luna')}
                </button>
            </div>
        )}
        {dialogLuna && <Dialog titlu={t(lunaBlocata ? 'pontaj.redeschide_luna' : 'pontaj.inchide_luna')} ocupat={ocupat} inchide={() => setDialogLuna(false)}>
            <div className="corp-dialog">
                <p>{t(lunaBlocata ? 'pontaj.confirmare_redeschidere' : 'pontaj.confirmare_inchidere')}</p>
                <p className="text-discret">{t(lunaBlocata?'continuitate.dupa_redeschidere':'continuitate.inchidere_efect')}</p>
                <p data-domeniu="luna"><strong>{t('domeniu.luna_intreaga', {perioada: `${String(luna).padStart(2, '0')}.${an}`})}</strong></p>
                {lunaBlocata && stareLuna?.amprenta && <p className="text-discret">{t('pontaj.redeschidere_amprenta', {amprenta: stareLuna.amprenta})}</p>}
                {!lunaBlocata && (
                    <div className="sinteza-stare-luna">
                        <strong>{t('pontaj.sinteza_titlu')}</strong>
                        <ul>
                            <li>{t('domeniu.luna_vizibile', {numar: randuri.length})}</li>
                            {modificari.size > 0 && (
                                <li className="text-avertisment">
                                    ⚠️ {t('pontaj.atentie_modificari_nesalvate', {numar: modificari.size})}
                                </li>
                            )}
                        </ul>
                    </div>
                )}
                <label>{t('pontaj.motiv_luna')}
                    <textarea name="motiv_luna" rows={3} value={motivLuna} disabled={ocupat} onChange={e => setMotivLuna(e.target.value)} required/>
                </label>
                {eroareLuna && <div className="mesaj eroare" role="alert">{eroareLuna}</div>}
            </div>
            <footer className="subsol-dialog">
                <button className="buton secundar" disabled={ocupat} onClick={() => setDialogLuna(false)}>{t('ui.anuleaza')}</button>
                <button className="buton primar" disabled={ocupat || !motivLuna.trim()} onClick={() => void confirmaStareLuna()}>{t(lunaBlocata ? 'pontaj.redeschide_luna' : 'pontaj.inchide_luna')}</button>
            </footer>
        </Dialog>}
        {eroare && <div className="mesaj eroare" role="alert">{eroare}</div>}{mesaj && <div className="mesaj succes" role="status">{mesaj}</div>}
        {incarcare ? <p role="status">{t('ui.incarcare')}</p> : !schita ? <button className="buton secundar" onClick={() => setReincarcare(x => x + 1)}>{t('ui.reincearca')}</button> : <>
            <div className="unelte-grila" ref={unelte} onKeyDown={e => {
                if (e.key === 'Escape' && panou) { e.preventDefault(); e.stopPropagation(); focusPeButonPanou(butoanePanouri.current[panou]); setPanou(''); }
            }}>
                <input name="cautare_pontaj" className="cautare-grila" aria-label={t('ui.cautare')} placeholder={t('ui.cautare_indiciu')} value={cautare} disabled={ocupat} onChange={e => setCautare(e.target.value)}/>
                {['filtre', 'completare'].map(p => <button key={p} ref={element => { butoanePanouri.current[p] = element; }} type="button" className={`buton secundar ${panou === p ? 'panou-activ' : ''}`} disabled={ocupat} aria-expanded={panou === p} aria-controls={`pontaj-panou-${p}`} onClick={() => setPanou(panou === p ? '' : p)}>{t(`pontaj.panou_${p}`)}{p === 'filtre' && numarFiltre > 0 ? ` (${numarFiltre})` : ''}</button>)}
                <div className="comutator-vedere" role="group" aria-label={t('pontaj.vedere')}>
                    <button type="button" className={`buton-zoom ${!vedereTotaluri ? 'activ' : ''}`} aria-pressed={!vedereTotaluri} onClick={() => setVedereTotaluri(false)}>{t('pontaj.vedere_zile')}</button>
                    <button type="button" className={`buton-zoom ${vedereTotaluri ? 'activ' : ''}`} aria-pressed={vedereTotaluri} onClick={() => setVedereTotaluri(true)}>{t('pontaj.vedere_totaluri')}</button>
                </div>
                {/* R2 (analiza UX 0.92.59): actiunile mai rare stau in „Mai multe”, ca grila sa urce. */}
                <details className="meniu-mai-multe" onToggle={e=>{if(e.currentTarget.open)setPanou('');}} onKeyDown={e => { if (e.key === 'Escape' && e.currentTarget.open) { e.preventDefault(); e.stopPropagation(); e.currentTarget.open = false; e.currentTarget.querySelector('summary')?.focus(); } }}>
                    <summary className="buton secundar">{t('ui.mai_multe')}</summary>
                    <div className="lista-mai-multe" onClick={e => { const tinta = e.target as HTMLElement; if (tinta.closest('button') && !tinta.closest('.grup-zoom-grila')) (e.currentTarget.parentElement as HTMLDetailsElement).open = false; }}>
                        <div role="group" aria-label={t('filtre_comune.meniu_completare')}><strong className="titlu-grup-meniu">{t('filtre_comune.meniu_completare')}</strong>
                        <button type="button" className="buton secundar" title={!randuri.length ? t('motiv.fara_angajati') : !programCompletare ? t('motiv.alege_program') : t('program.completare_program_indiciu')} disabled={ocupat||!randuri.length||!programCompletare} onClick={precompleteazaLV}>{t('pontaj.precompleteaza_lv')}</button>
                        <button type="button" className="buton secundar" disabled={ocupat||!randuri.length} onClick={()=>void previzualizeazaCategorii(false)}>{t('program.precompleteaza')}</button>
                        </div>
                        <div role="group" aria-label={t('filtre_comune.meniu_verificare')}><strong className="titlu-grup-meniu">{t('filtre_comune.meniu_verificare')}</strong>
                        <button type="button" className="buton secundar" disabled={ocupat} onClick={() => onVerificaLuna(an,luna)}>{t('verifica_luna.buton')}</button>
                        <button type="button" className={`buton secundar buton-drawer-ai ${drawerAI ? 'panou-activ' : ''}`} title={t('pontaj.asistent_drawer_titlu')} onClick={() => setDrawerAI(v => !v)}>
                    🤖 {t('ui.asistent_ai')}
                        </button>
                        </div>
                        <div role="group" aria-label={t('filtre_comune.meniu_export')}><strong className="titlu-grup-meniu">{t('filtre_comune.meniu_export')}</strong>
                        <button type="button" className="buton secundar" disabled={ocupat||!date.angajati.length} onClick={() => {setEroare('');setExclusiExcel([]);setDialogExcel(true);}}>📊 {t('pontaj.exporta_registrul')}</button>
                        <button type="button" className="buton secundar" title={modificari.size ? t('export_salarizare.salvati_intai') : t('export_salarizare.titlu')} disabled={ocupat||!randuri.length||modificari.size>0} onClick={() => setExportSalarizare(true)}>{t('export_salarizare.titlu')}</button>
                        </div>
                        <div role="group" aria-label={t('filtre_comune.meniu_afisare')}><strong className="titlu-grup-meniu">{t('filtre_comune.meniu_afisare')}</strong>
                        <label className="afisare-celule-pontaj">{t('pontaj.afisare_celule')}<select name="afisare_celule_pontaj" value={afisareCod?'ore_cod':'ore'} onChange={e=>schimbaAfisareCod(e.target.value==='ore_cod')}><option value="ore">{t('pontaj.afisare_ore')}</option><option value="ore_cod">{t('pontaj.afisare_ore_cod')}</option></select><small>{t('pontaj.afisare_cod_indiciu')}</small></label>
                        <div className="grup-zoom-grila" role="group" aria-label={t('ui.densitate_grila')}>
                    <span className="eticheta-zoom">{t('ui.zoom')}</span>
                    <button type="button" className={`buton-zoom ${zoomGrila === 'compact' ? 'activ' : ''}`} title={t('ui.zoom_compact')} onClick={() => schimbaZoom('compact')}>{t('ux30.compact')}</button>
                    <button type="button" className={`buton-zoom ${zoomGrila === 'normal' ? 'activ' : ''}`} title={t('ui.zoom_normal')} onClick={() => schimbaZoom('normal')}>{t('ux30.normal')}</button>
                    <button type="button" className={`buton-zoom ${zoomGrila === 'extins' ? 'activ' : ''}`} title={t('ui.zoom_extins')} onClick={() => schimbaZoom('extins')}>{t('ux30.aerisit')}</button>
                        </div>
                        <button ref={element => { butoanePanouri.current['ajutor'] = element; }} type="button" className={`buton secundar ${panou === 'ajutor' ? 'panou-activ' : ''}`} disabled={ocupat} aria-expanded={panou === 'ajutor'} aria-controls="pontaj-panou-ajutor" onClick={() => setPanou(panou === 'ajutor' ? '' : 'ajutor')}>{t('pontaj.panou_ajutor')}</button>
                        </div>
                    </div>
                </details>
                <span className="stare-modificari" aria-live="polite">{t('pontaj.modificate', {numar: modificari.size})}</span>
                {angajatVerificare&&<p className="tinta-verificare" role="status">{t('continuitate.persoana_tinta',{nume:numeAngajatFaraPrefix(date.angajati.find(a=>a.id===angajatVerificare)),marca:date.angajati.find(a=>a.id===angajatVerificare)?.marca||''})} <button type="button" className="legatura" onClick={()=>setAngajatVerificare('')}>{t('continuitate.elimina_tinta')}</button></p>}
            <div id="pontaj-panou-filtre" className="panou-unelte" hidden={panou !== 'filtre'}>
                <FiltruStare nume="angajati_pontaj" eticheta="ui.filtru_stare_angajati" valoare={stareLista} schimba={s=>{setStareLista(s);setSelectie({inceput:{rand:0,zi:0},sfarsit:{rand:0,zi:0}});}} disabled={ocupat}/>
                <FiltreProfesionale numarRezultate={randuri.length} date={date} value={filtruProfesional} onChange={f=>{setFiltruProfesional(f);setSelectie({inceput:{rand:0,zi:0},sfarsit:{rand:0,zi:0}});}}/>
                <select aria-label={t('ui.sectie')} value={sectie} disabled={ocupat} onChange={e => { setSectie(e.target.value); setDepartament(''); }}><option value="">{t('ui.toate_sectiile')}</option>
                {date.sectii.map(s => <option key={s.id} value={s.id}>{denumireSectie(s, i18n.language)}</option>)}</select>
                <select aria-label={t('ui.departament')} value={departament} disabled={ocupat} onChange={e => setDepartament(e.target.value)}><option value="">{t('ui.toate_departamentele')}</option>
                    {(date.departamente ?? []).filter(d => !sectie || d.sectie_id === sectie).map(d => <option key={d.id} value={d.id}>{!sectie ? `${numeSectie(d.sectie_id)} / ` : ''}{denumireDepartament(d, i18n.language)}</option>)}</select>
                <select name="filtru_randuri" aria-label={t('pontaj.filtru_randuri')} value={filtruRanduri} disabled={ocupat} onChange={e => setFiltruRanduri(e.target.value)}>
                    <option value="">{t('pontaj.toti_angajatii')}</option>
                    <option value="avertismente">{t('pontaj.doar_avertismente')}</option>
                    <option value="modificate">{t('pontaj.doar_modificate')}</option>
                    <option value="inlocuitori">{t('pontaj.doar_inlocuitori')}</option>
                </select>
                <select name="filtru_categorie_program" aria-label={t('program.categorie')} value={categorieProgram} disabled={ocupat} onChange={e=>setCategorieProgram(e.target.value)}><option value="">{t('program.toate_categoriile')}</option><option value="__fara__">{t('program.fara_categorie')}</option>{(date.categorii_program??[]).map(c=><option key={c.id} value={c.id}>{c.denumire[i18n.language]||c.denumire.ro}</option>)}</select>
                <button type="button" className="legatura" disabled={ocupat || !numarFiltre} onClick={reseteazaFiltre}>{t('pontaj.reseteaza_filtre')}</button>
                </div>
                <div id="pontaj-panou-completare" className="panou-unelte" hidden={panou !== 'completare'}>
                <select aria-label={t('pontaj.program_completare')} value={programCompletare} disabled={ocupat} onChange={e=>setProgramCompletare(e.target.value)}><option value="">{t('pontaj.program_completare')}</option>{schimburi.filter(s=>s.activ).map(s=><option key={s.id} value={s.cod}>{s.denumire[i18n.language]||s.denumire.ro} {date.regimuri_program?.find(r=>r.id===(s.regim_id||s.regim))?.denumire[i18n.language]||date.regimuri_program?.find(r=>r.id===(s.regim_id||s.regim))?.denumire.ro||t(`schimburi.regim_${s.regim||'LUCRATOARE'}`)} · {s.ora_start<0?t('pontaj.fara_ora'): `${String(Math.floor(s.ora_start/60)).padStart(2,'0')}:${String(s.ora_start%60).padStart(2,'0')}`} · {t('pontaj.durata_ore',{ore:oreText(s.durata_minute)})}</option>)}</select>
                <button className="buton secundar" disabled={ocupat || !randuri.length || !programCompletare} onClick={()=>completeaza(programCompletare)}>{t('pontaj.aplica_program')}</button>
                <button type="button" className="buton secundar" disabled={ocupat || !randuri.length || !programCompletare} onClick={precompleteazaSelectieLV}>{t('pontaj.precompleteaza_rand_lv')}</button>
                <input name="ore_manuale" ref={manualInput} aria-label={t('pontaj.valoare_completare')} placeholder={t('pontaj.valoare_completare')} inputMode="decimal" maxLength={16} value={valoareCompletare} disabled={ocupat} onChange={e => setValoareCompletare(e.target.value)}/>
                <button className="buton secundar" disabled={ocupat || !randuri.length} onClick={() => {const v=manual(valoareCompletare);if(v===null)setEroare(t('pontaj.ore_invalide'));else completeaza(v);}}>{t('pontaj.completeaza_selectia')}</button>
                <button type="button" className="buton secundar" data-absenta-selectie disabled={ocupat||lunaBlocata||!randuri.length} onClick={()=>void deschideAbsentaSelectie()}>{t('pontaj.absenta_titlu')}</button>
                <div className="paleta-schimburi">
                    <span className="text-discret">{t('pontaj.paleta_rapida')}</span>
                    {schimburi.filter(s => s.activ).map(s => <button key={s.id} type="button" className="cip-schimb" disabled={ocupat || !randuri.length} onClick={() => completeaza(s.cod)}>{s.cod}</button>)}
                    <button type="button" className="cip-schimb cip-sterge" disabled={ocupat || !randuri.length} onClick={() => completeaza('')}>{t('pontaj.sterge_selectia')}</button>
                </div>
                <button type="button" className="buton secundar" disabled={ocupat || !istoricInapoi.length} onClick={anuleazaPas}>{t('pontaj.anuleaza_pas')}</button>
                <button type="button" className="buton secundar" disabled={ocupat || !istoricInainte.length} onClick={refaPas}>{t('pontaj.refa_pas')}</button>
                <button className="buton secundar" disabled={ocupat || calculare || !calculat || !randuri.length} onClick={async () => { try { await navigator.clipboard.writeText(textSelectat()); notifica(t('pontaj.selectie_copiata'), 'info'); } catch { setEroare(t('pontaj.clipboard')); } }}>{t('pontaj.copiaza')}</button>
                <button className="legatura" disabled={ocupat} onClick={async () => { if (await poateAbandona()) setReincarcare(x => x + 1); }}>{t('pontaj.reincarca')}</button>
                </div>
                <div id="pontaj-panou-ajutor" className="panou-unelte ajutor-pontaj" hidden={panou !== 'ajutor'}>
                    <p>{t('pontaj.schita_indiciu')}</p><p>{t('pontaj.tastatura')}</p><p>{t('pontaj.ore_norm_explicatie')}</p><p>{t('pontaj.necalculat')}</p>
                </div>
            </div>
            <RezumatFiltre valori={valoriFiltre} numar={randuri.length} reseteaza={reseteazaFiltre} disabled={ocupat}/>
            {motiveNecalculate.length > 0 && <details className="motive-necalculate">
                <summary>{t('pontaj.motive_titlu', {numar: String(motiveNecalculate.reduce((s, m) => s + m.numar, 0))})}</summary>
                <ul>{motiveNecalculate.map(m => <li key={m.motiv + '/' + m.cod}>{textMotiv(t, m.motiv, m.cod)} <span className="nota">{t('pontaj.motive_unde', {numar: String(m.numar), coloane: m.coloane.map(c => t(`pontaj.total_${c}`)).join(', ')})}</span></li>)}</ul>
            </details>}
            {randActiv && dataActiva && <div className="inspectie-celula" role="region" aria-label={t('pontaj.inspectie_titlu')}>
                <div className="detalii-celula-activa">
                    <SelectieRezumat persoane={randuri.slice(inceputRand,sfarsitRand+1)} deLa={zile[inceputZi]} panaLa={zile[sfarsitZi]} inline/>
                    <strong>{numeAngajatFaraPrefix(randActiv)}</strong>
                    <span>{dataAfisata(dataActiva, true)}{sarbatori.get(dataActiva) ? ` · ${sarbatori.get(dataActiva)}` : ''}</span>
                    <span className="eticheta-contract">{textCodActiv}</span>
                    {schimbActiv && programPlanificat(schimbActiv) && <button type="button" className="legatura"
                        title={t('pontaj.plan_actualizeaza_indiciu', {nume: `${numeAngajatFaraPrefix(randActiv)}`, data: dataActiva})}
                        disabled={ocupat || incarcare || calculare || lunaBlocata || modificari.size > 0 || !!absentaActiva || !originale.has(cheieActiva)}
                        onClick={() => void salveaza(originale.get(cheieActiva))}>{t('pontaj.plan_actualizeaza')}</button>}
                    {calcActiva?.calculabil && <span>{t('pontaj.inspectie_calculat', {ore: oreText(calcActiva.minute)})}</span>}
                    {totaluriCalculate.get(randActiv.id)?.['OL'] && (
                        <span className="insigna-total-inspectie" title={t('pontaj.total_titlu_OL')}>
                            {t('pontaj.total_OL')}: <strong>{valoareText(totaluriCalculate.get(randActiv.id)?.['OL'])} h</strong>
                        </span>
                    )}
                    {inlocuiriActive?.length ? <span className="insigna-inlocuitor">{t('pontaj.inlocuieste_pe', {persoane: inlocuiriActive.map(z => { const coleg = date.angajati.find(x => x.id === z.angajat_id); return `${coleg ? `${numeAngajatFaraPrefix(coleg)}` : z.angajat_id} (${z.cod})`; }).join(', ')})}</span> : null}
                    {avertismentActiv && <span className="avertisment-text">{avertismentActiv}</span>}
                    {ultimaModificare?.cheie === cheieActiva && ultimaModificare.intrare && <span className="ultima-modificare" title={t('pontaj.ultima_modificare_indiciu')}>
                        {t('pontaj.ultima_modificare', {cine: autorJurnal(t, ultimaModificare.intrare.cine), cand: formatData(i18n.language, {dateStyle: 'short', timeStyle: 'medium'}).format(new Date(ultimaModificare.intrare.cand))})}
                    </span>}
                    {onDeschideAbsente && <button type="button" className="legatura" disabled={ocupat} onClick={async () => { if (await poateAbandona()) onDeschideAbsente(an, randActiv.id); }}>{t('pontaj.deschide_absente')}</button>}
                </div>
            </div>}
            <div className="legenda-grila" aria-label={t('pontaj.legenda')}>
                {['weekend', 'sarbatoare', 'zi_libera', 'selectie', 'modificat', 'avertisment', 'inlocuire'].map(stare => <span key={stare}><i aria-hidden="true" className={`mostra-${stare}`}/>{t(`pontaj.legenda_${stare}`)}</span>)}
                {programeFolosite.length > 0 && <span className="legenda-culori-pontaj" aria-label={t('planificare.legenda_programe')}><strong>{t('planificare.legenda_programe')}:</strong>
                    {programeFolosite.map(s => <span key={s.id} title={s.denumire[i18n.language] || s.denumire.ro}><i aria-hidden="true" className="mostra-program" style={{background: s.culoare_afisata}}/>{s.cod}</span>)}
                </span>}
            </div>
            <div className={`panou-pontaj-layout ${drawerAI ? 'cu-drawer-ai' : ''}`}>
                <div className="zona-grila-principala">
                    <div className={`panou grila-container zoom-${zoomGrila}`} ref={grila} onScroll={e => {
                        if (stareCurenta.current) { stareCurenta.current.derulareX = e.currentTarget.scrollLeft; stareCurenta.current.derulareY = e.currentTarget.scrollTop; }
                    }} onPaste={lipeste} onCopy={e => { e.preventDefault(); e.clipboardData.setData('text/plain', textSelectat()); }}>
                        <table className={`grila-pontaj ${vedereTotaluri ? 'doar-totaluri' : ''} ${afisareCod?'cu-cod-program':''}`} aria-label={t('pontaj.grila', {an, luna})}><thead>
                            <tr><th className="fix-nume">{t('ui.angajat')}</th><th className="fix-marca">{t('ui.marca')}</th>
                            {zile.map((data, z) => { const d = new Date(`${data}T12:00:00Z`); return <th key={data} className={`col-zi ${sarbatori.has(data) ? 'zi-sarbatoare' : weekend[z] ? 'zi-weekend' : ''}`} title={sarbatori.get(data) || ''} scope="col"><strong>{z + 1}</strong><small>{formatData(i18n.language, {weekday: 'short', timeZone: 'UTC'}).format(d)}</small></th>; })}
                            {totaluri.map(c => <th key={c} className={c === 'OL' ? 'fix-total-t' : ''} title={t(`pontaj.total_titlu_${c}`)}><abbr title={t(`pontaj.total_titlu_${c}`)}>{t(`pontaj.total_${c}`)}</abbr></th>)}</tr>
                            {/* R9: randul de acoperire se ascunde cand nu are nicio persoana in luna. */}
                            {acoperireZile.some(az => az.lucratori > 0) && <tr className="rand-heatmap" aria-label={t('pontaj.acoperire')}>
                                <th className="fix-nume titlu-heat" scope="row"><strong>{t('pontaj.acoperire')}</strong></th>
                                <th className="fix-marca titlu-heat-marca"><small>{t('pontaj.persoane_afisate', {numar: randuri.length})}</small></th>
                                {acoperireZile.map(az => (
                                    <th key={`heat-${az.data}`} className={`col-zi celula-heat ${az.clasaStare} ${az.esteWeekend ? 'heat-weekend' : ''} ${az.esteSarbatoare ? 'heat-sarbatoare' : ''}`}
                                        title={t('pontaj.tooltip_heat', {data: az.data, lucratori: az.lucratori, ore: oreText(az.minuteTotal)})}>
                                        <div className="heat-bara">
                                            <span className="heat-cifra">{az.lucratori > 0 ? az.lucratori : '—'}</span>
                                        </div>
                                    </th>
                                ))}
                                {totaluri.map(c => <th key={`heat-tot-${c}`} className={`celula-heat-total ${c === 'OL' ? 'fix-total-t' : ''}`} />)}
                            </tr>}
                        </thead><tbody>
                            {randuri.map((a, r) => <RandPontaj key={a.id} functie={date.functii?.find(f=>f.id===a.functie_id)?.denumire[i18n.language]||a.functie} a={a} r={r} zile={zile} weekend={weekend} sarbatori={sarbatori}
                                selDe={r >= inceputRand && r <= sfarsitRand ? inceputZi : -1} selPana={r >= inceputRand && r <= sfarsitRand ? sfarsitZi : -1}
                                modificari={modificari} originale={originale} absente={absente} inlocuiri={inlocuiri} oreCalculate={oreCalculate}
                                valori={totaluriCalculate.get(a.id)} reguli={schita?.configuratie.reguli} angajati={date.angajati}
                                ocupat={ocupat} calculare={calculare} areCalcul={Boolean(calculat)} actiuni={actiuni} culoriProgram={culoriProgram} afisareCod={afisareCod}/>)}
                        </tbody></table>
                        {randuri.length === 0 && (
                            <div className="card-onboarding-gol" role="region" aria-label={t('ui.ghid_pornire')}>
                                <div className="simbol-gol">📋</div>
                                <h3>{t('pontaj.gol_titlu')}</h3>
                                <p>{t('pontaj.gol_descriere')}</p>
                                <div className="actiuni-onboarding-rapide">
                                    <button type="button" className="buton secundar" onClick={() => setReincarcare(x => x + 1)}>
                                        🔄 {t('ui.reincarca_datele')}
                                    </button>
                                    <button type="button" className="buton secundar" onClick={() => { setSectie(''); setDepartament(''); setCautare(''); setFiltruRanduri(''); setCategorieProgram(''); }}>
                                        {t('ui.reseteaza_filtrele')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                {drawerAI && (
                    <aside className="drawer-asistent-pontaj" aria-label={t('ui.asistent_ai')}>
                        <header className="antet-drawer-ai">
                            <div className="titlu-drawer">
                                <strong>🤖 {t('pontaj.asistent_local_titlu')}</strong>
                                <small>{t('pontaj.asistent_drawer_subtitlu')}</small>
                            </div>
                            <button type="button" className="buton-inchide-drawer" aria-label={t('ui.inchide')} onClick={() => setDrawerAI(false)}>✕</button>
                        </header>
                        <div className="continut-drawer-ai">
                            <AsistentAI
                                date={date}
                                onAjutor={onAjutor}
                                perioadaEcran={{an, luna}}
                                onDeschidePontaj={async (a, l, angajatId, data) => { if(angajatId&&data&&onCorectie){onCorectie(a,l,angajatId,data);return;} if (ocupat || ((a !== an || l !== luna) && !await poateAbandona())) return; setAn(a); setAnText(String(a)); setLuna(l); }}
                                onDeschideConcediu={onDeschideAbsente ? async c => { if (!ocupat && await poateAbandona()) onDeschideAbsente(Number(c.deLa.slice(0, 4)), c.angajatId); } : undefined}
                            />
                        </div>
                    </aside>
                )}
            </div>
            <p className="indiciu-grila">{t('pontaj.dimensiuni', {randuri: randuri.length, zile: numarZile})} · {t('pontaj.inactivi_indiciu')}</p>
        </>}
        {conversieAbsenta&&<FormularAbsente celuleConversie={conversieAbsenta.celule} dinPontaj zi={null} lot={conversieAbsenta.zile} date={date} absente={conversieAbsenta.date} angajatImplicit="" ocupat={ocupat} eroare={eroareAbsenta} inchide={()=>setConversieAbsenta(null)} salveaza={salveazaAbsentaSelectie}/>}
        {plan&&<Dialog titlu={t('program.previzualizare')} ocupat={ocupat} inchide={()=>setPlan(null)}><div className="corp-dialog plan-precompletare">
            <p>{t('program.plan_indiciu')}</p>
            <label className="bifa"><input type="checkbox" checked={numaiSelectiaPlan} disabled={ocupat} onChange={e=>void previzualizeazaCategorii(e.target.checked)}/>{t('program.numai_selectia')}</label>
            <p><strong>{t('program.propuneri',{numar:plan.celule.length})}</strong></p>
            <ul>{Object.entries(plan.omise).sort(([a],[b])=>a.localeCompare(b)).map(([motiv,numar])=><li key={motiv}>{t(`program.omise_${motiv}`,{numar})}</li>)}</ul>
            {plan.celule.length>0&&<div className="tabel-derulant"><table><thead><tr><th>{t('ui.angajat')}</th><th>{t('program.data')}</th><th>{t('program.program')}</th></tr></thead><tbody>{plan.celule.slice(0,100).map(c=><tr key={`${c.angajat_id}/${c.data}`}><td>{numeAngajatFaraPrefix(date.angajati.find(a=>a.id===c.angajat_id))}</td><td>{c.data}</td><td>{schimburi.find(s=>s.cod===c.valoare)?.denumire[i18n.language]||c.valoare}</td></tr>)}</tbody></table>{plan.celule.length>100&&<p>{t('program.primele_propuneri')}</p>}</div>}
        </div><footer className="subsol-dialog"><button className="buton secundar" disabled={ocupat} onClick={()=>setPlan(null)}>{t('ui.anuleaza')}</button><button className="buton primar" disabled={ocupat||!plan.celule.length} onClick={aplicaPlan}>{t('program.aplica_plan')}</button></footer></Dialog>}
        {meniuCtx && (
            <div ref={meniuElement} className="meniu-contextual-grila" style={{top: meniuCtx.y, left: meniuCtx.x}} role="group" aria-label={t('pontaj.meniu_contextual')} onPointerDown={e => e.stopPropagation()}>
                <div className="antet-meniu-ctx">
                    <strong>{numeAngajatFaraPrefix(randuri[meniuCtx.rand])}</strong>
                    <small>{zile[meniuCtx.zi] ? `${zile[meniuCtx.zi]} (ziua ${meniuCtx.zi + 1})` : ''}</small>
                </div>
                <div className="separator-meniu-ctx" />
                <div className="sectiune-titlu-ctx">{t('pontaj.schimburi_frecvente')}</div>
                <div className="grup-cipuri-ctx">
                    {schimburi.filter(s => s.activ).slice(0, 6).map(s => (
                        <button key={s.id} type="button" className="cip-schimb-ctx" disabled={ocupat || lunaBlocata} onClick={() => { completeaza(s.cod); setMeniuCtx(null); }}>
                            {s.cod}
                        </button>
                    ))}
                    <button type="button" className="cip-schimb-ctx cip-sterge-ctx" disabled={ocupat || lunaBlocata} onClick={() => { completeaza(''); setMeniuCtx(null); }}>
                        {t('pontaj.sterge_celule')}
                    </button>
                </div>
                <div className="separator-meniu-ctx" />
                <button type="button" className="element-meniu-ctx" onClick={() => { void copiazaSelectia(); setMeniuCtx(null); }}>
                    <span>📋</span> {t('pontaj.copiaza_scurtatura')}
                </button>
                <button type="button" className="element-meniu-ctx" disabled={ocupat || lunaBlocata} onClick={() => { void lipesteDinClipboard(); setMeniuCtx(null); }}>
                    <span>📥</span> {t('pontaj.lipeste_scurtatura')}
                </button>
                {onDeschideAbsente && randuri[meniuCtx.rand] && (
                    <>
                        <div className="separator-meniu-ctx" />
                        <button type="button" className="element-meniu-ctx" onClick={async () => {
                            const ang = randuri[meniuCtx.rand];
                            setMeniuCtx(null);
                            if (await poateAbandona()) onDeschideAbsente(an, ang.id);
                        }}>
                            <span>🗓️</span> {t('pontaj.deschide_absente')}
                        </button>
                    </>
                )}
            </div>
        )}
    </section>;
}
