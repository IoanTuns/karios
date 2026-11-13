import assert from 'node:assert/strict';

export function simulareFiltreAbsenteCriterii() {
    const api=window.go.main.App,initiale=api.DateInitiale,absente=api.CitesteAbsente,citesteConfig=api.CitesteConfiguratiePontaj;
    const probe=window.__probeFiltre={salvari:[],scrieriAbsente:0};
    api.DateInitiale=async()=>{
        const r=await initiale();
        r.date.departamente=[{id:'filtre-a',sectie_id:'',denumire:{ro:'Compartiment A',en:'Department A'}},{id:'filtre-b',sectie_id:'',denumire:{ro:'Compartiment B',en:'Department B'}}];
        r.date.angajati.forEach((a,i)=>{a.conducere=i===0;a.departament_id=i===1?'filtre-b':'filtre-a';});
        probe.persoane=r.date.angajati.slice(0,2).map(a=>({id:a.id,marca:a.marca}));
        probe.total=r.date.angajati.length;
        return r;
    };
    api.CitesteAbsente=async an=>{
        const r=await absente(an),[a,b]=probe.persoane;
        r.absente.zile=an===2026?[
            {angajat_id:a.id,data:'2026-10-05',cod:'CO',activ:true,stare_aprobare:'APROBATA',nr_inregistrare:'CERERE-A',revizie:'1'},
            {angajat_id:a.id,data:'2026-10-06',cod:'CM',activ:true,stare_aprobare:'IN_ASTEPTARE',nr_inregistrare:'CERERE-B',revizie:'1'},
            {angajat_id:b.id,data:'2026-10-05',cod:'CO',activ:true,stare_aprobare:'APROBATA',nr_inregistrare:'CERERE-C',revizie:'1'},
            {angajat_id:a.id,data:'2026-10-07',cod:'CO',activ:false,stare_aprobare:'APROBATA',nr_inregistrare:'CERERE-D',revizie:'1'}
        ]:[];
        return r;
    };
    api.SalveazaAbsente=async()=>{probe.scrieriAbsente++;throw new Error('Filtrarea nu trebuie sa scrie absente');};
    let configuratie;
    api.CitesteConfiguratiePontaj=async()=>{
        const r=await citesteConfig();
        configuratie??={...r.configuratie,conditionate:[{grup_id:'',functie_id:'',contract_id:'',pozitie:'CONDUCERE',garda:'',activ:true,regula:{coloana:'T',sursa:'TOTAL_ORE',coduri:[],factor_sutimi:100,numai_aprobate:false}}]};
        probe.original=structuredClone(configuratie);
        return {...r,configuratie:structuredClone(configuratie)};
    };
    api.SalveazaConfiguratiePontaj=async c=>{
        probe.salvari.push(structuredClone(c));configuratie=structuredClone(c);
        return api.CitesteConfiguratiePontaj();
    };
}

export async function verificaFiltreAbsenteCriterii({evalueaza,asteapta,apasa,completeaza,cataloage,limba,captura}) {
    const t=k=>cataloage[limba][k];
    const mesaj=(k,p)=>t(k).replace(/{{(\w+)}}/g,(_,c)=>String(p[c]));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('.lista-angajati'))"),'Aplicatie lipsa');
    if(limba==='en')await evalueaza("document.documentElement.setAttribute('data-theme','dark')");
    const persoane=await evalueaza('window.__probeFiltre.persoane');
    await apasa(t('ui.absente'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('.modul-absente .unelte-perioada'))"),'Absente lipsa');
    await completeaza('.modul-absente .unelte-perioada input[type=number]','2026');
    await evalueaza("document.querySelector('.modul-absente .unelte-perioada form').requestSubmit()");
    await apasa(t('absente.sectiune_toate'));
    await asteapta(()=>evalueaza("document.querySelectorAll('.tabel-absente tbody tr').length===3"),'Date fictive lipsa');
    const sumarInitial=await evalueaza("document.querySelector('.sumar-absente tbody').textContent");
    await completeaza('select[name=angajat_evidenta]',persoane[0].id);
    await completeaza('select[name=categorie_evidenta]','MEDICAL');
    await completeaza('select[name=aprobare_evidenta]','IN_ASTEPTARE');
    await completeaza('input[name=cautare_absente]','CERERE-B');
    await asteapta(()=>evalueaza("document.querySelectorAll('.tabel-absente tbody tr').length===1"),'Combinatia filtrelor nu restrange lista');
    assert((await evalueaza("document.querySelector('.tabel-absente tbody').textContent")).includes('CERERE-B'));
    assert.equal(await evalueaza("document.querySelector('.sumar-absente tbody').textContent"),sumarInitial,'Filtrele listei au schimbat soldurile');
    assert.equal(await evalueaza("document.querySelectorAll('.panou-gantt-absente tbody tr').length"),10,'Filtrele listei au restrans Gantt');
    assert((await evalueaza("document.querySelector('[data-filtre-evidenta]').textContent")).includes('CERERE-B'));
    await apasa(t('absente.vedere_cereri'));
    // Aceeasi cerere ramane in vederea grupata; nicio cerere a celeilalte persoane.
    const cereri=await evalueaza("document.querySelector('.tabel-cereri-absente tbody').textContent");
    assert(cereri.includes('CERERE-B'));
    assert(!cereri.includes('CERERE-A')&&!cereri.includes('CERERE-C'));
    await apasa(t('absente.vedere_zile'));
    await completeaza('select[name=angajat_sumar]',persoane[1].id);
    assert.equal(await evalueaza("document.querySelectorAll('.sumar-absente tbody tr').length"),1);
    assert((await evalueaza("document.querySelector('.sumar-absente tbody').textContent")).includes(persoane[1].marca));
    assert((await evalueaza("document.querySelector('.tabel-absente tbody').textContent")).includes('CERERE-B'),'Sumarul a schimbat lista');
    await completeaza('select[name=gantt_compartiment]','filtre-b');
    assert.equal(await evalueaza("document.querySelectorAll('.panou-gantt-absente tbody tr').length"),1);
    assert((await evalueaza("document.querySelector('.panou-gantt-absente tbody').textContent")).includes(persoane[1].marca));
    assert((await evalueaza("document.querySelector('.tabel-absente tbody').textContent")).includes('CERERE-B'));
    assert.equal(await evalueaza('window.__probeFiltre.scrieriAbsente'),0);
    await evalueaza("document.querySelector('[data-filtre-evidenta]').scrollIntoView({block:'center'})");
    await captura('filtre-evidenta.png');
    await completeaza('select[name=aprobare_evidenta]','APROBATA');
    assert.equal(await evalueaza("document.querySelectorAll('.tabel-absente tbody tr').length"),0,'Filtrele contradictorii nu produc lista goala');
    await apasa(t('filtre_absente.reseteaza_evidenta'));
    assert.equal(await evalueaza("document.querySelectorAll('.tabel-absente tbody tr').length"),3);
    assert.equal(await evalueaza("document.querySelector('select[name=angajat_sumar]').value"),persoane[1].id);
    assert.equal(await evalueaza("document.querySelector('select[name=gantt_compartiment]').value"),'filtre-b');
    await completeaza('select[name=filtru_stare_zile_absenta]','INACTIVE');
    assert((await evalueaza("document.querySelector('.tabel-absente tbody').textContent")).includes('CERERE-D'));
    await apasa(t('filtre_absente.reseteaza_evidenta'));
    assert.equal(await evalueaza("document.querySelector('select[name=filtru_stare_zile_absenta]').value"),'ACTIVE');
    await apasa(t('filtre_absente.reseteaza_sumar'));
    assert.equal(await evalueaza("document.querySelector('.sumar-absente tbody').textContent"),sumarInitial);
    await completeaza('select[name=gantt_scara]','10');
    await evalueaza("document.querySelector('input[name=gantt_suprapuneri]').click()");
    assert.equal(await evalueaza("document.querySelectorAll('.panou-gantt-absente tbody tr').length"),0);
    await apasa(t('filtre_absente.reseteaza_gantt'));
    assert.equal(await evalueaza("document.querySelectorAll('.panou-gantt-absente tbody tr').length"),10);
    assert.equal(await evalueaza("document.querySelector('select[name=gantt_scara]').value"),'10','Resetarea filtrelor a schimbat scara');
    await apasa(t('absente.sectiune_gantt'));
    assert.equal(await evalueaza("document.querySelectorAll('.filtre-absente,select[name=angajat_sumar]').length"),0,'Filtre straine in Gantt');
    await apasa(t('absente.sectiune_sumar'));
    assert.equal(await evalueaza("document.querySelectorAll('.filtre-absente,.panou-gantt-absente').length"),0,'Filtre straine in sumar');
    await apasa(t('absente.sectiune_zile'));
    assert.equal(await evalueaza("document.querySelectorAll('.tabel-absente tbody tr').length"),3);

    await apasa(t('ui.setari'));await apasa(t('ui.reguli_pontaj'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('[data-criterii-regula]'))"),'Criterii lipsa');
    const textInitial=await evalueaza("document.querySelector('[data-criterii-regula]').textContent");
    assert(textInitial.includes(t('criterii.regula_titlu')));
    const original=await evalueaza('window.__probeFiltre.original');
    const total=await evalueaza('window.__probeFiltre.total');
    assert(textInitial.includes(mesaj('criterii.regula_restransa',{numar:1,total})));
    assert(!textInitial.includes(t('ui28.filtre_avansate').split('{{')[0]),'Editorul numeste criteriile filtre');
    assert.equal(await evalueaza('window.__probeFiltre.salvari.length'),0);
    await evalueaza("document.querySelector('[data-criterii-regula]').scrollIntoView({block:'start'});window.scrollBy(0,-90)");
    await captura('criterii-restranse.png');
    await apasa(t('criterii.goleste'));
    assert.equal(await evalueaza("document.querySelector('[data-criterii-regula] select[name=filtru_pozitie]').value"),'');
    assert((await evalueaza("document.querySelector('[data-criterii-regula]').textContent")).includes(mesaj('criterii.regula_toate',{numar:total,total})));
    assert.equal(await evalueaza('window.__probeFiltre.salvari.length'),0,'Eliminarea criteriilor a salvat implicit');
    await captura('criterii-fara-restrictii.png');
    await apasa(t('ui.salveaza'));
    await asteapta(()=>evalueaza('window.__probeFiltre.salvari.length===1'),'Salvare criterii lipsa');
    const salvat=await evalueaza('window.__probeFiltre.salvari[0]');
    const regula=salvat.conditionate[0];
    assert.equal(regula.pozitie,'');assert.equal(regula.activ,true);
    assert.deepEqual(regula.regula,{coloana:'T',sursa:'TOTAL_ORE',coduri:[],factor_sutimi:100,numai_aprobate:false},'Criteriile au schimbat calculul regulii');
    assert.deepEqual({...salvat,conditionate:[]},{...original,conditionate:[]},'Editorul criteriilor a schimbat alte optiuni');
    assert.equal(await evalueaza('window.__probeFiltre.scrieriAbsente'),0);
}
