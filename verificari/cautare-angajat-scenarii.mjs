import assert from 'node:assert/strict';
export function simulareCautareAngajat(){
 const api=window.go.main.App,citeste=api.DateInitiale,salveaza=api.SalveazaAbsente;
 window.__scrieriCautare=0;
 api.SalveazaAbsente=async(...v)=>{window.__scrieriCautare++;return salveaza(...v)};
 api.DateInitiale=async()=>{const r=await citeste(),model=r.date.angajati[0];r.date.angajati=Array.from({length:240},(_,i)=>({...model,id:'cautare-'+i,nume:i<2?'\u0218erban':'Demo '+i,prenume:i<2?'Ana':'Persoana',marca:'FICTIV-'+String(i).padStart(4,'0'),garda:i===1,angajat_principal_id:i===1?'cautare-0':''}));return r;};
}
export async function verificaCautareAngajat({cdp,evalueaza,asteapta,apasa,completeaza,cataloage,limba,captura}){
 const t=k=>cataloage[limba][k],input='input[name=cautare_angajat_evidenta]',select='select[name=angajat_evidenta]';
 const nr=()=>evalueaza("document.querySelector('select[name=angajat_evidenta]').options.length");
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.lista-angajati'))"),'Aplicatie lipsa');
 if(limba==='en')await evalueaza("document.documentElement.setAttribute('data-theme','dark')");
 await apasa(t('ui.absente'));await asteapta(()=>evalueaza(`Boolean(document.querySelector('${input}'))`),'Cautare lipsa');
 assert.equal(await nr(),241);
 await completeaza(input,'ana SERBAN');assert.equal(await nr(),3);
 assert.equal(await evalueaza(`document.querySelector('${select}').value`),'','Tastarea a selectat automat o persoana');
 await completeaza(select,'cautare-1');
 assert(await evalueaza("document.querySelector('.selector-angajat-cautabil select').selectedOptions[0].textContent.includes('FICTIV-0001')"));
 await completeaza(input,'zzzz-inexistent');
 assert.equal(await nr(),2);assert.equal(await evalueaza(`document.querySelector('${select}').value`),'cautare-1');
 assert((await evalueaza("document.querySelector('.selector-angajat-cautabil [role=status]').textContent")).includes(t('selector_angajat.nimic')));
 assert(await evalueaza("Boolean(document.querySelector('.selector-angajat-cautabil optgroup'))"));
 await captura('cautare-fara-potriviri.png');
 await evalueaza(`document.querySelector('${input}').focus()`);
 await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
 assert.equal(await nr(),241);assert.equal(await evalueaza(`document.querySelector('${select}').value`),'cautare-1');
 await completeaza(input,'FICTIV-0239');assert.equal(await nr(),3);
 await completeaza(select,'cautare-239');assert.equal(await nr(),2);
 await apasa(t('selector_angajat.goleste'));assert.equal(await nr(),241);
 assert.equal(await evalueaza(`document.activeElement===document.querySelector('${input}')`),true);
 await completeaza(input,'serban');
 await apasa(t('filtre_absente.reseteaza_evidenta'));
 assert.equal(await evalueaza(`document.querySelector('${input}').value`),'');assert.equal(await evalueaza(`document.querySelector('${select}').value`),'');
 assert.equal(await evalueaza('window.__scrieriCautare'),0);
 await completeaza(input,'serban');
 await captura('cautare-angajat.png');
 assert.equal(await evalueaza('document.documentElement.scrollWidth>innerWidth'),false);
}
