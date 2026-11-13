import {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {VerificaLuna} from '../wailsjs/go/main/App';
import {datebaza} from '../wailsjs/go/models';
import {Dialog} from './Formulare';
import {numeAngajat} from './numeAngajat';

export type TintaCorectie = {ecran:'pontaj'|'absente'|'sarbatori'|'schimburi'|'reguli_pontaj';angajatId?:string;codProgram?:string;aprobare?:string};

// F12-T06: „Verifica luna” — constatarile lunii, cele mai grave primele; nu schimba nimic.
export function DialogVerificaLuna({an, luna, nesalvate, angajati=[],corecteaza,inchide,incheie}: {an:number;luna:number;nesalvate:number;angajati?:datebaza.Angajat[];corecteaza?:(tinta:TintaCorectie)=>void;inchide:()=>void;incheie?:()=>void}) {
    const {t} = useTranslation();
    const [verificare, setVerificare] = useState<datebaza.VerificareLuna | null>(null);
    const [eroare, setEroare] = useState('');
    const [revizie,setRevizie]=useState(0);

    useEffect(() => {
        let activ=true;setVerificare(null);setEroare('');
        VerificaLuna(an, luna).then(r => {
            if(!activ)return;
            if (r.eroare) setEroare(t(r.eroare.cod, r.eroare.param ?? {}));
            else setVerificare(r.verificare ?? null);
        }).catch(() => {if(activ)setEroare(t('date.eroare'));});
        return()=>{activ=false;};
    }, [an, luna, t,revizie]);

    const tinta=(p:datebaza.ProblemaLuna):TintaCorectie=>p.cod==='fara_sarbatori'?{ecran:'sarbatori'}:p.cod==='pauza_nestabilita'?{ecran:'schimburi'}:p.cod==='absente_in_asteptare'?{ecran:'absente',aprobare:'IN_ASTEPTARE'}:p.cod==='necalculat'&&p.param?.motiv==='regula_nedefinita'?{ecran:'reguli_pontaj'}:{ecran:'pontaj'};

    const titlu = (p: datebaza.ProblemaLuna) => p.cod === 'necalculat'
        ? t(`pontaj.motiv_${p.param?.motiv}`, {cod: p.param?.cod ?? ''})
        : t(`verifica_luna.${p.cod}`, {numar: String(p.numar), ...(p.param ?? {})});
    const probleme = verificare?.probleme ?? [];
    return <Dialog titlu={t('verifica_luna.titlu', {luna: `${String(luna).padStart(2, '0')}.${an}`})} ocupat={false} inchide={inchide}>
        <div className="corp-dialog verifica-luna">
            {nesalvate > 0 && <p className="mesaj eroare" role="alert">{t('continuitate.verificare_nesalvata')}</p>}
            {eroare && <p className="mesaj eroare" role="alert">{eroare}</p>}
            {!verificare && !eroare && <p role="status">{t('ui.incarcare')}</p>}
            {verificare && (probleme.length === 0
                ? <p className="mesaj succes" role="status">{t('verifica_luna.nimic')}</p>
                : <ul className="lista-verificare-luna">{probleme.map((p, i) => <li key={i} data-problema={p.cod} className={`gravitate-${p.gravitate.toLowerCase()}`}>
                    <strong>{t(`verifica_luna.gravitate_${p.gravitate}`)}</strong> {titlu(p)}
                    {p.cod === 'necalculat' && <span> {t('verifica_luna.persoane', {numar: String(p.numar)})}</span>}
                    {p.exemple?.length > 0 && <small className="text-discret"> {p.exemple.join(', ')}{p.numar > p.exemple.length && p.cod !== 'absente_in_asteptare' ? ' …' : ''}</small>}
                    {corecteaza&&<div className="actiuni-corectie">
                        <button type="button" className="legatura" data-corectie-ecran={tinta(p).ecran} onClick={()=>corecteaza(tinta(p))}>{t('continuitate.verifica_in',{ecran:t('ui.'+tinta(p).ecran)})}</button>
                        {p.cod==='pauza_nestabilita'&&p.exemple?.map(cod=><button type="button" className="legatura" key={cod} data-corectie-program={cod} onClick={()=>corecteaza({ecran:'schimburi',codProgram:cod})}>{t('continuitate.verifica_program',{cod})}</button>)}
                        {['necalculat','fara_inregistrari','absente_in_asteptare'].includes(p.cod)&&p.exemple?.map(marca=>{const a=angajati.find(a=>a.marca===marca);return a?<button type="button" className="legatura" key={marca} data-corectie-angajat={a.id} onClick={()=>corecteaza({ecran:p.cod==='absente_in_asteptare'?'absente':'pontaj',angajatId:a.id,...(p.cod==='absente_in_asteptare'?{aprobare:'IN_ASTEPTARE'}:{})})}>{t('continuitate.verifica_persoana',{nume:numeAngajat(a),marca:a.marca})}</button>:null;})}
                    </div>}
                </li>)}</ul>)}
            <p className="text-discret">{t('verifica_luna.indiciu')}</p>
            <p className="text-discret">{t('continuitate.verificare_precizie')}</p>
        </div>
        <footer className="subsol-dialog"><button type="button" className="buton secundar" onClick={()=>setRevizie(v=>v+1)}>{t('continuitate.reverifica')}</button>{incheie&&<button type="button" className="buton secundar" onClick={incheie}>{t('continuitate.incheie_verificarea')}</button>}<button type="button" className="buton primar" onClick={inchide}>{t('ui.inchide')}</button></footer>
    </Dialog>;
}
