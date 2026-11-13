import assert from 'node:assert/strict';

// F16-T51: persoane ascunse de filtre, confirmare fara scriere prematura si domeniu lunar.
export async function verificaDomeniuOperatii({cdp,evalueaza,asteapta,apasa,completeaza,cataloage,limba,captura}) {
    const t = k => cataloage[limba][k];
    const mesaj = (k,p) => t(k).replace(/{{(\w+)}}/g,(_,c)=>String(p[c]));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('.lista-angajati'))"),'Lista lipsa');
    if(limba==='en') await evalueaza("document.documentElement.setAttribute('data-theme','dark')");
    const persoane = await evalueaza(`(async()=>{
        const api=window.go.main.App,r=await api.DateInitiale();
        window.__domeniu={atribuiri:[],publicari:[],inchideri:[],esec:true};
        api.AtribuieCategorieProgramLot=async(ids,categorie)=>{
            window.__domeniu.atribuiri.push({ids,categorie});
            if(window.__domeniu.esec)return {eroare:{cod:'date.eroare'}};
            return {date:r.date};
        };
        return r.date.angajati.filter(a=>a.activ).slice(0,2).map(a=>({id:a.id,marca:a.marca}));
    })()`);
    assert.equal(persoane.length,2);
    await evalueaza("[...document.querySelectorAll('.lista-angajati tbody .coloana-selectie input')].slice(0,2).forEach(e=>e.click())");
    await completeaza('.cautare input',persoane[0].marca);
    const selectie=mesaj('domeniu.selectie_lot',{total:2,vizibile:1,ascunse:1});
    await asteapta(()=>evalueaza(`document.querySelector('.numar-selectati')?.textContent===${JSON.stringify(selectie)}`),'Selectia ascunsa nu este explicata');
    await completeaza('select[aria-label="'+t('ui.atribuie_categorie_lot')+'"]','program-mixt');
    await apasa(t('domeniu.verifica_lot'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('[data-domeniu=categorie]'))"),'Confirmare categorie lipsa');
    const textCategorie=await evalueaza("document.querySelector('[data-domeniu=categorie]').textContent");
    for(const p of persoane)assert(textCategorie.includes(p.marca),'Lipseste persoana din confirmare: '+p.marca);
    assert(textCategorie.includes(t('domeniu.ascuns_filtre')));
    assert.equal(await evalueaza('window.__domeniu.atribuiri.length'),0,'Deschiderea dialogului a scris date');
    await captura('categorie-ascunsa.png');
    await apasa(t('ui.anuleaza'));
    assert.equal(await evalueaza('window.__domeniu.atribuiri.length'),0,'Anularea a scris date');
    assert.equal(await evalueaza("document.querySelector('.numar-selectati').textContent"),selectie,'Anularea a pierdut selectia');
    await apasa(t('domeniu.verifica_lot'));
    await apasa(t('domeniu.confirma_categorie'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('[data-domeniu=categorie] [role=alert]'))"),'Eroarea nu este in dialog');
    assert.equal(await evalueaza("document.querySelectorAll('[data-domeniu=categorie] li').length"),2,'Eroarea a pierdut lista');
    await evalueaza('window.__domeniu.esec=false');
    await apasa(t('domeniu.confirma_categorie'));
    await asteapta(()=>evalueaza("!document.querySelector('dialog[open]') && !document.querySelector('.bara-actiuni-lot')"),'Succesul nu a inchis confirmarea');
    const atribuiri=await evalueaza('window.__domeniu.atribuiri');
    assert.equal(atribuiri.length,2);
    for(const a of atribuiri){assert.deepEqual(a.ids,persoane.map(p=>p.id));assert.equal(a.categorie,'program-mixt');}

    // Doua persoane, doua sectiuni de program; filtrul lasa vizibila numai prima.
    await evalueaza(`(()=>{
        const api=window.go.main.App;
        api.CitestePlanificare=async(an,luna)=>{
            const schimburi=(await api.ListaSchimburi()).schimburi;
            const pozitii=${JSON.stringify(persoane)}.map((a,i)=>({id:'domeniu-'+i,angajat_id:a.id,data:an+'-'+String(luna).padStart(2,'0')+'-01',schimb_id:schimburi.find(s=>s.cod===(i?'S7':'G24')).id,sectiune:i?'DUPA_AMIAZA':'GARZI',activ:true,stare:'NEPUBLICATA',revizie:'1'}));
            window.__domeniu.pozitii=pozitii;
            return {planificare:{an,luna,stare:'DESCHISA',pozitii}};
        };
        api.PrevizualizeazaPublicarePlan=async c=>{
            window.__domeniu.cerere=c;
            const randuri=window.__domeniu.pozitii.filter(p=>c.pozitii_id.includes(p.id)).map(p=>({pozitie_id:p.id,angajat_id:p.angajat_id,data:p.data,schimb_id:p.schimb_id,stare:'NOUA',inainte:'',pontaje_efective:0}));
            const publicare={randuri,publicabile:randuri.length,identice:0,blocate:0,token:'domeniu'};
            window.__domeniu.publicare=publicare;
            return {publicare};
        };
        api.PublicaPlanificare=async c=>{window.__domeniu.publicari.push(c);return {publicare:window.__domeniu.publicare}};
        api.SeteazaStareLuna=async(an,luna,stare,motiv)=>{window.__domeniu.inchideri.push({an,luna,stare,motiv});return {stare:{an,luna,stare,motiv}}};
    })()`);
    await apasa(t('ui.planificare'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('input[name=cautare_planificare]'))"),'Planificare lipsa');
    await completeaza('.unelte-perioada input[type=number]','2026');
    await evalueaza("document.querySelector('.unelte-perioada form').requestSubmit()");
    await completeaza('select[name=luna_planificare]','10');
    await completeaza('input[name=cautare_planificare]',persoane[0].marca);
    await completeaza('select[aria-label="'+t('planificare.sectiuni')+'"]','TOATE');
    await apasa(t('planificare.previzualizeaza'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('[data-domeniu=publicare]'))"),'Domeniu publicare lipsa');
    assert.equal(await evalueaza("window.__domeniu.cerere.pozitii_id.length"),2,'Filtrul a restrans publicarea');
    assert((await evalueaza("document.querySelector('[data-domeniu=publicare]').textContent")).includes(mesaj('domeniu.publicare_rezumat',{pozitii:2,persoane:2,ascunse:1})));
    assert((await evalueaza("document.querySelector('[data-domeniu=publicare]').textContent")).includes('10.2026'));
    assert.equal(await evalueaza('window.__domeniu.publicari.length'),0);
    await captura('publicare-filtrata.png');
    await apasa(t('ui.anuleaza'));
    await completeaza('select[aria-label="'+t('planificare.sectiuni')+'"]','GARZI');
    await apasa(t('planificare.previzualizeaza'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('[data-domeniu=publicare]'))"),'Sectiune publicare lipsa');
    assert.deepEqual(await evalueaza('window.__domeniu.cerere.pozitii_id'),['domeniu-0'],'Sectiunea de program nu limiteaza domeniul');
    await apasa(mesaj('planificare.publica_eligibile',{numar:1}));
    await asteapta(()=>evalueaza("!document.querySelector('dialog[open]')"),'Publicarea nu a inchis dialogul');
    assert.equal(await evalueaza('window.__domeniu.publicari.length'),1);

    await apasa(t('ui.pontaj'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('input[name=cautare_pontaj]'))"),'Pontaj lipsa');
    await completeaza('.unelte-perioada input[type=number]','2026');
    await evalueaza("document.querySelector('.unelte-perioada form').requestSubmit()");
    await completeaza('select[aria-label="'+t('pontaj.luna')+'"]','10');
    await completeaza('input[name=cautare_pontaj]',persoane[0].marca);
    await apasa('🔒 '+t('pontaj.inchide_luna'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('[data-domeniu=luna]'))"),'Domeniu luna lipsa');
    assert.equal(await evalueaza("document.querySelector('[data-domeniu=luna]').textContent"),mesaj('domeniu.luna_intreaga',{perioada:'10.2026'}));
    assert((await evalueaza("document.querySelector('dialog[open]').textContent")).includes(mesaj('domeniu.luna_vizibile',{numar:1})));
    assert.equal(await evalueaza('window.__domeniu.inchideri.length'),0);
    await captura('inchidere-filtrata.png');
    await apasa(t('ui.anuleaza'));
    assert.equal(await evalueaza('window.__domeniu.inchideri.length'),0);
    await apasa('🔒 '+t('pontaj.inchide_luna'));
    await apasa(t('pontaj.inchide_luna'));
    await asteapta(()=>evalueaza("!document.querySelector('dialog[open]')"),'Inchiderea nu s-a finalizat');
    const inchideri=await evalueaza('window.__domeniu.inchideri');
    assert.equal(inchideri.length,1);
    assert.equal(inchideri[0].an,2026);assert.equal(inchideri[0].luna,10);assert.equal(inchideri[0].stare,'INCHISA');
}
