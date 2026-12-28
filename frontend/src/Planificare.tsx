import {inContract, ziContract} from './intervalContract';
import {CorecturiPontaj,type TintaPontaj,type DeschideCorectiePontaj} from './CorecturiPontaj';
import {normalizat} from './FiltreAfisare';
import {FormularAbsente} from './Absente';
import {useSalvareParasire,confirmaParasire,confirmaActiune} from './Parasire';
import {SelectieRezumat} from './SelectieRezumat';
import {semnaleazaModificari} from './modificariNesalvate';
import {programPlanificat,motivProgramExclus} from './eligibilitateProgram';
import {FiltruStare,corespundeStare,type StareLista} from './FiltruStare';
import {numeAngajat, numeAngajatFaraPrefix} from './numeAngajat';
import {FiltreProfesionale,filtruProfesionalGol,corespundeProfesional} from './FiltreProfesionale';
import {useEffect, useMemo, useRef, useState, type KeyboardEvent} from 'react';
import {useTranslation} from 'react-i18next';
import {
    CitesteAbsente, SalveazaAbsente,
    CitesteAcoperirePlanificare,
    CitesteCalendar,
    CitesteEchitatePlanificare,
    CitestePlanificare,
    CitesteSchita,
    DeschidePDFPentruTiparire,
    ListaSchimburi,
    PregatesteRaport,
    PrevizualizeazaPublicarePlan,
    PublicaPlanificare,
    SalveazaPDFRaport,
    SalveazaPlanificare,
    ListaReguliConfigurabile,
    StergeRegulaConfigurabila,
    SalveazaRegulaConfigurabila,
    VerificaReguliPlanificare
} from '../wailsjs/go/main/App';
import {datebaza, calcul, main, rapoarte} from '../wailsjs/go/models';
import {Dialog, denumireSectie, denumireDepartament, durata} from './Formulare';
import {oraText} from './Schimburi';
import {notifica} from './Toast';
import {formatData, formateazaDataSigura, dataAfisata} from './formatare';
import {completeazaRaport} from './raportPdfme';

export {programPlanificat} from './eligibilitateProgram';
export function inSectiune(p:datebaza.Schimb,sectiune:string) {
    if(sectiune==='TOATE'||!sectiune)return programPlanificat(p);
    const garda=p.tip==='GARDA'||p.tip==='NOAPTE'||p.regim==='NELUCRATOARE'||p.regim==='INTRARE_ZI_LIBERA';
    return sectiune==='GARZI'?garda:!garda&&(p.tip==='NORMAL'||(p.ora_start>=720&&p.ora_start<1320));
}
type PublicareCurenta={cerere:datebaza.CererePublicarePlan;rezultat:datebaza.PublicarePlan};
type Pozitie={rand:number;zi:number};
type Selectie={inceput:Pozitie;sfarsit:Pozitie};

export function Planificare({date,initial,onOcupat,onDeschidePontaj,onModificari,onPerioada}:{onPerioada?:(p:{an:number;luna:number})=>void;onModificari?:(modificat:boolean)=>void;date:datebaza.Date;initial?:{an:number;luna:number};onOcupat:(v:boolean)=>void;onDeschidePontaj:DeschideCorectiePontaj}) {
    const {t,i18n}=useTranslation();
    const [an,setAn]=useState(initial?.an??new Date().getFullYear());
    const [luna,setLuna]=useState(initial?.luna??new Date().getMonth()+1);
    const [anText,setAnText]=useState(String(an));
    useEffect(()=>onPerioada?.({an,luna}),[an,luna,onPerioada]);
    const [mod,setMod]=useState<'grila'|'comparativ'|'sumar'|'acoperire'|'lista'>('grila');
    const [sectiune,setSectiune]=useState('TOATE');
    const [filtruProfesional,setFiltruProfesional]=useState({...filtruProfesionalGol});
    const [sectie,setSectie]=useState('');
    const [departament,setDepartament]=useState('');
    const [cautare,setCautare]=useState('');
    const [corecturi,setCorecturi]=useState<TintaPontaj[]>([]);
    const [panou,setPanou]=useState<'filtre'|'editare'|''>('');
    const unelteRef=useRef<HTMLDivElement>(null);
    const butoanePanouri=useRef<Record<string,HTMLButtonElement|null>>({});
    useEffect(()=>{setPanou('');},[mod]);
    useEffect(()=>{
        if(!panou)return;
        const inchide=(e:PointerEvent)=>{if(!unelteRef.current?.contains(e.target as Node))setPanou('');};
        document.addEventListener('pointerdown',inchide);
        const cadru=requestAnimationFrame(()=>unelteRef.current?.querySelector<HTMLElement>(`#plan-panou-${panou} select:not(:disabled), #plan-panou-${panou} button:not(:disabled)`)?.focus());
        return()=>{document.removeEventListener('pointerdown',inchide);cancelAnimationFrame(cadru);};
    },[panou]);
    const [starePozitii,setStarePozitii]=useState<StareLista>('ACTIVE');
    const [stareLista,setStareLista]=useState<StareLista>('ACTIVE');
    const [plan,setPlan]=useState<datebaza.PlanificareLuna|null>(null);
    const [schita,setSchita]=useState<datebaza.SchitaLuna|null>(null);
    const [schimburi,setSchimburi]=useState<datebaza.Schimb[]>([]);
    const [calendar,setCalendar]=useState<datebaza.CalendarAn|null>(null);
    const [acoperire,setAcoperire]=useState<calcul.RaportAcoperire|null>(null);
    const [avertismenteEchitate,setAvertismenteEchitate]=useState<calcul.AvertismentEchitate[]>([]);
    const [cerereAbsente,setCerereAbsente]=useState<{date:datebaza.AbsenteAn;lot:datebaza.ZiAbsenta[]}|null>(null);
    const [dialogSumar,setDialogSumar]=useState<datebaza.Angajat|null>(null);
    const [angajatSumarId,setAngajatSumarId]=useState<string>('');
    const [doarDeficit,setDoarDeficit]=useState<boolean>(false);
    const [selectateLista,setSelectateLista]=useState<Set<string>>(new Set());
    const [editare,setEditare]=useState<datebaza.PozitiePlanificare|null>(null);
    const [publicare,setPublicare]=useState<PublicareCurenta|null>(null);
    const [raportGarzi,setRaportGarzi]=useState<main.RaspunsRaport|null>(null);
    const [urlPDF,setUrlPDF]=useState('');
    const [eroare,setEroare]=useState('');
    const [mesaj,setMesaj]=useState('');
    const [ocupat,setOcupat]=useState(false);
    const [incarcare,setIncarcare]=useState(true);
    const [reincarcare,setReincarcare]=useState(0);
    const [modificari,setModificari]=useState<Map<string,datebaza.PozitiePlanificare>>(new Map());
    const [sumarModificat,setSumarModificat]=useState(false);
 useEffect(()=>semnaleazaModificari('planificare',modificari.size>0||sumarModificat),[modificari.size,sumarModificat]);
    useEffect(()=>{onModificari?.(modificari.size>0||sumarModificat);return()=>onModificari?.(false);},[modificari,sumarModificat,onModificari]);
    const [istoricInapoi,setIstoricInapoi]=useState<Map<string,datebaza.PozitiePlanificare>[]>([]);
    const [istoricInainte,setIstoricInainte]=useState<Map<string,datebaza.PozitiePlanificare>[]>([]);
    const [selectie,setSelectie]=useState<Selectie>({inceput:{rand:0,zi:0},sfarsit:{rand:0,zi:0}});
    const [programAles,setProgramAles]=useState('');
    const [zoomGrila, setZoomGrila] = useState<'compact' | 'normal' | 'extins'>(() => (localStorage.getItem('pontix_zoom_grila') as any) || 'normal');
    const schimbaZoom = (z: 'compact' | 'normal' | 'extins') => {
        setZoomGrila(z);
        localStorage.setItem('pontix_zoom_grila', z);
    };
    const [incalcariReguli, setIncalcariReguli] = useState<calcul.IncalcareRegula[]>([]);
    const [dialogReguli, setDialogReguli] = useState<boolean>(false);
    const grilaRef=useRef<HTMLDivElement>(null);
    const ignoraFocusGrila=useRef(false);
    const blocat=useRef(false);

    const nume=(id:string)=>{const a=date.angajati.find(a=>a.id===id);return a?`${numeAngajatFaraPrefix(a)}`:id;};
    const textSchimb=(id:string)=>{const s=schimburi.find(s=>s.id===id);return s?`${s.cod} · ${s.denumire[i18n.language]||s.denumire.ro} · ${durata(s.durata_minute,t)}`:t('program.schimb_lipsa');};
    const sarbatori=useMemo(()=>new Map((calendar?.sarbatori??[]).map(z=>[z.data,z.denumire[i18n.language]||z.denumire.ro])),[calendar,i18n.language]);

    useEffect(()=>{
        let activ=true;setIncarcare(true);setPlan(null);setEroare('');setMesaj('');setSelectateLista(new Set());setModificari(new Map());setIstoricInapoi([]);setIstoricInainte([]);
        Promise.all([
            CitestePlanificare(an,luna),
            ListaSchimburi(),
            CitesteCalendar(an),
            CitesteSchita(an,luna),
            CitesteAcoperirePlanificare(an,luna,['G24','Z12','N12','IN9']),
            CitesteEchitatePlanificare(an,luna),
            VerificaReguliPlanificare(an,luna)
        ]).then(([p,s,c,k,ac,ec,reg])=>{
            if(!activ)return;
            const err=p.eroare||s.eroare||c.eroare||k.eroare||ac.eroare||ec.eroare||reg.eroare;
            if(err){setEroare(t(err.cod,err.param??{}));return;}
            if(!p.planificare||!c.calendar){setEroare(t('date.eroare'));return;}
            setPlan(p.planificare);
            setSchimburi(s.schimburi??[]);
            setCalendar(c.calendar);
            setSchita(k.schita??null);
            setAcoperire(ac.acoperire??null);
            setAvertismenteEchitate(ec.avertismente??[]);
            setIncalcariReguli(reg.incalcari??[]);
        }).catch(()=>{if(activ)setEroare(t('date.eroare'));}).finally(()=>{if(activ)setIncarcare(false);});
        return()=>{activ=false;};
    },[an,luna,reincarcare]);

    const numarZile=[31,an%400===0||(an%4===0&&an%100!==0)?29:28,31,30,31,30,31,31,30,31,30,31][luna-1];
    const zile=useMemo(()=>Array.from({length:numarZile},(_,i)=>`${String(an).padStart(4,'0')}-${String(luna).padStart(2,'0')}-${String(i+1).padStart(2,'0')}`),[an,luna,numarZile]);

    const pozitiiDB=useMemo(()=>{
        const harta=new Map<string,datebaza.PozitiePlanificare>();
        for(const p of plan?.pozitii??[]){
            if(p.activ||!harta.has(`${p.angajat_id}/${p.data}`))harta.set(`${p.angajat_id}/${p.data}`,p);
        }
        return harta;
    },[plan]);

    const absente=useMemo(()=>{
        const harta=new Map<string,datebaza.ZiAbsenta>();
        for(const z of schita?.absente??[]){
            if(z.activ)harta.set(`${z.angajat_id}/${z.data}`,z);
        }
        return harta;
    },[schita]);

    const avertismenteHarta=useMemo(()=>{
        const harta=new Map<string,calcul.AvertismentEchitate[]>();
        for(const av of avertismenteEchitate){
            const k=`${av.angajat_id}/${av.data}`;
            const lista=harta.get(k)??[];
            lista.push(av);
            harta.set(k,lista);
        }
        return harta;
    },[avertismenteEchitate]);

    const randuri=useMemo(()=>{
        const termen=normalizat(cautare.trim());
        return date.angajati.filter(a=>{
            if (!inContract(a, zile[0], zile[zile.length-1])) return false;
 if(!corespundeProfesional(a,filtruProfesional))return false;
            if(!corespundeStare(a.activ,stareLista)||(sectie&&a.sectie_id!==sectie)||(departament&&a.departament_id!==departament))return false;
            if(termen&&!normalizat(`${numeAngajatFaraPrefix(a)} ${a.marca}`).includes(termen))return false;
            return true;
        });
    },[zile,stareLista,filtruProfesional,date.angajati,plan,sectie,departament,cautare]);

    const angajatActivSumar=useMemo(()=>{
        if(angajatSumarId){
            const gasit=randuri.find(a=>a.id===angajatSumarId);
            if(gasit)return gasit;
        }
        return randuri[0]||null;
    },[angajatSumarId,randuri,date.angajati]);

    const pozitiiLista=(plan?.pozitii??[]).filter(p=>{
        const a=date.angajati.find(a=>a.id===p.angajat_id),termen=normalizat(cautare.trim());
        return Boolean(a&&corespundeStare(a.activ,stareLista)&&corespundeProfesional(a,filtruProfesional))&&(sectiune==='TOATE'||p.sectiune===sectiune)&&corespundeStare(p.activ,starePozitii)&&(!sectie||a?.sectie_id===sectie)&&(!departament||a?.departament_id===departament)&&(!termen||normalizat(`${nume(p.angajat_id)} ${a?.marca??''}`).includes(termen));
    });

    const inceputRand=Math.min(selectie.inceput.rand,selectie.sfarsit.rand),sfarsitRand=Math.max(selectie.inceput.rand,selectie.sfarsit.rand);
    const inceputZi=Math.min(selectie.inceput.zi,selectie.sfarsit.zi),sfarsitZi=Math.max(selectie.inceput.zi,selectie.sfarsit.zi);

    function getPozitieCelula(angajatId:string,data:string):datebaza.PozitiePlanificare|null {
        const k=`${angajatId}/${data}`;
        if(modificari.has(k))return modificari.get(k)!;
        const dinDB=pozitiiDB.get(k);
        return dinDB&&dinDB.activ?dinDB:null;
    }

    async function schimbaLunaRelativ(delta:number) {
        if(ocupat||(modificari.size>0&&!await confirmaParasire()))return;
        let nouAn=an,nouaLuna=luna+delta;
        if(nouaLuna<1){nouAn--;nouaLuna=12;}
        else if(nouaLuna>12){nouAn++;nouaLuna=1;}
        if(nouAn<1||nouAn>9999)return;
        setAn(nouAn);setAnText(String(nouAn));setLuna(nouaLuna);
    }

    function aplicaProgramSelectie(schimbCod:string) {
        if(ocupat||!randuri.length)return;
        for(let r=inceputRand;r<=sfarsitRand;r++)for(let z=inceputZi;z<=sfarsitZi;z++){
            if (!randuri[r] || !inContract(randuri[r], zile[z])) {setEroare(t('planificare.motiv_in_afara_contractului'));return;}
            if((plan?.pozitii??[]).filter(p=>p.activ&&p.angajat_id===randuri[r]?.id&&p.data===zile[z]).length>1){setEroare(t('planificare.multiple_schimba_sumar'));return;}
        }
        const sAles=schimburi.find(s=>s.cod===schimbCod);
        if(schimbCod&&!sAles)return;

        const noiModificari=new Map(modificari);
        setIstoricInapoi(stiva=>[...stiva.slice(-49),new Map(modificari)]);
        setIstoricInainte([]);
        let eroriCategorie=0;

        for(let r=inceputRand;r<=sfarsitRand;r++){
            const a=randuri[r];
            if(!a||!a.activ)continue;
            const categorie=date.categorii_program?.find(c=>c.id===a.categorie_program_id);

            for(let z=inceputZi;z<=sfarsitZi;z++){
                const data=zile[z];
                const k=`${a.id}/${data}`;
                const absenta=absente.get(k);
                if(absenta)continue;

                if(!schimbCod){
                    const existent=pozitiiDB.get(k);
                    if(existent&&existent.activ){
                        noiModificari.set(k,new datebaza.PozitiePlanificare({...existent,activ:false}));
                    } else {
                        noiModificari.delete(k);
                    }
                } else {
                    if(categorie&&categorie.activ&&!categorie.schimburi_id.includes(sAles!.id)){
                        eroriCategorie++;
                        continue;
                    }
                    const existent=pozitiiDB.get(k);
                    const sect=inSectiune(sAles!,'DUPA_AMIAZA')?'DUPA_AMIAZA':'GARZI';
                    if(existent){
                        noiModificari.set(k,new datebaza.PozitiePlanificare({...existent,schimb_id:sAles!.id,sectiune:sect,activ:true}));
                    } else {
                        noiModificari.set(k,new datebaza.PozitiePlanificare({id:'',angajat_id:a.id,data,schimb_id:sAles!.id,sectiune:sect,activ:true,revizie:'',stare:'NEPUBLICATA',publicat_la:''}));
                    }
                }
            }
        }
        setModificari(noiModificari);
        if(eroriCategorie>0){
            setEroare(t('program.nepermis',{nume:t('ui.angajati'),cod:schimbCod}));
        } else {
            setEroare('');setMesaj('');
        }
    }

    function anuleazaPas() {
        if(!istoricInapoi.length||ocupat)return;
        const anterioara=istoricInapoi[istoricInapoi.length-1];
        setIstoricInapoi(s=>s.slice(0,-1));
        setIstoricInainte(s=>[...s.slice(-49),new Map(modificari)]);
        setModificari(new Map(anterioara));
        setEroare('');setMesaj('');
    }

    function refaPas() {
        if(!istoricInainte.length||ocupat)return;
        const urmatoare=istoricInainte[istoricInainte.length-1];
        setIstoricInainte(s=>s.slice(0,-1));
        setIstoricInapoi(s=>[...s.slice(-49),new Map(modificari)]);
        setModificari(new Map(urmatoare));
        setEroare('');setMesaj('');
    }

    function focalizeaza(p:Pozitie,extinde:boolean) {
        const urmator={rand:Math.max(0,Math.min(randuri.length-1,p.rand)),zi:Math.max(0,Math.min(numarZile-1,p.zi))};
        urmator.zi = ziContract(randuri[urmator.rand], zile, urmator.zi);
        setSelectie(s=>extinde?{...s,sfarsit:urmator}:{inceput:urmator,sfarsit:urmator});
        const input=grilaRef.current?.querySelector<HTMLInputElement>(`input[data-rand="${urmator.rand}"][data-zi="${urmator.zi}"]`);
        // Focusul mutat de tastatura nu trebuie sa reduca selectia extinsa la o celula.
        ignoraFocusGrila.current=true;
        try { input?.focus(); } finally { ignoraFocusGrila.current=false; }
        input?.scrollIntoView({block:'nearest',inline:'nearest'});
    }

    function taste(e:KeyboardEvent<HTMLInputElement>,r:number,z:number) {
        if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='z'){e.preventDefault();if(e.shiftKey)refaPas();else anuleazaPas();return;}
        if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='y'){e.preventDefault();refaPas();return;}
        const directii:Record<string,[number,number]>={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0],Enter:[e.shiftKey?-1:1,0]};
        if(directii[e.key]){e.preventDefault();const [dr,dz]=directii[e.key];focalizeaza({rand:r+dr,zi:z+dz},e.shiftKey&&e.key!=='Enter');}
        else if(e.key==='Home'){e.preventDefault();focalizeaza({rand:r,zi:0},e.shiftKey);}
        else if(e.key==='End'){e.preventDefault();focalizeaza({rand:r,zi:numarZile-1},e.shiftKey);}
        else if(e.key==='PageUp'){e.preventDefault();focalizeaza({rand:Math.max(0,r-5),zi:z},e.shiftKey);}
        else if(e.key==='PageDown'){e.preventDefault();focalizeaza({rand:Math.min(randuri.length-1,r+5),zi:z},e.shiftKey);}
        else if(e.key==='Tab'){
            let zi=z+(e.shiftKey?-1:1),rand=r;
            if(zi<0){rand--;zi=numarZile-1;}else if(zi>=numarZile){rand++;zi=0;}
            if(rand>=0&&rand<randuri.length){e.preventDefault();focalizeaza({rand,zi},false);}
        }else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();aplicaProgramSelectie('');}
        else if(e.key==='Escape'){e.preventDefault();setSelectie({inceput:{rand:r,zi:z},sfarsit:{rand:r,zi:z}});}
    }

    async function salveazaPlanGrila() {
        if(blocat.current)return false;
        if(!modificari.size)return true;
        blocat.current=true;setOcupat(true);onOcupat(true);setEroare('');setMesaj('');
        try{
            const pozitii=Array.from(modificari.values());
            const r=await SalveazaPlanificare(an,luna,pozitii);
            if(r.eroare){setEroare(t(r.eroare.cod,r.eroare.param??{}));notifica(t(r.eroare.cod,r.eroare.param??{}), 'eroare');}
            else if(r.planificare){
                setPlan(r.planificare);setModificari(new Map());setIstoricInapoi([]);setIstoricInainte([]);setMesaj(t('planificare.salvata'));
                notifica(t('planificare.salvata'), 'succes');
                setReincarcare(x=>x+1);return true;
            }else setEroare(t('date.eroare'));
        }catch{setEroare(t('date.eroare'));}finally{blocat.current=false;setOcupat(false);onOcupat(false);}
        return false;
    }

    async function salveazaPozitiiLista(pozitii:datebaza.PozitiePlanificare[]) {
        if(blocat.current)return false;blocat.current=true;setOcupat(true);onOcupat(true);setEroare('');setMesaj('');setCorecturi([]);
        try{
            const r=await SalveazaPlanificare(an,luna,pozitii);
            if(r.eroare){setEroare(t(r.eroare.cod,r.eroare.param??{}));notifica(t(r.eroare.cod,r.eroare.param??{}), 'eroare');}
            else if(r.planificare){
                setPlan(r.planificare);setEditare(null);setDialogSumar(null);setMesaj(t('planificare.salvata'));setCorecturi(pozitii.filter(p=>!p.activ).map(p=>({angajatId:p.angajat_id,data:p.data})));
                notifica(t('planificare.salvata'), 'succes');
                setReincarcare(x=>x+1);return true;
            }else setEroare(t('date.eroare'));
        }catch{setEroare(t('date.eroare'));}finally{blocat.current=false;setOcupat(false);onOcupat(false);}
        return false;
    }

    const dePublicatTotal=useMemo(()=>{
        return (plan?.pozitii??[]).filter(p=>p.activ&&(sectiune==='TOATE'||p.sectiune===sectiune));
    },[plan,sectiune]);

    async function previzualizeazaPublicare(inlocuieste=true) {
        if(modificari.size>0){
            if(!(await confirmaActiune(t('planificare.salveaza_inainte_publicare'))))return;
            if(!await salveazaPlanGrila())return;
        }
        if(blocat.current)return;
        blocat.current=true;setOcupat(true);onOcupat(true);setEroare('');setMesaj('');
        try{
            const planActual=await CitestePlanificare(an,luna);
            if(planActual.eroare){setEroare(t(planActual.eroare.cod,planActual.eroare.param||{}));return;}
            const pozitiiActive=(planActual.planificare?.pozitii??[]).filter(p=>p.activ&&(sectiune==='TOATE'||p.sectiune===sectiune));
            if(!pozitiiActive.length){setEroare(t('planificare.fara_pozitii'));return;}
            const cerere=new datebaza.CererePublicarePlan({an,luna,sectiune:sectiune==='TOATE'?'TOATE':sectiune,pozitii_id:pozitiiActive.map(p=>p.id),inlocuieste,token:''});
            const r=await PrevizualizeazaPublicarePlan(cerere);
            if(r.eroare)setEroare(t(r.eroare.cod,r.eroare.param??{}));
            else if(r.publicare)setPublicare({cerere:new datebaza.CererePublicarePlan({...cerere,token:r.publicare.token}),rezultat:r.publicare});
            else setEroare(t('date.eroare'));
        }catch{setEroare(t('date.eroare'));}finally{blocat.current=false;setOcupat(false);onOcupat(false);}
    }

    async function publica() {
        if(!publicare||blocat.current)return;blocat.current=true;setOcupat(true);onOcupat(true);setEroare('');
        try{
            const r=await PublicaPlanificare(publicare.cerere);
            if(r.eroare){setEroare(t(r.eroare.cod,r.eroare.param??{}));setPublicare(null);return;}
            if(!r.publicare){setEroare(t('date.eroare'));return;}
            setPublicare(null);setMesaj(t('planificare.publicata',{publicate:r.publicare.publicabile,identice:r.publicare.identice,blocate:r.publicare.blocate})+' '+t('continuitate.dupa_publicare'));
            const p=await CitestePlanificare(an,luna);if(p.eroare)setEroare(t(p.eroare.cod,p.eroare.param??{}));else if(p.planificare)setPlan(p.planificare);
            setReincarcare(x=>x+1);
        }catch{setEroare(t('date.eroare'));}finally{blocat.current=false;setOcupat(false);onOcupat(false);}
    }

    useEffect(()=>{
        if(!raportGarzi?.pdf){
            setUrlPDF('');
            return;
        }
        const octeti=Uint8Array.from(atob(raportGarzi.pdf),c=>c.charCodeAt(0));
        const nou=URL.createObjectURL(new Blob([octeti],{type:'application/pdf'}));
        setUrlPDF(nou);
        return ()=>URL.revokeObjectURL(nou);
    },[raportGarzi]);

    async function deschideRaportGarzi() {
        setEroare('');
        setMesaj('');
        setOcupat(true);
        try {
            const r=await completeazaRaport(await PregatesteRaport(new rapoarte.Cerere({
                model_id:'raport-garzi',
 ...filtruProfesional,
                an,
                luna,
                sectie_id:sectie,
                departament_id:departament,
                limba:i18n.language==='en'?'en':'ro'
            })));
            if(r.eroare){
                setEroare(t(r.eroare.cod,r.eroare.param||{}));
            }else{
                setRaportGarzi(r);
            }
        }catch{
            setEroare(t('rapoarte.eroare'));
        }finally{
            setOcupat(false);
        }
    }

    async function gestioneazaPDFGarzi(tipareste:boolean){
        if(!raportGarzi?.token)return;
        setOcupat(true);
        try{
            const r=await(tipareste?DeschidePDFPentruTiparire:SalveazaPDFRaport)(raportGarzi.token);
            if(r.eroare){
                setEroare(t(r.eroare.cod,r.eroare.param||{}));
            }else if(!r.anulat){
                setMesaj(t(tipareste?'rapoarte.deschis':'rapoarte.fisier_salvat',{cale:r.cale}));
            }
        }catch{
            setEroare(t('rapoarte.eroare'));
        }finally{
            setOcupat(false);
        }
    }

    const cipuriSpeciale=['S7','IN9','G24','Z12','N12'];
    const randActiv=randuri[selectie.sfarsit.rand],dataActiva=zile[selectie.sfarsit.zi];
    const cheieActiva=randActiv&&dataActiva?`${randActiv.id}/${dataActiva}`:'';
    const pozitieActiva=randActiv&&dataActiva?getPozitieCelula(randActiv.id,dataActiva):null;
    const schimbActiv=pozitieActiva?schimburi.find(s=>s.id===pozitieActiva.schimb_id):undefined;
    const absentaActiva=cheieActiva?absente.get(cheieActiva):undefined;
    const avertismenteActiva=cheieActiva?avertismenteHarta.get(cheieActiva):undefined;

    useSalvareParasire('planificare',modificari.size,salveazaPlanGrila,()=>{setModificari(new Map());setIstoricInapoi([]);setIstoricInainte([]);});
    async function deschideAbsente(){
 if(ocupat)return;
 // Selectia se fixeaza inaintea oricarei asteptari; nu se extinde la alte randuri.
 const oameni=randuri.slice(inceputRand,sfarsitRand+1);
 const dateSelectate=zile.slice(inceputZi,sfarsitZi+1).filter(d=>![0,6].includes(new Date(d+'T12:00:00Z').getUTCDay())&&!sarbatori.has(d));
 if(!oameni.length||!dateSelectate.length){setEroare(t('absente.selectie_lucratoare'));return;}
 if(modificari.size||sumarModificat){setEroare(t('absente.salveaza_planul'));return;}
 setOcupat(true);setEroare('');
 try{const r=await CitesteAbsente(an);if(r.eroare){setEroare(t(r.eroare.cod,r.eroare.param||{}));return;}if(!r.absente){setEroare(t('date.eroare'));return;}
 const lot=oameni.flatMap(a=>dateSelectate.map(d=>new datebaza.ZiAbsenta({revizie:'',cod:'',...r.absente!.zile.find(z=>z.angajat_id===a.id&&z.data===d),angajat_id:a.id,data:d,activ:true})));
 setCerereAbsente({date:r.absente,lot});
 }catch{setEroare(t('date.eroare'));}finally{setOcupat(false);}
 }
 async function salveazaAbsentePlan(zile:datebaza.ZiAbsenta[]){setOcupat(true);setEroare('');try{const r=await SalveazaAbsente(zile,an);if(r.eroare){setEroare(t(r.eroare.cod,r.eroare.param||{}));return;}setCerereAbsente(null);setReincarcare(v=>v+1);}catch{setEroare(t('date.eroare'));}finally{setOcupat(false);}}
    const numarFiltre=Number(Boolean(sectie))+Number(Boolean(departament))+Number(Boolean(cautare.trim()))+Number(stareLista!=='ACTIVE')+Number(mod==='lista'&&starePozitii!=='ACTIVE')+Object.values(filtruProfesional).filter(Boolean).length;
    const denumireProfesionala=(cheie:string,valoare:string)=>{
        if(cheie==='pozitie')return t(valoare==='CONDUCERE'?'structura.conducere':'structura.executie');
        if(cheie==='garda')return t(valoare==='DA'?'structura.garda':'ui.garda_fara_principal');
        const element=(cheie==='grup_id'?date.grupuri_profesionale:cheie==='functie_id'?date.functii:date.tipuri_contract)?.find(e=>e.id===valoare);
        return element?.denumire[i18n.language]||element?.denumire.ro||valoare;
    };
    const filtreActive=[
        cautare.trim()&&`${t('ui.cautare')}: ${cautare.trim()}`,
        sectie&&`${t('ui.sectie')}: ${date.sectii.find(s=>s.id===sectie)?denumireSectie(date.sectii.find(s=>s.id===sectie)!,i18n.language):sectie}`,
        departament&&`${t('ui.departament')}: ${date.departamente?.find(d=>d.id===departament)?denumireDepartament(date.departamente.find(d=>d.id===departament)!,i18n.language):departament}`,
        stareLista!=='ACTIVE'&&`${t('ui.filtru_stare_angajati')}: ${t('ui.filtru_stare_'+stareLista)}`,
        mod==='lista'&&starePozitii!=='ACTIVE'&&`${t('ui.filtru_stare_pozitii')}: ${t('ui.filtru_stare_'+starePozitii)}`,
        ...Object.entries(filtruProfesional).filter(([,v])=>v).map(([k,v])=>`${t(({grup_id:'structura.grup',functie_id:'ui.functie',contract_id:'ui.contract',pozitie:'structura.pozitie',garda:'structura.garda'} as Record<string,string>)[k])}: ${denumireProfesionala(k,v)}`)
    ].filter(Boolean);
    return <section className={`modul-planificare ${mod==='grila'?'vedere-grila':''}`}>
        <CorecturiPontaj tinte={corecturi} angajati={date.angajati} deschide={onDeschidePontaj} disabled={ocupat}/>
        <div className="unelte-calendar unelte-perioada">
            <form onSubmit={async e=>{e.preventDefault();const a=Number(anText);if(Number.isInteger(a)&&a>=1&&a<=9999){if(!modificari.size||await confirmaParasire())setAn(a);}else setEroare(t('sarbatori.an_invalid'));}}>
                <label>{t('sarbatori.an')}<input name="an_planificare" type="number" min="1" max="9999" required value={anText} disabled={ocupat} onChange={e=>setAnText(e.target.value)}/></label>
                <button className="buton secundar" disabled={ocupat}>{t('sarbatori.arata')}</button>
                <button type="button" className="buton secundar buton-luna-nav" aria-label={t('planificare.luna_precedenta')} disabled={ocupat} onClick={()=>schimbaLunaRelativ(-1)}>◀</button>
                <label>{t('pontaj.luna')}<select name="luna_planificare" value={luna} disabled={ocupat} onChange={async e=>{const l=Number(e.target.value);if(!modificari.size||await confirmaParasire())setLuna(l);}}>
                    {Array.from({length:12},(_,i)=><option key={i} value={i+1}>{formatData(i18n.language,{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,i,1)))}</option>)}
                </select></label>
                <button type="button" className="buton secundar buton-luna-nav" aria-label={t('planificare.luna_urmatoare')} disabled={ocupat} onClick={()=>schimbaLunaRelativ(1)}>▶</button>
            </form>
            {mod==='grila'&&<button className="buton primar" disabled={ocupat||!modificari.size} onClick={salveazaPlanGrila}>{t('planificare.salveaza_grila')}</button>}
            <button className="buton secundar" disabled={ocupat||!dePublicatTotal.length} title={!dePublicatTotal.length ? t('motiv.nimic_de_publicat') : undefined} onClick={()=>void previzualizeazaPublicare()}>{t('planificare.previzualizeaza')}</button>
        </div>
        <p className="plan-domeniu-publicare">{t('plan_compact.domeniu_publicare')}</p>

        <div className="bara-planificare" ref={unelteRef} onKeyDown={e=>{if(e.key==='Escape'&&panou){e.preventDefault();e.stopPropagation();const vechi=panou;setPanou('');butoanePanouri.current[vechi]?.focus();}}}>
            <input name="cautare_planificare" aria-label={t('ui.cautare')} placeholder={t('ui.cautare_indiciu')} value={cautare} disabled={ocupat} onChange={e=>setCautare(e.target.value)}/>
            <select aria-label={t('planificare.sectiuni')} value={sectiune} disabled={ocupat} onChange={e=>setSectiune(e.target.value)}>
                <option value="TOATE">{t('planificare.toate_sectiunile')}</option>
                <option value="GARZI">{t('planificare.sectiune_GARZI')}</option>
                <option value="DUPA_AMIAZA">{t('planificare.sectiune_DUPA_AMIAZA')}</option>
            </select>
            {(['filtre','editare'] as const).filter(p=>p==='filtre'||mod==='grila').map(p=><button key={p} ref={e=>{butoanePanouri.current[p]=e;}} type="button" className={`buton secundar ${panou===p?'panou-activ':''}`} disabled={ocupat} aria-expanded={panou===p} aria-controls={`plan-panou-${p}`} onClick={()=>{unelteRef.current?.querySelector('details[open]')?.removeAttribute('open');setPanou(panou===p?'':p);}}>{t('plan_compact.panou_'+p)}{p==='filtre'&&numarFiltre>0?` (${numarFiltre})`:''}</button>)}
            <details className="meniu-mai-multe" onToggle={e=>{if(e.currentTarget.open)setPanou('');}} onKeyDown={e => { if (e.key === 'Escape' && e.currentTarget.open) { e.preventDefault(); e.stopPropagation(); e.currentTarget.open = false; e.currentTarget.querySelector('summary')?.focus(); } }}>
                <summary className="buton secundar">{t('ui.mai_multe')}</summary>
                <div className="lista-mai-multe" onClick={e => { const tinta = e.target as HTMLElement; if (tinta.closest('button') && !tinta.closest('.grup-zoom-grila')) (e.currentTarget.parentElement as HTMLDetailsElement).open = false; }}>
                    <div role="group" aria-label={t('plan_compact.rapoarte')}><strong className="titlu-grup-meniu">{t('plan_compact.rapoarte')}</strong><button type="button" className="buton secundar" disabled={ocupat} onClick={deschideRaportGarzi}>{t('planificare.raport_garzi')}</button></div>
                    <div role="group" aria-label={t('plan_compact.verificari')}><strong className="titlu-grup-meniu">{t('plan_compact.verificari')}</strong><button type="button" className="buton secundar" title={t('planificare.reguli_indiciu')} onClick={()=>setDialogReguli(true)}>⚙️ {t('planificare.reguli')} {incalcariReguli.length > 0 ? `(⚠️ ${incalcariReguli.length})` : ''}</button></div>
                    <div role="group" aria-label={t('plan_compact.navigare')}><strong className="titlu-grup-meniu">{t('plan_compact.navigare')}</strong><button type="button" className="buton secundar" disabled={ocupat} onClick={()=>onDeschidePontaj(an,luna)}>{t('planificare.deschide_pontaj')}</button>
                    <button type="button" className="buton secundar" disabled={ocupat||incarcare} onClick={()=>setReincarcare(x=>x+1)}>{t('planificare.reincarca')}</button></div>
                    {mod==='grila'&&<div className="grup-zoom-grila" role="group" aria-label={t('ui.densitate_grila')}>
                        <strong className="titlu-grup-meniu">{t('plan_compact.afisare')}</strong><span className="eticheta-zoom">{t('ui.zoom')}</span>
                        <button type="button" className={`buton-zoom ${zoomGrila === 'compact' ? 'activ' : ''}`} title={t('ui.zoom_compact')} onClick={() => schimbaZoom('compact')}>{t('ux30.compact')}</button>
                        <button type="button" className={`buton-zoom ${zoomGrila === 'normal' ? 'activ' : ''}`} title={t('ui.zoom_normal')} onClick={() => schimbaZoom('normal')}>{t('ux30.normal')}</button>
                        <button type="button" className={`buton-zoom ${zoomGrila === 'extins' ? 'activ' : ''}`} title={t('ui.zoom_extins')} onClick={() => schimbaZoom('extins')}>{t('ux30.aerisit')}</button>
                    </div>}
                </div>
            </details>
            <div id="plan-panou-filtre" className="panou-unelte plan-panou" role="region" aria-label={t('plan_compact.panou_filtre')} hidden={panou!=='filtre'}>
<div className="bara-filtre-comuna"><FiltruStare nume="angajati_planificare" eticheta="ui.filtru_stare_angajati" valoare={stareLista} schimba={s=>{setStareLista(s);setSelectateLista(new Set());setSelectie({inceput:{rand:0,zi:0},sfarsit:{rand:0,zi:0}});}} disabled={ocupat}/><FiltreProfesionale numarRezultate={randuri.length} disabled={ocupat} date={date} value={filtruProfesional} onChange={f=>{setFiltruProfesional(f);setSelectateLista(new Set());setSelectie({inceput:{rand:0,zi:0},sfarsit:{rand:0,zi:0}});}}/></div>            <select aria-label={t('ui.sectie')} value={sectie} disabled={ocupat} onChange={e=>{setSectie(e.target.value);setDepartament('');}}>
                <option value="">{t('ui.toate_sectiile')}</option>
                {date.sectii.map(s=><option key={s.id} value={s.id}>{denumireSectie(s,i18n.language)}</option>)}
            </select>
            <select aria-label={t('ui.departament')} value={departament} disabled={ocupat} onChange={e=>setDepartament(e.target.value)}>
                <option value="">{t('ui.toate_departamentele')}</option>
                {(date.departamente??[]).filter(d=>!sectie||d.sectie_id===sectie).map(d=><option key={d.id} value={d.id}>{!sectie?`${date.sectii.find(s=>s.id===d.sectie_id)?.denumire?denumireSectie(date.sectii.find(s=>s.id===d.sectie_id)!,i18n.language)+' / ':''}`:''}{denumireDepartament(d,i18n.language)}</option>)}
            </select>
            {mod==='lista'&&<FiltruStare nume="pozitii_planificare" eticheta="ui.filtru_stare_pozitii" valoare={starePozitii} schimba={s=>{setStarePozitii(s);setSelectateLista(new Set());}} disabled={ocupat}/>}
                <button type="button" className="buton secundar" disabled={ocupat} onClick={()=>{setSectie('');setDepartament('');setCautare('');setStareLista('ACTIVE');setStarePozitii('ACTIVE');setFiltruProfesional({...filtruProfesionalGol});setSelectateLista(new Set());setSelectie({inceput:{rand:0,zi:0},sfarsit:{rand:0,zi:0}});}}>{t('plan_compact.reseteaza_filtre')}</button>
                <p className="nota-calendar">{t('plan_compact.reset_indiciu')}</p>
            </div>
            <div id="plan-panou-editare" className="panou-unelte plan-panou" role="region" aria-label={t('plan_compact.panou_editare')} hidden={panou!=='editare'||mod!=='grila'}>
                <p className="nota-calendar">{t('continuitate.sincronizare')}</p>
                <SelectieRezumat persoane={randuri.slice(inceputRand,sfarsitRand+1)} deLa={zile[inceputZi]} panaLa={zile[sfarsitZi]} inline/>
        <div className="paleta-planificare" role="toolbar" aria-label={t('planificare.paleta_titlu')}>
            <button type="button" className="buton secundar" disabled={ocupat||!randuri.length} onClick={()=>void deschideAbsente()}>{t('absente.din_planificare')}</button>
            <button type="button" className="buton secundar" disabled={ocupat||modificari.size>0||!randActiv} onClick={()=>randActiv&&setDialogSumar(randActiv)}>{t('planificare.adauga_program_zi')}</button><span className="text-discret">{t('planificare.paleta_titlu')}</span>
            {cipuriSpeciale.map(cod=>{
                const s=schimburi.find(x=>x.cod===cod);
                return <button key={cod} type="button" className="cip-schimb" disabled={ocupat||!randuri.length||!s} title={s?`${s.denumire[i18n.language]||s.denumire.ro} · ${oraText(s.ora_start)}`:cod} onClick={()=>aplicaProgramSelectie(cod)}>{s&&<span className="mostra-program" style={{background:s.culoare_afisata}} aria-hidden="true"/>}{cod}</button>;
            })}
            <select aria-label={t('planificare.alege_program')} value={programAles} disabled={ocupat||!randuri.length} onChange={e=>{const cod=e.target.value;setProgramAles(cod);if(cod){aplicaProgramSelectie(cod);setProgramAles('');}}}>
                <option value="">{t('planificare.alege_program')}</option>
                {schimburi.filter(s=>s.activ&&programPlanificat(s)&&!cipuriSpeciale.includes(s.cod)).map(s=><option key={s.id} value={s.cod}>{s.cod} · {s.denumire[i18n.language]||s.denumire.ro}</option>)}
            </select>
            <button type="button" className="cip-schimb cip-sterge" disabled={ocupat||!randuri.length} onClick={()=>aplicaProgramSelectie('')}>{t('planificare.sterge_selectia')}</button>
            <button type="button" className="buton secundar" disabled={ocupat||!istoricInapoi.length} onClick={anuleazaPas}>{t('planificare.anuleaza_pas')}</button>
            <button type="button" className="buton secundar" disabled={ocupat||!istoricInainte.length} onClick={refaPas}>{t('planificare.refa_pas')}</button>
        </div>
            </div>
        </div>
        {numarFiltre>0&&<p className="plan-rezumat-filtre" role="status" data-plan-filtre>{t('plan_compact.rezultat_filtre',{numar:randuri.length})} {filtreActive.join(' · ')}</p>}
            <div className="comutator-mod" role="group" aria-label={t('planificare.mod_grila')}>
                <button type="button" className={mod==='grila'?'activ':''} onClick={()=>setMod('grila')}>{t('planificare.mod_grila')}</button>
                <button type="button" className={mod==='comparativ'?'activ':''} onClick={()=>setMod('comparativ')}>{t('planificare.mod_comparativ')}</button>
                <button type="button" className={mod==='sumar'?'activ':''} onClick={()=>setMod('sumar')}>{t('planificare.mod_sumar_angajat')}</button>
                <button type="button" className={mod==='acoperire'?'activ':''} onClick={()=>setMod('acoperire')}>{t('planificare.mod_acoperire')}</button>
                <button type="button" className={mod==='lista'?'activ':''} onClick={()=>setMod('lista')}>{t('planificare.mod_lista')}</button>
            </div>
            <div className="ui28-etapes" role="status">
                <span className="etapa-nesalvata">{sumarModificat?t('ui28.sumar_nesalvat'):t('ui28.etapa_nesalvata',{numar:modificari.size})}</span>
                <span className="etapa-plan">{t('ui28.etapa_plan',{numar:dePublicatTotal.length})}</span>
                <span className="etapa-publicata">{t('ui28.etapa_publicata',{numar:plan?.pozitii.filter(p=>p.activ&&p.stare==='PUBLICATA').length||0})}</span>
            </div>
        {cerereAbsente&&<FormularAbsente zi={null} lot={cerereAbsente.lot} date={date} absente={cerereAbsente.date} angajatImplicit={cerereAbsente.lot[0]?.angajat_id||''} ocupat={ocupat} eroare={eroare} inchide={()=>{setCerereAbsente(null);setEroare('');}} salveaza={salveazaAbsentePlan}/>}
        {mod==='grila'&&(()=>{
            // F07-T42 (D097): legenda culorilor pentru programele folosite in luna afisata.
            const folosite=[...new Set((plan?.pozitii??[]).filter(x=>x.activ).map(x=>x.schimb_id))].map(id=>schimburi.find(s=>s.id===id)).filter((s):s is datebaza.Schimb=>Boolean(s)).sort((a,b)=>a.cod.localeCompare(b.cod));
            return folosite.length>0&&<p className="legenda-programe" aria-label={t('planificare.legenda_programe')}><strong>{t('planificare.legenda_programe')}:</strong>{folosite.map(s=><span key={s.id} title={s.denumire[i18n.language]||s.denumire.ro}><i className="mostra-program" style={{background:s.culoare_afisata}} aria-hidden="true"/>{s.cod}</span>)}</p>;
        })()}


        {incalcariReguli.length > 0 && (
            <details className="alerta-reguli-planificare" role="alert" open>
                <summary className="antet-alerta-reguli">
                    <span>⚠️</span>
                    <strong>Restricții și reguli medicale încălcate ({incalcariReguli.length})</strong>
                    <button type="button" className="legatura" onClick={e=>{e.preventDefault();e.stopPropagation();setDialogReguli(true);}}>
                        ⚙️ Configurează reguli
                    </button>
                </summary>
                <ul className="lista-incalcari-reguli">
                    {incalcariReguli.slice(0, 5).map((inc, idx) => (
                        <li key={idx}>
                            <span className={`insigna-severitate ${inc.severitate.toLowerCase()}`}>{inc.severitate}</span>
                            <strong>{inc.nume}</strong>: {inc.mesaj}
                        </li>
                    ))}
                    {incalcariReguli.length > 5 && (
                        <li className="text-discret">...și încă {incalcariReguli.length - 5} atenționări medicale.</li>
                    )}
                </ul>
            </details>
        )}

        {randActiv&&dataActiva&&<div className="inspectie-celula" role="region" aria-label={t('planificare.inspectie_titlu')}>
            <div className="detalii-celula-activa"><SelectieRezumat persoane={randuri.slice(inceputRand,sfarsitRand+1)} deLa={zile[inceputZi]} panaLa={zile[sfarsitZi]} inline/>
                <strong>{numeAngajatFaraPrefix(randActiv)}</strong>
                <span>{dataAfisata(dataActiva)}{sarbatori.get(dataActiva)?` · ${sarbatori.get(dataActiva)}`:''}</span>
                {absentaActiva&&<span className="eticheta-contract">{absentaActiva.cod} ({t(`absente.${absentaActiva.cod}`)||absentaActiva.cod})</span>}
                {schimbActiv&&<span className="eticheta-intrare">{schimbActiv.cod} ({schimbActiv.denumire[i18n.language]||schimbActiv.denumire.ro}) · {t(`planificare.stare_${pozitieActiva?.stare||'NEPUBLICATA'}`)}</span>}
                {!schimbActiv&&!absentaActiva&&<span className="text-discret">{t('pontaj.inspectie_gol')}</span>}
                {avertismenteActiva&&avertismenteActiva.map((av,i)=><span key={i} className="inspectie-avertisment" title={av.mesaj}>⚠️ {av.mesaj}</span>)}
            </div>
        </div>}

        {eroare&&!editare&&!publicare&&<p role="alert" className="mesaj eroare">{eroare}</p>}
        {mesaj&&<p role="status" className="mesaj succes">{mesaj}</p>}

        {incarcare?<p role="status">{t('ui.incarcare')}</p>:plan&&mod==='grila'?<>
            <div className={`panou grila-container zoom-${zoomGrila}`} ref={grilaRef}>
                <table className="grila-planificare" aria-label={t('ui.planificare')}>
                    <thead>
                        <tr>
                            <th className="fix-nume">{t('ui.angajat')}</th>
                            <th className="fix-marca">{t('ui.marca')}</th>
                            {zile.map((data,z)=>{
                                const d=new Date(`${data}T12:00:00Z`),weekend=[0,6].includes(d.getUTCDay());
                                return <th key={data} className={sarbatori.has(data)?'zi-sarbatoare':weekend?'zi-weekend':''} title={sarbatori.get(data)||''} scope="col">
                                    <strong>{z+1}</strong><small>{formatData(i18n.language,{weekday:'short',timeZone:'UTC'}).format(d)}</small>
                                </th>;
                            })}
                            <th className="fix-total-ture">{t('planificare.total_ture')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {randuri.map((a,r)=>{
                            let totalTure=0;
                            return <tr key={a.id}>
                                <th scope="row" className="fix-nume">
                                    <div className="identitate-planificare">
                                        <strong>{numeAngajatFaraPrefix(a)}</strong>
                                        <button type="button" className="buton-sumar-angajat" aria-label={t('planificare.deschide_sumar')} title={t('planificare.deschide_sumar')} onClick={()=>setDialogSumar(a)}>📋</button>
                                    </div>
                                    {!a.activ&&<small>{t('ui.inactiv')}</small>}
                                    {a.categorie_program_id&&<small className="categorie-angajat">{date.categorii_program?.find(c=>c.id===a.categorie_program_id)?.denumire[i18n.language]||date.categorii_program?.find(c=>c.id===a.categorie_program_id)?.denumire.ro}</small>}
                                </th>
                                <td className="fix-marca">{a.marca}</td>
                                {zile.map((data,z)=>{
                                    if (!inContract(a, data)) return <td key={data} className="zi-fara-contract" title={t('planificare.motiv_in_afara_contractului')}>—</td>;
                                    const weekend=[0,6].includes(new Date(`${data}T12:00:00Z`).getUTCDay());
                                    const selectata=r>=inceputRand&&r<=sfarsitRand&&z>=inceputZi&&z<=sfarsitZi;
                                    const k=`${a.id}/${data}`;
                                    const absenta=absente.get(k);
                                    const p=getPozitieCelula(a.id,data);
                                    if(p&&p.activ)totalTure++;
                                    const schimb=p?schimburi.find(s=>s.id===p.schimb_id):undefined;
                                    const esteModificata=modificari.has(k);
                                    const avertismenteCelula=avertismenteHarta.get(k);
                                    const areAvertisment=Boolean(avertismenteCelula&&avertismenteCelula.length>0);
                                    const toate=(plan?.pozitii??[]).filter(x=>x.activ&&x.angajat_id===a.id&&x.data===data);
                                    const valoareAfisata=absenta?absenta.cod:toate.length>1?toate.map(x=>schimburi.find(s=>s.id===x.schimb_id)?.cod||'').sort().join('+'):schimb?schimb.cod:'';
                                    if(toate.length>1)totalTure+=toate.length-1;
                                    const stareClasa=p?`plan-${(p.stare||'nepublicata').toLowerCase()}`:'';
                                    // F07-T42 (D097): fundalul cu culoarea programului (primul, daca sunt mai multe); absenta isi pastreaza marcajul.
                                    const culoareProgram=!absenta&&p?.activ?(schimb??schimburi.find(s=>s.id===toate[0]?.schimb_id))?.culoare_afisata:undefined;

                                    return <td key={data} style={culoareProgram?{'--culoare-program':culoareProgram} as React.CSSProperties:undefined} className={`${sarbatori.has(data)?'zi-sarbatoare':weekend?'zi-weekend':''} ${culoareProgram?'celula-program':''} ${selectata?'celula-selectata':''} ${esteModificata?'celula-modificata':''} ${areAvertisment?'celula-atentie':''}`}>
                                        <input data-rand={r} data-zi={z} aria-label={`${numeAngajatFaraPrefix(a)} ${data}`}
                                            readOnly disabled={ocupat}
                                            className={`${absenta?'celula-absenta':''} ${stareClasa}`}
                                            value={valoareAfisata}
                                            title={[
                                                t('ui.tooltip_marca', {nume: `${numeAngajatFaraPrefix(a)}`, marca: a.marca || '—'}),
                                                t('ui.tooltip_data', {data}) + (weekend ? ` [${t('ui.tooltip_weekend')}]` : '') + (sarbatori.has(data) ? ` [${sarbatori.get(data)}]` : ''),
                                                t('ui.tooltip_schimb', {schimb: valoareAfisata || t('ui.tooltip_liber')}) + (schimb ? ` (${schimb.denumire[i18n.language] || schimb.denumire.ro}, ${durata(schimb.durata_minute, t)})` : ''),
                                                absenta ? `${t('absente.celula_protejata')}: ${absenta.cod}` : '',
                                                ...(avertismenteCelula ? avertismenteCelula.map(x => `⚠️ ${x.mesaj}`) : [])
                                            ].filter(Boolean).join(' · ')}
                                            onFocus={()=>{if(!ignoraFocusGrila.current)setSelectie({inceput:{rand:r,zi:z},sfarsit:{rand:r,zi:z}});}}
                                            onMouseDown={e=>{if(e.shiftKey){e.preventDefault();focalizeaza({rand:r,zi:z},true);}}}
                                            onMouseEnter={e=>{if(e.buttons===1&&!ocupat)setSelectie(s=>({...s,sfarsit:{rand:r,zi:z}}));}}
                                            onKeyDown={e=>taste(e,r,z)}/>
                                    </td>;
                                })}
                                <td className="fix-total-ture">{totalTure||'—'}</td>
                            </tr>;
                        })}
                    </tbody>
                </table>
                {!randuri.length && (
                    <div className="card-onboarding-gol" role="region" aria-label={t('ui.ghid_pornire')}>
                        <div className="simbol-gol">📅</div>
                        <h3>{t('planificare.gol_titlu')}</h3>
                        <p>{t('planificare.gol_descriere')}</p>
                        <div className="actiuni-onboarding-rapide">
                            <button type="button" className="buton secundar" onClick={() => setReincarcare(x => x + 1)}>
                                🔄 Reîncarcă planificarea
                            </button>
                            <button type="button" className="buton secundar" onClick={() => { setSectie(''); setDepartament(''); setCautare(''); setSectiune('TOATE'); }}>
                                Resetează filtrele secției
                            </button>
                        </div>
                    </div>
                )}
            </div>
            <p className="indiciu-grila">{t('planificare.indiciu')}</p>
        </>:plan&&mod==='comparativ'?<PanouComparativPlanificatVsRealizat
            an={an}
            luna={luna}
            angajati={randuri}
            plan={plan}
            schita={schita}
            schimburi={schimburi}
            sarbatori={sarbatori}
            absente={absente}
            zile={zile}
            onDeschidePontaj={onDeschidePontaj}
        />:plan&&mod==='acoperire'&&acoperire?<>
            <div className="panou panou-acoperire">
                <div className="antet-sectiune">
                    <h3>{t('planificare.acoperire_titlu')}</h3>
                    <p className="text-discret">{t('planificare.acoperire_descriere')}</p>
                </div>
                <div className="sumar-carduri-acoperire">
                    <div className="card-acoperire">
                        <span>{t('planificare.toate_zilele_nelucratoare')}</span>
                        <strong>{acoperire.total_zile_nelucratoare}</strong>
                    </div>
                    <div className="card-acoperire">
                        <span>{t('planificare.posturi_necesare')}</span>
                        <strong>{acoperire.total_posturi_necesar}</strong>
                    </div>
                    <div className={`card-acoperire ${acoperire.total_posturi_lipsa===0?'card-succes':''}`}>
                        <span>{t('planificare.post_acoperit')}</span>
                        <strong>{acoperire.total_posturi_acoperite} / {acoperire.total_posturi_necesar} ({acoperire.total_posturi_necesar>0?Math.round((acoperire.total_posturi_acoperite/acoperire.total_posturi_necesar)*100):100}%)</strong>
                    </div>
                    <div className={`card-acoperire ${acoperire.total_posturi_lipsa>0?'card-alerta':'card-succes'}`}>
                        <span>{t('planificare.status_incomplet')}</span>
                        <strong>{acoperire.total_posturi_lipsa}</strong>
                    </div>
                </div>
                <div className="filtre-planificare">
                    <label className="bifa"><input type="checkbox" checked={doarDeficit} onChange={e=>setDoarDeficit(e.target.checked)}/>{t('planificare.filtru_doar_deficit')}</label>
                </div>
                <div className="panou tabel-derulant">
                    <table className="tabel-acoperire">
                        <thead>
                            <tr>
                                <th>{t('planificare.data')}</th>
                                <th>{t('planificare.zile_libere_weekend')}</th>
                                {['G24','Z12','N12','IN9'].map(p=><th key={p}>{p}</th>)}
                                <th>{t('planificare.rezultat')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {acoperire.zile.filter(z=>!doarDeficit||!z.complet).map(z=>{
                                return <tr key={z.data} className={!z.complet?'rand-lipsa':''}>
                                    <td><strong><time dateTime={z.data}>{dataAfisata(z.data)}</time></strong></td>
                                    <td>
                                        {z.este_sarbatoare?<span className="eticheta-intrare">{z.denumire_sarbatoare}</span>:<span className="text-discret">{formatData(i18n.language,{weekday:'long',timeZone:'UTC'}).format(new Date(`${z.data}T12:00:00Z`))}</span>}
                                    </td>
                                    {['G24','Z12','N12','IN9'].map(cod=>{
                                        const angajatiAlocati=z.posturi?z.posturi[cod]:undefined;
                                        const esteLipsa=z.lipsuri&&z.lipsuri.includes(cod);
                                        return <td key={cod}>
                                            {angajatiAlocati&&angajatiAlocati.length>0?<div style={{display:'flex',flexDirection:'column',gap:'2px'}}>
                                                {angajatiAlocati.map(id=><span key={id} className="badge-post-acoperit">✓ {nume(id)}</span>)}
                                            </div>:esteLipsa?<span className="badge-post-lipsa">✕ {t('planificare.post_lipsa')}</span>:<span className="text-discret">—</span>}
                                        </td>;
                                    })}
                                    <td>
                                        {z.complet?<span className="stare-plan stare-plan-PUBLICATA">{t('planificare.status_complet')}</span>:<span className="stare-plan stare-plan-MODIFICATA">{t('planificare.posturi_neacoperite',{numar:z.lipsuri.length})}</span>}
                                    </td>
                                </tr>;
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </>:plan&&mod==='sumar'&&angajatActivSumar?<>
            <PanouSumarAngajat onModificari={setSumarModificat}
                angajat={angajatActivSumar}
                angajatiDisponibili={randuri}
                an={an}
                luna={luna}
                date={date}
                plan={plan}
                schimburi={schimburi}
                sarbatori={sarbatori}
                absente={absente}
                avertismenteEchitate={avertismenteEchitate}
                ocupat={ocupat}
                onSelectAngajat={id=>setAngajatSumarId(id)}
                salveazaPozitii={salveazaPozitiiLista}/>
        </>:plan&&mod==='sumar'?<p className="fara-rezultate" role="status">{t('ux30.fara_rezultate')}</p>:plan&&mod==='lista'?<>
            <div className="unelte-calendar actiuni-planificare">
                <button className="buton primar" disabled={ocupat} onClick={()=>{setEroare('');setEditare(new datebaza.PozitiePlanificare({id:'',angajat_id:'',data:`${an}-${String(luna).padStart(2,'0')}-01`,schimb_id:'',sectiune:sectiune==='TOATE'?'GARZI':sectiune,activ:true,revizie:'',stare:'NEPUBLICATA',publicat_la:''}));}}>{t('planificare.adauga')}</button>
                <p className="nota-calendar">{t('planificare.scop_publicare',{numar:pozitiiLista.filter(p=>p.activ).length})}</p>
            </div>
            <div className="panou tabel-derulant">
                <table className="tabel-planificare">
                    <thead>
                        <tr>
                            <th><input type="checkbox" aria-label={t('planificare.selecteaza_toate')} disabled={ocupat||!pozitiiLista.some(p=>p.activ)} checked={pozitiiLista.some(p=>p.activ)&&pozitiiLista.filter(p=>p.activ).every(p=>selectateLista.has(p.id))} onChange={e=>setSelectateLista(e.target.checked?new Set(pozitiiLista.filter(p=>p.activ).map(p=>p.id)):new Set())}/></th>
                            {['angajat','data','program','stare','actiuni'].map(c=><th key={c}>{t(c==='angajat'||c==='stare'||c==='actiuni'?`ui.${c}`:`planificare.${c}`)}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {pozitiiLista.map(p=><tr key={p.id} className={sarbatori.has(p.data)?'plan-zi-libera':[0,6].includes(new Date(`${p.data}T12:00:00Z`).getUTCDay())?'plan-weekend':''}>
                            <td><input type="checkbox" aria-label={t('planificare.selecteaza',{nume:nume(p.angajat_id),data:p.data})} checked={selectateLista.has(p.id)} disabled={ocupat||!p.activ} onChange={e=>setSelectateLista(v=>{const n=new Set(v);if(e.target.checked)n.add(p.id);else n.delete(p.id);return n;})}/></td>
                            <th scope="row">{nume(p.angajat_id)}</th>
                            <td>{p.data}{sarbatori.has(p.data)&&<small>{sarbatori.get(p.data)}</small>}</td>
                            <td>{textSchimb(p.schimb_id)}</td>
                            <td><span className={`stare-plan stare-plan-${p.stare}`}>{t(`planificare.stare_${p.stare}`)}</span>{p.publicat_la&&<small>{formateazaDataSigura(p.publicat_la, i18n.language, {dateStyle:'short',timeStyle:'short'})}</small>}</td>
                            <td><div className="actiuni-rand"><button className="legatura" disabled={ocupat||!p.activ} onClick={()=>{setEroare('');setEditare(p);}}>{t('ui.editeaza')}</button><button className="legatura discreta" disabled={ocupat} onClick={async()=>{if(await confirmaActiune(t(p.activ?'planificare.confirma_retragerea':'planificare.confirma_reactivarea')+(p.activ?' '+t('continuitate.retragere_plan'):'')))void salveazaPozitiiLista([new datebaza.PozitiePlanificare({...p,activ:!p.activ})]);}}>{t(p.activ?'planificare.retrage':'ui.reactiveaza')}</button></div></td>
                        </tr>)}
                    </tbody>
                </table>
                {!pozitiiLista.length&&<p className="fara-rezultate">{t('planificare.fara_pozitii')}</p>}
            </div>
        </>:null}

        {dialogSumar&&<Dialog titlu={t('planificare.sumar_angajat_titlu',{nume:`${numeAngajatFaraPrefix(dialogSumar)}`})} ocupat={ocupat} permiteMaximizare={true} inchide={()=>{if(!sumarModificat) setDialogSumar(null);else void confirmaParasire().then(da=>{if(da)setDialogSumar(null);});}}>
            <div className="corp-dialog corp-dialog-sumar">
                <PanouSumarAngajat onModificari={setSumarModificat}
                    angajat={dialogSumar}
                    an={an}
                    luna={luna}
                    date={date}
                    plan={plan}
                    schimburi={schimburi}
                    sarbatori={sarbatori}
                    absente={absente}
                    avertismenteEchitate={avertismenteEchitate}
                    ocupat={ocupat}
                    salveazaPozitii={salveazaPozitiiLista}/>
            </div>
        </Dialog>}

        {editare&&<FormularPlanificare key={editare.id||'nou'} pozitie={editare} an={an} luna={luna} date={date} schimburi={schimburi} sarbatori={sarbatori} ocupat={ocupat} eroare={eroare} inchide={()=>{setEditare(null);setEroare('');}} salveaza={salveazaPozitiiLista}/>}

        {publicare&&<Dialog titlu={t('planificare.titlu_publicare',{sectiune:sectiune==='TOATE'?t('planificare.publicare_toate'):t(`planificare.sectiune_${sectiune}`)})} ocupat={ocupat} permiteMaximizare={true} inchide={()=>{setPublicare(null);setEroare('');}}>
            <div className="corp-dialog previzualizare-publicare">
                <div className="mesaj" data-domeniu="publicare" role="status">
                    <p><strong>{t('domeniu.publicare_perioada', {perioada: `${String(publicare.cerere.luna).padStart(2, '0')}.${publicare.cerere.an}`, sectiune: publicare.cerere.sectiune === 'TOATE' ? t('planificare.publicare_toate') : t(`planificare.sectiune_${publicare.cerere.sectiune}`)})}</strong></p>
                    <p>{t('domeniu.publicare_indiciu')}</p>
                    <p>{t('domeniu.publicare_rezumat', {pozitii: publicare.rezultat.randuri.length, persoane: new Set(publicare.rezultat.randuri.map(r => r.angajat_id)).size, ascunse: new Set(publicare.rezultat.randuri.filter(r => !randuri.some(a => a.id === r.angajat_id)).map(r => r.angajat_id)).size})}</p>
                </div>
                <p>{t('planificare.publicare_indiciu')}</p>
                {eroare&&<p role="alert" className="mesaj eroare">{eroare}</p>}
                <p>{t('planificare.prioritate_publicare')}</p><p className="ui28-efecte">{t('ui28.total_efective',{numar:publicare.rezultat.randuri.filter(r=>r.stare!=='BLOCATA').reduce((s,r)=>s+(r.pontaje_efective||0),0)})}</p>
                <p><strong>{t('planificare.rezumat_publicare',{publicabile:publicare.rezultat.publicabile,identice:publicare.rezultat.identice,blocate:publicare.rezultat.blocate})}</strong></p>
                <div className="tabel-derulant">
                    <table>
                        <thead>
                            <tr>{['angajat','data','inainte','dupa','rezultat'].map(c=><th key={c}>{t(c==='angajat'?'ui.angajat':`planificare.${c}`)}</th>)}</tr>
                        </thead>
                        <tbody>
                            {publicare.rezultat.randuri.map(r=><tr key={r.pozitie_id}>
                                <th scope="row">{nume(r.angajat_id)} / {date.angajati.find(a=>a.id===r.angajat_id)?.marca}</th>
                                <td><time dateTime={r.data}>{dataAfisata(r.data)}</time></td>
                                <td>{r.inainte||'—'}{r.pontaje_efective>0&&<small>{t('planificare.efective_retrase',{numar:r.pontaje_efective})}</small>}</td>
                                <td>{textSchimb(r.schimb_id)}</td>
                                <td>{t(`planificare.publicare_${r.stare}`)}{r.motiv&&<small>{t(`planificare.motiv_${r.motiv}`)}</small>}</td>
                            </tr>)}
                        </tbody>
                    </table>
                </div>
            </div>
            <footer className="subsol-dialog">
                <button className="buton secundar" disabled={ocupat} onClick={()=>{setPublicare(null);setEroare('');}}>{t('ui.anuleaza')}</button>
                <button className="buton primar" disabled={ocupat||!(publicare.rezultat.publicabile+publicare.rezultat.identice)} onClick={()=>void publica()}>{t('planificare.publica_eligibile',{numar:publicare.rezultat.publicabile+publicare.rezultat.identice})}</button>
            </footer>
        </Dialog>}

        {raportGarzi&&<Dialog titlu={t('planificare.previzualizare_garzi')} permiteMaximizare={true} ocupat={ocupat} inchide={()=>setRaportGarzi(null)}>
            <div className="corp-dialog">
                <div className="unelte-calendar" style={{marginBottom:'0.75rem'}}>
                    <p role="status">
                        {t('rapoarte.generat',{randuri:raportGarzi.document?.randuri.length??0,versiune:raportGarzi.document?.versiune_raport??1,revizie:raportGarzi.document?.revizie_model??''})} · {t('rapoarte.numar_pagini',{numar:raportGarzi.pagini})}
                    </p>
                    <div className="actiuni-calendar">
                        <button type="button" className="buton secundar" disabled={ocupat} onClick={()=>void gestioneazaPDFGarzi(false)}>{t('rapoarte.salveaza_pdf')}</button>
                        <button type="button" className="buton primar" disabled={ocupat} onClick={()=>void gestioneazaPDFGarzi(true)}>{t('rapoarte.tipareste')}</button>
                    </div>
                </div>
                {urlPDF&&<iframe className="previzualizare-pdf" style={{width:'100%',height:'70vh',minHeight:'500px',border:'1px solid var(--culoare-chenar,#ccc)',borderRadius:'4px'}} src={`${urlPDF}#view=FitH`} title={t('planificare.previzualizare_garzi')}/>}
            </div>
            <footer className="subsol-dialog">
                <button type="button" className="buton secundar" disabled={ocupat} onClick={()=>setRaportGarzi(null)}>{t('planificare.inchide_raport')}</button>
            </footer>
        </Dialog>}

        {dialogReguli && <DialogConfigurareReguli inchide={()=>setDialogReguli(false)} onSalvat={()=>setReincarcare(x=>x+1)} />}
    </section>;
}

function PanouSumarAngajat({
    angajat,
    angajatiDisponibili,
    an,
    luna,
    date,
    plan,
    schimburi,
    sarbatori,
    absente,
    avertismenteEchitate,
    ocupat,
    onSelectAngajat,
    salveazaPozitii,onModificari
}:{
    angajat:datebaza.Angajat;
    angajatiDisponibili?:datebaza.Angajat[];
    an:number;
    luna:number;
    date:datebaza.Date;
    plan:datebaza.PlanificareLuna|null;
    schimburi:datebaza.Schimb[];
    sarbatori:Map<string,string>;
    absente:Map<string,datebaza.ZiAbsenta>;
    avertismenteEchitate:calcul.AvertismentEchitate[];
    ocupat:boolean;
    onSelectAngajat?:(id:string)=>void;
    salveazaPozitii:(p:datebaza.PozitiePlanificare[])=>Promise<boolean>;
    onModificari?:(modificat:boolean)=>void;
}) {
    const {t,i18n}=useTranslation();
    const [modificariLocale,setModificariLocale]=useState<Map<string,datebaza.PozitiePlanificare>>(new Map());
    const secventa=useRef(0);
    useEffect(()=>{onModificari?.(modificariLocale.size>0);return()=>onModificari?.(false);},[modificariLocale,onModificari]);
    const ultima=new Date(Date.UTC(an,luna,0)).getUTCDate();
    const zile=Array.from({length:ultima},(_,i)=>`${an}-${String(luna).padStart(2,'0')}-${String(i+1).padStart(2,'0')}`);
    const categorie=date.categorii_program?.find(c=>c.id===angajat.categorie_program_id);
    const programePermise=schimburi.filter(s=>!motivProgramExclus(s,categorie));
    const pozitii=new Map<string,datebaza.PozitiePlanificare>();
    for(const p of plan?.pozitii??[])if(p.angajat_id===angajat.id&&p.activ)pozitii.set(p.id,p);
    for(const [k,p] of modificariLocale)pozitii.set(k,p);
    const active=[...pozitii.entries()].filter(([,p])=>p.activ);
    const totalMinute=active.reduce((n,[,p])=>n+(schimburi.find(s=>s.id===p.schimb_id)?.durata_minute||0),0);
    function modifica(k:string,p:datebaza.PozitiePlanificare){setModificariLocale(m=>new Map(m).set(k,p));}
    function adauga(data:string){
        modifica(`nou-${++secventa.current}`,new datebaza.PozitiePlanificare({id:'',angajat_id:angajat.id,data,schimb_id:'',sectiune:'GARZI',activ:true,revizie:'',stare:'NEPUBLICATA',publicat_la:''}));
    }
    async function salveaza(){
        if(ocupat)return false;
        const lot=[...modificariLocale.values()].filter(p=>p.id||p.activ);
        if(lot.some(p=>p.activ&&!p.schimb_id))return false;
        if(lot.length&&!await salveazaPozitii(lot))return false;
        setModificariLocale(new Map());return true;
    }
    useSalvareParasire('sumar-plan',modificariLocale.size,salveaza,()=>setModificariLocale(new Map()));
    return <div className="panou-sumar-angajat">
        <div className="antet-sumar-angajat">
            <div>{angajatiDisponibili&&onSelectAngajat?<select aria-label={t('ui.angajat')} value={angajat.id} disabled={ocupat} onChange={async e=>{const id=e.target.value;if(!modificariLocale.size||await confirmaParasire())onSelectAngajat(id);}}>{angajatiDisponibili.map(a=><option key={a.id} value={a.id}>{numeAngajat(a)} ? {a.marca}</option>)}</select>:<strong>{numeAngajatFaraPrefix(angajat)} ? {angajat.marca}</strong>}</div>
            <div>{t('planificare.total_ture_planificate')}: <strong>{active.length}</strong> ? {t('planificare.total_ore_planificate')}: <strong>{durata(totalMinute,t)}</strong></div>
            {modificariLocale.size>0&&<button className="buton primar" disabled={ocupat||active.some(([,p])=>!p.schimb_id)} onClick={()=>void salveaza()}>{t('ui.salveaza')} ({modificariLocale.size})</button>}
        </div>
        <p>{t('planificare.multiple_indiciu')}</p>
        <details className="detalii-configurare programe-excluse"><summary>{t('ui28.programe_excluse',{numar:schimburi.filter(p=>motivProgramExclus(p,categorie)).length})}</summary><p>{t('ui28.programe_indiciu')}</p><ul>{schimburi.filter(p=>motivProgramExclus(p,categorie)).map(p=><li key={p.id}><strong>{p.cod}</strong>: {t('ui28.exclus_'+motivProgramExclus(p,categorie))}</li>)}</ul><button type="button" className="legatura" disabled={modificariLocale.size>0} onClick={()=>window.dispatchEvent(new CustomEvent('pontix-configurare',{detail:'schimburi'}))}>{t('ui28.deschide_schimburi')}</button><button type="button" className="legatura" onClick={()=>window.dispatchEvent(new CustomEvent('pontix-ajutor-contextual',{detail:'schimburi'}))}>{t('ajutor.buton')}</button></details>
        {avertismenteEchitate.filter(a=>a.angajat_id===angajat.id).map((a,i)=><p key={i}>{a.data}: {a.mesaj}</p>)}
        <div className="panou tabel-derulant"><table className="tabel-sumar-angajat">
            <thead><tr><th>{t('planificare.data')}</th><th>{t('planificare.tip_zi')}</th><th>{t('planificare.program')}</th><th>{t('planificare.durata')}</th><th>{t('planificare.actiune')}</th></tr></thead>
            <tbody>{zile.filter(d=>inContract(angajat,d)).map(d=>{
                const absenta=absente.get(`${angajat.id}/${d}`);
                const weekend=[0,6].includes(new Date(`${d}T12:00:00Z`).getUTCDay());
                const lista=active.filter(([,p])=>p.data===d).sort((a,b)=>(schimburi.find(s=>s.id===a[1].schimb_id)?.ora_start||0)-(schimburi.find(s=>s.id===b[1].schimb_id)?.ora_start||0));
                return <tr key={d} className={sarbatori.has(d)?'plan-zi-libera':weekend?'plan-weekend':''}>
                    <td><strong>{d}</strong><br/>{formatData(i18n.language,{weekday:'short',timeZone:'UTC'}).format(new Date(`${d}T12:00:00Z`))}</td>
                    <td>{sarbatori.get(d)||(weekend?t('ui.tooltip_weekend'):t('planificare.lucratoare'))}</td>
                    <td>{absenta?<span>{absenta.cod}</span>:lista.map(([k,p])=>{const pr=schimburi.find(s=>s.id===p.schimb_id);return <div key={k} className="programe-zi-item">
                        <select aria-label={`${t('planificare.program')} ${d} ${k}`} disabled={ocupat} value={p.schimb_id} onChange={e=>{const pr=schimburi.find(s=>s.id===e.target.value);modifica(k,new datebaza.PozitiePlanificare({...p,schimb_id:e.target.value,sectiune:pr&&inSectiune(pr,'DUPA_AMIAZA')?'DUPA_AMIAZA':'GARZI'}));}}>
                            <option value="">{t('planificare.alege_program')}</option>{programePermise.filter(pr=>!(pr.tip==='NORMAL'&&pr.regim==='LUCRATOARE'&&(weekend||sarbatori.has(d)))).map(pr=><option key={pr.id} value={pr.id}>{pr.cod} ? {pr.denumire[i18n.language]||pr.denumire.ro} ? {oraText(pr.ora_start)}</option>)}
                            {pr&&!programePermise.some(s=>s.id===pr.id)&&<option value={pr.id} disabled>{pr.cod}</option>}
                        </select>
                        <button type="button" className="legatura" disabled={ocupat} onClick={()=>modifica(k,new datebaza.PozitiePlanificare({...p,activ:false}))}>{t('planificare.sterge_selectia')}</button>
                    </div>;})}</td>
                    <td>{lista.map(([k,p])=><div key={k}>{durata(schimburi.find(s=>s.id===p.schimb_id)?.durata_minute||0,t)}</div>)}</td>
                    <td>{!absenta&&<button type="button" className="buton secundar" disabled={ocupat||!programePermise.length} onClick={()=>adauga(d)}>{t('planificare.adauga_program_zi')}</button>}</td>
                </tr>;
            })}</tbody>
        </table></div>
    </div>;
}

function FormularPlanificare({pozitie,an,luna,date,schimburi,sarbatori,ocupat,eroare,inchide,salveaza}:{pozitie:datebaza.PozitiePlanificare;an:number;luna:number;date:datebaza.Date;schimburi:datebaza.Schimb[];sarbatori:Map<string,string>;ocupat:boolean;eroare:string;inchide:()=>void;salveaza:(p:datebaza.PozitiePlanificare[])=>Promise<boolean>}) {
    const {t,i18n}=useTranslation();
    const [angajat,setAngajat]=useState(pozitie.angajat_id);
    const [schimb,setSchimb]=useState(pozitie.schimb_id);
    const [deLa,setDeLa]=useState(pozitie.data);
    const [panaLa,setPanaLa]=useState(pozitie.data);
    const [excluse,setExcluse]=useState<Set<string>>(new Set());
    const [validare,setValidare]=useState('');
    const initial=useRef(JSON.stringify([angajat,schimb,deLa,panaLa,[]]));
    const renunta=async()=>{if(!ocupat&&(initial.current===JSON.stringify([angajat,schimb,deLa,panaLa,[...excluse]])||await confirmaActiune(t('ui.renunta'))))inchide();};
    const prima=`${an}-${String(luna).padStart(2,'0')}-01`,ultima=`${an}-${String(luna).padStart(2,'0')}-${new Date(Date.UTC(an,luna,0)).getUTCDate()}`;
    const programePentru=(id:string)=>{const a=date.angajati.find(a=>a.id===id),c=date.categorii_program?.find(c=>c.id===a?.categorie_program_id);return schimburi.filter(s=>s.activ&&inSectiune(s,pozitie.sectiune)&&(!c||(c.activ&&c.schimburi_id.includes(s.id))));};
    const programe=programePentru(angajat);
    const zile=Array.from({length:new Date(Date.UTC(an,luna,0)).getUTCDate()},(_,i)=>`${an}-${String(luna).padStart(2,'0')}-${String(i+1).padStart(2,'0')}`).filter(d=>d>=deLa&&d<=panaLa);

    return <Dialog titlu={t(pozitie.id?'planificare.editeaza':'planificare.adauga')} ocupat={ocupat} inchide={renunta}>
        <form onSubmit={e=>{
            e.preventDefault();setValidare('');const selectate=zile.filter(d=>!excluse.has(d));
            if(!angajat||!schimb||!selectate.length){setValidare(t('planificare.campuri_obligatorii'));return;}
            const s=schimburi.find(x=>x.id===schimb);
            const sect=s&&inSectiune(s,'DUPA_AMIAZA')?'DUPA_AMIAZA':'GARZI';
            void salveaza(selectate.map(data=>new datebaza.PozitiePlanificare({...pozitie,angajat_id:angajat,schimb_id:schimb,sectiune:sect,data})));
        }}>
            <div className="corp-dialog">
                {(validare||eroare)&&<p role="alert" className="mesaj eroare">{validare||eroare}</p>}
                <fieldset className="campuri" disabled={ocupat}>
                    <label className="latime-completa">{t('ui.angajat')}<select name="plan_angajat" required disabled={Boolean(pozitie.id)} value={angajat} onChange={e=>{const id=e.target.value;setAngajat(id);const lista=programePentru(id);setSchimb(lista.some(s=>s.id===schimb)?schimb:lista.find(s=>s.cod===(pozitie.sectiune==='GARZI'?'G24':'S7'))?.id||lista[0]?.id||'');}}><option value="">{t('planificare.alege_angajat')}</option>{date.angajati.filter(a=>a.activ&&(programePentru(a.id).length||a.id===angajat)).map(a=><option key={a.id} value={a.id}>{numeAngajat(a)} · {a.marca}</option>)}</select></label>
                    <label className="latime-completa">{t('planificare.program')}<select name="plan_schimb" required value={schimb} onChange={e=>setSchimb(e.target.value)}><option value="">{t('planificare.alege_program')}</option>{programe.map(s=><option key={s.id} value={s.id}>{s.cod} · {s.denumire[i18n.language]||s.denumire.ro} · {oraText(s.ora_start)} · {durata(s.durata_minute,t)}</option>)}</select><small>{t('planificare.programe_indiciu')}</small></label>
                    <label>{t('absente.de_la')}<input name="plan_de_la" type="date" min={prima} max={ultima} required disabled={Boolean(pozitie.id)} value={deLa} onChange={e=>{setDeLa(e.target.value);if(e.target.value>panaLa)setPanaLa(e.target.value);setExcluse(new Set());}}/></label>
                    <label>{t('absente.pana_la')}<input name="plan_pana_la" type="date" min={deLa} max={ultima} required disabled={Boolean(pozitie.id)} value={panaLa} onChange={e=>{setPanaLa(e.target.value);setExcluse(new Set());}}/></label>
                </fieldset>
                {!pozitie.id&&<><button type="button" className="legatura" disabled={ocupat} onClick={()=>setExcluse(new Set(zile.filter(d=>sarbatori.has(d)||[0,6].includes(new Date(`${d}T12:00:00Z`).getUTCDay()))))}>{t('planificare.selecteaza_lv')}</button><div className="zile-absenta">{zile.map(d=><label key={d} className={sarbatori.has(d)?'zi-sarbatoare':[0,6].includes(new Date(`${d}T12:00:00Z`).getUTCDay())?'zi-weekend':''}><input type="checkbox" disabled={ocupat} checked={!excluse.has(d)} onChange={e=>setExcluse(v=>{const n=new Set(v);if(e.target.checked)n.delete(d);else n.add(d);return n;})}/>{d}{sarbatori.get(d)?` · ${sarbatori.get(d)}`:''}</label>)}</div></>}
            </div>
            <footer className="subsol-dialog">
                <button type="button" className="buton secundar" disabled={ocupat} onClick={renunta}>{t('ui.anuleaza')}</button>
                <button className="buton primar" disabled={ocupat}>{t('planificare.salveaza_plan')}</button>
            </footer>
        </form>
    </Dialog>;
}

function PanouComparativPlanificatVsRealizat({
    an,
    luna,
    angajati,
    plan,
    schita,
    schimburi,
    sarbatori,
    absente,
    zile,
    onDeschidePontaj
}:{
    an: number;
    luna: number;
    angajati: datebaza.Angajat[];
    plan: datebaza.PlanificareLuna | null;
    schita: datebaza.SchitaLuna | null;
    schimburi: datebaza.Schimb[];
    sarbatori: Map<string, string>;
    absente: Map<string, datebaza.ZiAbsenta>;
    zile: string[];
    onDeschidePontaj: (an: number, luna: number) => void;
}) {
    const {t, i18n} = useTranslation();
    const [doarDiscrepante, setDoarDiscrepante] = useState(false);
    const [filtruNume, setFiltruNume] = useState('');

    const oreSchimb = useMemo(() => {
        const m = new Map<string, number>();
        for (const s of schimburi) {
            const h = Math.round(s.durata_minute / 60);
            m.set(s.cod.toUpperCase(), h);
            m.set(s.id, h);
        }
        return m;
    }, [schimburi]);

    const codSchimbID = useMemo(() => {
        const m = new Map<string, string>();
        for (const s of schimburi) {
            m.set(s.id, s.cod);
        }
        return m;
    }, [schimburi]);

    const planHarta = useMemo(() => {
        const m = new Map<string, string>();
        for (const p of plan?.pozitii ?? []) {
            if (p.activ) {
                const k=`${p.angajat_id}/${p.data}`;m.set(k,[...(m.get(k)?.split('+')||[]),codSchimbID.get(p.schimb_id)||p.schimb_id].sort().join('+'));
            }
        }
        return m;
    }, [plan, codSchimbID]);

    const realHarta = useMemo(() => {
        const m = new Map<string, string>();
        for (const c of schita?.celule ?? []) {
            if (c.valoare && c.valoare.trim()) {
                m.set(`${c.angajat_id}/${c.data}`, c.valoare.trim());
            }
        }
        return m;
    }, [schita]);

    const dateComparate = useMemo(() => {
        let totalPlan = 0;
        let totalReal = 0;
        let totalDisc = 0;
        let angajatiCuDisc = 0;

        const randuri = angajati.filter(a => a.activ).map(a => {
            let orePlanAng = 0;
            let oreRealAng = 0;
            let discAng = 0;

            const celuleZile = zile.map(data => {
                const k = `${a.id}/${data}`;
                const pVal = planHarta.get(k) || '';
                const rVal = realHarta.get(k) || '';
                const ab = absente.get(k);

                const pOre = pVal ? pVal.split('+').reduce((n,c)=>n+(oreSchimb.get(c.toUpperCase())||0),0) : 0;
                let rOre = 0;
                if (rVal) {
                    rOre = rVal.split('+').reduce((n,c)=>n+(oreSchimb.get(c.toUpperCase())||(Number(c)||0)),0);
                }

                let stare = 'liber';
                if (ab) {
                    stare = 'absenta';
                    if (pVal) discAng++;
                } else if (!pVal && !rVal) {
                    stare = 'liber';
                } else if (pVal && rVal) {
                    if (pVal.toUpperCase().split('+').sort().join('+') === rVal.toUpperCase().split('+').sort().join('+')) {
                        stare = 'identic';
                    } else {
                        stare = 'modificat';
                        discAng++;
                    }
                } else if (pVal && !rVal) {
                    stare = 'neefectuat';
                    discAng++;
                } else {
                    stare = 'neplanificat';
                    discAng++;
                }

                orePlanAng += pOre;
                oreRealAng += rOre;

                return {
                    data,
                    pVal,
                    pOre,
                    rVal: ab ? ab.cod : rVal,
                    rOre,
                    stare,
                };
            });

            const difOre = oreRealAng - orePlanAng;
            totalPlan += orePlanAng;
            totalReal += oreRealAng;
            totalDisc += discAng;
            if (discAng > 0 || difOre !== 0) {
                angajatiCuDisc++;
            }

            return {
                angajat: a,
                orePlanAng,
                oreRealAng,
                difOre,
                discAng,
                celuleZile,
            };
        });

        return {
            randuri,
            totalPlan,
            totalReal,
            difTotal: totalReal - totalPlan,
            totalDisc,
            angajatiCuDisc,
        };
    }, [angajati, zile, planHarta, realHarta, absente, oreSchimb]);

    const randuriFiltrate = useMemo(() => {
        return dateComparate.randuri.filter(r => {
            if (doarDiscrepante && r.discAng === 0 && r.difOre === 0) return false;
            if (filtruNume.trim()) {
                const q = normalizat(filtruNume.trim());
                const text = normalizat(`${numeAngajatFaraPrefix(r.angajat)} ${r.angajat.marca}`);
                if (!text.includes(q)) return false;
            }
            return true;
        });
    }, [dateComparate.randuri, doarDiscrepante, filtruNume]);

    return (
        <div className="panou panou-comparativ" role="region" aria-label={t('planificare.mod_comparativ')}>
            <div className="carduri-comparativ">
                <div className="card-comp">
                    <span>{t('planificare.total_ore_planificate')}</span>
                    <strong>{dateComparate.totalPlan}h</strong>
                </div>
                <div className="card-comp">
                    <span>{t('planificare.total_ore_realizate')}</span>
                    <strong>{dateComparate.totalReal}h</strong>
                </div>
                <div className={`card-comp ${dateComparate.difTotal > 0 ? 'pozitiv' : dateComparate.difTotal < 0 ? 'negativ' : ''}`}>
                    <span>{t('planificare.variatie_globala')}</span>
                    <strong>{dateComparate.difTotal > 0 ? `+${dateComparate.difTotal}h` : `${dateComparate.difTotal}h`}</strong>
                </div>
                <div className={`card-comp ${dateComparate.angajatiCuDisc > 0 ? 'negativ' : 'pozitiv'}`}>
                    <span>{t('planificare.angajati_cu_discrepante')}</span>
                    <strong>{dateComparate.angajatiCuDisc} / {dateComparate.randuri.length}</strong>
                </div>
            </div>

            <div className="unelte-grila" style={{justifyContent: 'space-between', marginBottom: 0}}>
                <div style={{display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap'}}>
                    <input
                        type="text"
                        placeholder={t('ui.cautare_indiciu')}
                        value={filtruNume}
                        onChange={e => setFiltruNume(e.target.value)}
                        style={{width: '220px'}}
                    />
                    <label className="bifa">
                        <input
                            type="checkbox"
                            checked={doarDiscrepante}
                            onChange={e => setDoarDiscrepante(e.target.checked)}
                        />
                        {t('planificare.doar_discrepante')}
                    </label>
                </div>
                <div style={{display: 'flex', gap: '8px'}}>
                    <button type="button" className="buton secundar" onClick={() => onDeschidePontaj(an, luna)}>
                        👁 {t('planificare.deschide_pontaj')}
                    </button>
                    <button type="button" className="buton secundar" onClick={() => window.print()}>
                        🖨️ {t('rapoarte.tipareste')}
                    </button>
                </div>
            </div>

            <div className="legenda-comparativ">
                <span className="item-legenda"><span className="insigna-comp identic">Z7</span> {t('planificare.legenda_identic')}</span>
                <span className="item-legenda"><span className="insigna-comp modificat">Z7➔G24</span> {t('planificare.legenda_modificat')}</span>
                <span className="item-legenda"><span className="insigna-comp neplanificat">+Z12</span> {t('planificare.legenda_neplanificat')}</span>
                <span className="item-legenda"><span className="insigna-comp neefectuat">Z12➔—</span> {t('planificare.legenda_neefectuat')}</span>
                <span className="item-legenda"><span className="insigna-comp absenta">CO</span> {t('planificare.legenda_absenta')}</span>
            </div>

            <div className="tabel-derulant grila-container">
                <table className="tabel-comparativ grila-pontaj">
                    <thead>
                        <tr>
                            <th className="fix-angajat-comp">{t('ui.angajat')}</th>
                            <th className="fix-ore-comp">{t('planificare.ore_plan')}</th>
                            <th className="fix-ore-comp">{t('planificare.ore_real')}</th>
                            <th className="fix-ore-comp">{t('planificare.diferenta')}</th>
                            {zile.map(d => {
                                const zi = parseInt(d.slice(-2), 10);
                                const weekend = [0, 6].includes(new Date(`${d}T12:00:00Z`).getUTCDay());
                                return (
                                    <th key={d} className={sarbatori.has(d) ? 'zi-sarbatoare' : weekend ? 'zi-weekend' : ''}>
                                        {zi}
                                    </th>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {randuriFiltrate.map(r => (
                            <tr key={r.angajat.id}>
                                <th scope="row" className="fix-angajat-comp">
                                    <div className="identitate">
                                        <span className="avatar" aria-hidden="true">{r.angajat.prenume.charAt(0)}{r.angajat.nume.charAt(0)}</span>
                                        <span><strong>{numeAngajatFaraPrefix(r.angajat)}</strong><small>{r.angajat.marca}</small></span>
                                    </div>
                                </th>
                                <td className="fix-ore-comp">{r.orePlanAng}h</td>
                                <td className="fix-ore-comp">{r.oreRealAng}h</td>
                                <td className={`fix-ore-comp ${r.difOre > 0 ? 'dif-pozitiv' : r.difOre < 0 ? 'dif-negativ' : ''}`}>
                                    {r.difOre > 0 ? `+${r.difOre}h` : `${r.difOre}h`}
                                </td>
                                {r.celuleZile.map(c => {
                                    const weekend = [0, 6].includes(new Date(`${c.data}T12:00:00Z`).getUTCDay());
                                    return (
                                        <td key={c.data} className={sarbatori.has(c.data) ? 'zi-sarbatoare' : weekend ? 'zi-weekend' : ''}>
                                            {c.stare === 'liber' && <span className="text-discret">—</span>}
                                            {c.stare === 'identic' && <span className="insigna-comp identic" title={`${t('planificare.legenda_identic')}: ${c.rVal}`}>{c.rVal}</span>}
                                            {c.stare === 'modificat' && <span className="insigna-comp modificat" title={t('planificare.comp_modificat', {plan: c.pVal, real: c.rVal})}>{c.pVal}➔{c.rVal}</span>}
                                            {c.stare === 'neplanificat' && <span className="insigna-comp neplanificat" title={t('planificare.comp_neplanificat', {real: c.rVal})}>+{c.rVal}</span>}
                                            {c.stare === 'neefectuat' && <span className="insigna-comp neefectuat" title={t('planificare.comp_neefectuat', {plan: c.pVal})}>{c.pVal}➔—</span>}
                                            {c.stare === 'absenta' && <span className="insigna-comp absenta" title={t('planificare.comp_absenta', {cod: c.rVal})}>{c.rVal}</span>}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
                {!randuriFiltrate.length && <p className="fara-rezultate">{t('pontaj.fara_angajati')}</p>}
            </div>
        </div>
    );
}

function DialogConfigurareReguli({
    inchide,
    onSalvat,
}: {
    inchide: () => void;
    onSalvat: () => void;
}) {
    const {t} = useTranslation();
    const [reguli, setReguli] = useState<calcul.RegulaConfigurabila[]>([]);
    const [incarcare, setIncarcare] = useState(true);
    const [salvand, setSalvand] = useState(false);
    const [mesaj, setMesaj] = useState('');
    const [eroare, setEroare] = useState('');

    useEffect(() => {
        let activ = true;
        ListaReguliConfigurabile().then(r => {
            if (!activ) return;
            if (r.eroare) {
                setEroare(t(r.eroare.cod,r.eroare.param??{}));
            } else {
                setReguli(r.reguli ?? []);
            }
        }).catch(() => {
            if (activ) setEroare(t('planificare.reguli_eroare_citire'));
        }).finally(() => {
            if (activ) setIncarcare(false);
        });
        return () => { activ = false; };
    }, []);

    const actualizeazaRegula = (id: string, camp: keyof calcul.RegulaConfigurabila, val: any) => {
        setReguli(prev => prev.map(reg => reg.id === id ? { ...reg, [camp]: val } : reg));
    };

    const stergeRegula = async (reg: calcul.RegulaConfigurabila) => {
        if (!(await confirmaActiune(t('planificare.confirma_stergere_regula', {nume: reg.denumire})))) return;
        setSalvand(true); setMesaj(''); setEroare('');
        try {
            const r = await StergeRegulaConfigurabila(reg.id);
            if (r.eroare) setEroare(t(r.eroare.cod, r.eroare.param ?? {}));
            else { setReguli(r.reguli ?? []); setMesaj(t('planificare.regula_stearsa')); onSalvat(); }
        } catch {
            setEroare(t('planificare.reguli_eroare_salvare'));
        } finally {
            setSalvand(false);
        }
    };

    const salveazaTot = async () => {
        setSalvand(true);
        setMesaj('');
        setEroare('');
        try {
            for (const r of reguli) {
                const resp = await SalveazaRegulaConfigurabila(r);
                if (resp.eroare) {
                    setEroare(t(resp.eroare.cod,resp.eroare.param??{}));
                    setSalvand(false);
                    return;
                }
            }
            setMesaj(t('planificare.reguli_salvate'));
            onSalvat();
        } catch {
            setEroare(t('planificare.reguli_eroare_salvare'));
        } finally {
            setSalvand(false);
        }
    };

    return (
        <Dialog titlu={`⚙️ ${t('planificare.reguli_titlu')}`} permiteMaximizare={true} ocupat={salvand} inchide={inchide}>
            <div className="corp-dialog" style={{ maxHeight: '75vh', overflowY: 'auto' }}>
                <p className="descriere-ajutor">
                    {t('planificare.reguli_descriere')}
                </p>
                {mesaj && <p className="mesaj-succes" role="status">{mesaj}</p>}
                {eroare && <p className="eroare-formular" role="alert">{eroare}</p>}
                {incarcare ? <p className="incarcare">{t('ui.incarcare')}</p> : (
                    <div className="grila-reguli-configurabile">
                        {reguli.map(reg => (
                            <div key={reg.id} className={`card-regula-config ${reg.activ ? 'activa' : 'inactiva'}`}>
                                <div className="antet-regula">
                                    <label className="eticheta-comutator">
                                        <input
                                            type="checkbox"
                                            checked={reg.activ}
                                            onChange={e => actualizeazaRegula(reg.id, 'activ', e.target.checked)}
                                        />
                                        <strong>{reg.denumire}</strong>
                                    </label>
                                    <span className="cod-regula">[{reg.cod}]</span>
                                    {/* F11-T23: stergerea definitiva a unei reguli, cu confirmare. */}
                                    <button type="button" className="legatura" disabled={salvand} onClick={() => void stergeRegula(reg)}>{t('ui.sterge')}</button>
                                </div>
                                <p className="descriere-regula">{reg.descriere}</p>
                                <div className="parametri-regula">
                                    <label>
                                        <span>{t('planificare.severitate')}</span>
                                        <select
                                            value={reg.severitate}
                                            onChange={e => actualizeazaRegula(reg.id, 'severitate', e.target.value)}
                                        >
                                            <option value="AVERTISMENT">{t('planificare.severitate_avertisment')}</option>
                                            <option value="BLOCANT">{t('planificare.severitate_blocant')}</option>
                                        </select>
                                    </label>
                                    {reg.valoare_numerica > 0 && (
                                        <label>
                                            <span>{t('planificare.valoare_limita')}</span>
                                            <input
                                                type="number"
                                                min={1}
                                                max={100}
                                                value={reg.valoare_numerica}
                                                onChange={e => actualizeazaRegula(reg.id, 'valoare_numerica', parseInt(e.target.value, 10) || 0)}
                                            />
                                        </label>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <footer className="subsol-dialog">
                <button type="button" className="buton secundar" disabled={salvand} onClick={inchide}>{t('ui.inchide')}</button>
                <button type="button" className="buton primar" disabled={salvand || incarcare} onClick={salveazaTot}>{t('planificare.salveaza_modificarile')}</button>
            </footer>
        </Dialog>
    );
}
