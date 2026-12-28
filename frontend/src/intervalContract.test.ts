import {describe, expect, it} from 'vitest';
import type {datebaza} from '../wailsjs/go/models';
import {inContract, ziContract} from './intervalContract';

describe('perioada contractului', () => {
    const zile = ['2026-10-14', '2026-10-15', '2026-10-16'];
    const a = {inceput_contract: zile[1], sfarsit_contract: zile[1]} as datebaza.Angajat;

    it('include ambele limite și mută focalizarea pe singura zi disponibilă', () => {
        expect(zile.map(d => inContract(a, d))).toEqual([false, true, false]);
        expect([0, 1, 2].map(z => ziContract(a, zile, z))).toEqual([1, 1, 1]);
        expect(inContract(a, '2026-10-01', '2026-10-31')).toBe(true);
        expect(inContract(a, '2026-11-01', '2026-11-30')).toBe(false);
    });

    it('acceptă contractele nedeterminate și istoricul fără date', () => {
        expect(inContract({...a, sfarsit_contract: ''} as datebaza.Angajat, '2027-01-01')).toBe(true);
        expect(inContract({} as datebaza.Angajat, '2026-01-01')).toBe(true);
    });
});
