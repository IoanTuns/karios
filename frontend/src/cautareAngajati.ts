import {numeAngajat} from './numeAngajat';

type PersoanaCautabila={nume?:string;prenume?:string;marca?:string;prefix?:Record<string,string>|null;garda?:boolean;angajat_principal_id?:string};
const normalizat=(text:string)=>text.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLocaleLowerCase();

function diferentaDeOLitera(a:string,b:string):boolean{
    if(Math.abs(a.length-b.length)>1)return false;
    let i=0,j=0,diferente=0;
    while(i<a.length&&j<b.length){
        if(a[i]===b[j]){i++;j++;continue;}
        if(++diferente>1)return false;
        if(a.length>=b.length)i++;
        if(b.length>=a.length)j++;
    }
    return diferente+(i<a.length||j<b.length?1:0)<=1;
}

// Acelasi rezultat controleaza optiunile si randurile evidentei; marcile nu se aproximeaza.
export function cautaAngajati<T extends PersoanaCautabila>(angajati:T[],cautare:string):{gasiti:T[];apropiate:boolean}{
    const termeni=normalizat(cautare.trim()).split(/\s+/).filter(Boolean);
    const text=(a:T)=>normalizat(`${a.nume??''} ${a.prenume??''} ${a.marca??''} ${numeAngajat(a)}`);
    const exacti=angajati.filter(a=>termeni.every(q=>text(a).includes(q)));
    if(exacti.length||!termeni.length||termeni.some(q=>/\p{N}/u.test(q)))return {gasiti:exacti,apropiate:false};
    const gasiti=angajati.filter(a=>{
        const continut=text(a),nume=normalizat(`${a.nume??''} ${a.prenume??''}`).split(/[^\p{L}]+/u).filter(Boolean);
        return termeni.every(q=>continut.includes(q)||(q.length>=5&&nume.some(n=>diferentaDeOLitera(q,n))));
    });
    return {gasiti,apropiate:gasiti.length>0};
}
