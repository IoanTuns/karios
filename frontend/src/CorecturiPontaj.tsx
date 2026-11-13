import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import type {datebaza} from '../wailsjs/go/models';
import {numeAngajat} from './numeAngajat';

export type TintaPontaj={angajatId:string;data:string};
export type DeschideCorectiePontaj=(an:number,luna:number,angajatId?:string,data?:string)=>void;

export function CorecturiPontaj({tinte,angajati,deschide,disabled=false}:{tinte:TintaPontaj[];angajati:datebaza.Angajat[];deschide?:DeschideCorectiePontaj;disabled?:boolean}){
    const {t}=useTranslation();const [pagina,setPagina]=useState(0);
    const valide=[...new Map(tinte.filter(p=>/^\d{4}-\d{2}-\d{2}$/.test(p.data)&&Number.isFinite(Date.parse(p.data+'T12:00:00Z'))&&new Date(p.data+'T12:00:00Z').toISOString().slice(0,10)===p.data&&angajati.some(a=>a.id===p.angajatId)).map(p=>[p.angajatId+'/'+p.data,p])).values()];
    const paginaCurenta=Math.min(pagina,Math.max(0,Math.ceil(valide.length/25)-1));
    if(!deschide||!valide.length)return null;
    return <section className="corecturi-pontaj" data-corecturi-pontaj>
        <p role="status">{t('corecturi.dupa_anulare',{numar:valide.length})}</p>
        <div className="actiuni-corectie">{valide.slice(paginaCurenta*25,(paginaCurenta+1)*25).map(p=><button key={p.angajatId+'/'+p.data} type="button" className="legatura" disabled={disabled} data-corectie-zi={p.data} data-corectie-persoana={p.angajatId} onClick={()=>deschide(Number(p.data.slice(0,4)),Number(p.data.slice(5,7)),p.angajatId,p.data)}>{t('corecturi.deschide',{nume:numeAngajat(angajati.find(a=>a.id===p.angajatId)),data:p.data})}</button>)}</div>
        {valide.length>25&&<div className="actiuni-corectie"><button type="button" disabled={disabled||paginaCurenta===0} onClick={()=>setPagina(paginaCurenta-1)}>{t('ai.plan_anterior')}</button><span>{paginaCurenta+1}/{Math.ceil(valide.length/25)}</span><button type="button" disabled={disabled||(paginaCurenta+1)*25>=valide.length} onClick={()=>setPagina(paginaCurenta+1)}>{t('ai.plan_urmator')}</button></div>}
    </section>;
}
