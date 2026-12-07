import {getDefaultFont} from '@pdfme/common';
import {PDFDocument} from '@pdfme/pdf-lib';
import {describe, expect, it} from 'vitest';
import {calculeazaTotalPagini, construiesteRanduriZile, genereazaPDFTipizate, numarZileLuna, substituieCampuri, type FisaTipizat, type SablonTipizat} from './tipizatePdf';

const fontTest = () => ({
    Go: {data: Object.values(getDefaultFont())[0].data, fallback: true},
});

const sablonFrig: SablonTipizat = {
    id: 'sab-frig',
    denumire: 'Temperaturi frigidere',
    titlu: 'MONITORIZARE TEMPERATURI FRIGIDERE — {echipament}',
    subtitlu: 'Luna {luna} Anul {an} | {parametri} | Compartiment {compartiment} {camera}',
    cod_formular: 'Cod: PL-6.3-03 / Ed. 1',
    coloane: [
        {titlu: 'Ziua', latime_procent: 10},
        {titlu: 'Nume, prenume / Semnătura', latime_procent: 34},
        {titlu: 'Ora dim.', latime_procent: 14},
        {titlu: 'Temp.', latime_procent: 14},
        {titlu: 'Ora sfârșit', latime_procent: 14},
        {titlu: 'Temp.', latime_procent: 14},
    ],
    sigla_base64: '',
    hasureaza_weekend: true,
    activ: true,
};

const sablonUV: SablonTipizat = {
    id: 'sab-uv',
    denumire: 'Lampă UV încăpere',
    titlu: 'MONITORIZAREA LĂMPII UV {serie} {camera}',
    subtitlu: 'Luna {luna} Anul {an} | Compartiment {compartiment}',
    cod_formular: 'Cod: PL-6.3-08 / Ed. 1',
    coloane: [
        {titlu: 'Ziua', latime_procent: 14},
        {titlu: 'Program după-amiază', latime_procent: 36},
        {titlu: 'Nume, prenume / Semnătura', latime_procent: 50},
    ],
    sigla_base64: '',
    hasureaza_weekend: false,
    activ: true,
};

const fisa1: FisaTipizat = {
    id: 'f1', sablon_id: 'sab-frig', compartiment: 'Bacteriologie', denumire: 'Frigider 1',
    camera: 'cam. 112B', parametri: '2-8°C', serie: '', copii_implicite: 2, ordine: 1, activ: true,
};

const fisa2: FisaTipizat = {
    id: 'f2', sablon_id: 'sab-uv', compartiment: 'Bacteriologie', denumire: 'Lampă UV 112C',
    camera: 'cam. 112C', parametri: '', serie: 'seria 11111', copii_implicite: 1, ordine: 2, activ: true,
};

describe('tipizatePdf (F09-T49)', () => {
    it('calculează exact numărul de zile și marchează weekendurile', () => {
        expect(numarZileLuna(2026, 2)).toBe(28);
        expect(numarZileLuna(2028, 2)).toBe(29);
        expect(numarZileLuna(2026, 12)).toBe(31);
        const randuri = construiesteRanduriZile(2026, 12, sablonFrig.coloane, true, new Set(['2026-12-01']));
        expect(randuri).toHaveLength(31);
        expect(randuri[0][0]).toBe('1 (SL)');
        expect(randuri[4][0]).toBe('5 (S)');
        expect(randuri[5][0]).toBe('6 (D)');
    });

    it('substituie corect câmpurile din titlu și subtitlu', () => {
        const text = substituieCampuri(sablonFrig.subtitlu, fisa1, 2026, 12, 'ro');
        expect(text).toContain('DECEMBRIE');
        expect(text).toContain('2026');
        expect(text).toContain('2-8°C');
        expect(text).toContain('Bacteriologie');
    });

    it('generează un singur PDF combinat multi-șablon cu numărul exact de copii per pagină', async () => {
        const elemente = [
            {fisa: fisa1, sablon: {...sablonFrig, antet_subsol: {
                antet: {stanga: 'Unitate', centru: '{luna}', dreapta: '{camera}'},
                subsol: {stanga: 'Intocmit', centru: 'Verificat', dreapta: 'Aprobat'},
            }}, copii: 2},
            {fisa: fisa2, sablon: sablonUV, copii: 1},
        ];
        expect(calculeazaTotalPagini(elemente)).toBe(3);
        const rez = await genereazaPDFTipizate(elemente, 2026, 12, {font: fontTest()});
        expect(rez.pagini).toBe(3);
        expect(new TextDecoder().decode(rez.octeti.slice(0, 5))).toBe('%PDF-');
        const doc = await PDFDocument.load(rez.octeti);
        expect(doc.getPageCount()).toBe(3);
    }, 20000);
});
