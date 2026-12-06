import assert from 'node:assert/strict';
export function simulareOreCod(){
 const api=window.go.main.App,citeste=api.DateInitiale,salveaza=api.SalveazaSchita,pregateste=api.PregatesteRaport;
 let initializat=false;
 window.__salvariOreCod=[];window.__exporturiOreCod=[];
 api.SalveazaSchita=async(...args)=>{
  window.__salvariOreCod.push(args);
  if(window.__esecSalvareOreCod)return {eroare:{cod:'date.eroare'}};
  return salveaza(...args);
 };
 api.ExportaPontajExcelCuExcluderi=async(...args)=>{
  window.__exporturiOreCod.push({args,ciorne:JSON.parse(localStorage.getItem('pontix-test')).ciorne});
  return {anulat:true};
 };
 api.PregatesteRaport=async c=>{window.__cerereOreCod=c;const r=await pregateste(c);window.__documentOreCod=r.document;return r;};
 api.DateInitiale=async()=>{const r=await citeste();r.date.angajati.forEach(a=>{a.categorie_program_id='program-mixt';});
  if(!initializat){initializat=true;const id=r.date.angajati[0].id;
   await salveaza(2026,10,['Z7','S7','@M240','Z7+S7'].map((valoare,i)=>({angajat_id:id,data:'2026-10-0'+(i+1),valoare,revizie:''})));
   await api.SalveazaAbsente([{angajat_id:id,data:'2026-10-05',cod:'CO',activ:true,stare_aprobare:'APROBATA',revizie:''}],2026);
  }return r;
 };
}
async function verificaColoaneFixe({cdp,evalueaza}, selector, pozitii) {
 for(const latime of [1024, 700, 420]){
  await cdp('Emulation.setDeviceMetricsOverride',{width:latime,height:640,deviceScaleFactor:1,mobile:false});
  const masuri=await evalueaza(`(()=>{
   const tabel=document.querySelector(${JSON.stringify(selector)});
   const container=tabel.parentElement;
   container.scrollLeft=360;
   return {derulare:container.scrollLeft, decalaje:[tabel.tHead.rows[0],tabel.tBodies[0].rows[0]].map(rand=>{
    const celule=${JSON.stringify(pozitii)}.map(i=>rand.cells[i].getBoundingClientRect());
    return celule.slice(1).map((celula,i)=>celula.left-celule[i].right);
   })};
  })()`);
  assert(masuri.derulare>0,`${selector} la ${latime}px nu s-a derulat`);
  for(const decalaj of masuri.decalaje.flat()){
   assert(Math.abs(decalaj)<=1,`${selector} la ${latime}px: decalaj de ${decalaj}px între coloanele fixe`);
  }
 }
 await cdp('Emulation.setDeviceMetricsOverride',{width:1024,height:640,deviceScaleFactor:1,mobile:false});
 await evalueaza(`document.querySelector(${JSON.stringify(selector)}).parentElement.scrollLeft=0`);
}

export async function verificaOreCod({cdp,evalueaza,asteapta,apasa,completeaza,cataloage,limba,captura}){
 const t=k=>cataloage[limba][k],celula=z=>`.grila-pontaj input[data-rand="0"][data-zi="${z}"]`;
 const citeste=z=>evalueaza(`document.querySelector(${JSON.stringify(celula(z))}).value`);
 const cod=z=>evalueaza(`document.querySelector(${JSON.stringify(celula(z))}).parentElement.querySelector('[data-cod-program]')?.textContent||''`);
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.lista-angajati'))"),'Aplicatie lipsa');
 await verificaColoaneFixe({cdp,evalueaza},'.tabel-angajati > table',[0,1,2]);
 if(limba==='en')await evalueaza("document.documentElement.setAttribute('data-theme','dark')");
 await apasa(t('ui.pontaj'));await asteapta(()=>evalueaza("Boolean(document.querySelector('.grila-pontaj input'))"),'Pontaj lipsa');
 await completeaza('.unelte-perioada input[type=number]','2026');await evalueaza("document.querySelector('.unelte-perioada form').requestSubmit()");
 await completeaza('.unelte-perioada select','10');
 await asteapta(()=>citeste(0).then(v=>v==='7'),'Ore initiale lipsa');
 await verificaColoaneFixe({cdp,evalueaza},'.grila-pontaj',[0,1]);
 assert.equal(await citeste(1),'7');assert.equal(await cod(0),'');
 const initial=await evalueaza("JSON.parse(localStorage.getItem('pontix-test')).ciorne");
 await evalueaza("document.querySelector('.meniu-mai-multe').open=true");
 await completeaza('select[name=afisare_celule_pontaj]','ore_cod');
 assert.equal(await citeste(0),'7');assert.equal(await citeste(1),'7');
 assert.equal(await cod(0),'Z7');assert.equal(await cod(1),'S7');
 assert.equal(await citeste(2),'4');assert.equal(await cod(2),'');
 assert.equal(await cod(3),'Z7+S7');
 assert.equal(await citeste(4),'CO');assert.equal(await cod(4),'');
 assert.deepEqual(await evalueaza("JSON.parse(localStorage.getItem('pontix-test')).ciorne"),initial,'Preferinta a schimbat datele');
 assert.equal(await evalueaza('window.__salvariOreCod.length'),0);
 await evalueaza("document.querySelector('.meniu-mai-multe').open=false");
 await captura('pontaj-ore-cod.png');
 await evalueaza(`(()=>{const e=document.querySelector(${JSON.stringify(celula(0))});e.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,button:0}));e.focus();window.dispatchEvent(new MouseEvent('mouseup',{bubbles:true}));})()`);
 const copiat=await evalueaza(`(()=>{const d=new DataTransfer(),e=new ClipboardEvent('copy',{bubbles:true,clipboardData:d});document.querySelector(${JSON.stringify(celula(0))}).dispatchEvent(e);return d.getData('text/plain')})()`);
 assert.equal(copiat,'7','Copierea a primit codul vizual');
 await completeaza('select[aria-label="'+t('pontaj.program_completare')+'"]','S7');await apasa(t('pontaj.aplica_program'));
 await asteapta(()=>cod(0).then(v=>v==='S7'),'Codul modificat nu este vizibil');
 assert.equal(await citeste(0),'7');
 await evalueaza("document.querySelector('.meniu-mai-multe').open=true");
 await evalueaza(`[...document.querySelectorAll('.pontaj-lunar .lista-mai-multe button')].find(b=>b.textContent.includes(${JSON.stringify(t('pontaj.exporta_registrul'))})).click()`);
 await asteapta(()=>evalueaza("Boolean(document.querySelector('dialog[open]'))"),'Dialogul de export lipsește');
 await evalueaza('window.__esecSalvareOreCod=true');
 await apasa(t('pontaj.salveaza_si_exporta'));
 await asteapta(()=>evalueaza("Boolean(document.querySelector('dialog[open] [role=alert]'))"),'Eroarea de salvare lipsește');
 assert.equal(await evalueaza('window.__exporturiOreCod.length'),0);
 await evalueaza('window.__esecSalvareOreCod=false');
 await apasa(t('pontaj.salveaza_si_exporta'));
 await asteapta(()=>evalueaza('window.__exporturiOreCod.length===1'),'Exportul după salvare lipsește');
 await asteapta(()=>evalueaza("!document.querySelector('td.celula-modificata')"),'Salvare lipsa');
 assert.equal(await evalueaza('window.__salvariOreCod.at(-1)[2][0].valoare'),'S7');
 const exportat=await evalueaza('window.__exporturiOreCod[0]');
 assert.deepEqual(exportat.args.slice(0,2),[2026,10]);
 assert.deepEqual(exportat.args[3],[]);
 assert.notDeepEqual(exportat.ciorne,initial,'Exportul a văzut schița anterioară');
 await apasa(t('ui.rapoarte'));await asteapta(()=>evalueaza("Boolean(document.querySelector('select[name=model_raport]'))"),'Rapoarte lipsa');
 await completeaza('select[name=model_raport]','raport-pontaj');await apasa(t('rapoarte.genereaza'));
 await asteapta(()=>evalueaza('Boolean(window.__documentOreCod)'),'Raport lipsa');
 assert.equal(await evalueaza("Object.keys(window.__cerereOreCod).some(k=>k.includes('afisare'))"),false);
 assert.equal(await evalueaza("Boolean(document.querySelector('[data-cod-program]'))"),false,'Cod vizual in raport');
 const doc=await evalueaza('window.__documentOreCod');
 await apasa(t('ui.pontaj'));await asteapta(()=>cod(0).then(v=>v==='S7'),'Preferinta nu s-a pastrat');
 await evalueaza("document.querySelector('.meniu-mai-multe').open=true");await completeaza('select[name=afisare_celule_pontaj]','ore');
 assert.equal(await cod(0),'');assert.equal(await citeste(0),'7');
 await apasa(t('ui.rapoarte'));await asteapta(()=>evalueaza("Boolean(document.querySelector('select[name=model_raport]'))"),'Rapoarte lipsa');
 await completeaza('select[name=model_raport]','raport-pontaj');await apasa(t('rapoarte.genereaza'));
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.editor-copie-raport'))"),'Raport regenerat lipsa');
 assert.deepEqual(await evalueaza('window.__documentOreCod'),doc,'Documentul a depins de preferinta grilei');
}
