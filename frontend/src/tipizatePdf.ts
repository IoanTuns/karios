import type {Font, Schema, Template} from '@pdfme/common';
import {fonturiPdfme, inBase64, pluginuriPdfme} from './raportPdfme';

export interface ColoanaTipizat {
    titlu: string;
    latime_procent: number;
    valoare_fixa?: string;
}

export interface SablonTipizat {
    id: string;
    denumire: string;
    titlu: string;
    subtitlu: string;
    cod_formular: string;
    coloane: ColoanaTipizat[];
    sigla_base64: string;
    hasureaza_weekend: boolean;
    activ: boolean;
    antet_subsol?: {antet: ZoneTipizat; subsol: ZoneTipizat};
}

export const zoneTipizat = ['stanga', 'centru', 'dreapta'] as const;
export type ZoneTipizat = Record<typeof zoneTipizat[number], string>;

export interface FisaTipizat {
    id: string;
    sablon_id: string;
    compartiment: string;
    denumire: string;
    camera: string;
    parametri: string;
    serie: string;
    copii_implicite: number;
    ordine: number;
    activ: boolean;
}

export interface ElementDeGenerat {
    fisa: FisaTipizat;
    sablon: SablonTipizat;
    copii: number;
}

const LUNI_RO = ['IANUARIE', 'FEBRUARIE', 'MARTIE', 'APRILIE', 'MAI', 'IUNIE', 'IULIE', 'AUGUST', 'SEPTEMBRIE', 'OCTOMBRIE', 'NOIEMBRIE', 'DECEMBRIE'];
const LUNI_EN = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];

export function numarZileLuna(an: number, luna: number): number {
    return new Date(an, luna, 0).getDate();
}

export function substituieCampuri(text: string, fisa: FisaTipizat, an: number, luna: number, limba = 'ro'): string {
    const numeLuna = (limba === 'en' ? LUNI_EN : LUNI_RO)[Math.max(0, Math.min(11, luna - 1))] || '';
    return text
        .replace(/\{luna\}/gi, numeLuna)
        .replace(/\{an\}/gi, String(an))
        .replace(/\{compartiment\}/gi, fisa.compartiment || '')
        .replace(/\{camera\}/gi, fisa.camera || '')
        .replace(/\{echipament\}/gi, fisa.denumire || '')
        .replace(/\{parametri\}/gi, fisa.parametri || '')
        .replace(/\{serie\}/gi, fisa.serie || '')
        .replace(/\s{2,}/g, ' ')
        .trim();
}

export function construiesteRanduriZile(
    an: number,
    luna: number,
    coloane: ColoanaTipizat[],
    marcheazaWeekend: boolean,
    sarbatori?: Set<string>,
    limba = 'ro'
): string[][] {
    const zile = numarZileLuna(an, luna);
    const etichetaS = limba === 'en' ? 'Sat' : 'S';
    const etichetaD = limba === 'en' ? 'Sun' : 'D';
    const etichetaSL = limba === 'en' ? 'H' : 'SL';
    const randuri: string[][] = [];
    for (let zi = 1; zi <= zile; zi++) {
        const dt = new Date(an, luna - 1, zi);
        const wd = dt.getDay();
        const iso = `${String(an).padStart(4, '0')}-${String(luna).padStart(2, '0')}-${String(zi).padStart(2, '0')}`;
        let etichetaZi = String(zi);
        if (marcheazaWeekend) {
            if (sarbatori?.has(iso)) etichetaZi = `${zi} (${etichetaSL})`;
            else if (wd === 6) etichetaZi = `${zi} (${etichetaS})`;
            else if (wd === 0) etichetaZi = `${zi} (${etichetaD})`;
        }
        const rand = coloane.map((c, idx) => (idx === 0 ? etichetaZi : (c.valoare_fixa || '')));
        randuri.push(rand);
    }
    return randuri;
}

export function calculeazaTotalPagini(elemente: ElementDeGenerat[]): number {
    return elemente.reduce((s, e) => s + Math.max(0, Math.floor(e.copii)), 0);
}

/**
 * Generează un singur PDF A4 combinat cu toate fișele selectate, fiecare repetată
 * de exact `copii` ori consecutiv și încadrată garantat pe 1 pagină A4.
 */
export async function genereazaPDFTipizate(
    elemente: ElementDeGenerat[],
    an: number,
    luna: number,
    optiuni?: {marcheazaWeekend?: boolean; sarbatori?: Set<string>; limba?: string; font?: Font}
): Promise<{octeti: Uint8Array; base64: string; pagini: number}> {
    const active = elemente.filter(e => e.copii > 0 && e.sablon.coloane.length > 0);
    if (!active.length) {
        throw new Error('Nicio fișă selectată pentru generare.');
    }
    const limba = optiuni?.limba || 'ro';
    const font = optiuni?.font || await fonturiPdfme();
    const [{generate}, {PDFDocument}] = await Promise.all([import('@pdfme/generator'), import('@pdfme/pdf-lib')]);
    const plugins = await pluginuriPdfme();

    const schemas: Schema[][] = [];
    const input: Record<string, string> = {};
    let idxPagina = 0;

    for (const el of active) {
        const {fisa, sablon} = el;
        const areSigla = Boolean(sablon.sigla_base64 && sablon.sigla_base64.trim());
        const titlu = substituieCampuri(sablon.titlu, fisa, an, luna, limba);
        const subtitlu = substituieCampuri(sablon.subtitlu, fisa, an, luna, limba);
        const cod = substituieCampuri(sablon.cod_formular, fisa, an, luna, limba);
        const texteZone = (bloc: 'antet' | 'subsol') => zoneTipizat.map(zona =>
            (sablon.antet_subsol?.[bloc]?.[zona] ?? '').split('\n')
                .map(linie => substituieCampuri(linie, fisa, an, luna, limba)).join('\n').trim());
        const antet = texteZone('antet');
        const subsol = texteZone('subsol');
        const marcheaza = optiuni?.marcheazaWeekend ?? sablon.hasureaza_weekend;
        const randuri = construiesteRanduriZile(an, luna, sablon.coloane, marcheaza, optiuni?.sarbatori, limba);
        const randuriJSON = JSON.stringify(randuri);

        const sumaLatimi = sablon.coloane.reduce((s, c) => s + (c.latime_procent > 0 ? c.latime_procent : 1), 0);
        const headWidthPercentages = sablon.coloane.map(c => Number((((c.latime_procent > 0 ? c.latime_procent : 1) / sumaLatimi) * 100).toFixed(2)));
        const head = sablon.coloane.map(c => c.titlu);
        const numeFont = font['Go'] ? 'Go' : Object.keys(font)[0];
        const yAntet = areSigla ? 29 : 7;
        const yTitlu = antet.some(Boolean) ? yAntet + 14 : areSigla ? 30 : 10;
        const ySubtitlu = yTitlu + 8;
        const yTabel = yTitlu + 16;
        // Înălțimea tabelului calibrată pentru 31 rânduri + antet pe 1 pagină A4 (297mm).
        const hTabel = (subsol.some(Boolean) ? 274 : 280) - yTabel;
        const fontBody = randuri.length >= 30 ? 8 : 8.5;
        const padV = randuri.length >= 30 ? 1.15 : 1.35;

        const copii = Math.min(50, Math.max(1, Math.floor(el.copii)));
        for (let c = 0; c < copii; c++) {
            const p = `p${idxPagina}`;
            const paginaSchemas: Schema[] = [];

            function adaugaZone(bloc: string, texte: string[], y: number) {
                const latime = 190 / 3;
                const alinieri = ['left', 'center', 'right'] as const;
                texte.forEach((text, i) => {
                    if (!text) return;
                    const nume = `${p}_${bloc}_${zoneTipizat[i]}`;
                    paginaSchemas.push({
                        name: nume, type: 'text', position: {x: 10 + i * latime, y},
                        width: latime, height: 12, fontName: numeFont, fontSize: 8,
                        alignment: alinieri[i], verticalAlignment: 'top',
                        dynamicFontSize: {min: 6, max: 8, fit: 'vertical'},
                    } as Schema);
                    input[nume] = text;
                });
            }

            if (areSigla) {
                const imgVal = sablon.sigla_base64.startsWith('data:') ? sablon.sigla_base64 : `data:image/png;base64,${sablon.sigla_base64}`;
                paginaSchemas.push({
                    name: `${p}_sigla`,
                    type: 'image',
                    position: {x: 10, y: 7},
                    width: 190,
                    height: 21,
                } as Schema);
                input[`${p}_sigla`] = imgVal;
            }

            adaugaZone('antet', antet, yAntet);
            paginaSchemas.push({
                name: `${p}_titlu`,
                type: 'text',
                position: {x: 10, y: yTitlu},
                width: 190,
                height: 7.5,
                fontName: numeFont,
                fontSize: 11.5,
                alignment: 'center',
                verticalAlignment: 'middle',
                fontColor: '#111111',
            } as Schema);
            input[`${p}_titlu`] = titlu;

            if (subtitlu) {
                paginaSchemas.push({
                    name: `${p}_subtitlu`,
                    type: 'text',
                    position: {x: 10, y: ySubtitlu},
                    width: 190,
                    height: 6.5,
                    fontName: numeFont,
                    fontSize: 9,
                    alignment: 'center',
                    verticalAlignment: 'middle',
                    fontColor: '#222222',
                } as Schema);
                input[`${p}_subtitlu`] = subtitlu;
            }

            paginaSchemas.push({
                name: `${p}_tabel`,
                type: 'table',
                position: {x: 10, y: yTabel},
                width: 190,
                height: hTabel,
                showHead: true,
                head,
                headWidthPercentages,
                tableStyles: {borderWidth: 0.35, borderColor: '#222222'},
                headStyles: {
                    fontName: numeFont,
                    fontSize: 8,
                    characterSpacing: 0,
                    alignment: 'center',
                    verticalAlignment: 'middle',
                    lineHeight: 1.1,
                    fontColor: '#111111',
                    borderColor: '#222222',
                    backgroundColor: '#eef2f5',
                    borderWidth: {top: 0.35, right: 0.35, bottom: 0.35, left: 0.35},
                    padding: {top: 1.6, right: 1.5, bottom: 1.6, left: 1.5},
                },
                bodyStyles: {
                    fontName: numeFont,
                    fontSize: fontBody,
                    characterSpacing: 0,
                    alignment: 'center',
                    verticalAlignment: 'middle',
                    lineHeight: 1.05,
                    fontColor: '#111111',
                    borderColor: '#333333',
                    backgroundColor: '',
                    alternateBackgroundColor: '',
                    borderWidth: {top: 0.25, right: 0.25, bottom: 0.25, left: 0.25},
                    padding: {top: padV, right: 1.5, bottom: padV, left: 1.5},
                },
                columnStyles: {
                    alignment: Object.fromEntries(sablon.coloane.map((_, i) => [i, 'center'])),
                },
            } as unknown as Schema);
            input[`${p}_tabel`] = randuriJSON;

            adaugaZone('subsol', subsol, 275);
            if (cod) {
                paginaSchemas.push({
                    name: `${p}_cod`,
                    type: 'text',
                    position: {x: 10, y: subsol.some(Boolean) ? 288 : 285},
                    width: 190,
                    height: 5.5,
                    fontName: numeFont,
                    fontSize: 8,
                    alignment: 'left',
                    verticalAlignment: 'middle',
                    fontColor: '#444444',
                } as Schema);
                input[`${p}_cod`] = cod;
            }

            schemas.push(paginaSchemas);
            idxPagina++;
        }
    }

    const template: Template = {
        basePdf: {width: 210, height: 297, padding: [0, 0, 0, 0]},
        schemas,
    };

    const octeti = await generate({
        template,
        inputs: [input],
        plugins,
        options: {font},
    });

    const pdf = await PDFDocument.load(octeti, {updateMetadata: false});
    return {octeti, base64: inBase64(octeti), pagini: pdf.getPageCount()};
}
