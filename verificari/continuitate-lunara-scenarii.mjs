import assert from 'node:assert/strict';

// Date fictive; se verifica navigarea si contractele puntii, fara baza operationala.
export function simulareContinuitateLunara(){
 const api=window.go.main.App;
 window.__verificariLunare=[];
 api.VerificaLuna=async(an,luna)=>{const d=(await api.DateInitiale()).date;
  window.__verificariLunare.push({an,luna});
  return {verificare:{an,luna,probleme:window.__lunaCorectata?[]:[
   {cod:'fara_inregistrari',gravitate:'INFO',numar:2,exemple:[d.angajati[0].marca,'MARCA-NECUNOSCUTA']},
   {cod:'absente_in_asteptare',gravitate:'AVERTISMENT',numar:1,exemple:[d.angajati[0].marca]},
   {cod:'fara_sarbatori',gravitate:'AVERTISMENT',numar:1,exemple:[]},
   {cod:'pauza_nestabilita',gravitate:'AVERTISMENT',numar:1,exemple:['S7']}
  ]}};
 };
}

export async function verificaContinuitateLunara({evalueaza,asteapta,apasa,completeaza,cataloage,limba,captura}){
 const t=k=>cataloage[limba][k];
 const clic=async selector=>{await asteapta(()=>evalueaza(`Boolean(document.querySelector(${JSON.stringify(selector)}))`),'Lipseste '+selector);await evalueaza(`document.querySelector(${JSON.stringify(selector)}).click()`);};
 const pontaj=()=>asteapta(()=>evalueaza("Boolean(document.querySelector('.pontaj-lunar input[data-rand]'))"),'Pontaj lipsa');
 const verifica=async()=>{await apasa(t('verifica_luna.buton'));await asteapta(()=>evalueaza("Boolean(document.querySelector('[data-problema]'))"),'Verificare lipsa');};
 const revino=async()=>{await clic('.banda-revenire-verificare button');await asteapta(()=>evalueaza("Boolean(document.querySelector('[data-problema]'))"),'Revenire lipsa');};
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.lista-angajati'))"),'Aplicatie lipsa');
 if(limba==='en')await evalueaza("document.documentElement.setAttribute('data-theme','dark')");
 await apasa(t('ui.pontaj'));await pontaj();
 await completeaza('.unelte-perioada input[type=number]','2026');
 await evalueaza("document.querySelector('.unelte-perioada form').requestSubmit()");
 await completeaza('.unelte-perioada select','12');
 await asteapta(()=>evalueaza("document.querySelector('[data-perioada-lucru]').textContent.includes('12.2026')"),'Perioada Pontaj lipsa');
 await apasa(t('ui.planificare'));
 await asteapta(()=>evalueaza("Boolean(document.querySelector('select[name=luna_planificare]'))"),'Planificare lipsa');
 assert.equal(await evalueaza("document.querySelector('select[name=luna_planificare]').value"),'12');
 assert.equal(await evalueaza("document.querySelector('input[name=an_planificare]').value"),'2026');
 await clic('button[aria-label="'+t('pontaj.luna_urmatoare')+'"]');
 await asteapta(()=>evalueaza("document.querySelector('[data-perioada-lucru]').textContent.includes('01.2027')"),'Trecerea anului lipsa');
 await apasa(t('ui.rapoarte'));
 await asteapta(()=>evalueaza("Boolean(document.querySelector('input[name=an_raport]'))"),'Rapoarte lipsa');
 assert.equal(await evalueaza("document.querySelector('input[name=an_raport]').value"),'2027');
 await completeaza('select[name=model_raport]','raport-pontaj');
 assert.equal(await evalueaza("document.querySelector('select[name=luna_raport]').value"),'1');
 await apasa(t('rapoarte.genereaza'));
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.editor-copie-raport'))"),'Copie raport lipsa');
 assert((await evalueaza("document.querySelector('[data-perioada-raport]').textContent")).includes('01.2027'));
 await evalueaza("document.querySelector('.editor-copie-raport').open=true");
 await completeaza('textarea[name=copie_titlu]','Titlu corectat demo');
 await apasa(t('ui.pontaj'));await apasa(t('ux30.ramai'));
 assert.equal(await evalueaza("document.querySelector('textarea[name=copie_titlu]').value"),'Titlu corectat demo');
 await evalueaza("window.__personalizeaza=window.go.main.App.PersonalizeazaRaport;window.go.main.App.PersonalizeazaRaport=async()=>({eroare:{cod:'rapoarte.expirat'}})");
 await apasa(t('ui.pontaj'));await apasa(t('ux30.salveaza_continua'));
 await asteapta(()=>evalueaza("Boolean(document.querySelector('dialog[open] [role=alert]'))"),'Eroare copie lipsa');
 assert.equal(await evalueaza("document.querySelector('textarea[name=copie_titlu]').value"),'Titlu corectat demo');
 await evalueaza("window.go.main.App.PersonalizeazaRaport=window.__personalizeaza");
 await apasa(t('ux30.salveaza_continua'));await pontaj();
 assert.equal(await evalueaza("JSON.parse(localStorage.getItem('pontix-test')).ultimeEditariRaport.find(e=>e.cheie==='titlu').text"),'Titlu corectat demo');
 assert((await evalueaza("document.querySelector('[data-perioada-lucru]').textContent")).includes('01.2027'));
 // Navigarea din verificare aplica destinatia numai dupa o salvare reusita.
 await evalueaza("(()=>{const e=document.querySelector('input[data-rand=\"0\"][data-zi=\"0\"]');e.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,button:0}));e.focus()})()");
 await completeaza('select[aria-label="'+t('pontaj.program_completare')+'"]','Z7');await apasa(t('pontaj.aplica_program'));
 await asteapta(()=>evalueaza("Boolean(document.querySelector('td.celula-modificata'))"),'Modificare lipsa');
 await verifica();
 assert.equal(await evalueaza("document.querySelectorAll('[data-problema=fara_inregistrari] [data-corectie-angajat]').length"),1,'Marca necunoscuta a produs o tinta inventata');
 await clic('[data-corectie-ecran=sarbatori]');await apasa(t('ux30.ramai'));
 assert(await evalueaza("Boolean(document.querySelector('.pontaj-lunar td.celula-modificata'))"));
 assert(await evalueaza("Boolean(document.querySelector('[data-problema]'))"));
 await evalueaza("window.__salveaza=window.go.main.App.SalveazaSchita;window.go.main.App.SalveazaSchita=async()=>({eroare:{cod:'pontaj.conflict'}})");
 await clic('[data-corectie-ecran=sarbatori]');await apasa(t('ux30.salveaza_continua'));
 await asteapta(()=>evalueaza("document.querySelectorAll('dialog[open]').length===2&&Boolean(document.querySelector('dialog:last-of-type [role=alert]'))"),'Eroare salvare lipsa');
 assert(await evalueaza("Boolean(document.querySelector('.pontaj-lunar td.celula-modificata'))"));
 await evalueaza("window.go.main.App.SalveazaSchita=window.__salveaza");
 await apasa(t('ux30.salveaza_continua'));
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.calendar-sarbatori'))"),'Calendar lipsa');
 assert.equal(await evalueaza("document.querySelector('.unelte-calendar input[type=number]').value"),'2027');
 await revino();
 await clic('[data-problema=fara_inregistrari] [data-corectie-angajat]');await pontaj();
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.tinta-verificare'))"),'Tinta exacta lipsa');
 assert.equal(await evalueaza("new Set([...document.querySelectorAll('.pontaj-lunar input[data-rand]')].map(e=>e.dataset.rand)).size"),1);
 await captura('corectie-pontaj.png');
 await apasa(t('continuitate.elimina_tinta'));
 await asteapta(()=>evalueaza("new Set([...document.querySelectorAll('.pontaj-lunar input[data-rand]')].map(e=>e.dataset.rand)).size>1"),'Eliminare tinta lipsa');
 await revino();await clic('[data-problema=absente_in_asteptare] [data-corectie-angajat]');
 await asteapta(()=>evalueaza("Boolean(document.querySelector('select[name=luna_evidenta]'))"),'Absente lipsa');
 assert.equal(await evalueaza("document.querySelector('select[name=luna_evidenta]').value"),'1');
 assert.equal(await evalueaza("document.querySelector('select[name=aprobare_evidenta]').value"),'IN_ASTEPTARE');
 assert(await evalueaza("Boolean(document.querySelector('select[name=angajat_evidenta]').value)"));
 await captura('corectie-absente.png');
 await revino();await clic('[data-corectie-program=S7]');
 await asteapta(()=>evalueaza("Boolean(document.querySelector('dialog fieldset label:first-child input'))"),'Program tinta lipsa');
 assert.equal(await evalueaza("document.querySelector('dialog fieldset label:first-child input').value"),'S7');
 await apasa(t('ui.anuleaza'));
 await evalueaza("window.__lunaCorectata=true");
 const inainte=await evalueaza('window.__verificariLunare.length');
 await clic('.banda-revenire-verificare button');
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.verifica-luna .mesaj.succes'))"),'Reverificare fara constatari lipsa');
 assert.equal(await evalueaza('window.__verificariLunare.length'),inainte+1);
 assert.deepEqual(await evalueaza('window.__verificariLunare.at(-1)'),{an:2027,luna:1});
 await apasa(t('continuitate.incheie_verificarea'));
 assert.equal(await evalueaza("Boolean(document.querySelector('.banda-revenire-verificare'))"),false);
}
