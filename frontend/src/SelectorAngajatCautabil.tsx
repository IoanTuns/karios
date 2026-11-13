import {useId, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import type {datebaza} from '../wailsjs/go/models';
import {normalizat} from './FiltreAfisare';
import {numeAngajat} from './numeAngajat';

// Cautarea restrange optiunile; alegerea persoanei ramane explicita.
export function SelectorAngajatCautabil({angajati,valoare,schimba,cautare,schimbaCautare,nume,disabled=false}:{angajati:datebaza.Angajat[];valoare:string;schimba:(id:string)=>void;cautare:string;schimbaCautare:(text:string)=>void;nume:string;disabled?:boolean}){
    const {t}=useTranslation();const id=useId(),input=useRef<HTMLInputElement>(null);
    const termeni=normalizat(cautare.trim()).split(/\s+/).filter(Boolean);
    const gasiti=angajati.filter(a=>{const text=normalizat(`${numeAngajat(a)} ${a.marca}`);return termeni.every(q=>text.includes(q));});
    const selectat=angajati.find(a=>a.id===valoare),selectatAscuns=selectat&&!gasiti.some(a=>a.id===valoare);
    const optiune=(a:datebaza.Angajat)=><option key={a.id} value={a.id}>{numeAngajat(a)} · {a.marca}</option>;
    return <div className="selector-angajat-cautabil" role="group" aria-label={t('ui.angajat')}>
        <label htmlFor={id}>{t('ui.angajat')}</label>
        <div className="cautare-selector-angajat"><input ref={input} type="search" name={'cautare_'+nume} value={cautare} disabled={disabled} aria-label={t('selector_angajat.cauta')} placeholder={t('selector_angajat.indiciu')} title={t('selector_angajat.cauta')} onChange={e=>schimbaCautare(e.target.value)} onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();schimbaCautare('');}}}/><button type="button" className="legatura" disabled={disabled||!cautare} aria-label={t('selector_angajat.goleste')} onClick={()=>{schimbaCautare('');input.current?.focus();}}>{t('selector_angajat.goleste')}</button></div>
        <select id={id} name={nume} aria-label={t('ui.angajat')} disabled={disabled} value={valoare} onChange={e=>schimba(e.target.value)}>
            <option value="">{t('absente.toti_angajatii')}</option>
            {selectatAscuns&&<optgroup label={t('selector_angajat.selectat')}>{optiune(selectat)}</optgroup>}
            {gasiti.map(optiune)}
        </select>
        {termeni.length>0&&<small role="status">{t(gasiti.length?'selector_angajat.rezultate':'selector_angajat.nimic',{numar:gasiti.length})}{selectatAscuns?' '+t('selector_angajat.pastrat'):''}</small>}
    </div>;
}
