import {useTranslation} from 'react-i18next';
import {datebaza} from '../wailsjs/go/models';
export type FiltruProfesional={grup_id:string;functie_id:string;pozitie:string;contract_id:string;garda:string};
export const filtruProfesionalGol:FiltruProfesional={grup_id:'',functie_id:'',pozitie:'',contract_id:'',garda:''};
export function corespundeProfesional(a:datebaza.Angajat,f:FiltruProfesional){return (!f.grup_id||a.grup_id===f.grup_id)&&(!f.functie_id||a.functie_id===f.functie_id)&&(!f.contract_id||(a.contract_id||a.tip_contract)===f.contract_id)&&(!f.pozitie||Boolean(a.conducere)===(f.pozitie==='CONDUCERE'))&&(!f.garda||Boolean(a.garda||a.angajat_principal_id)===(f.garda==='DA'));}
export function FiltreProfesionale({date,value,onChange,disabled=false,numarRezultate,scop='afisare'}:{date:datebaza.Date;value:FiltruProfesional;onChange:(f:FiltruProfesional)=>void;disabled?:boolean;numarRezultate?:number;scop?:'afisare'|'regula'}){
 const {t,i18n}=useTranslation();const nume=(e:{denumire:Record<string,string>})=>e.denumire[i18n.language]||e.denumire.ro||e.denumire.en;
 const dimensiune=(k:string)=>t(({grup_id:'structura.grup',functie_id:'ui.functie',contract_id:'ui.contract',pozitie:'structura.pozitie',garda:'structura.garda'} as Record<string,string>)[k]);const active=Object.entries(value).filter(([,v])=>v);const label=(k:string,v:string)=>k==='grup_id'?nume(date.grupuri_profesionale?.find(e=>e.id===v)??{denumire:{ro:v}}):k==='functie_id'?nume(date.functii?.find(e=>e.id===v)??{denumire:{ro:v}}):k==='contract_id'?nume(date.tipuri_contract?.find(e=>e.id===v)??{denumire:{ro:v}}):t(k==='garda'?(v==='DA'?'structura.garda':'ui.garda_fara_principal'):(v==='CONDUCERE'?'structura.conducere':'structura.executie'));
 return <div className="filtre-profesionale-groupe" data-criterii-regula={scop==='regula'?'true':undefined}>{scop==='regula'&&<><h3>{t('criterii.regula_titlu')}</h3><p>{t('criterii.regula_indiciu')}</p><p role="status">{t(active.length?'criterii.regula_restransa':'criterii.regula_toate', {numar:date.angajati.filter(a=>corespundeProfesional(a,value)).length,total:date.angajati.length})}</p></>}<div className="filtre-active" aria-live="polite">{active.map(([k,v])=><button type="button" key={k} disabled={disabled} aria-label={t(scop==='regula'?'criterii.elimina':'ux30.elimina_filtru',{filtru:dimensiune(k),valoare:label(k,v)})} onClick={e=>{const grup=e.currentTarget.closest('.filtre-profesionale-groupe');onChange({...value,[k]:''});requestAnimationFrame(()=>grup?.querySelector<HTMLElement>('summary')?.focus());}}>{dimensiune(k)}: {label(k,v)} x</button>)}</div>{numarRezultate===0&&active.length>0&&<p role="status">{t('ux30.fara_rezultate')}</p>}<details className="detalii-filtre" open={scop==='regula'||active.length>0?true:undefined}><summary>{t(scop==='regula'?'criterii.restrictii':'ui28.filtre_avansate',{numar:active.length})}</summary><fieldset className="filtre-profesionale" disabled={disabled}>{(['grup_id','functie_id','contract_id'] as const).map((k,i)=><label key={k}>{t(['structura.grup','ui.functie','ui.contract'][i])}<select name={'filtru_'+k} value={value[k]} onChange={e=>onChange({...value,[k]:e.target.value})}><option value="">{t('structura.toate')}</option>{(i===0?date.grupuri_profesionale:i===1?date.functii:date.tipuri_contract)?.map(e=><option key={e.id} value={e.id}>{nume(e)}</option>)}</select></label>)}<label>{t('structura.pozitie')}<select name="filtru_pozitie" value={value.pozitie} onChange={e=>onChange({...value,pozitie:e.target.value})}><option value="">{t('structura.toate')}</option><option value="CONDUCERE">{t('structura.conducere')}</option><option value="EXECUTIE">{t('structura.executie')}</option></select></label><label>{t('structura.garda')}<select name="filtru_garda" value={value.garda} onChange={e=>onChange({...value,garda:e.target.value})}><option value="">{t('structura.toate')}</option><option value="DA">{t('structura.garda')}</option><option value="NU">{t('ui.garda_fara_principal')}</option></select></label><button type="button" className="legatura" onClick={()=>onChange({...filtruProfesionalGol})}>{t(scop==='regula'?'criterii.goleste':'structura.reseteaza')}</button></fieldset></details></div>;
}

export const filtreRaportGoale = {
    grupuri_id: [] as string[],
    functii_id: [] as string[],
    contracte_id: [] as string[],
    pozitii: [] as string[],
    garzi: [] as string[],
};
type FiltruRaport = typeof filtreRaportGoale;

export function corespundeProfesionalRaport(a: datebaza.Angajat, filtre: FiltruRaport) {
    const potriveste = (valori: string[], valoare: string) => valori.length === 0 || valori.includes(valoare);
    return potriveste(filtre.grupuri_id, a.grup_id) &&
        potriveste(filtre.functii_id, a.functie_id) &&
        potriveste(filtre.contracte_id, a.contract_id || a.tip_contract) &&
        potriveste(filtre.pozitii, a.conducere ? 'CONDUCERE' : 'EXECUTIE') &&
        potriveste(filtre.garzi, a.garda || a.angajat_principal_id ? 'DA' : 'NU');
}

export function FiltreProfesionaleRaport({date, value, onChange}: {
    date: datebaza.Date;
    value: FiltruRaport;
    onChange: (f: FiltruRaport) => void;
}) {
    const {t, i18n} = useTranslation();
    const optiuni = (elemente: {id: string; denumire: Record<string, string>}[] = []) =>
        elemente.map(e => ({id: e.id, nume: e.denumire[i18n.language] || e.denumire.ro || e.denumire.en || e.id}));
    const grupuri = [
        {cheie: 'grupuri_id', titlu: 'structura.grup', optiuni: optiuni(date.grupuri_profesionale)},
        {cheie: 'functii_id', titlu: 'ui.functie', optiuni: optiuni(date.functii)},
        {cheie: 'contracte_id', titlu: 'ui.contract', optiuni: optiuni(date.tipuri_contract)},
        {cheie: 'pozitii', titlu: 'structura.pozitie', optiuni: [
            {id: 'CONDUCERE', nume: t('structura.conducere')},
            {id: 'EXECUTIE', nume: t('structura.executie')},
        ]},
        {cheie: 'garzi', titlu: 'structura.garda', optiuni: [
            {id: 'DA', nume: t('structura.garda')},
            {id: 'NU', nume: t('ui.garda_fara_principal')},
        ]},
    ] as const;
    const numar = Object.values(value).filter(valori => valori.length > 0).length;

    return <details className="detalii-filtre">
        <summary>{t('ui28.filtre_avansate', {numar})}</summary>
        <div className="filtre-raport-multiple">
            {grupuri.map(({cheie, titlu, optiuni}) => <fieldset key={cheie}>
                <legend>{t(titlu)}</legend>
                <div className="optiuni-filtru-raport">
                    {optiuni.length === 0 && <span>{t('structura.toate')}</span>}
                    {optiuni.map(({id, nume}) => {
                        const selectat = value[cheie].includes(id);
                        return <label className="bifa" key={id}>
                            <input type="checkbox" name={cheie} value={id} checked={selectat}
                                onChange={e => onChange({...value, [cheie]: e.target.checked
                                    ? [...value[cheie], id]
                                    : value[cheie].filter(v => v !== id)})}/>
                            {nume}
                        </label>;
                    })}
                </div>
            </fieldset>)}
        </div>
        <button type="button" className="legatura" disabled={numar === 0}
            onClick={() => onChange(filtreRaportGoale)}>{t('structura.reseteaza')}</button>
    </details>;
}
