import {useTranslation} from 'react-i18next';
import type {TFunction} from 'i18next';
import type {datebaza} from '../wailsjs/go/models';
import type {FiltruProfesional} from './FiltreProfesionale';

export const normalizat = (text:string) => text.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLocaleLowerCase();

export function descrieFiltreProfesionale(date:datebaza.Date,filtru:FiltruProfesional,limba:string,t:TFunction):string[]{
    return Object.entries(filtru).filter(([,v])=>v).map(([k,v])=>{
        const eticheta=t(({grup_id:'structura.grup',functie_id:'ui.functie',contract_id:'ui.contract',pozitie:'structura.pozitie',garda:'structura.garda'} as Record<string,string>)[k]);
        const element=(k==='grup_id'?date.grupuri_profesionale:k==='functie_id'?date.functii:date.tipuri_contract)?.find(e=>e.id===v);
        const valoare=k==='pozitie'?t(v==='CONDUCERE'?'structura.conducere':'structura.executie'):k==='garda'?t(v==='DA'?'structura.garda':'ui.garda_fara_principal'):element?.denumire[limba]||element?.denumire.ro||v;
        return `${eticheta}: ${valoare}`;
    });
}

export function RezumatFiltre({valori,numar,reseteaza,disabled=false,indiciu='filtre_comune.pastreaza_perioada',etichetaRezultat='filtre_comune.rezumat'}:{valori:(string|false)[];numar:number;reseteaza:()=>void;disabled?:boolean;indiciu?:string;etichetaRezultat?:string}){
    const {t}=useTranslation();const active=valori.filter(Boolean);
    if(!active.length)return null;
    return <div className="rezumat-filtre-afisare" data-rezumat-filtre>
        <p role="status">{t(etichetaRezultat,{numar})} {active.join(' · ')}</p>
        <button type="button" className="legatura" disabled={disabled} title={t(indiciu)} onClick={e=>{
            const ecran=e.currentTarget.closest('section');
            reseteaza();
            requestAnimationFrame(()=>Array.from(ecran?.querySelectorAll<HTMLElement>('input, select, button, summary')??[]).find(c=>c.getClientRects().length&&!c.matches(':disabled'))?.focus());
        }}>{t('filtre_comune.reseteaza')}</button>
        {numar===0&&<span>{t('ux30.fara_rezultate')}</span>}
    </div>;
}
