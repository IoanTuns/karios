import assert from 'node:assert/strict';
export function simulareLizibilitate(){
 const api=window.go.main.App;
 api.CitesteJurnal=async()=>({pagina:{total:0,intrari:[],tabele:[]}});
 api.ListaConturi=async()=>({conturi:[]});
}
// Masurare pe culori solide; gradientele, imaginile si transparenta grupurilor se raporteaza separat.
function masoara(){
 const rgb=s=>{const m=s.match(/[\d.]+/g)?.map(Number)||[];return [m[0]||0,m[1]||0,m[2]||0,m.length>3?m[3]:1];};
 const suprapune=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1);
 const fond=e=>{const lant=[];for(let n=e;n;n=n.parentElement)lant.unshift(n);let c=[255,255,255,1];for(const n of lant)c=suprapune(rgb(getComputedStyle(n).backgroundColor),c);return c;};
 const lum=c=>c.slice(0,3).map(v=>{const x=v/255;return x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[0.2126,0.7152,0.0722][i],0);
 const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
 const grupuri=new Map(),mici=new Map(),omise=new Set(),modal=document.querySelector('dialog[open]');
 for(const e of document.querySelectorAll('body *')){
  if(modal&&!modal.contains(e))continue;
  if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&!e.matches('input,select,textarea'))continue;
  const r=e.getBoundingClientRect(),s=getComputedStyle(e);
  if(!r.width||!r.height||r.bottom<0||r.top>innerHeight||e.closest('[hidden],details:not([open])>:not(summary)')||e.matches(':disabled')||e.closest('[aria-hidden=true]'))continue;
  const lant=[];for(let n=e;n;n=n.parentElement)lant.push(n);
  if(lant.some(n=>Number(getComputedStyle(n).opacity)<1||getComputedStyle(n).backgroundImage!=='none')){omise.add(e.tagName+'.'+e.className);continue;}
  const f=fond(e),c=suprapune(rgb(s.color),f),raport=contrast(c,f),marime=parseFloat(s.fontSize);
  const clasa=e.tagName.toLowerCase()+'.'+String(e.className||'').trim().replace(/\s+/g,'.');
  const cheie=clasa+'|'+s.color+'|'+f.join(',');
  if(!grupuri.has(cheie))grupuri.set(cheie,{clasa,raport:Math.round(raport*100)/100,marime,text:(e.innerText||e.value||'').trim().slice(0,65),culoare:s.color,fond:f.slice(0,3)});
  if(marime<12&&!mici.has(clasa))mici.set(clasa,{clasa,marime,text:(e.innerText||'').trim().slice(0,65)});
 }
 const g=document.querySelector('.grila-container');
 return {latime:innerWidth,inaltime:innerHeight,dpr:devicePixelRatio,zoom:getComputedStyle(document.documentElement).zoom,orizontal:document.documentElement.scrollWidth>innerWidth+2,latimePagina:document.documentElement.scrollWidth,inaltimePagina:document.documentElement.scrollHeight,grila:g?Math.round(g.getBoundingClientRect().height):null,contrast:[...grupuri.values()].filter(x=>x.raport<4.5),mici:[...mici.values()],omise:[...omise]};
}
export async function verificaLizibilitate({cdp,evalueaza,asteapta,apasa,completeaza,cataloage,limba,strict,captura}){
 const t=k=>cataloage[limba][k],masuri={};
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.lista-angajati'))"),'Aplicatie lipsa');
 const ecrane=[['angajati','.lista-angajati'],['pontaj','.grila-pontaj input'],['planificare','.grila-planificare input'],['absente','.modul-absente'],['rapoarte','.generare-rapoarte'],['asistent_ai','.panou-asistent-ai'],['setari','.continut-setari'],['sarbatori','.calendar-sarbatori'],['schimburi','.tabel-schimburi'],['categorii_program','.categorii-program'],['reguli_pontaj','.reguli-pontaj'],['definire_rapoarte','.continut-setari'],['jurnal_modificari','.ecran-jurnal'],['conturi','.continut-setari']];
 const masoaraEcran=()=>evalueaza('('+masoara.toString()+')()');
 for(const tema of ['light','dark']){
  await evalueaza(`document.documentElement.setAttribute('data-theme','${tema}')`);
  for(const nivel of [100,125,150,200]){
   // Fereastra fizica 1920x1080, aria CSS echivalenta la diferite densitati; nu DPI Windows real.
   await cdp('Emulation.setDeviceMetricsOverride',{width:Math.round(1920/(nivel/100)),height:Math.round(1080/(nivel/100)),deviceScaleFactor:nivel/100,mobile:false});
   for(const [ecran,selector] of ecrane){
    await apasa(t('ui.'+ecran));
    await asteapta(()=>evalueaza(`Boolean(document.querySelector(${JSON.stringify(selector)}))`),'Ecran lipsa '+ecran);
    await evalueaza('window.scrollTo(0,0)');
    await new Promise(r=>setTimeout(r,200));
    const k=`densitate-${tema}-${nivel}-${ecran}`;masuri[k]=await masoaraEcran();
    if(nivel===200&&['pontaj','planificare','rapoarte','setari'].includes(ecran))await captura(k+'.png');
   }
  }
 }
 // Zoomul propriu al aplicatiei, separat de densitatea pixelilor.
 await cdp('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 for(const nivel of [100,125,150,200]){
  await evalueaza(`(()=>{const valori=[75,80,90,100,110,125,150,175,200],curent=Number(localStorage.getItem('pontix_zoom_interfata')||100);for(let i=valori.indexOf(curent);i<valori.indexOf(${nivel});i++)document.querySelector('.zoom-interfata button:last-child').click();})()`);
  await asteapta(()=>evalueaza(`localStorage.getItem('pontix_zoom_interfata')==='${nivel}'`),'Zoom neaplicat');
  for(const [ecran,selector] of ecrane.slice(0,7)){
   await apasa(t('ui.'+ecran));await asteapta(()=>evalueaza(`Boolean(document.querySelector(${JSON.stringify(selector)}))`),'Ecran zoom lipsa');
   await evalueaza('window.scrollTo(0,0)');const k=`zoom-${nivel}-${ecran}`;await new Promise(r=>setTimeout(r,200));masuri[k]=await masoaraEcran();
   if(nivel===200)await captura(k+'.png');
  }
 }
 // Dialoguri si meniuri la ariile cele mai mici, separat de pagina principala.
 for(const tema of ['light','dark']){
  await evalueaza(`document.documentElement.setAttribute('data-theme','${tema}')`);
  for(const mod of ['densitate','zoom']){
   await evalueaza("document.querySelector('.zoom-interfata button:nth-child(2)').click()");
   await cdp('Emulation.setDeviceMetricsOverride',{width:mod==='zoom'?1440:960,height:mod==='zoom'?900:540,deviceScaleFactor:mod==='zoom'?1:2,mobile:false});
   if(mod==='zoom')for(let i=0;i<5;i++)await evalueaza("document.querySelector('.zoom-interfata button:last-child').click()");
   await asteapta(()=>evalueaza(`getComputedStyle(document.documentElement).zoom==='${mod==='zoom'?'2':'1'}'`),'Scara dialogului incorecta');
   await apasa(t('ui.angajati'));await apasa(t('ui.adauga_angajat'));
   await asteapta(()=>evalueaza("Boolean(document.querySelector('dialog[open] input'))"),'Formular lipsa');
   const k=`dialog-${mod}-${tema}`;await new Promise(r=>setTimeout(r,200));masuri[k]=await masoaraEcran();
   masuri[k].dialog=await evalueaza("(()=>{const d=document.querySelector('dialog[open]'),r=d.getBoundingClientRect();return {stanga:r.left,dreapta:r.right,sus:r.top,jos:r.bottom,orizontal:d.scrollWidth>d.clientWidth+2}})()");
   await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
   await evalueaza("document.querySelector('dialog[open] .subsol-dialog button:last-child').focus()");
   masuri[k].focus=await evalueaza("(()=>{const r=document.activeElement.getBoundingClientRect();return {vizibil:r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1,contur:getComputedStyle(document.activeElement).outlineStyle}})()");
   await captura(k+'.png');
   await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
   await asteapta(()=>evalueaza("!document.querySelector('dialog[open]')"),'Dialog ramas');
   for(const ecran of ['pontaj','planificare']){
    await apasa(t('ui.'+ecran));
    await asteapta(()=>evalueaza("Boolean(document.querySelector('.grila-container'))"),'Grila lipsa');
    await evalueaza("document.querySelector('.meniu-mai-multe').open=true;[...document.querySelectorAll('.lista-mai-multe button')].at(-1).focus()");
    const m=`meniu-${mod}-${tema}-${ecran}`;await new Promise(r=>setTimeout(r,200));masuri[m]=await masoaraEcran();
    masuri[m].focus=await evalueaza("(()=>{const r=document.activeElement.getBoundingClientRect();return {vizibil:r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1,contur:getComputedStyle(document.activeElement).outlineStyle}})()");
    await captura(m+'.png');
    await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
    assert.equal(await evalueaza("document.activeElement===document.querySelector('.meniu-mai-multe summary')"),true,'Focusul nu revine pe meniu');
   }
  }
 }
 await evalueaza("document.querySelector('.zoom-interfata button:nth-child(2)').click()");
 if(strict){
  assert.deepEqual(Object.entries(masuri).filter(([,m])=>m.orizontal).map(([k])=>k),[],'Depasire orizontala a paginii');
  assert.deepEqual(Object.entries(masuri).filter(([,m])=>m.contrast.length).map(([k,m])=>({k,contrast:m.contrast})),[],'Contrast sub 4.5 pentru textele active masurate');
  assert.deepEqual(Object.entries(masuri).filter(([,m])=>m.focus&&(!m.focus.vizibil||m.focus.contur!=='solid')).map(([k])=>k),[],'Focus ascuns sau fara contur');
  assert.deepEqual(Object.entries(masuri).filter(([,m])=>m.dialog&&(m.dialog.orizontal||m.dialog.stanga<0||m.dialog.sus<0||m.dialog.dreapta>m.latime+1||m.dialog.jos>m.inaltime+1)).map(([k])=>k),[],'Dialog taiat');
 }
 return masuri;
}
