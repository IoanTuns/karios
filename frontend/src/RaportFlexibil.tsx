import {UnelteStil,stilCSS} from './PrezentareRaport';
import {useEffect,useMemo,useState,useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {PrevizualizeazaModelRaport,ColoaneModelRaport,CitesteAbsente} from '../wailsjs/go/main/App';
import {rapoarte,datebaza,main} from '../wailsjs/go/models';
import type {DateSimple} from './Rapoarte';
import {SpatiuPdfme} from './EditorPdfme';
import {notifica} from './Toast';
import {numeAngajat} from './numeAngajat';
import {actualizeazaTabel,completeazaRaport,sablonDinColoane,stareTabel} from './raportPdfme';
import {limbaRapoarte} from './limba';
import {RezumatIntervalRaport} from './RezumatIntervalRaport';
import {confirmaActiune} from './Parasire';
export const esteFlexibil=(s:string)=>['SQL_LIBER','LISTA_GARZI','CALCULATE_LUNAR'].includes(s);
export function flexibilInitial():DateSimple<rapoarte.RaportFlexibil>{return {inaltime_rand:18,ascunse:[],sql:'',mod_aspect:'PDFME',markdown:'',elemente:[],calculate:[],concedii_tipuri:[],concedii_categorii:[],weekend:true,sarbatori:true};}
export function EditorFlexibil({model,schimba,validat,invalideaza,angajati=[],cerereTitlu=0}:{model:DateSimple<rapoarte.Definitie>;schimba:(f:DateSimple<rapoarte.RaportFlexibil>)=>void;validat:()=>void;invalideaza:()=>void;angajati?:datebaza.Angajat[];cerereTitlu?:number}){
 const {t,i18n}=useTranslation();const cerere=useRef(0);const f=model.continut.flexibil||flexibilInitial();const [param,setParam]=useState({an:new Date().getFullYear(),luna:new Date().getMonth()+1,angajat_id:''});
 // F09-T28: fisa individuala cere un angajat si la previzualizarea din editor; implicit primul activ.
 const activi=angajati.filter(a=>a.activ);
 const cereAngajat=/fisa_individuala/i.test(f.sql||'');
 useEffect(()=>{if(cereAngajat&&!param.angajat_id&&activi.length)setParam(p=>({...p,angajat_id:activi[0].id}));},[cereAngajat,activi.length]);const [r,setR]=useState<main.RaspunsRaport|null>(null);const [url,setURL]=useState('');const [eroare,setEroare]=useState('');const [ocupat,setOcupat]=useState(false);const [abs,setAbs]=useState<datebaza.AbsenteAn|null>(null);const [schema,setSchema]=useState<rapoarte.TabelRaport[]>([]);const [ales,setAles]=useState(0);const [coloane,setColoane]=useState<rapoarte.Coloana[]>([]);const [spatiu,setSpatiu]=useState<false | 'pagina' | 'titlu'>(false);
 const semnaturaColoane = JSON.stringify([model.continut.sursa, f.sql, f.ascunse, f.coloana_fundal, f.calculate, f.numeroteaza_randuri]);
 const [semnaturaVerificata, setSemnaturaVerificata] = useState(semnaturaColoane);
 const coloaneDeVerificat = !!f.sablon && f.mod_aspect === 'PDFME' && semnaturaVerificata !== semnaturaColoane;
 useEffect(() => { if (cerereTitlu) setSpatiu('titlu'); }, [cerereTitlu]);
 const limbaDocument = limbaRapoarte();
 const lunaExemplu = new Date(Date.UTC(2000, param.luna - 1, 1));
 const exempluLuna = new Intl.DateTimeFormat(limbaDocument, {month:'long', timeZone:'UTC'}).format(lunaExemplu);
 useEffect(()=>{let activ=true;CitesteAbsente(param.an).then(r=>{if(activ&&!r.eroare)setAbs(r.absente||null);}).catch(()=>{});return()=>{activ=false;};},[param.an]);
 // Dupa crearea automata a sablonului, verificarea porneste din nou cu modelul actualizat.
 const reverifica=useRef(false);
 useEffect(()=>{cerere.current++;setR(null);setEroare('');invalideaza();if(reverifica.current){reverifica.current=false;setTimeout(()=>void previzualizeaza(),0);}return()=>{cerere.current++;};},[JSON.stringify(model),param.an,param.luna,param.angajat_id]);
 useEffect(()=>{if(!r?.pdf){setURL('');return;}const u=URL.createObjectURL(new Blob([Uint8Array.from(atob(r.pdf),c=>c.charCodeAt(0))],{type:'application/pdf'}));setURL(u);return()=>URL.revokeObjectURL(u);},[r]);
 const seteaza=<K extends keyof typeof f>(k:K,v:typeof f[K])=>schimba({...f,[k]:v});
 const cerereCurenta=()=>new rapoarte.Cerere({...param,limba:limbaRapoarte()});
 async function previzualizeaza(doarSchema = false) {
  if (ocupat) return;
  const id = ++cerere.current;
  invalideaza();
  setOcupat(true);
  setEroare('');
  try {
   const definitie = new rapoarte.Definitie(JSON.parse(JSON.stringify(model)));
   if (doarSchema) {
    definitie.denumire = {ro: t('rapoarte.flex_schema')};
    definitie.continut.flexibil = new rapoarte.RaportFlexibil({...flexibilInitial(), mod_aspect: 'TABEL', sablon: '', sql: 'SELECT angajat_id, angajat, marca FROM angajati LIMIT 1'});
    const raspuns = await ColoaneModelRaport(definitie, cerereCurenta());
    if (id !== cerere.current) return;
    if (raspuns.eroare) setEroare(t(raspuns.eroare.cod, raspuns.eroare.param || {}));
    else setSchema(raspuns.document?.schema || []);
    return;
   }
   if (f.mod_aspect === 'PDFME') {
    if (!f.sablon) {
     const nou = await sablonNou();
     if (!nou || id !== cerere.current) return;
     reverifica.current = true;
     schimba(nou);
     return;
    }
    let coloaneCurente = coloane;
    if (coloaneDeVerificat) {
     const obtinute = await coloaneDinSQL(f, id);
     if (!obtinute || id !== cerere.current) return;
     coloaneCurente = obtinute;
     setColoane(obtinute);
     setSemnaturaVerificata(semnaturaColoane);
    }
    if (coloaneCurente.length) {
     const tabel = stareTabel(f.sablon, coloaneCurente);
     if (tabel.exista && !tabel.potrivit) return;
    }
   }
   const raspuns = await completeazaRaport(await PrevizualizeazaModelRaport(definitie, cerereCurenta()));
   if (id !== cerere.current) return;
   if (raspuns.eroare) {
    setEroare(t(raspuns.eroare.cod, raspuns.eroare.param || {}));
    if (raspuns.eroare.cod === 'rapoarte.pdfme_coloane') {
     const col = await coloaneDinSQL(f, id);
     if (col && id === cerere.current) {
      setColoane(col);
      setSemnaturaVerificata(semnaturaColoane);
     }
    }
    return;
   }
   setSchema(raspuns.document?.schema || []);
   setR(raspuns);
   if (raspuns.document?.coloane) setColoane(raspuns.document.coloane);
   validat();
  } catch {
   if (id === cerere.current) setEroare(t('rapoarte.eroare'));
  } finally {
   setOcupat(false);
  }
 }
 // coloaneDinSQL ruleaza SQL-ul o data, in modul tabel, ca sa afle coloanele vizibile.
 async function coloaneDinSQL(fx:typeof f, id=cerere.current):Promise<rapoarte.Coloana[]|null>{const d=new rapoarte.Definitie(JSON.parse(JSON.stringify(model)));d.continut.flexibil=new rapoarte.RaportFlexibil({...fx,mod_aspect:'TABEL',sablon:''});const z=await ColoaneModelRaport(d,cerereCurenta());if(id!==cerere.current)return null;if(z.eroare){setEroare(t(z.eroare.cod,z.eroare.param||{}));return null;}const col=z.document?.coloane||[];if(!col.length){setEroare(t('rapoarte.pdfme_fara_coloane'));return null;}return col;}
 const numeElemente=()=>Object.fromEntries(['antet_stanga','antet_centru','antet_dreapta','titlu','subsol_stanga','subsol_centru','pagina'].map(k=>[k,t('rapoarte.pdfme_el_'+k)]));
 // sablonDinSQL face sablonul de pornire din coloanele SQL; la alegerea modului vizual ruleaza singur (UIR-03).
 // Identificatorul intern angajat_id se ascunde implicit (UIR-04).
 async function sablonNou():Promise<typeof f|null>{let ascunse=f.ascunse||[];let col=await coloaneDinSQL(f);if(!col)return null;if(col.length>1&&col.some(c=>c.cod==='angajat_id')){ascunse=[...ascunse,'angajat_id'];col=col.filter(c=>c.cod!=='angajat_id');}const sablon=await sablonDinColoane(col,model.pagina,t('rapoarte.pdfme_pagina'),numeElemente());setColoane(col);return {...f,ascunse,mod_aspect:'PDFME',sablon};}
 async function sablonDinSQL(laAlegere=false){if(ocupat)return;if(!laAlegere&&f.sablon&&!(await confirmaActiune(t('rapoarte.pdfme_din_coloane_confirma'))))return;setOcupat(true);setEroare('');try{const nou=await sablonNou();if(nou)schimba(nou);}catch{setEroare(t('rapoarte.eroare'));}finally{setOcupat(false);}}
 async function actualizeazaTabelSQL(){if(ocupat||!f.sablon)return;setOcupat(true);setEroare('');try{const col=await coloaneDinSQL(f);if(!col)return;setColoane(col);setSemnaturaVerificata(semnaturaColoane);const nou=actualizeazaTabel(f.sablon,col);if(nou!==f.sablon){reverifica.current=true;seteaza('sablon',nou);}notifica(t('rapoarte.pdfme_tabel_actualizat'));}catch{setEroare(t('rapoarte.eroare'));}finally{setOcupat(false);}}
 const stare=useMemo(()=>{if(!f.sablon||!coloane.length||coloaneDeVerificat)return null;try{return stareTabel(f.sablon,coloane,true);}catch{return null;}},[f.sablon,coloane,coloaneDeVerificat]);
 const nepotrivit=!!stare&&stare.exista&&!stare.potrivit;
 const coloaneSchimbate=!!stare?.exista&&(stare.adaugate.length>0||stare.eliminate.length>0||nepotrivit);
 const mesajColoane = stare && t(nepotrivit?'rapoarte.pdfme_tabel_nepotrivit':'rapoarte.pdfme_tabel_dinamic', {adaugate:stare.adaugate.join(', ')||'\u2014', eliminate:stare.eliminate.join(', ')||'\u2014'});
 const check=(k:'concedii_tipuri'|'concedii_categorii',cod:string,v:boolean)=>seteaza(k,v?[...f[k],cod]:f[k].filter(x=>x!==cod));
 const element=f.elemente[ales];
 const latimeBaza=model.pagina.format==='A3'?297:210,inaltimeBaza=model.pagina.format==='A3'?420:297;const latime=(model.pagina.orientare==='PEISAJ'?inaltimeBaza:latimeBaza)-2*model.pagina.margine_mm,inaltime=(model.pagina.orientare==='PEISAJ'?latimeBaza:inaltimeBaza)-2*model.pagina.margine_mm;
 return <div className="editor-flexibil">
 <fieldset className="campuri"><legend>{t('rapoarte.afisare_tabel')}</legend>
  <label>{t('rapoarte.afisarea_zerourilor')}<select name="zerouri_goale" value={f.zerouri_goale ? 'goale' : 'zero'} onChange={e=>seteaza('zerouri_goale', e.target.value === 'goale')}>
   <option value="zero">{t('rapoarte.afiseaza_zero')}</option><option value="goale">{t('rapoarte.zero_celula_goala')}</option>
  </select></label>
  <label className="bifa"><input name="numeroteaza_randuri" type="checkbox" checked={!!f.numeroteaza_randuri} onChange={e=>seteaza('numeroteaza_randuri',e.target.checked)}/>{t('rapoarte.numeroteaza_randuri')}</label>
  {f.numeroteaza_randuri && <label>{t('rapoarte.coloana_personal_sql')}<input name="coloana_personal_sql" value={f.coloana_personal_sql || ''} maxLength={64} onChange={e=>seteaza('coloana_personal_sql',e.target.value.trim())}/></label>}
  {f.zerouri_goale && <label className="latime-completa">{t('rapoarte.coloane_zero_sql')}<input name="coloane_zero_sql" defaultValue={(f.coloane_zero_sql||[]).join(', ')} onBlur={e=>{const coduri=e.target.value.split(',').map(c=>c.trim()).filter(Boolean);if(coduri.join(',')!==(f.coloane_zero_sql||[]).join(','))seteaza('coloane_zero_sql',coduri);}}/></label>}
 </fieldset>
 <p>{t('rapoarte.flex_indiciu')}</p><label>{t('rapoarte.flex_sql')}<textarea name="raport_sql" rows={6} maxLength={32768} value={f.sql} onChange={e=>seteaza('sql',e.target.value)} placeholder={model.continut.sursa==='LISTA_GARZI'?'SELECT * FROM garzi ORDER BY angajat, data':'SELECT * FROM lunar ORDER BY angajat'}/></label>
 <label>{t('rapoarte.flex_ascunse')}<input name="coloane_ascunse" value={(f.ascunse||[]).join(', ')} onChange={e=>seteaza('ascunse',e.target.value.split(',').map(x=>x.trim()).filter(Boolean))}/></label><p className="text-discret">{t('rapoarte.flex_parametri')}</p>
 <div className="campuri"><label>{t('sarbatori.an')}<input name="flex_an" type="number" min={1} max={9999} value={param.an} onChange={e=>setParam(p=>({...p,an:Number(e.target.value)}))}/></label><label>{t('pontaj.luna')}<input name="flex_luna" type="number" min={1} max={12} value={param.luna} onChange={e=>setParam(p=>({...p,luna:Number(e.target.value)}))}/></label>{cereAngajat&&<label>{t('ui.angajat')}<select name="flex_angajat" value={param.angajat_id} onChange={e=>setParam(p=>({...p,angajat_id:e.target.value}))}>{activi.map(a=><option key={a.id} value={a.id}>{numeAngajat(a)} · {a.marca}</option>)}</select></label>}</div>
 <button type="button" className="buton secundar" disabled={ocupat} onClick={()=>void previzualizeaza(true)}>{t('rapoarte.flex_schema')}</button>
 {!!schema.length&&<details className="schema-flexibila" open><summary>{t('rapoarte.flex_schema')}</summary>{schema.map(s=><p key={s.cod}><strong>{s.cod}</strong>: {s.campuri.map(c=><code key={c}>{c} </code>)}</p>)}</details>}
 <details><summary>{t('rapoarte.flex_concedii')}</summary><p>{t('rapoarte.flex_concedii_indiciu')}</p>{abs?.categorii?.map(c=><label className="bifa" key={c.cod}><input type="checkbox" checked={f.concedii_categorii.includes(c.cod)} onChange={e=>check('concedii_categorii',c.cod,e.target.checked)}/>{c.denumire[i18n.language]||c.denumire.ro||c.cod}</label>)}{abs?.tipuri.map(c=><label className="bifa" key={c.cod}><input type="checkbox" checked={f.concedii_tipuri.includes(c.cod)} onChange={e=>check('concedii_tipuri',c.cod,e.target.checked)}/>{c.cod} - {c.denumire[i18n.language]||c.denumire.ro}</label>)}</details>
 <div className="campuri"><label className="bifa"><input name="flex_weekend" type="checkbox" checked={f.weekend} onChange={e=>seteaza('weekend',e.target.checked)}/>{t('ui.weekend')}</label><label className="bifa"><input name="flex_sarbatori" type="checkbox" checked={f.sarbatori} onChange={e=>seteaza('sarbatori',e.target.checked)}/>{t('rapoarte.flex_sarbatori')}</label></div>
 <fieldset className="campuri"><legend>{t('rapoarte.zile_speciale')}</legend><label className="bifa"><input name="bold_weekend" type="checkbox" checked={!!f.bold_weekend} onChange={e=>schimba({...f,bold_weekend:e.target.checked,coloana_data:f.coloana_data||'data_calendar'})}/>{t('rapoarte.bold_weekend')}</label><label className="bifa"><input name="bold_sarbatori" type="checkbox" checked={!!f.bold_sarbatori} onChange={e=>schimba({...f,bold_sarbatori:e.target.checked,coloana_data:f.coloana_data||'data_calendar'})}/>{t('rapoarte.bold_sarbatori')}</label><label>{t('rapoarte.camp_data_evidentiere')}<input name="coloana_data" value={f.coloana_data||''} onChange={e=>seteaza('coloana_data',e.target.value)}/></label><p>{t('rapoarte.coloana_data_indiciu')}</p>
  <label className="bifa">
    <input name="extinde_zile_libere_inceput" type="checkbox"
      checked={f.extinde_zile_libere_inceput ?? !!f.extinde_zile_libere}
      onChange={e=>seteaza('extinde_zile_libere_inceput',e.target.checked)}/>
    {t('rapoarte.extinde_zile_libere_inceput')}
  </label>
  <label className="bifa">
    <input name="extinde_zile_libere_final" type="checkbox"
      checked={f.extinde_zile_libere_final ?? !!f.extinde_zile_libere}
      onChange={e=>seteaza('extinde_zile_libere_final',e.target.checked)}/>
    {t('rapoarte.extinde_zile_libere_final')}
  </label>
  <p className="latime-completa">{t('rapoarte.extinde_zile_libere_indiciu')}</p>
 </fieldset>
 <fieldset className="campuri"><legend>{t('rapoarte.fundal_titlu')}</legend><label>{t('rapoarte.coloana_fundal')}<input name="coloana_fundal" value={f.coloana_fundal||''} placeholder="culoare" onChange={e=>seteaza('coloana_fundal',e.target.value.trim())}/></label><label>{t('rapoarte.fundal_coloane')}<input name="fundal_coloane" value={(f.fundal_coloane||[]).join(', ')} onChange={e=>seteaza('fundal_coloane',e.target.value.split(',').map(x=>x.trim()).filter(Boolean))}/></label><p className="text-discret">{t('rapoarte.fundal_indiciu')}</p></fieldset>
 <h3>{t('rapoarte.flex_calculate')}</h3><p>{t('rapoarte.flex_formule')}</p>
 {f.calculate.map((c,i)=><fieldset className="campuri" key={i}><label>{t('schimburi.cod')}<input name={'calcul_cod_'+i} required pattern="[A-Za-z_][A-Za-z0-9_]*" value={c.cod} onChange={e=>seteaza('calculate',f.calculate.map((v,j)=>i===j?{...v,cod:e.target.value}:v))}/></label><label>{t('sarbatori.denumire_ro')}<input value={c.denumire.ro||''} onChange={e=>seteaza('calculate',f.calculate.map((v,j)=>i===j?{...v,denumire:{...v.denumire,ro:e.target.value}}:v))}/></label><label>{t('sarbatori.denumire_en')}<input value={c.denumire.en||''} onChange={e=>seteaza('calculate',f.calculate.map((v,j)=>i===j?{...v,denumire:{...v.denumire,en:e.target.value}}:v))}/></label>
 <label>{t('rapoarte.flex_mod')}<select value={c.mod} onChange={e=>seteaza('calculate',f.calculate.map((v,j)=>i===j?{...v,mod:e.target.value}:v))}><option value="FORMULA">{t('rapoarte.flex_formula')}</option><option value="SQL">SQL</option></select></label><label>{t('rapoarte.flex_unitate')}<select value={c.unitate} onChange={e=>seteaza('calculate',f.calculate.map((v,j)=>i===j?{...v,unitate:e.target.value}:v))}>{['ORE','ZILE','NUMAR'].map(u=><option key={u} value={u}>{t('rapoarte.flex_'+u)}</option>)}</select></label><label>{t('rapoarte.flex_zecimale')}<input type="number" min={0} max={6} value={c.zecimale} onChange={e=>seteaza('calculate',f.calculate.map((v,j)=>i===j?{...v,zecimale:Number(e.target.value)}:v))}/></label>
 <label className="latime-completa">{t('rapoarte.flex_expresie')}<textarea name={'calcul_expresie_'+i} rows={3} value={c.expresie} onChange={e=>seteaza('calculate',f.calculate.map((v,j)=>i===j?{...v,expresie:e.target.value}:v))}/></label><label className="bifa"><input type="checkbox" checked={c.activ} onChange={e=>seteaza('calculate',f.calculate.map((v,j)=>i===j?{...v,activ:e.target.checked}:v))}/>{t('ui.activ')}</label><label className="bifa"><input type="checkbox" checked={c.lipsa_zero} onChange={e=>seteaza('calculate',f.calculate.map((v,j)=>i===j?{...v,lipsa_zero:e.target.checked}:v))}/>{t('rapoarte.flex_lipsa_zero')}</label>
 <button type="button" className="buton secundar" disabled={i===0} onClick={()=>{const a=[...f.calculate];[a[i-1],a[i]]=[a[i],a[i-1]];seteaza('calculate',a);}}>{'\u2191'}</button><button type="button" className="buton secundar" onClick={()=>seteaza('calculate',f.calculate.filter((_,j)=>i!==j))}>{t('ui.sterge')}</button></fieldset>)}
 <button type="button" className="buton secundar" onClick={()=>seteaza('calculate',[...f.calculate,{cod:'custom_'+(f.calculate.length+1),denumire:{ro:'',en:''},unitate:'ORE',mod:'FORMULA',expresie:'total_ore_lucrate - total_ore_lucratoare',zecimale:2,lipsa_zero:false,activ:true}])}>{t('rapoarte.flex_adauga_calcul')}</button>
 <label>{t('rapoarte.flex_aspect')}<select name="flex_aspect" value={f.mod_aspect} onChange={async e=>{const mod=e.target.value;if(mod==='PDFME'&&!f.sablon){void sablonDinSQL(true);return;}if(f.mod_aspect==='PDFME'&&mod!=='PDFME'&&f.sablon&&!(await confirmaActiune(t('rapoarte.pdfme_renunta_sablon'))))return;schimba({...f,mod_aspect:mod,sablon:mod==='PDFME'?f.sablon:''});}}>{['PDFME',...(f.mod_aspect!=='PDFME'?[f.mod_aspect]:[])].map(x=><option key={x} value={x}>{t('rapoarte.flex_'+x)}</option>)}</select></label>
 {f.mod_aspect==='PDFME'&&<div className="rezumat-pdfme"><p>{t('rapoarte.pdfme_indiciu')}</p>
  <div className="actiuni-rezumat-pdfme"><button type="button" className="buton primar" disabled={ocupat||!f.sablon} onClick={()=>setSpatiu('pagina')}>{t('rapoarte.pdfme_deschide')}</button><button type="button" className="buton secundar" disabled={ocupat} onClick={()=>void sablonDinSQL()}>{t('rapoarte.pdfme_din_coloane')}</button></div>
 </div>}
 {spatiu&&f.mod_aspect==='PDFME'&&!!f.sablon&&<SpatiuPdfme sablon={f.sablon} schimba={s=>seteaza('sablon',s)} coloaneSQL={coloane.map(c=>c.cod)} stare={stare} ocupat={ocupat} eroare={eroare} url={url} pagini={r?.pagini||0} verifica={()=>previzualizeaza()} actualizeazaTabel={actualizeazaTabelSQL} inchide={()=>setSpatiu(false)} deschideTitlu={spatiu==='titlu'} exempluLuna={exempluLuna} exempluLunaAn={`${exempluLuna} ${param.an}`}/>}
 {f.mod_aspect==='MARKDOWN'&&<label>{t('rapoarte.flex_MARKDOWN')}<textarea name="raport_markdown" rows={10} value={f.markdown} onChange={e=>seteaza('markdown',e.target.value)}/></label>}
 {f.mod_aspect==='LIBER'&&<><label>{t('rapoarte.flex_pas_rand')}<input name="inaltime_rand" type="number" min={5} max={400} value={f.inaltime_rand||18} onChange={e=>seteaza('inaltime_rand',Number(e.target.value))}/></label><p>{t('rapoarte.flex_pozitii')}</p><button type="button" className="buton secundar" onClick={()=>{seteaza('elemente',[...f.elemente,{repeta_rand:false,id:crypto.randomUUID(),text:'{{titlu}}',x:5,y:5,latime:80,inaltime:15,font:12}]);setAles(f.elemente.length);}}>{t('rapoarte.flex_adauga_element')}</button><div className="campuri"><label>{t('rapoarte.flex_element')}<select value={ales} onChange={e=>setAles(Number(e.target.value))}>{f.elemente.map((e,i)=><option key={e.id} value={i}>{i+1}: {e.text}</option>)}</select></label>{element&&<><label className="bifa"><input name="element_repeta" type="checkbox" checked={element.repeta_rand||false} onChange={e=>seteaza('elemente',f.elemente.map((v,i)=>i===ales?{...v,repeta_rand:e.target.checked}:v))}/>{t('rapoarte.flex_repeta_rand')}</label><UnelteStil font={false} value={element.stil} schimba={stil=>seteaza('elemente',f.elemente.map((v,i)=>i===ales?{...v,stil}:v))}/><label>{t('rapoarte.flex_text')}<textarea name="element_text" value={element.text} onChange={e=>seteaza('elemente',f.elemente.map((v,i)=>i===ales?{...v,text:e.target.value}:v))}/></label>{(['x','y','latime','inaltime','font'] as const).map(k=><label key={k}>{t('rapoarte.flex_'+k)}<input type="number" min={0} step="0.5" value={element[k]} onChange={e=>seteaza('elemente',f.elemente.map((v,i)=>i===ales?{...v,[k]:Number(e.target.value)}:v))}/></label>)}<button type="button" className="buton secundar" onClick={()=>{seteaza('elemente',f.elemente.filter((_,i)=>i!==ales));setAles(0);}}>{t('ui.sterge')}</button></>}</div>
 <svg className="panza-raport" viewBox={`0 0 ${latime} ${inaltime}`} style={{aspectRatio:`${latime}/${inaltime}`}} role="img" aria-label={t('rapoarte.flex_aspect')}>{f.elemente.map((e,i)=><g key={e.id} tabIndex={0} role="button" aria-label={e.text} onClick={()=>setAles(i)} onPointerDown={ev=>{setAles(i);ev.currentTarget.setPointerCapture(ev.pointerId);}} onPointerMove={ev=>{if(!ev.currentTarget.hasPointerCapture(ev.pointerId))return;const svg=ev.currentTarget.ownerSVGElement!;const rect=svg.getBoundingClientRect();const x=Math.max(0,(ev.clientX-rect.left)*svg.viewBox.baseVal.width/rect.width),y=Math.max(0,(ev.clientY-rect.top)*svg.viewBox.baseVal.height/rect.height);seteaza('elemente',f.elemente.map((v,j)=>i===j?{...v,x:Math.round(x),y:Math.round(y)}:v));}} onPointerUp={ev=>{if(ev.currentTarget.hasPointerCapture(ev.pointerId))ev.currentTarget.releasePointerCapture(ev.pointerId);}}><rect x={e.x} y={e.y} width={e.latime} height={e.inaltime} fill={i===ales?'#d6eae2':'#f3f5f3'} stroke="#367865"/><text x={e.x+1} y={e.y+4} fontSize="3.5">{e.text}</text></g>)}</svg></>}
 {coloaneDeVerificat&&<p role="status" className="text-discret">{t('rapoarte.pdfme_verifica_coloane')}</p>}
 {coloaneSchimbate&&<div className="mesaj avertisment" role="status">
  <p>{mesajColoane}</p>
  {stare?.exista&&<button type="button" className="buton secundar" disabled={ocupat} onClick={()=>void actualizeazaTabelSQL()}>{t('rapoarte.pdfme_actualizeaza_tabel')}</button>}
 </div>}
 <button type="button" className="buton primar" disabled={ocupat} onClick={()=>void previzualizeaza()}>{t('rapoarte.flex_verifica')}</button>{ocupat&&<p role="status">{t('ui.incarcare')}</p>}{eroare&&<p role="alert" className="mesaj eroare">{eroare}</p>}
 {r?.document&&<RezumatIntervalRaport rezultat={r} an={param.an} luna={param.luna} calendar={!ocupat}/>}
 {url&&<iframe title={t('rapoarte.previzualizare')} className="cadru-raport" src={url}/>} {!!r?.document&&<div className="tabel-derulant"><table className="flex-date"><thead><tr>{r.document.coloane.map(c=><th key={c.cod}>{c.titlu}</th>)}</tr></thead><tbody>{r.document.randuri.slice(0,10).map((x,i)=><tr key={i} style={{fontWeight:x.aldin?'bold':undefined}}>{x.valori.map((v,j)=><td key={j} style={stilCSS(r.document?.stiluri?.[`celula:${i}:${r.document.coloane[j].cod}`])}>{v}</td>)}</tr>)}</tbody></table></div>}
 </div>;
}
