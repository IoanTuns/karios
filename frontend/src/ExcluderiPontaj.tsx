import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import type {datebaza} from '../wailsjs/go/models';
import {numeAngajat} from './numeAngajat';

export function ExcluderiPontaj({angajati, exclusi, schimba}: {
    angajati: datebaza.Angajat[];
    exclusi: string[];
    schimba: (ids: string[]) => void;
}) {
    const {t} = useTranslation();
    const [cautare, setCautare] = useState('');
    const filtru = cautare.trim().toLocaleLowerCase();
    const vizibili = angajati.filter(a => `${numeAngajat(a)} ${a.marca}`.toLocaleLowerCase().includes(filtru));
    return <details>
        <summary>{t('pontaj.export_excluderi', {numar: exclusi.length})}</summary>
        <p>{t('pontaj.export_excluderi_indiciu')}</p>
        <label>{t('ai.cauta_persoana')}<input type="search" value={cautare} onChange={e => setCautare(e.target.value)}/></label>
        <div className="lista-excluderi-pontaj" tabIndex={0} role="region" aria-label={t('pontaj.export_excluderi', {numar: exclusi.length})}>
            {vizibili.map(a => <label key={a.id} className="bifa"><input type="checkbox" checked={exclusi.includes(a.id)} onChange={e => schimba(e.target.checked ? [...exclusi, a.id] : exclusi.filter(id => id !== a.id))}/>
                {numeAngajat(a)} ({a.marca}){!a.activ && ` · ${t('ui.inactiv')}`}
            </label>)}
            {!vizibili.length && <p role="status">{t('pontaj.export_excluderi_fara_rezultate')}</p>}
        </div>
    </details>;
}
