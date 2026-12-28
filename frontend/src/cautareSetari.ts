import type {FilaSetari} from './Setari';

export interface TintaSetare {
    id: string;
    ecran: 'setari' | 'sarbatori' | 'schimburi' | 'categorii_program' | 'reguli_pontaj' | 'definire_rapoarte' | 'definire_tipizate' | 'jurnal_modificari' | 'conturi';
    fila?: FilaSetari;
    cheieTitlu: string;
    cheieGrup?: string;
    cuvinte: string[];
    doarAdmin?: boolean;
}

export const tinteSetari: readonly TintaSetare[] = [
    {id: 'setari:structura', ecran: 'setari', fila: 'structura', cheieTitlu: 'setari.fila_structura', cheieGrup: 'ui.setari_general', cuvinte: ['norma', 'ore', 'zi', 'sectii', 'sectie', 'departamente', 'compartimente', 'structura', 'verificare', 'standard', 'hours', 'department', 'section']},
    {id: 'setari:nomenclatoare', ecran: 'setari', fila: 'nomenclatoare', cheieTitlu: 'setari.fila_nomenclatoare', cheieGrup: 'ui.setari_general', cuvinte: ['nomenclatoare', 'grupuri', 'functii', 'prefixe', 'contracte', 'profesionale', 'roles', 'prefixes', 'contracts']},
    {id: 'setari:backup', ecran: 'setari', fila: 'backup', cheieTitlu: 'setari.fila_backup', cheieGrup: 'ui.setari_general', cuvinte: ['backup', 'copii', 'siguranta', 'restaurare', 'salvare', 'restore']},
    {id: 'setari:limba', ecran: 'setari', fila: 'limba', cheieTitlu: 'setari.fila_limba', cheieGrup: 'ui.setari_general', cuvinte: ['limba', 'traduceri', 'romana', 'engleza', 'folder', 'import', 'language', 'translations']},
    {id: 'setari:export', ecran: 'setari', fila: 'export', cheieTitlu: 'setari.fila_export', cheieGrup: 'ui.setari_general', cuvinte: ['export', 'salarizare', 'csv', 'excel', 'xlsx', 'coloane', 'payroll']},
    {id: 'setari:despre', ecran: 'setari', fila: 'despre', cheieTitlu: 'setari.fila_despre', cheieGrup: 'ui.setari_general', cuvinte: ['despre', 'versiune', 'licenta', 'diagnoza', 'jurnale', 'dezvoltare', 'about', 'version', 'diagnostics']},
    {id: 'sarbatori', ecran: 'sarbatori', cheieTitlu: 'ui.sarbatori', cuvinte: ['sarbatori', 'zile', 'libere', 'legale', 'calendar', 'holidays']},
    {id: 'schimburi', ecran: 'schimburi', cheieTitlu: 'ui.schimburi', cuvinte: ['schimburi', 'programe', 'ture', 'garzi', 'culori', 'tipuri', 'regimuri', 'shifts', 'schedules']},
    {id: 'categorii_program', ecran: 'categorii_program', cheieTitlu: 'ui.categorii_program', cuvinte: ['categorii', 'program', 'implicit', 'eligibilitate', 'categories']},
    {id: 'reguli_pontaj', ecran: 'reguli_pontaj', cheieTitlu: 'ui.reguli_pontaj', cuvinte: ['reguli', 'pontaj', 'configurare', 'znl', 'totaluri', 'conditionate', 'schimbare', 'ora', 'rules', 'timesheet']},
    {id: 'definire_rapoarte', ecran: 'definire_rapoarte', cheieTitlu: 'ui.definire_rapoarte', cuvinte: ['rapoarte', 'definire', 'sql', 'pdf', 'pdfme', 'sablon', 'antet', 'font', 'reports', 'template']},
    {id: 'definire_tipizate', ecran: 'definire_tipizate', cheieTitlu: 'ui.definire_tipizate', cuvinte: ['tipizate', 'fise', 'frigidere', 'incinte', 'umiditate', 'uv', 'lampa', 'dezinfectie', 'copii', 'forms', 'sheets']},
    {id: 'jurnal_modificari', ecran: 'jurnal_modificari', cheieTitlu: 'ui.jurnal_modificari', cuvinte: ['jurnal', 'modificari', 'audit', 'istoric', 'csv', 'log', 'history']},
    {id: 'conturi', ecran: 'conturi', cheieTitlu: 'ui.conturi', cuvinte: ['conturi', 'utilizatori', 'parole', 'administrator', 'recuperare', 'accounts', 'users'], doarAdmin: true},
];

function faraDiacritice(text: string): string {
    return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase();
}

export function cautaTinteSetari(interogare: string, esteAdmin: boolean, trad: (cheie: string) => string): TintaSetare[] {
    const q = faraDiacritice(interogare.trim());
    if (!q) return [];
    const termeni = q.split(/\s+/).filter(Boolean);
    return tinteSetari.filter(t => {
        if (t.doarAdmin && !esteAdmin) return false;
        const textCautabil = faraDiacritice([
            trad(t.cheieTitlu),
            t.cheieGrup ? trad(t.cheieGrup) : '',
            ...t.cuvinte,
        ].join(' '));
        return termeni.every(termen => textCautabil.includes(termen));
    });
}
