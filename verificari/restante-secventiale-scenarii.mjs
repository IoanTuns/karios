import assert from 'node:assert/strict';
export async function verificaRestante({evalueaza,asteapta,apasa,completeaza,cataloage,limba,pasi}){
 const t=k=>cataloage[limba][k];
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.lista-angajati'))"),'Aplicatie lipsa');
 if(limba==='en')await evalueaza("document.documentElement.setAttribute('data-theme','dark')");
 await apasa(t('ui.setari'));await apasa(t('ui.schimburi'));
 await asteapta(()=>evalueaza("Boolean(document.querySelector('.tabel-schimburi tbody tr'))"),'Lista schimburi lipsa');
 assert(await evalueaza("(()=>{const a=document.querySelector('[data-administrare-schimburi]'),t=document.querySelector('.tabel-schimburi');return !a.open&&t.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_FOLLOWING})()"),'Administrarea precede lista');
 await evalueaza("window.__completari=[];const a=window.go.main.App,vechi=a.CompleteazaSchimburiInitiale;a.CompleteazaSchimburiInitiale=async(...v)=>{window.__completari.push(v);return vechi(...v)}");
 await completeaza('select[aria-label="'+t('schimburi.categorie')+'"]','CUSTOM');
 assert.equal(await evalueaza('window.__completari.length'),0);
 await evalueaza("document.querySelector('[data-administrare-schimburi] summary').click()");
 assert(await evalueaza("[...document.querySelectorAll('[data-administrare-schimburi] [data-nomenclator]')].length===3"));
 await apasa(t('schimburi.completeaza_initiale'));
 await asteapta(()=>evalueaza('window.__completari.length===1'),'Completare lipsa');
 assert.deepEqual(await evalueaza('window.__completari[0]'),['LAB']);
 assert.equal(await evalueaza(`document.querySelector(${JSON.stringify('select[aria-label="'+t('schimburi.categorie')+'"]')}).value`),'CUSTOM');
 assert.equal(await evalueaza('document.documentElement.scrollWidth>innerWidth'),false);
 if(pasi<2)return;
}
