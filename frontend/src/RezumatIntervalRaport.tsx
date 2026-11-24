import {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {CitesteCalendar} from '../wailsjs/go/main/App';
import type {main} from '../wailsjs/go/models';
import {formatData} from './formatare';
import {Dialog} from './Formulare';
import {Sarbatori} from './Sarbatori';

function ziAlaturata(data: string, pas: number): string {
    const zi = new Date(data);
    zi.setUTCDate(zi.getUTCDate() + pas);
    return zi.toISOString().slice(0, 10);
}

export function RezumatIntervalRaport({rezultat, an, luna, calendar = false}: {
    rezultat: main.RaspunsRaport; an: number; luna: number; calendar?: boolean;
}) {
    const {t, i18n} = useTranslation();
    const [anCalendar, setAnCalendar] = useState<number>();
    const [lipsa, setLipsa] = useState<string[]>([]);
    const [calendarOcupat, setCalendarOcupat] = useState(false);
    const interval = rezultat.document?.interval;
    const flexibil = rezultat.document?.flexibil;
    const lunaISO = String(an).padStart(4, '0') + '-' + String(luna).padStart(2, '0');
    const prima = lunaISO + '-01';
    const penultima = new Date(prima);
    penultima.setUTCMonth(penultima.getUTCMonth() + 1, 0);
    const ultima = penultima.toISOString().slice(0, 10);
    const inceput = calendar && interval && (flexibil?.extinde_zile_libere_inceput ?? flexibil?.extinde_zile_libere);
    const final = calendar && interval && (flexibil?.extinde_zile_libere_final ?? flexibil?.extinde_zile_libere);
    const deLa = inceput ? ziAlaturata(interval.de_la, -1) : prima;
    const panaLa = final ? ziAlaturata(interval.pana_la, 1) : ultima;
    const anInceput = Number(deLa.slice(0, 4));
    const anFinal = Number(panaLa.slice(0, 4));
    const timpi = rezultat.timpi_ms;

    useEffect(() => {
        let activ = true;
        setLipsa([]);
        if (anCalendar !== undefined || (!inceput && !final)) return;
        Promise.all([...new Set([anInceput, anFinal])].map(async an => {
            try {
                return (await CitesteCalendar(an)).calendar?.sarbatori_lipsa ?? [];
            } catch {
                return [];
            }
        })).then(liste => {
            if (activ) setLipsa(liste.flat().map(s => s.data)
                .filter(data => data >= deLa && data <= panaLa && (data < prima || data > ultima)).sort());
        });
        return () => { activ = false; };
    }, [anCalendar, anInceput, anFinal, deLa, panaLa, prima, ultima, inceput, final]);

    if (!interval) return null;
    const formatare = formatData(i18n.language, {dateStyle: 'long', timeZone: 'UTC'});
    const data = (zi: string) => formatare.format(new Date(zi));
    const campInterval = (inceput: string, final: string) => ({inceput: data(inceput), final: data(final)});
    return <>
        <div className="nota-calendar">
            <p>{t('rapoarte.interval_solicitat', campInterval(interval.de_la, interval.pana_la))}</p>
            {interval.randuri_de_la && interval.randuri_pana_la &&
                <p>{t('rapoarte.interval_randuri', campInterval(interval.randuri_de_la, interval.randuri_pana_la))}</p>}
            {lipsa.length > 0 && <p>{t('rapoarte.sarbatori_lipsa', {date: lipsa.map(data).join(', ')})}</p>}
            {lipsa.length > 0 && [...new Set(lipsa.map(zi => Number(zi.slice(0, 4))))].map(anLipsa =>
                <button key={anLipsa} type="button" className="buton secundar" onClick={() => setAnCalendar(anLipsa)}>
                    {t('rapoarte.deschide_calendar', {an: anLipsa})}
                </button>)}
            {timpi && <details>
                <summary>{t('rapoarte.timpi_etape')}</summary>
                <ul>{(['date', 'sql', 'pdf'] as const).map(etapa => timpi[etapa] === undefined ? null :
                    <li key={etapa}>{t(`rapoarte.timp_${etapa}`, {ms: timpi[etapa]})}</li>)}</ul>
            </details>}
        </div>
        {anCalendar !== undefined && <Dialog titlu={t('rapoarte.deschide_calendar', {an: anCalendar})} ocupat={calendarOcupat} inchide={() => setAnCalendar(undefined)}>
            <div className="corp-dialog">
                <p>{t('rapoarte.calendar_regenereaza')}</p>
                <Sarbatori anInitial={anCalendar} onOcupat={setCalendarOcupat}/>
            </div>
        </Dialog>}
    </>;
}
