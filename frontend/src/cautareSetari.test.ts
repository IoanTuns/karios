import {describe, expect, it} from 'vitest';
import {cautaTinteSetari} from './cautareSetari';

const texteTest: Record<string, string> = {
    'ui.setari_general': 'General',
    'setari.fila_structura': 'Normă și structură',
    'setari.fila_nomenclatoare': 'Nomenclatoare',
    'setari.fila_backup': 'Copii de siguranță',
    'setari.fila_limba': 'Limbă',
    'setari.fila_export': 'Export salarizare',
    'setari.fila_despre': 'Despre',
    'ui.sarbatori': 'Zile libere legale',
    'ui.schimburi': 'Schimburi',
    'ui.categorii_program': 'Categorii de program',
    'ui.reguli_pontaj': 'Configurare pontaj',
    'ui.definire_rapoarte': 'Definire rapoarte',
    'ui.jurnal_modificari': 'Jurnal modificări',
    'ui.conturi': 'Conturi',
};
const trad = (k: string) => texteTest[k] ?? k;

describe('cautare rapidă în Setări (F16-T71)', () => {
    it('găsește sub-file din General fără diacritice și după cuvinte cheie', () => {
        const rez = cautaTinteSetari('siguranta', true, trad);
        expect(rez.map(r => r.id)).toContain('setari:backup');
        expect(cautaTinteSetari('salarizare csv', true, trad).map(r => r.id)).toEqual(['setari:export']);
        expect(cautaTinteSetari('norma', true, trad).map(r => r.id)).toContain('setari:structura');
    });

    it('ascunde Conturi pentru utilizatorii fără rol de administrator', () => {
        expect(cautaTinteSetari('conturi', true, trad).map(r => r.id)).toContain('conturi');
        expect(cautaTinteSetari('conturi', false, trad).map(r => r.id)).not.toContain('conturi');
    });

    it('returnează listă goală pentru interogare goală sau fără potriviri', () => {
        expect(cautaTinteSetari('   ', true, trad)).toEqual([]);
        expect(cautaTinteSetari('xyz-inexistent', true, trad)).toEqual([]);
    });
});
