import type {datebaza} from '../wailsjs/go/models';

export function inContract(a: datebaza.Angajat, prima: string, ultima = prima): boolean {
    return (!a.inceput_contract || a.inceput_contract <= ultima)
        && (!a.sfarsit_contract || a.sfarsit_contract >= prima);
}

// La schimbarea rândului, focalizarea rămâne pe o zi editabilă.
export function ziContract(a: datebaza.Angajat | undefined, zile: string[], zi: number): number {
    if (!a || inContract(a, zile[zi])) return zi;
    const limita = zile[zi] < a.inceput_contract ? a.inceput_contract : a.sfarsit_contract;
    const index = zile.indexOf(limita);
    return index < 0 ? zi : index;
}
