import assert from 'node:assert/strict';

export function simularePlanificareCompacta() {
    const api=window.go.main.App,citeste=api.DateInitiale;
    api.DateInitiale=async()=>{const r=await citeste();r.date.angajati.forEach(a=>{a.categorie_program_id='program-mixt';});return r;};
    api.PrevizualizeazaPublicarePlan=async c=>{
        window.__cererePlanCompact=c;
        const p=await api.CitestePlanificare(c.an,c.luna);
        const randuri=p.planificare.pozitii.filter(p=>c.pozitii_id.includes(p.id)).map(p=>({pozitie_id:p.id,angajat_id:p.angajat_id,data:p.data,schimb_id:p.schimb_id,stare:'NOUA',inainte:'',pontaje_efective:0}));
        return {publicare:{randuri,publicabile:randuri.length,identice:0,blocate:0,token:'plan-compact'}};
    };
}

export async function verificaPlanificareCompacta({cdp,evalueaza,asteapta,apasa,completeaza,cataloage,limba,captura}) {
    const t=k=>cataloage[limba][k];
    await asteapta(()=>evalueaza("Boolean(document.querySelector('.lista-angajati'))"),'Aplicatie lipsa');
    if(limba==='en')await evalueaza("document.documentElement.setAttribute('data-theme','dark')");
    await evalueaza(`(async()=>{
        const api=window.go.main.App,d=(await api.DateInitiale()).date,s=(await api.ListaSchimburi()).schimburi;
        await api.SalveazaPlanificare(2026,10,d.angajati.slice(0,2).map((a,i)=>({id:'compact-'+i,angajat_id:a.id,data:'2026-10-01',schimb_id:s.find(s=>s.cod===(i?'S7':'G24')).id,sectiune:i?'DUPA_AMIAZA':'GARZI',activ:true,stare:'NEPUBLICATA',revizie:''})));
    })()`);
    await apasa(t('ui.planificare'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('.grila-planificare input'))"),'Grila lipsa');
    await completeaza('input[name=an_planificare]','2026');
    await evalueaza("document.querySelector('.unelte-perioada form').requestSubmit()");
    await completeaza('select[name=luna_planificare]','10');
    await asteapta(()=>evalueaza("document.querySelector('.grila-planificare input').value==='G24'"),'Planul de proba lipseste');
    const masuri={};
    for(const [latime,inaltime] of [[1024,640],[1440,900]]) {
        await cdp('Emulation.setDeviceMetricsOverride',{width:latime,height:inaltime,deviceScaleFactor:1,mobile:false});
        await evalueaza("window.scrollTo(0,0);document.querySelector('.modul-planificare .grila-container').scrollTo(0,0)");
        const m=await evalueaza(`(()=>{const g=document.querySelector('.modul-planificare .grila-container'),b=g.getBoundingClientRect(),h=g.querySelector('thead').getBoundingClientRect();return {latime:innerWidth,inaltime:innerHeight,pagina:document.documentElement.scrollHeight,orizontal:document.documentElement.scrollWidth>innerWidth,grilaSus:Math.round(b.top),grilaJos:Math.round(b.bottom),antet:Math.round(h.height),inaltimeRand:Math.round(g.querySelector('tbody tr').getBoundingClientRect().height),randuri:[...g.querySelectorAll('tbody tr')].filter(r=>{const p=r.getBoundingClientRect();return p.top>=h.bottom-1&&p.bottom<=Math.min(b.bottom-10,innerHeight)}).length}})()`);
        masuri[latime]=m;
        await captura('planificare-'+latime+'.png');
        assert(m.randuri>=5,'Randuri complete vizibile: '+JSON.stringify(m));
        assert(m.pagina<=inaltime+1,'Pagina deruleaza: '+JSON.stringify(m));
        assert.equal(m.orizontal,false);
        assert.equal(await evalueaza("document.querySelector('#plan-panou-filtre').hidden"),true);
        assert.equal(await evalueaza("document.querySelector('#plan-panou-editare').hidden"),true);
        await evalueaza("document.querySelector('.modul-planificare .grila-container').scrollTo(400,200)");
        const fixe=await evalueaza(`(()=>{const g=document.querySelector('.modul-planificare .grila-container').getBoundingClientRect(),h=document.querySelector('.grila-planificare thead th').getBoundingClientRect(),n=document.querySelector('.grila-planificare tbody .fix-nume').getBoundingClientRect();return {top:Math.round(h.top-g.top),left:Math.round(n.left-g.left)}})()`);
        assert(Math.abs(fixe.top)<=2&&Math.abs(fixe.left)<=2,'Antet/nume nefixate: '+JSON.stringify(fixe));
    }
    await cdp('Emulation.setDeviceMetricsOverride',{width:1024,height:640,deviceScaleFactor:1,mobile:false});
    await evalueaza("document.querySelector('.modul-planificare .grila-container').scrollTo(0,0)");
    await evalueaza("document.querySelector('.modul-planificare .meniu-mai-multe').open=true");
    for(const [cheie,latime] of [['ux30.compact',44],['ux30.aerisit',62],['ux30.normal',52]]){
        await apasa(t(cheie));
        assert.equal(await evalueaza("Math.round(document.querySelector('.grila-planificare thead th:nth-child(3)').getBoundingClientRect().width)"),latime,'Densitatea nu schimba latimea zilelor');
    }
    await evalueaza("document.querySelector('.modul-planificare .meniu-mai-multe').open=false");
    await apasa(t('plan_compact.panou_filtre'));
    await asteapta(()=>evalueaza("!document.querySelector('#plan-panou-filtre').hidden"),'Panou filtre lipsa');
    await completeaza('select[name=filtru_pozitie]','EXECUTIE');
    await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
    await asteapta(()=>evalueaza("document.querySelector('#plan-panou-filtre').hidden"),'Escape nu inchide filtrele');
    assert.equal(await evalueaza("document.activeElement?.getAttribute('aria-controls')"),'plan-panou-filtre','Focusul nu revine pe Filtre');
    assert((await evalueaza("document.querySelector('[data-plan-filtre]').textContent")).includes(t('structura.executie')),'Valoarea filtrului este ascunsa');
    await captura('planificare-filtre-active.png');
    // Resetarea pastreaza luna si domeniul publicarii.
    await completeaza('select[aria-label="'+t('planificare.sectiuni')+'"]','GARZI');
    await apasa((await evalueaza("document.querySelector('button[aria-controls=plan-panou-filtre]').textContent")).trim());
    await apasa(t('plan_compact.reseteaza_filtre'));
    assert.equal(await evalueaza("document.querySelector('select[name=luna_planificare]').value"),'10');
    assert.equal(await evalueaza(`document.querySelector(${JSON.stringify('select[aria-label="'+t('planificare.sectiuni')+'"]')}).value`),'GARZI');
    await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
    await completeaza('select[aria-label="'+t('planificare.sectiuni')+'"]','TOATE');
    await apasa(t('plan_compact.panou_filtre'));
    const punct=await evalueaza("(()=>{const r=document.querySelector('h1').getBoundingClientRect();return {x:r.left+8,y:r.top+8}})()");
    await cdp('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...punct});
    await cdp('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...punct});
    await asteapta(()=>evalueaza("document.querySelector('#plan-panou-filtre').hidden"),'Clicul exterior nu inchide panoul');
    // Tastatura extinde selectia la doua persoane, fara a schimba celula pe deschiderea editorului.
    await evalueaza("document.querySelector('.grila-planificare input[data-rand=\"0\"][data-zi=\"4\"]').focus()");
    await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowDown',code:'ArrowDown',windowsVirtualKeyCode:40,modifiers:8});
    assert.equal(await evalueaza("document.querySelectorAll('.grila-planificare td.celula-selectata').length"),2);
    await apasa(t('plan_compact.panou_editare'));
    await apasa('G24');
    const valori=()=>evalueaza("[0,1].map(r=>document.querySelector('.grila-planificare input[data-rand=\"'+r+'\"][data-zi=\"4\"]').value)");
    assert.deepEqual(await valori(),['G24','G24']);
    await apasa(t('planificare.anuleaza_pas'));assert.deepEqual(await valori(),['','']);
    await apasa(t('planificare.refa_pas'));assert.deepEqual(await valori(),['G24','G24']);
    await captura('planificare-editare.png');
    await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
    assert.equal(await evalueaza("document.activeElement?.getAttribute('aria-controls')"),'plan-panou-editare');
    await apasa(t('planificare.salveaza_grila'));
    await asteapta(()=>evalueaza("!document.querySelector('.grila-planificare .celula-modificata')"),'Salvarea nu s-a terminat');
    await apasa(t('planificare.previzualizeaza'));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('[data-domeniu=publicare]'))"),'Publicare lipsa');
    assert.equal(await evalueaza('window.__cererePlanCompact.pozitii_id.length'),4,'Selectia a restrans publicarea');
    assert((await evalueaza("document.querySelector('[data-domeniu=publicare]').textContent")).includes('10.2026'));
    await apasa(t('ui.anuleaza'));
    await evalueaza("document.querySelector('.modul-planificare .meniu-mai-multe').open=true;document.querySelector('.modul-planificare .meniu-mai-multe summary').focus()");
    await captura('planificare-meniu.png');
    await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
    assert.equal(await evalueaza("document.querySelector('.modul-planificare .meniu-mai-multe').open"),false);
    assert.equal(await evalueaza("document.activeElement?.tagName"),'SUMMARY');
    await apasa(t('planificare.mod_lista'));
    assert.equal(await evalueaza("document.querySelector('.modul-planificare').classList.contains('vedere-grila')"),false,'Lista a ramas blocata la inaltimea grilei');
    return masuri;
}
