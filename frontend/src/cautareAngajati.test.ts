import {describe,it,expect} from 'vitest';
import {cautaAngajati} from './cautareAngajati';

const persoane=[{id:'a',nume:'Șerban',prenume:'Ana',marca:'FICTIV-001'},{id:'b',nume:'Șerban',prenume:'Ioana',marca:'FICTIV-002'},{id:'c',nume:'Popescu',prenume:'Mara',marca:'FICTIV-003'}];
describe('cautarea comuna a angajatilor',()=>{
    it('gaseste numele fara diacritice, cu termenii inversati, sau marca exacta',()=>{
        expect(cautaAngajati(persoane,' ANA SERBAN ').gasiti.map(a=>a.id)).toEqual(['a','b']);
        expect(cautaAngajati(persoane,'ANA SERBAN FICTIV-001').gasiti.map(a=>a.id)).toEqual(['a']);
        expect(cautaAngajati(persoane,'FICTIV-002').gasiti.map(a=>a.id)).toEqual(['b']);
    });
    it('semnaleaza nume apropiate pentru o litera lipsa, gresita sau in plus',()=>{
        for(const q of ['serbn','serbon','serbaan']){
            const r=cautaAngajati(persoane,q);expect(r.apropiate).toBe(true);expect(r.gasiti.map(a=>a.id)).toEqual(['a','b']);
        }
    });
    it('nu largeste o potrivire exacta si nu aproximeaza marcile sau termenii scurti',()=>{
        expect(cautaAngajati([...persoane,{id:'d',nume:'Serbn',prenume:'Test',marca:'FICTIV-004'}],'serbn').gasiti.map(a=>a.id)).toEqual(['d']);
        expect(cautaAngajati(persoane,'FICTIV-009').gasiti).toEqual([]);
        expect(cautaAngajati(persoane,'Anb').gasiti).toEqual([]);
        expect(cautaAngajati(persoane,'complet-inexistent').gasiti).toEqual([]);
    });
    it('golirea reface lista, fara modificarea persoanelor',()=>{
        const inainte=JSON.stringify(persoane);expect(cautaAngajati(persoane,'').gasiti).toEqual(persoane);expect(JSON.stringify(persoane)).toBe(inainte);
    });
});
