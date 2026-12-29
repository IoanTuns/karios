export namespace acces {

	export class InitializarePontaj {
	    luna: string;
	    minute: number;
	    co_zile: number;
	    revizie: number;

	    static createFrom(source: any = {}) {
	        return new InitializarePontaj(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.luna = source["luna"];
	        this.minute = source["minute"];
	        this.co_zile = source["co_zile"];
	        this.revizie = source["revizie"];
	    }
	}
	export class SchimbareContract {
	    angajat_id: string;
	    de_la: string;
	    norma_minute?: number;
	    concediu_zile_an?: number;
	    creat_la: string;

	    static createFrom(source: any = {}) {
	        return new SchimbareContract(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.angajat_id = source["angajat_id"];
	        this.de_la = source["de_la"];
	        this.norma_minute = source["norma_minute"];
	        this.concediu_zile_an = source["concediu_zile_an"];
	        this.creat_la = source["creat_la"];
	    }
	}

}

export namespace ai {

	export class SelectiePlan {
	    tip: string;
	    valoare: string;
	    marci: string[];
	    fara_pontaj: boolean;

	    static createFrom(source: any = {}) {
	        return new SelectiePlan(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.tip = source["tip"];
	        this.valoare = source["valoare"];
	        this.marci = source["marci"];
	        this.fara_pontaj = source["fara_pontaj"];
	    }
	}
	export class IntentiePlan {
	    zile_stergere?: string[];
	    an_de_confirmat: boolean;
	    selectie: SelectiePlan;
	    de_la: string;
	    pana_la: string;
	    cod_schimb: string;
	    filtru_zile: string;
	    mod_existente: string;
	    mesaj_original: string;
	    clarificari: string[];

	    static createFrom(source: any = {}) {
	        return new IntentiePlan(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.zile_stergere = source["zile_stergere"];
	        this.an_de_confirmat = source["an_de_confirmat"];
	        this.selectie = this.convertValues(source["selectie"], SelectiePlan);
	        this.de_la = source["de_la"];
	        this.pana_la = source["pana_la"];
	        this.cod_schimb = source["cod_schimb"];
	        this.filtru_zile = source["filtru_zile"];
	        this.mod_existente = source["mod_existente"];
	        this.mesaj_original = source["mesaj_original"];
	        this.clarificari = source["clarificari"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class MesajConversatie {
	    role: string;
	    content: string;

	    static createFrom(source: any = {}) {
	        return new MesajConversatie(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.role = source["role"];
	        this.content = source["content"];
	    }
	}
	export class PropunereActiune {
	    id: string;
	    tip: string;
	    descriere: string;
	    parametri: Record<string, any>;
	    necesita_confirmare: boolean;

	    static createFrom(source: any = {}) {
	        return new PropunereActiune(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.tip = source["tip"];
	        this.descriere = source["descriere"];
	        this.parametri = source["parametri"];
	        this.necesita_confirmare = source["necesita_confirmare"];
	    }
	}
	export class RaspunsAsistent {
	    versiune_ajutor?: string;
	    articole_ajutor?: string[];
	    intentie?: IntentiePlan;
	    mesaj: string;
	    propuneri: PropunereActiune[];
	    eroare?: string;

	    static createFrom(source: any = {}) {
	        return new RaspunsAsistent(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.versiune_ajutor = source["versiune_ajutor"];
	        this.articole_ajutor = source["articole_ajutor"];
	        this.intentie = this.convertValues(source["intentie"], IntentiePlan);
	        this.mesaj = source["mesaj"];
	        this.propuneri = this.convertValues(source["propuneri"], PropunereActiune);
	        this.eroare = source["eroare"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

	export class UtilizareContext {
	    prompt: number;
	    raspuns: number;
	    total: number;
	    limita: number;

	    static createFrom(source: any = {}) {
	        return new UtilizareContext(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.prompt = source["prompt"];
	        this.raspuns = source["raspuns"];
	        this.total = source["total"];
	        this.limita = source["limita"];
	    }
	}
	export class StareMediu {
	    model_activ: string;
	    context_configurat: number;
	    ultima_utilizare?: UtilizareContext;
	    instalat: boolean;
	    cale_folder: string;
	    cale_binar: string;
	    cale_model: string;
	    modele_disponibile: string[];
	    activ: boolean;
	    port: number;
	    mesaj: string;

	    static createFrom(source: any = {}) {
	        return new StareMediu(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.model_activ = source["model_activ"];
	        this.context_configurat = source["context_configurat"];
	        this.ultima_utilizare = this.convertValues(source["ultima_utilizare"], UtilizareContext);
	        this.instalat = source["instalat"];
	        this.cale_folder = source["cale_folder"];
	        this.cale_binar = source["cale_binar"];
	        this.cale_model = source["cale_model"];
	        this.modele_disponibile = source["modele_disponibile"];
	        this.activ = source["activ"];
	        this.port = source["port"];
	        this.mesaj = source["mesaj"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

export namespace ajutor {

	export class Articol {
	    id: string;
	    ecran: string;
	    capitol: number;
	    versiune: string;
	    titlu: string;
	    pasi: string[];
	    rezultat: string;
	    probleme: string;
	    termeni: string[];

	    static createFrom(source: any = {}) {
	        return new Articol(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.ecran = source["ecran"];
	        this.capitol = source["capitol"];
	        this.versiune = source["versiune"];
	        this.titlu = source["titlu"];
	        this.pasi = source["pasi"];
	        this.rezultat = source["rezultat"];
	        this.probleme = source["probleme"];
	        this.termeni = source["termeni"];
	    }
	}

}

export namespace audit {

	export class Rezultat {
	    stare: string;
	    tabele: string[];
	    rand_rupt: number;
	    verificat_la: string;
	    durata_ms: number;
	    copie_veche: boolean;

	    static createFrom(source: any = {}) {
	        return new Rezultat(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.stare = source["stare"];
	        this.tabele = source["tabele"];
	        this.rand_rupt = source["rand_rupt"];
	        this.verificat_la = source["verificat_la"];
	        this.durata_ms = source["durata_ms"];
	        this.copie_veche = source["copie_veche"];
	    }
	}

}

export namespace calcul {

	export class AvertismentEchitate {
	    angajat_id: string;
	    data: string;
	    cod_schimb: string;
	    tip: string;
	    mesaj: string;

	    static createFrom(source: any = {}) {
	        return new AvertismentEchitate(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.angajat_id = source["angajat_id"];
	        this.data = source["data"];
	        this.cod_schimb = source["cod_schimb"];
	        this.tip = source["tip"];
	        this.mesaj = source["mesaj"];
	    }
	}
	export class CelulaPrecompletare {
	    angajat_id: string;
	    data: string;
	    valoare: string;

	    static createFrom(source: any = {}) {
	        return new CelulaPrecompletare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.angajat_id = source["angajat_id"];
	        this.data = source["data"];
	        this.valoare = source["valoare"];
	    }
	}
	export class RegulaColoana {
	    coloana: string;
	    sursa: string;
	    coduri: string[];
	    factor_sutimi: number;
	    numai_aprobate: boolean;

	    static createFrom(source: any = {}) {
	        return new RegulaColoana(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.coloana = source["coloana"];
	        this.sursa = source["sursa"];
	        this.coduri = source["coduri"];
	        this.factor_sutimi = source["factor_sutimi"];
	        this.numai_aprobate = source["numai_aprobate"];
	    }
	}
	export class RegulaConditionata {
	    regula: RegulaColoana;
	    grup_id: string;
	    functie_id: string;
	    contract_id: string;
	    pozitie: string;
	    garda: string;
	    activ: boolean;

	    static createFrom(source: any = {}) {
	        return new RegulaConditionata(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.regula = this.convertValues(source["regula"], RegulaColoana);
	        this.grup_id = source["grup_id"];
	        this.functie_id = source["functie_id"];
	        this.contract_id = source["contract_id"];
	        this.pozitie = source["pozitie"];
	        this.garda = source["garda"];
	        this.activ = source["activ"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ConfiguratiePontaj {
	    conditionate?: RegulaConditionata[];
	    atribuire: string;
	    schimbare_ora: string;
	    zile_libere_znl: string;
	    reguli: RegulaColoana[];
	    revizie: string;

	    static createFrom(source: any = {}) {
	        return new ConfiguratiePontaj(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.conditionate = this.convertValues(source["conditionate"], RegulaConditionata);
	        this.atribuire = source["atribuire"];
	        this.schimbare_ora = source["schimbare_ora"];
	        this.zile_libere_znl = source["zile_libere_znl"];
	        this.reguli = this.convertValues(source["reguli"], RegulaColoana);
	        this.revizie = source["revizie"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class IncalcareRegula {
	    regula_id: string;
	    regula_cod: string;
	    severitate: string;
	    angajat_id: string;
	    nume: string;
	    data: string;
	    mesaj: string;

	    static createFrom(source: any = {}) {
	        return new IncalcareRegula(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.regula_id = source["regula_id"];
	        this.regula_cod = source["regula_cod"];
	        this.severitate = source["severitate"];
	        this.angajat_id = source["angajat_id"];
	        this.nume = source["nume"];
	        this.data = source["data"];
	        this.mesaj = source["mesaj"];
	    }
	}
	export class OreZi {
	    angajat_id: string;
	    data: string;
	    minute: number;
	    calculabil: boolean;
	    surse: string[];

	    static createFrom(source: any = {}) {
	        return new OreZi(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.angajat_id = source["angajat_id"];
	        this.data = source["data"];
	        this.minute = source["minute"];
	        this.calculabil = source["calculabil"];
	        this.surse = source["surse"];
	    }
	}
	export class PlanPrecompletare {
	    celule: CelulaPrecompletare[];
	    omise: Record<string, number>;

	    static createFrom(source: any = {}) {
	        return new PlanPrecompletare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.celule = this.convertValues(source["celule"], CelulaPrecompletare);
	        this.omise = source["omise"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ProfilPontaj {
	    GrupID: string;
	    FunctieID: string;
	    ContractID: string;
	    Conducere: boolean;
	    Garda: boolean;

	    static createFrom(source: any = {}) {
	        return new ProfilPontaj(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.GrupID = source["GrupID"];
	        this.FunctieID = source["FunctieID"];
	        this.ContractID = source["ContractID"];
	        this.Conducere = source["Conducere"];
	        this.Garda = source["Garda"];
	    }
	}
	export class ZiComparativ {
	    data: string;
	    zi: number;
	    plan_valoare: string;
	    plan_ore: number;
	    real_valoare: string;
	    real_ore: number;
	    stare: string;

	    static createFrom(source: any = {}) {
	        return new ZiComparativ(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.data = source["data"];
	        this.zi = source["zi"];
	        this.plan_valoare = source["plan_valoare"];
	        this.plan_ore = source["plan_ore"];
	        this.real_valoare = source["real_valoare"];
	        this.real_ore = source["real_ore"];
	        this.stare = source["stare"];
	    }
	}
	export class RandComparativAngajat {
	    angajat_id: string;
	    nume: string;
	    prenume: string;
	    marca: string;
	    functie: string;
	    total_ore_planificate: number;
	    total_ore_realizate: number;
	    diferenta_ore: number;
	    zile_modificate: number;
	    zile: ZiComparativ[];

	    static createFrom(source: any = {}) {
	        return new RandComparativAngajat(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.angajat_id = source["angajat_id"];
	        this.nume = source["nume"];
	        this.prenume = source["prenume"];
	        this.marca = source["marca"];
	        this.functie = source["functie"];
	        this.total_ore_planificate = source["total_ore_planificate"];
	        this.total_ore_realizate = source["total_ore_realizate"];
	        this.diferenta_ore = source["diferenta_ore"];
	        this.zile_modificate = source["zile_modificate"];
	        this.zile = this.convertValues(source["zile"], ZiComparativ);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ZiAcoperire {
	    data: string;
	    ziua_saptamanii: number;
	    este_weekend: boolean;
	    este_sarbatoare: boolean;
	    denumire_sarbatoare: string;
	    posturi: Record<string, Array<string>>;
	    lipsuri: string[];
	    complet: boolean;

	    static createFrom(source: any = {}) {
	        return new ZiAcoperire(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.data = source["data"];
	        this.ziua_saptamanii = source["ziua_saptamanii"];
	        this.este_weekend = source["este_weekend"];
	        this.este_sarbatoare = source["este_sarbatoare"];
	        this.denumire_sarbatoare = source["denumire_sarbatoare"];
	        this.posturi = source["posturi"];
	        this.lipsuri = source["lipsuri"];
	        this.complet = source["complet"];
	    }
	}
	export class RaportAcoperire {
	    an: number;
	    luna: number;
	    total_zile_nelucratoare: number;
	    total_posturi_necesar: number;
	    total_posturi_acoperite: number;
	    total_posturi_lipsa: number;
	    zile: ZiAcoperire[];

	    static createFrom(source: any = {}) {
	        return new RaportAcoperire(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.an = source["an"];
	        this.luna = source["luna"];
	        this.total_zile_nelucratoare = source["total_zile_nelucratoare"];
	        this.total_posturi_necesar = source["total_posturi_necesar"];
	        this.total_posturi_acoperite = source["total_posturi_acoperite"];
	        this.total_posturi_lipsa = source["total_posturi_lipsa"];
	        this.zile = this.convertValues(source["zile"], ZiAcoperire);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaportPlanificatVsRealizat {
	    an: number;
	    luna: number;
	    total_planificat_ore: number;
	    total_realizat_ore: number;
	    diferenta_globala_ore: number;
	    total_discrepante: number;
	    randuri: RandComparativAngajat[];

	    static createFrom(source: any = {}) {
	        return new RaportPlanificatVsRealizat(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.an = source["an"];
	        this.luna = source["luna"];
	        this.total_planificat_ore = source["total_planificat_ore"];
	        this.total_realizat_ore = source["total_realizat_ore"];
	        this.diferenta_globala_ore = source["diferenta_globala_ore"];
	        this.total_discrepante = source["total_discrepante"];
	        this.randuri = this.convertValues(source["randuri"], RandComparativAngajat);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}


	export class RegulaConfigurabila {
	    id: string;
	    cod: string;
	    denumire: string;
	    descriere: string;
	    tip_regula: string;
	    severitate: string;
	    coduri_schimb: string;
	    valoare_numerica: number;
	    activ: boolean;

	    static createFrom(source: any = {}) {
	        return new RegulaConfigurabila(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.cod = source["cod"];
	        this.denumire = source["denumire"];
	        this.descriere = source["descriere"];
	        this.tip_regula = source["tip_regula"];
	        this.severitate = source["severitate"];
	        this.coduri_schimb = source["coduri_schimb"];
	        this.valoare_numerica = source["valoare_numerica"];
	        this.activ = source["activ"];
	    }
	}
	export class ValoarePontaj {
	    sutimi: number;
	    unitate: string;
	    definita: boolean;
	    motiv?: string;
	    motiv_cod?: string;
	    nu_se_aplica?: boolean;

	    static createFrom(source: any = {}) {
	        return new ValoarePontaj(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.sutimi = source["sutimi"];
	        this.unitate = source["unitate"];
	        this.definita = source["definita"];
	        this.motiv = source["motiv"];
	        this.motiv_cod = source["motiv_cod"];
	        this.nu_se_aplica = source["nu_se_aplica"];
	    }
	}
	export class TotalPontaj {
	    angajat_id: string;
	    valori: Record<string, ValoarePontaj>;

	    static createFrom(source: any = {}) {
	        return new TotalPontaj(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.angajat_id = source["angajat_id"];
	        this.valori = this.convertValues(source["valori"], ValoarePontaj, true);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RezultatPontaj {
	    celule: OreZi[];
	    totaluri: TotalPontaj[];

	    static createFrom(source: any = {}) {
	        return new RezultatPontaj(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.celule = this.convertValues(source["celule"], OreZi);
	        this.totaluri = this.convertValues(source["totaluri"], TotalPontaj);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class SchimbareContract {
	    DeLa: string;
	    NormaMinute?: number;
	    ConcediuZileAn?: number;

	    static createFrom(source: any = {}) {
	        return new SchimbareContract(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.DeLa = source["DeLa"];
	        this.NormaMinute = source["NormaMinute"];
	        this.ConcediuZileAn = source["ConcediuZileAn"];
	    }
	}




}

export namespace conturi {

	export class CerereCont {
	    nume: string;
	    nume_afisat: string;
	    rol: string;
	    parola: string;
	    intrebari: string[];
	    raspunsuri: string[];

	    static createFrom(source: any = {}) {
	        return new CerereCont(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume = source["nume"];
	        this.nume_afisat = source["nume_afisat"];
	        this.rol = source["rol"];
	        this.parola = source["parola"];
	        this.intrebari = source["intrebari"];
	        this.raspunsuri = source["raspunsuri"];
	    }
	}
	export class Cont {
	    id: string;
	    nume: string;
	    nume_afisat: string;
	    rol: string;
	    activ: boolean;
	    intrebari: string[];
	    blocat_pana_la: string;

	    static createFrom(source: any = {}) {
	        return new Cont(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.nume = source["nume"];
	        this.nume_afisat = source["nume_afisat"];
	        this.rol = source["rol"];
	        this.activ = source["activ"];
	        this.intrebari = source["intrebari"];
	        this.blocat_pana_la = source["blocat_pana_la"];
	    }
	}

}

export namespace datebaza {

	export class ZiAbsenta {
	    minute_creditate?: number;
	    angajat_id: string;
	    data: string;
	    cod: string;
	    activ: boolean;
	    revizie: string;
	    nr_inregistrare: string;
	    inlocuitor_id: string;
	    stare_aprobare: string;
	    aprobat_de: string;
	    document_id: string;
	    document_nume: string;
	    document_mime: string;
	    document_continut_b64?: string;

	    static createFrom(source: any = {}) {
	        return new ZiAbsenta(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.minute_creditate = source["minute_creditate"];
	        this.angajat_id = source["angajat_id"];
	        this.data = source["data"];
	        this.cod = source["cod"];
	        this.activ = source["activ"];
	        this.revizie = source["revizie"];
	        this.nr_inregistrare = source["nr_inregistrare"];
	        this.inlocuitor_id = source["inlocuitor_id"];
	        this.stare_aprobare = source["stare_aprobare"];
	        this.aprobat_de = source["aprobat_de"];
	        this.document_id = source["document_id"];
	        this.document_nume = source["document_nume"];
	        this.document_mime = source["document_mime"];
	        this.document_continut_b64 = source["document_continut_b64"];
	    }
	}
	export class TipAbsenta {
	    categorie_id: string;
	    efect_ore: string;
	    revizie: string;
	    cod: string;
	    denumire: Record<string, string>;
	    categorie: string;
	    activ: boolean;

	    static createFrom(source: any = {}) {
	        return new TipAbsenta(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.categorie_id = source["categorie_id"];
	        this.efect_ore = source["efect_ore"];
	        this.revizie = source["revizie"];
	        this.cod = source["cod"];
	        this.denumire = source["denumire"];
	        this.categorie = source["categorie"];
	        this.activ = source["activ"];
	    }
	}
	export class CategorieAbsenta {
	    cod: string;
	    denumire: Record<string, string>;
	    natura: string;
	    efect_ore: string;
	    activ: boolean;
	    revizie: string;

	    static createFrom(source: any = {}) {
	        return new CategorieAbsenta(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cod = source["cod"];
	        this.denumire = source["denumire"];
	        this.natura = source["natura"];
	        this.efect_ore = source["efect_ore"];
	        this.activ = source["activ"];
	        this.revizie = source["revizie"];
	    }
	}
	export class AbsenteAn {
	    categorii: CategorieAbsenta[];
	    an: number;
	    tipuri: TipAbsenta[];
	    zile: ZiAbsenta[];
	    drept_concediu: Record<string, number>;

	    static createFrom(source: any = {}) {
	        return new AbsenteAn(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.categorii = this.convertValues(source["categorii"], CategorieAbsenta);
	        this.an = source["an"];
	        this.tipuri = this.convertValues(source["tipuri"], TipAbsenta);
	        this.zile = this.convertValues(source["zile"], ZiAbsenta);
	        this.drept_concediu = source["drept_concediu"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Angajat {
	    initializare?: acces.InitializarePontaj;
	    inceput_contract: string;
	    sfarsit_contract: string;
	    contract_id: string;
	    grup_id: string;
	    conducere: boolean;
	    garda: boolean;
	    norma_definita: boolean;
	    id: string;
	    nume: string;
	    prenume: string;
	    marca: string;
	    functie: string;
	    functie_id: string;
	    angajat_principal_id: string;
	    sectie_id: string;
	    departament_id: string;
	    categorie_program_id: string;
	    tip_contract: string;
	    norma_partiala_minute?: number;
	    norma_minute: number;
	    concediu_zile_an?: number;
	    activ: boolean;
	    prefix_id: string;
	    prefix?: Record<string, string>;

	    static createFrom(source: any = {}) {
	        return new Angajat(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.initializare = this.convertValues(source["initializare"], acces.InitializarePontaj);
	        this.inceput_contract = source["inceput_contract"];
	        this.sfarsit_contract = source["sfarsit_contract"];
	        this.contract_id = source["contract_id"];
	        this.grup_id = source["grup_id"];
	        this.conducere = source["conducere"];
	        this.garda = source["garda"];
	        this.norma_definita = source["norma_definita"];
	        this.id = source["id"];
	        this.nume = source["nume"];
	        this.prenume = source["prenume"];
	        this.marca = source["marca"];
	        this.functie = source["functie"];
	        this.functie_id = source["functie_id"];
	        this.angajat_principal_id = source["angajat_principal_id"];
	        this.sectie_id = source["sectie_id"];
	        this.departament_id = source["departament_id"];
	        this.categorie_program_id = source["categorie_program_id"];
	        this.tip_contract = source["tip_contract"];
	        this.norma_partiala_minute = source["norma_partiala_minute"];
	        this.norma_minute = source["norma_minute"];
	        this.concediu_zile_an = source["concediu_zile_an"];
	        this.activ = source["activ"];
	        this.prefix_id = source["prefix_id"];
	        this.prefix = source["prefix"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RandAnulareAI {
	    angajat_id: string;
	    nume: string;
	    data: string;
	    acum: string;
	    restaurat: string;
	    plan_acum: string[];
	    plan_restaurat: string[];
	    motiv: string;

	    static createFrom(source: any = {}) {
	        return new RandAnulareAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.angajat_id = source["angajat_id"];
	        this.nume = source["nume"];
	        this.data = source["data"];
	        this.acum = source["acum"];
	        this.restaurat = source["restaurat"];
	        this.plan_acum = source["plan_acum"];
	        this.plan_restaurat = source["plan_restaurat"];
	        this.motiv = source["motiv"];
	    }
	}
	export class AnulareAI {
	    operatie_id: string;
	    creat_la: string;
	    randuri: RandAnulareAI[];
	    token: string;
	    conflicte: number;
	    anulata: boolean;

	    static createFrom(source: any = {}) {
	        return new AnulareAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.operatie_id = source["operatie_id"];
	        this.creat_la = source["creat_la"];
	        this.randuri = this.convertValues(source["randuri"], RandAnulareAI);
	        this.token = source["token"];
	        this.conflicte = source["conflicte"];
	        this.anulata = source["anulata"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Sarbatoare {
	    data: string;
	    denumire: Record<string, string>;
	    tip: string;

	    static createFrom(source: any = {}) {
	        return new Sarbatoare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.data = source["data"];
	        this.denumire = source["denumire"];
	        this.tip = source["tip"];
	    }
	}
	export class CalendarAn {
	    an: number;
	    sarbatori: Sarbatoare[];
	    import_disponibil: boolean;
	    total_lista_legala: number;
	    sarbatori_lipsa?: Sarbatoare[];
	    date_lipsa: number;

	    static createFrom(source: any = {}) {
	        return new CalendarAn(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.an = source["an"];
	        this.sarbatori = this.convertValues(source["sarbatori"], Sarbatoare);
	        this.import_disponibil = source["import_disponibil"];
	        this.total_lista_legala = source["total_lista_legala"];
	        this.sarbatori_lipsa = this.convertValues(source["sarbatori_lipsa"], Sarbatoare);
	        this.date_lipsa = source["date_lipsa"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

	export class CategorieProgram {
	    id: string;
	    denumire: Record<string, string>;
	    schimburi_id: string[];
	    schimb_implicit_id: string;
	    activ: boolean;
	    revizie: string;

	    static createFrom(source: any = {}) {
	        return new CategorieProgram(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.denumire = source["denumire"];
	        this.schimburi_id = source["schimburi_id"];
	        this.schimb_implicit_id = source["schimb_implicit_id"];
	        this.activ = source["activ"];
	        this.revizie = source["revizie"];
	    }
	}
	export class CelulaSchita {
	    angajat_id: string;
	    data: string;
	    valoare: string;
	    revizie: string;

	    static createFrom(source: any = {}) {
	        return new CelulaSchita(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.angajat_id = source["angajat_id"];
	        this.data = source["data"];
	        this.valoare = source["valoare"];
	        this.revizie = source["revizie"];
	    }
	}
	export class RandImportAngajat {
	    inceput_contract: string;
	    sfarsit_contract: string;
	    nume: string;
	    prenume: string;
	    prefix_import: string;
	    marca: string;
	    functie: string;
	    sectie: string;
	    departament: string;
	    tip_contract: string;
	    norma_minute: number;
	    concediu_zile_an?: number;
	    valid: boolean;
	    mesaj_eroare: string;
	    cod_eroare?: string;
	    param_eroare?: Record<string, string>;
	    exista_deja: boolean;

	    static createFrom(source: any = {}) {
	        return new RandImportAngajat(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume = source["nume"];
	        this.prenume = source["prenume"];
	        this.inceput_contract = source["inceput_contract"];
	        this.sfarsit_contract = source["sfarsit_contract"];
	        this.prefix_import = source["prefix_import"];
	        this.marca = source["marca"];
	        this.functie = source["functie"];
	        this.sectie = source["sectie"];
	        this.departament = source["departament"];
	        this.tip_contract = source["tip_contract"];
	        this.norma_minute = source["norma_minute"];
	        this.concediu_zile_an = source["concediu_zile_an"];
	        this.valid = source["valid"];
	        this.mesaj_eroare = source["mesaj_eroare"];
	        this.cod_eroare = source["cod_eroare"];
	        this.param_eroare = source["param_eroare"];
	        this.exista_deja = source["exista_deja"];
	    }
	}
	export class CerereExecutaImportAngajati {
	    randuri: RandImportAngajat[];
	    actualizeaza_existente: boolean;

	    static createFrom(source: any = {}) {
	        return new CerereExecutaImportAngajati(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.randuri = this.convertValues(source["randuri"], RandImportAngajat);
	        this.actualizeaza_existente = source["actualizeaza_existente"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RandImportSarbatoare {
	    data: string;
	    denumire_ro: string;
	    denumire_en: string;
	    valid: boolean;
	    mesaj_eroare: string;
	    exista_deja: boolean;

	    static createFrom(source: any = {}) {
	        return new RandImportSarbatoare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.data = source["data"];
	        this.denumire_ro = source["denumire_ro"];
	        this.denumire_en = source["denumire_en"];
	        this.valid = source["valid"];
	        this.mesaj_eroare = source["mesaj_eroare"];
	        this.exista_deja = source["exista_deja"];
	    }
	}
	export class CerereExecutaImportSarbatori {
	    randuri: RandImportSarbatoare[];
	    inlocuieste_existente: boolean;

	    static createFrom(source: any = {}) {
	        return new CerereExecutaImportSarbatori(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.randuri = this.convertValues(source["randuri"], RandImportSarbatoare);
	        this.inlocuieste_existente = source["inlocuieste_existente"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class CererePublicarePlan {
	    an: number;
	    luna: number;
	    sectiune: string;
	    pozitii_id: string[];
	    inlocuieste: boolean;
	    token: string;

	    static createFrom(source: any = {}) {
	        return new CererePublicarePlan(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.an = source["an"];
	        this.luna = source["luna"];
	        this.sectiune = source["sectiune"];
	        this.pozitii_id = source["pozitii_id"];
	        this.inlocuieste = source["inlocuieste"];
	        this.token = source["token"];
	    }
	}
	export class Departament {
	    id: string;
	    sectie_id: string;
	    denumire: Record<string, string>;

	    static createFrom(source: any = {}) {
	        return new Departament(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.sectie_id = source["sectie_id"];
	        this.denumire = source["denumire"];
	    }
	}
	export class Sectie {
	    id: string;
	    denumire: Record<string, string>;

	    static createFrom(source: any = {}) {
	        return new Sectie(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.denumire = source["denumire"];
	    }
	}
	export class ElementNomenclator {
	    comportament: string;
	    utilizari: number;
	    grup_id: string;
	    ordine: number;
	    conducere: boolean;
	    normare: string;
	    norma_minute?: number;
	    categorie_program_id: string;
	    garda: boolean;
	    id: string;
	    denumire: Record<string, string>;
	    activ: boolean;
	    revizie: string;

	    static createFrom(source: any = {}) {
	        return new ElementNomenclator(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.comportament = source["comportament"];
	        this.utilizari = source["utilizari"];
	        this.grup_id = source["grup_id"];
	        this.ordine = source["ordine"];
	        this.conducere = source["conducere"];
	        this.normare = source["normare"];
	        this.norma_minute = source["norma_minute"];
	        this.categorie_program_id = source["categorie_program_id"];
	        this.garda = source["garda"];
	        this.id = source["id"];
	        this.denumire = source["denumire"];
	        this.activ = source["activ"];
	        this.revizie = source["revizie"];
	    }
	}
	export class Date {
	    tipuri_program: ElementNomenclator[];
	    regimuri_program: ElementNomenclator[];
	    grupuri_profesionale: ElementNomenclator[];
	    tipuri_contract: ElementNomenclator[];
	    categorii_schimburi: ElementNomenclator[];
	    functii: ElementNomenclator[];
	    prefixe: ElementNomenclator[];
	    angajati: Angajat[];
	    sectii: Sectie[];
	    departamente: Departament[];
	    categorii_program: CategorieProgram[];
	    norma_intreaga_minute: number;
	    demo_disponibil: boolean;

	    static createFrom(source: any = {}) {
	        return new Date(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.tipuri_program = this.convertValues(source["tipuri_program"], ElementNomenclator);
	        this.regimuri_program = this.convertValues(source["regimuri_program"], ElementNomenclator);
	        this.grupuri_profesionale = this.convertValues(source["grupuri_profesionale"], ElementNomenclator);
	        this.tipuri_contract = this.convertValues(source["tipuri_contract"], ElementNomenclator);
	        this.categorii_schimburi = this.convertValues(source["categorii_schimburi"], ElementNomenclator);
	        this.functii = this.convertValues(source["functii"], ElementNomenclator);
	        this.prefixe = this.convertValues(source["prefixe"], ElementNomenclator);
	        this.angajati = this.convertValues(source["angajati"], Angajat);
	        this.sectii = this.convertValues(source["sectii"], Sectie);
	        this.departamente = this.convertValues(source["departamente"], Departament);
	        this.categorii_program = this.convertValues(source["categorii_program"], CategorieProgram);
	        this.norma_intreaga_minute = source["norma_intreaga_minute"];
	        this.demo_disponibil = source["demo_disponibil"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

	export class DocumentAbsenta {
	    id: string;
	    nume_fisier: string;
	    tip_mime: string;
	    continut_b64: string;

	    static createFrom(source: any = {}) {
	        return new DocumentAbsenta(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.nume_fisier = source["nume_fisier"];
	        this.tip_mime = source["tip_mime"];
	        this.continut_b64 = source["continut_b64"];
	    }
	}
	export class EfectAbsenta {
	    sursa: string;
	    id: string;
	    inainte: Record<string, any>;
	    dupa: Record<string, any>;

	    static createFrom(source: any = {}) {
	        return new EfectAbsenta(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.sursa = source["sursa"];
	        this.id = source["id"];
	        this.inainte = source["inainte"];
	        this.dupa = source["dupa"];
	    }
	}

	export class ExplicatieSelectieAI {
	    id: string;
	    marca: string;
	    nume: string;
	    inclus: boolean;
	    motiv: string;

	    static createFrom(source: any = {}) {
	        return new ExplicatieSelectieAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.marca = source["marca"];
	        this.nume = source["nume"];
	        this.inclus = source["inclus"];
	        this.motiv = source["motiv"];
	    }
	}
	export class FiltruJurnal {
	    tabel: string;
	    angajat_id: string;
	    luna: string;
	    text: string;
	    limita: number;
	    deplasare: number;

	    static createFrom(source: any = {}) {
	        return new FiltruJurnal(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.tabel = source["tabel"];
	        this.angajat_id = source["angajat_id"];
	        this.luna = source["luna"];
	        this.text = source["text"];
	        this.limita = source["limita"];
	        this.deplasare = source["deplasare"];
	    }
	}
	export class IntrareJurnal {
	    id: number;
	    tabel: string;
	    rand_id: string;
	    camp: string;
	    vechi: string;
	    nou: string;
	    cand: string;
	    cine: string;

	    static createFrom(source: any = {}) {
	        return new IntrareJurnal(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.tabel = source["tabel"];
	        this.rand_id = source["rand_id"];
	        this.camp = source["camp"];
	        this.vechi = source["vechi"];
	        this.nou = source["nou"];
	        this.cand = source["cand"];
	        this.cine = source["cine"];
	    }
	}
	export class OptiuneRegula {
	    cod: string;
	    denumire: Record<string, string>;
	    tip: string;

	    static createFrom(source: any = {}) {
	        return new OptiuneRegula(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cod = source["cod"];
	        this.denumire = source["denumire"];
	        this.tip = source["tip"];
	    }
	}
	export class PaginaJurnal {
	    intrari: IntrareJurnal[];
	    total: number;
	    tabele: string[];

	    static createFrom(source: any = {}) {
	        return new PaginaJurnal(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.intrari = this.convertValues(source["intrari"], IntrareJurnal);
	        this.total = source["total"];
	        this.tabele = source["tabele"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class PersoanaPlanAI {
	    id: string;
	    marca: string;
	    nume: string;

	    static createFrom(source: any = {}) {
	        return new PersoanaPlanAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.marca = source["marca"];
	        this.nume = source["nume"];
	    }
	}
	export class RandPlanAI {
	    angajat_id: string;
	    marca: string;
	    nume: string;
	    data: string;
	    inainte: string;
	    dupa: string;
	    revizie: string;
	    stare: string;
	    motiv: string;

	    static createFrom(source: any = {}) {
	        return new RandPlanAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.angajat_id = source["angajat_id"];
	        this.marca = source["marca"];
	        this.nume = source["nume"];
	        this.data = source["data"];
	        this.inainte = source["inainte"];
	        this.dupa = source["dupa"];
	        this.revizie = source["revizie"];
	        this.stare = source["stare"];
	        this.motiv = source["motiv"];
	    }
	}
	export class SumarPlanAI {
	    cheie: string;
	    nume: string;
	    selectati: number;
	    afectati: number;
	    zile: number;
	    noi: number;
	    inlocuiri: number;
	    pastrate: number;
	    blocate: number;
	    identice: number;

	    static createFrom(source: any = {}) {
	        return new SumarPlanAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cheie = source["cheie"];
	        this.nume = source["nume"];
	        this.selectati = source["selectati"];
	        this.afectati = source["afectati"];
	        this.zile = source["zile"];
	        this.noi = source["noi"];
	        this.inlocuiri = source["inlocuiri"];
	        this.pastrate = source["pastrate"];
	        this.blocate = source["blocate"];
	        this.identice = source["identice"];
	    }
	}
	export class PlanAI {
	    anulat: boolean;
	    operatie_id: string;
	    selectie_explicata: ExplicatieSelectieAI[];
	    sumar_luni: SumarPlanAI[];
	    sumar_persoane: SumarPlanAI[];
	    intentie: ai.IntentiePlan;
	    persoane: PersoanaPlanAI[];
	    luni: string[];
	    randuri: RandPlanAI[];
	    token: string;
	    noi: number;
	    inlocuiri: number;
	    identice: number;
	    ocupate: number;
	    blocate: number;
	    aplicate: number;

	    static createFrom(source: any = {}) {
	        return new PlanAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.anulat = source["anulat"];
	        this.operatie_id = source["operatie_id"];
	        this.selectie_explicata = this.convertValues(source["selectie_explicata"], ExplicatieSelectieAI);
	        this.sumar_luni = this.convertValues(source["sumar_luni"], SumarPlanAI);
	        this.sumar_persoane = this.convertValues(source["sumar_persoane"], SumarPlanAI);
	        this.intentie = this.convertValues(source["intentie"], ai.IntentiePlan);
	        this.persoane = this.convertValues(source["persoane"], PersoanaPlanAI);
	        this.luni = source["luni"];
	        this.randuri = this.convertValues(source["randuri"], RandPlanAI);
	        this.token = source["token"];
	        this.noi = source["noi"];
	        this.inlocuiri = source["inlocuiri"];
	        this.identice = source["identice"];
	        this.ocupate = source["ocupate"];
	        this.blocate = source["blocate"];
	        this.aplicate = source["aplicate"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class PozitiePlanificare {
	    id: string;
	    angajat_id: string;
	    data: string;
	    schimb_id: string;
	    sectiune: string;
	    activ: boolean;
	    revizie: string;
	    stare: string;
	    publicat_la: string;

	    static createFrom(source: any = {}) {
	        return new PozitiePlanificare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.angajat_id = source["angajat_id"];
	        this.data = source["data"];
	        this.schimb_id = source["schimb_id"];
	        this.sectiune = source["sectiune"];
	        this.activ = source["activ"];
	        this.revizie = source["revizie"];
	        this.stare = source["stare"];
	        this.publicat_la = source["publicat_la"];
	    }
	}
	export class PlanificareLuna {
	    an: number;
	    luna: number;
	    stare: string;
	    pozitii: PozitiePlanificare[];

	    static createFrom(source: any = {}) {
	        return new PlanificareLuna(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.an = source["an"];
	        this.luna = source["luna"];
	        this.stare = source["stare"];
	        this.pozitii = this.convertValues(source["pozitii"], PozitiePlanificare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

	export class ProblemaLuna {
	    cod: string;
	    gravitate: string;
	    numar: number;
	    exemple: string[];
	    param?: Record<string, string>;

	    static createFrom(source: any = {}) {
	        return new ProblemaLuna(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cod = source["cod"];
	        this.gravitate = source["gravitate"];
	        this.numar = source["numar"];
	        this.exemple = source["exemple"];
	        this.param = source["param"];
	    }
	}
	export class ProblemaTraducere {
	    cheie: string;
	    motiv: string;

	    static createFrom(source: any = {}) {
	        return new ProblemaTraducere(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cheie = source["cheie"];
	        this.motiv = source["motiv"];
	    }
	}
	export class RandPublicarePlan {
	    pontaje_efective: number;
	    pozitie_id: string;
	    angajat_id: string;
	    data: string;
	    schimb_id: string;
	    valoare: string;
	    inainte: string;
	    revizie_plan: string;
	    revizie_pontaj: string;
	    ora_start: number;
	    durata_minute: number;
	    stare: string;
	    motiv: string;

	    static createFrom(source: any = {}) {
	        return new RandPublicarePlan(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.pontaje_efective = source["pontaje_efective"];
	        this.pozitie_id = source["pozitie_id"];
	        this.angajat_id = source["angajat_id"];
	        this.data = source["data"];
	        this.schimb_id = source["schimb_id"];
	        this.valoare = source["valoare"];
	        this.inainte = source["inainte"];
	        this.revizie_plan = source["revizie_plan"];
	        this.revizie_pontaj = source["revizie_pontaj"];
	        this.ora_start = source["ora_start"];
	        this.durata_minute = source["durata_minute"];
	        this.stare = source["stare"];
	        this.motiv = source["motiv"];
	    }
	}
	export class PublicarePlan {
	    randuri: RandPublicarePlan[];
	    token: string;
	    publicabile: number;
	    identice: number;
	    blocate: number;

	    static createFrom(source: any = {}) {
	        return new PublicarePlan(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.randuri = this.convertValues(source["randuri"], RandPublicarePlan);
	        this.token = source["token"];
	        this.publicabile = source["publicabile"];
	        this.identice = source["identice"];
	        this.blocate = source["blocate"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}





	export class RezultatAnalizaImportAngajati {
	    nume_fisier: string;
	    format: string;
	    randuri: RandImportAngajat[];
	    total_randuri: number;
	    total_valide: number;
	    total_invalide: number;
	    total_existente: number;

	    static createFrom(source: any = {}) {
	        return new RezultatAnalizaImportAngajati(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume_fisier = source["nume_fisier"];
	        this.format = source["format"];
	        this.randuri = this.convertValues(source["randuri"], RandImportAngajat);
	        this.total_randuri = source["total_randuri"];
	        this.total_valide = source["total_valide"];
	        this.total_invalide = source["total_invalide"];
	        this.total_existente = source["total_existente"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RezultatAnalizaImportSarbatori {
	    nume_fisier: string;
	    format: string;
	    randuri: RandImportSarbatoare[];
	    total_randuri: number;
	    total_valide: number;
	    total_invalide: number;
	    total_existente: number;

	    static createFrom(source: any = {}) {
	        return new RezultatAnalizaImportSarbatori(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume_fisier = source["nume_fisier"];
	        this.format = source["format"];
	        this.randuri = this.convertValues(source["randuri"], RandImportSarbatoare);
	        this.total_randuri = source["total_randuri"];
	        this.total_valide = source["total_valide"];
	        this.total_invalide = source["total_invalide"];
	        this.total_existente = source["total_existente"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RezumatTraduceri {
	    limba: string;
	    noi: number;
	    modificate: number;
	    revenite: number;
	    neschimbate: number;
	    probleme: ProblemaTraducere[];

	    static createFrom(source: any = {}) {
	        return new RezumatTraduceri(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.limba = source["limba"];
	        this.noi = source["noi"];
	        this.modificate = source["modificate"];
	        this.revenite = source["revenite"];
	        this.neschimbate = source["neschimbate"];
	        this.probleme = this.convertValues(source["probleme"], ProblemaTraducere);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class SablonAI {
	    id: string;
	    nume: string;
	    intentie: ai.IntentiePlan;

	    static createFrom(source: any = {}) {
	        return new SablonAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.nume = source["nume"];
	        this.intentie = this.convertValues(source["intentie"], ai.IntentiePlan);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

	export class Schimb {
	    revizie: string;
	    tip_id: string;
	    regim_id: string;
	    id: string;
	    cod: string;
	    denumire: Record<string, string>;
	    ora_start: number;
	    durata_minute: number;
	    pauza_minute: number;
	    tip: string;
	    regim: string;
	    categorie: string;
	    activ: boolean;
	    culoare: string;
	    culoare_afisata: string;
	    mod_pauza: string;
	    pauza_ora?: number;

	    static createFrom(source: any = {}) {
	        return new Schimb(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.revizie = source["revizie"];
	        this.tip_id = source["tip_id"];
	        this.regim_id = source["regim_id"];
	        this.id = source["id"];
	        this.cod = source["cod"];
	        this.denumire = source["denumire"];
	        this.ora_start = source["ora_start"];
	        this.durata_minute = source["durata_minute"];
	        this.pauza_minute = source["pauza_minute"];
	        this.tip = source["tip"];
	        this.regim = source["regim"];
	        this.categorie = source["categorie"];
	        this.activ = source["activ"];
	        this.culoare = source["culoare"];
	        this.culoare_afisata = source["culoare_afisata"];
	        this.mod_pauza = source["mod_pauza"];
	        this.pauza_ora = source["pauza_ora"];
	    }
	}
	export class SchitaLuna {
	    an: number;
	    luna: number;
	    stare: string;
	    celule: CelulaSchita[];
	    absente: ZiAbsenta[];
	    calcul: calcul.RezultatPontaj;
	    configuratie: calcul.ConfiguratiePontaj;

	    static createFrom(source: any = {}) {
	        return new SchitaLuna(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.an = source["an"];
	        this.luna = source["luna"];
	        this.stare = source["stare"];
	        this.celule = this.convertValues(source["celule"], CelulaSchita);
	        this.absente = this.convertValues(source["absente"], ZiAbsenta);
	        this.calcul = this.convertValues(source["calcul"], calcul.RezultatPontaj);
	        this.configuratie = this.convertValues(source["configuratie"], calcul.ConfiguratiePontaj);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

	export class SemnalPontajAI {
	    angajat_id: string;
	    nume: string;
	    marca: string;
	    data: string;
	    valoare: string;
	    motiv: string;
	    regula_cod: string;
	    regula_nume: string;
	    severitate: string;

	    static createFrom(source: any = {}) {
	        return new SemnalPontajAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.angajat_id = source["angajat_id"];
	        this.nume = source["nume"];
	        this.marca = source["marca"];
	        this.data = source["data"];
	        this.valoare = source["valoare"];
	        this.motiv = source["motiv"];
	        this.regula_cod = source["regula_cod"];
	        this.regula_nume = source["regula_nume"];
	        this.severitate = source["severitate"];
	    }
	}
	export class StareLuna {
	    an: number;
	    luna: number;
	    stare: string;
	    modificat_la: string;
	    modificat_de: string;
	    motiv: string;
	    amprenta: string;
	    amprenta_corespunde: boolean;

	    static createFrom(source: any = {}) {
	        return new StareLuna(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.an = source["an"];
	        this.luna = source["luna"];
	        this.stare = source["stare"];
	        this.modificat_la = source["modificat_la"];
	        this.modificat_de = source["modificat_de"];
	        this.motiv = source["motiv"];
	        this.amprenta = source["amprenta"];
	        this.amprenta_corespunde = source["amprenta_corespunde"];
	    }
	}


	export class VerificareLuna {
	    an: number;
	    luna: number;
	    probleme: ProblemaLuna[];

	    static createFrom(source: any = {}) {
	        return new VerificareLuna(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.an = source["an"];
	        this.luna = source["luna"];
	        this.probleme = this.convertValues(source["probleme"], ProblemaLuna);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class VerificarePontajAI {
	    celule: number;
	    semnale: SemnalPontajAI[];

	    static createFrom(source: any = {}) {
	        return new VerificarePontajAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.celule = source["celule"];
	        this.semnale = this.convertValues(source["semnale"], SemnalPontajAI);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

export namespace diagnoza {

	export class StatisticiDiagnoza {
	    numar_erori: number;
	    ultima_eroare: string;
	    total_interogari: number;
	    total_lente: number;
	    lenta_interogare: string;
	    timp_maxim_ms: number;
	    timp_mediu_ms: number;
	    ultima_interogare: string;
	    ultimul_timp_ms: number;
	    cale_folder_jurnale: string;
	    fisier_jurnal_curent: string;
	    dimensiune_jurnal: string;

	    static createFrom(source: any = {}) {
	        return new StatisticiDiagnoza(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.numar_erori = source["numar_erori"];
	        this.ultima_eroare = source["ultima_eroare"];
	        this.total_interogari = source["total_interogari"];
	        this.total_lente = source["total_lente"];
	        this.lenta_interogare = source["lenta_interogare"];
	        this.timp_maxim_ms = source["timp_maxim_ms"];
	        this.timp_mediu_ms = source["timp_mediu_ms"];
	        this.ultima_interogare = source["ultima_interogare"];
	        this.ultimul_timp_ms = source["ultimul_timp_ms"];
	        this.cale_folder_jurnale = source["cale_folder_jurnale"];
	        this.fisier_jurnal_curent = source["fisier_jurnal_curent"];
	        this.dimensiune_jurnal = source["dimensiune_jurnal"];
	    }
	}

}

export namespace exportsalarizare {

	export class Coloana {
	    sursa: string;
	    titlu: string;
	    valoare?: string;

	    static createFrom(source: any = {}) {
	        return new Coloana(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.sursa = source["sursa"];
	        this.titlu = source["titlu"];
	        this.valoare = source["valoare"];
	    }
	}
	export class Model {
	    id: string;
	    denumire: string;
	    format: string;
	    separator: string;
	    bom: boolean;
	    separator_zecimal: string;
	    zecimale: number;
	    forma_ore: string;
	    antet: boolean;
	    coloane: Coloana[];
	    activ: boolean;
	    revizie: string;

	    static createFrom(source: any = {}) {
	        return new Model(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.denumire = source["denumire"];
	        this.format = source["format"];
	        this.separator = source["separator"];
	        this.bom = source["bom"];
	        this.separator_zecimal = source["separator_zecimal"];
	        this.zecimale = source["zecimale"];
	        this.forma_ore = source["forma_ore"];
	        this.antet = source["antet"];
	        this.coloane = this.convertValues(source["coloane"], Coloana);
	        this.activ = source["activ"];
	        this.revizie = source["revizie"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

export namespace fonturi {

	export class Font {
	    nume: string;
	    familie: string;
	    stil: string;
	    subset: boolean;

	    static createFrom(source: any = {}) {
	        return new Font(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume = source["nume"];
	        this.familie = source["familie"];
	        this.stil = source["stil"];
	        this.subset = source["subset"];
	    }
	}

}

export namespace main {

	export class CerereAplicaPropunereAI {
	    token?: string;
	    an: number;
	    luna: number;
	    propunere: ai.PropunereActiune;

	    static createFrom(source: any = {}) {
	        return new CerereAplicaPropunereAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.token = source["token"];
	        this.an = source["an"];
	        this.luna = source["luna"];
	        this.propunere = this.convertValues(source["propunere"], ai.PropunereActiune);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class CerereInterogareAI {
	    istoric: ai.MesajConversatie[];
	    an: number;
	    luna: number;
	    actiuni: string[];

	    static createFrom(source: any = {}) {
	        return new CerereInterogareAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.istoric = this.convertValues(source["istoric"], ai.MesajConversatie);
	        this.an = source["an"];
	        this.luna = source["luna"];
	        this.actiuni = source["actiuni"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class CerinteSistem {
	    sistem_operare: string;
	    procesor: string;
	    ram_minim: string;
	    ram_recomandat: string;
	    spatiu_disc: string;
	    dependinte: string;
	    retea: string;

	    static createFrom(source: any = {}) {
	        return new CerinteSistem(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.sistem_operare = source["sistem_operare"];
	        this.procesor = source["procesor"];
	        this.ram_minim = source["ram_minim"];
	        this.ram_recomandat = source["ram_recomandat"];
	        this.spatiu_disc = source["spatiu_disc"];
	        this.dependinte = source["dependinte"];
	        this.retea = source["retea"];
	    }
	}
	export class InfoDetaliatLLM {
	    nume_model: string;
	    format: string;
	    motor_inferenta: string;
	    fereastra_context: number;
	    port_local: number;
	    stare: string;
	    dimensiune_model: string;
	    izolare_retea: string;

	    static createFrom(source: any = {}) {
	        return new InfoDetaliatLLM(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume_model = source["nume_model"];
	        this.format = source["format"];
	        this.motor_inferenta = source["motor_inferenta"];
	        this.fereastra_context = source["fereastra_context"];
	        this.port_local = source["port_local"];
	        this.stare = source["stare"];
	        this.dimensiune_model = source["dimensiune_model"];
	        this.izolare_retea = source["izolare_retea"];
	    }
	}
	export class DetaliiDezvoltare {
	    nume_repo: string;
	    nume_aplicatie: string;
	    versiune: string;
	    commit: string;
	    arhitectura: string;
	    versiune_go: string;
	    versiune_wails: string;
	    cale_executabil: string;
	    checksum_exe: string;
	    autor: string;
	    licenta: string;
	    confidentialitate: string;
	    cerinte_minime: CerinteSistem;
	    detalii_llm: InfoDetaliatLLM;
	    statistici_diagnoza: diagnoza.StatisticiDiagnoza;

	    static createFrom(source: any = {}) {
	        return new DetaliiDezvoltare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume_repo = source["nume_repo"];
	        this.nume_aplicatie = source["nume_aplicatie"];
	        this.versiune = source["versiune"];
	        this.commit = source["commit"];
	        this.arhitectura = source["arhitectura"];
	        this.versiune_go = source["versiune_go"];
	        this.versiune_wails = source["versiune_wails"];
	        this.cale_executabil = source["cale_executabil"];
	        this.checksum_exe = source["checksum_exe"];
	        this.autor = source["autor"];
	        this.licenta = source["licenta"];
	        this.confidentialitate = source["confidentialitate"];
	        this.cerinte_minime = this.convertValues(source["cerinte_minime"], CerinteSistem);
	        this.detalii_llm = this.convertValues(source["detalii_llm"], InfoDetaliatLLM);
	        this.statistici_diagnoza = this.convertValues(source["statistici_diagnoza"], diagnoza.StatisticiDiagnoza);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

	export class Informatii {
	    versiune: string;
	    commit: string;

	    static createFrom(source: any = {}) {
	        return new Informatii(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.versiune = source["versiune"];
	        this.commit = source["commit"];
	    }
	}
	export class MesajEroare {
	    cod: string;
	    param: Record<string, string>;

	    static createFrom(source: any = {}) {
	        return new MesajEroare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cod = source["cod"];
	        this.param = source["param"];
	    }
	}
	export class RaspunsAbsente {
	    absente?: datebaza.AbsenteAn;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsAbsente(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.absente = this.convertValues(source["absente"], datebaza.AbsenteAn);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsAcoperirePlan {
	    acoperire?: calcul.RaportAcoperire;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsAcoperirePlan(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.acoperire = this.convertValues(source["acoperire"], calcul.RaportAcoperire);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsAnalizaImportAngajati {
	    rezultat?: datebaza.RezultatAnalizaImportAngajati;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsAnalizaImportAngajati(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.rezultat = this.convertValues(source["rezultat"], datebaza.RezultatAnalizaImportAngajati);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsAnalizaImportSarbatori {
	    rezultat?: datebaza.RezultatAnalizaImportSarbatori;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsAnalizaImportSarbatori(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.rezultat = this.convertValues(source["rezultat"], datebaza.RezultatAnalizaImportSarbatori);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsAplicaPropunereAI {
	    plan?: datebaza.PlanAI;
	    succes: boolean;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsAplicaPropunereAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.plan = this.convertValues(source["plan"], datebaza.PlanAI);
	        this.succes = source["succes"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsAudit {
	    rezultat: audit.Rezultat;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsAudit(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.rezultat = this.convertValues(source["rezultat"], audit.Rezultat);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsBackup {
	    cale: string;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsBackup(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cale = source["cale"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsBackupuri {
	    backupuri: stocare.Backup[];
	    programata: string;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsBackupuri(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.backupuri = this.convertValues(source["backupuri"], stocare.Backup);
	        this.programata = source["programata"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsCalendar {
	    calendar?: datebaza.CalendarAn;
	    adaugate: number;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsCalendar(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.calendar = this.convertValues(source["calendar"], datebaza.CalendarAn);
	        this.adaugate = source["adaugate"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsConfiguratiePontaj {
	    configuratie?: calcul.ConfiguratiePontaj;
	    optiuni: datebaza.OptiuneRegula[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsConfiguratiePontaj(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.configuratie = this.convertValues(source["configuratie"], calcul.ConfiguratiePontaj);
	        this.optiuni = this.convertValues(source["optiuni"], datebaza.OptiuneRegula);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsConturi {
	    conturi: conturi.Cont[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsConturi(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.conturi = this.convertValues(source["conturi"], conturi.Cont);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsDate {
	    date?: datebaza.Date;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsDate(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.date = this.convertValues(source["date"], datebaza.Date);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsDescarcaSablon {
	    continut_base64: string;
	    nume_fisier: string;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsDescarcaSablon(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.continut_base64 = source["continut_base64"];
	        this.nume_fisier = source["nume_fisier"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsDocumentAbsenta {
	    document?: datebaza.DocumentAbsenta;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsDocumentAbsenta(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.document = this.convertValues(source["document"], datebaza.DocumentAbsenta);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsEchitatePlan {
	    avertismente: calcul.AvertismentEchitate[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsEchitatePlan(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.avertismente = this.convertValues(source["avertismente"], calcul.AvertismentEchitate);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsEfecteAbsente {
	    efecte: datebaza.EfectAbsenta[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsEfecteAbsente(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.efecte = this.convertValues(source["efecte"], datebaza.EfectAbsenta);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsExecutaImportAngajati {
	    date?: datebaza.Date;
	    importati: number;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsExecutaImportAngajati(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.date = this.convertValues(source["date"], datebaza.Date);
	        this.importati = source["importati"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsExecutaImportSarbatori {
	    calendar?: datebaza.CalendarAn;
	    importate: number;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsExecutaImportSarbatori(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.calendar = this.convertValues(source["calendar"], datebaza.CalendarAn);
	        this.importate = source["importate"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsExportExcel {
	    nume_fisier: string;
	    continut: string;
	    cale?: string;
	    anulat?: boolean;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsExportExcel(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume_fisier = source["nume_fisier"];
	        this.continut = source["continut"];
	        this.cale = source["cale"];
	        this.anulat = source["anulat"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsExportJurnal {
	    cale?: string;
	    numar: number;
	    anulat?: boolean;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsExportJurnal(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cale = source["cale"];
	        this.numar = source["numar"];
	        this.anulat = source["anulat"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsExportSalarizare {
	    cale?: string;
	    randuri: number;
	    necalculate: number;
	    anulat?: boolean;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsExportSalarizare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cale = source["cale"];
	        this.randuri = source["randuri"];
	        this.necalculate = source["necalculate"];
	        this.anulat = source["anulat"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsExportTipizateJSON {
	    json?: string;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsExportTipizateJSON(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.json = source["json"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsImagineRaport {
	    imagine?: rapoarte.Imagine;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsImagineRaport(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.imagine = this.convertValues(source["imagine"], rapoarte.Imagine);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsFisierRaport {
	    anulat: boolean;
	    cale: string;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsFisierRaport(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.anulat = source["anulat"];
	        this.cale = source["cale"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsFontSistem {
	    nume: string;
	    date: string;
	    subset: boolean;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsFontSistem(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume = source["nume"];
	        this.date = source["date"];
	        this.subset = source["subset"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsFonturiSistem {
	    fonturi: fonturi.Font[];

	    static createFrom(source: any = {}) {
	        return new RaspunsFonturiSistem(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.fonturi = this.convertValues(source["fonturi"], fonturi.Font);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsInstrumenteAI {
	    anulare?: datebaza.AnulareAI;
	    sabloane: datebaza.SablonAI[];
	    verificare?: datebaza.VerificarePontajAI;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsInstrumenteAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.anulare = this.convertValues(source["anulare"], datebaza.AnulareAI);
	        this.sabloane = this.convertValues(source["sabloane"], datebaza.SablonAI);
	        this.verificare = this.convertValues(source["verificare"], datebaza.VerificarePontajAI);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsInterogareAI {
	    raspuns?: ai.RaspunsAsistent;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsInterogareAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.raspuns = this.convertValues(source["raspuns"], ai.RaspunsAsistent);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsIntrebari {
	    intrebari: string[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsIntrebari(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.intrebari = source["intrebari"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsIstoricContract {
	    schimbari: acces.SchimbareContract[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsIstoricContract(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.schimbari = this.convertValues(source["schimbari"], acces.SchimbareContract);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsJurnal {
	    pagina: datebaza.PaginaJurnal;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsJurnal(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.pagina = this.convertValues(source["pagina"], datebaza.PaginaJurnal);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsListaReguli {
	    reguli: calcul.RegulaConfigurabila[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsListaReguli(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.reguli = this.convertValues(source["reguli"], calcul.RegulaConfigurabila);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsModeleExport {
	    modele: exportsalarizare.Model[];
	    model?: exportsalarizare.Model;
	    surse: string[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsModeleExport(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.modele = this.convertValues(source["modele"], exportsalarizare.Model);
	        this.model = this.convertValues(source["model"], exportsalarizare.Model);
	        this.surse = source["surse"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsModeleRapoarte {
	    conversie?: rapoarte.RezultatConversie[];
	    configuratie?: rapoarte.Configuratie;
	    salvat_id: string;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsModeleRapoarte(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.conversie = this.convertValues(source["conversie"], rapoarte.RezultatConversie);
	        this.configuratie = this.convertValues(source["configuratie"], rapoarte.Configuratie);
	        this.salvat_id = source["salvat_id"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsOperatieCont {
	    succes: boolean;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsOperatieCont(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.succes = source["succes"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsPlanAI {
	    plan?: datebaza.PlanAI;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsPlanAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.plan = this.convertValues(source["plan"], datebaza.PlanAI);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsPlanificare {
	    planificare?: datebaza.PlanificareLuna;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsPlanificare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.planificare = this.convertValues(source["planificare"], datebaza.PlanificareLuna);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsPlanificatVsRealizat {
	    raport?: calcul.RaportPlanificatVsRealizat;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsPlanificatVsRealizat(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.raport = this.convertValues(source["raport"], calcul.RaportPlanificatVsRealizat);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsPrecompletare {
	    plan?: calcul.PlanPrecompletare;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsPrecompletare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.plan = this.convertValues(source["plan"], calcul.PlanPrecompletare);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsPublicarePlan {
	    publicare?: datebaza.PublicarePlan;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsPublicarePlan(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.publicare = this.convertValues(source["publicare"], datebaza.PublicarePlan);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsRaport {
	    timpi_ms?: Record<string, number>;
	    document?: rapoarte.Document;
	    pdf: string;
	    token: string;
	    nume_fisier: string;
	    pagini: number;
	    generare_pdfme: boolean;
	    sablon: string;
	    intrari: Record<string, string>;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsRaport(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.timpi_ms = source["timpi_ms"];
	        this.document = this.convertValues(source["document"], rapoarte.Document);
	        this.pdf = source["pdf"];
	        this.token = source["token"];
	        this.nume_fisier = source["nume_fisier"];
	        this.pagini = source["pagini"];
	        this.generare_pdfme = source["generare_pdfme"];
	        this.sablon = source["sablon"];
	        this.intrari = source["intrari"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsRaportProblema {
	    text: string;
	    titlu: string;
	    cale: string;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsRaportProblema(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.text = source["text"];
	        this.titlu = source["titlu"];
	        this.cale = source["cale"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsRecuperare {
	    necesara: boolean;
	    cod?: string;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsRecuperare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.necesara = source["necesara"];
	        this.cod = source["cod"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsSalvareRegula {
	    regula?: calcul.RegulaConfigurabila;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsSalvareRegula(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.regula = this.convertValues(source["regula"], calcul.RegulaConfigurabila);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsSarcinaAI {
	    id: string;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsSarcinaAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsSchimburi {
	    adaugate: number;
	    schimburi: datebaza.Schimb[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsSchimburi(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.adaugate = source["adaugate"];
	        this.schimburi = this.convertValues(source["schimburi"], datebaza.Schimb);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsSchita {
	    schita?: datebaza.SchitaLuna;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsSchita(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.schita = this.convertValues(source["schita"], datebaza.SchitaLuna);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsStareAI {
	    stare: ai.StareMediu;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsStareAI(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.stare = this.convertValues(source["stare"], ai.StareMediu);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsStareCont {
	    necesita_cont: boolean;
	    autentificat: boolean;
	    cont?: conturi.Cont;
	    ultimul_nume: string;
	    intrebari: string[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsStareCont(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.necesita_cont = source["necesita_cont"];
	        this.autentificat = source["autentificat"];
	        this.cont = this.convertValues(source["cont"], conturi.Cont);
	        this.ultimul_nume = source["ultimul_nume"];
	        this.intrebari = source["intrebari"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsStareInstanta {
	    doar_citire: boolean;
	    calculator: string;
	    utilizator: string;
	    de_la: string;

	    static createFrom(source: any = {}) {
	        return new RaspunsStareInstanta(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.doar_citire = source["doar_citire"];
	        this.calculator = source["calculator"];
	        this.utilizator = source["utilizator"];
	        this.de_la = source["de_la"];
	    }
	}
	export class RaspunsStareLuna {
	    stare: datebaza.StareLuna;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsStareLuna(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.stare = this.convertValues(source["stare"], datebaza.StareLuna);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsStareSeif {
	    blocat: boolean;

	    static createFrom(source: any = {}) {
	        return new RaspunsStareSeif(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.blocat = source["blocat"];
	    }
	}
	export class RaspunsTipizate {
	    pachet: tipizate.Pachet;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsTipizate(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.pachet = this.convertValues(source["pachet"], tipizate.Pachet);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsTraduceri {
	    folder: string;
	    corecturi: Record<string, number>;
	    rezumate?: datebaza.RezumatTraduceri[];
	    cale?: string;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsTraduceri(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.folder = source["folder"];
	        this.corecturi = source["corecturi"];
	        this.rezumate = this.convertValues(source["rezumate"], datebaza.RezumatTraduceri);
	        this.cale = source["cale"];
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsUltimaModificare {
	    intrare?: datebaza.IntrareJurnal;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsUltimaModificare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.intrare = this.convertValues(source["intrare"], datebaza.IntrareJurnal);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsVerificaReguli {
	    incalcari: calcul.IncalcareRegula[];
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsVerificaReguli(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.incalcari = this.convertValues(source["incalcari"], calcul.IncalcareRegula);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsVerificareBackup {
	    rezultat: audit.Rezultat;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsVerificareBackup(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.rezultat = this.convertValues(source["rezultat"], audit.Rezultat);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaspunsVerificareLuna {
	    verificare?: datebaza.VerificareLuna;
	    eroare?: MesajEroare;

	    static createFrom(source: any = {}) {
	        return new RaspunsVerificareLuna(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.verificare = this.convertValues(source["verificare"], datebaza.VerificareLuna);
	        this.eroare = this.convertValues(source["eroare"], MesajEroare);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

export namespace rapoarte {

	export class Imagine {
	    nume: string;
	    date: string;
	    inaltime_mm: number;

	    static createFrom(source: any = {}) {
	        return new Imagine(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume = source["nume"];
	        this.date = source["date"];
	        this.inaltime_mm = source["inaltime_mm"];
	    }
	}
	export class Bloc {
	    stanga: Record<string, string>;
	    centru: Record<string, string>;
	    dreapta: Record<string, string>;
	    imagini?: Record<string, Imagine>;

	    static createFrom(source: any = {}) {
	        return new Bloc(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.stanga = source["stanga"];
	        this.centru = source["centru"];
	        this.dreapta = source["dreapta"];
	        this.imagini = this.convertValues(source["imagini"], Imagine, true);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Cerere {
	    grup_id: string;
	    functie_id: string;
	    contract_id: string;
	    pozitie: string;
	    garda: string;
	    model_id: string;
	    revizie: string;
	    an: number;
	    luna: number;
	    sectie_id: string;
	    departament_id: string;
	    angajat_id: string;
	    limba: string;
	    grupuri_id?: string[];
	    functii_id?: string[];
	    contracte_id?: string[];
	    pozitii?: string[];
	    garzi?: string[];
	    exclusi_id?: string[];

	    static createFrom(source: any = {}) {
	        return new Cerere(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.grup_id = source["grup_id"];
	        this.functie_id = source["functie_id"];
	        this.contract_id = source["contract_id"];
	        this.pozitie = source["pozitie"];
	        this.garda = source["garda"];
	        this.model_id = source["model_id"];
	        this.revizie = source["revizie"];
	        this.an = source["an"];
	        this.luna = source["luna"];
	        this.sectie_id = source["sectie_id"];
	        this.departament_id = source["departament_id"];
	        this.angajat_id = source["angajat_id"];
	        this.limba = source["limba"];
	        this.grupuri_id = source["grupuri_id"];
	        this.functii_id = source["functii_id"];
	        this.contracte_id = source["contracte_id"];
	        this.pozitii = source["pozitii"];
	        this.garzi = source["garzi"];
	        this.exclusi_id = source["exclusi_id"];
	    }
	}
	export class Coloana {
	    cod: string;
	    titlu: string;
	    pondere: number;
	    culoare: string;

	    static createFrom(source: any = {}) {
	        return new Coloana(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cod = source["cod"];
	        this.titlu = source["titlu"];
	        this.pondere = source["pondere"];
	        this.culoare = source["culoare"];
	    }
	}
	export class ColoanaCalculata {
	    cod: string;
	    denumire: Record<string, string>;
	    unitate: string;
	    mod: string;
	    expresie: string;
	    zecimale: number;
	    lipsa_zero: boolean;
	    activ: boolean;

	    static createFrom(source: any = {}) {
	        return new ColoanaCalculata(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cod = source["cod"];
	        this.denumire = source["denumire"];
	        this.unitate = source["unitate"];
	        this.mod = source["mod"];
	        this.expresie = source["expresie"];
	        this.zecimale = source["zecimale"];
	        this.lipsa_zero = source["lipsa_zero"];
	        this.activ = source["activ"];
	    }
	}
	export class Sursa {
	    cod: string;
	    coloane: string[];

	    static createFrom(source: any = {}) {
	        return new Sursa(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cod = source["cod"];
	        this.coloane = source["coloane"];
	    }
	}
	export class Pagina {
	    cod_formular?: string;
	    zona_cod_formular?: string;
	    format: string;
	    orientare: string;
	    margine_mm: number;
	    font_pt: number;

	    static createFrom(source: any = {}) {
	        return new Pagina(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.format = source["format"];
	        this.orientare = source["orientare"];
	        this.margine_mm = source["margine_mm"];
	        this.font_pt = source["font_pt"];
	        this.cod_formular = source["cod_formular"];
	        this.zona_cod_formular = source["zona_cod_formular"];
	    }
	}
	export class ElementRaport {
	    stil?: StilText;
	    repeta_rand: boolean;
	    id: string;
	    text: string;
	    x: number;
	    y: number;
	    latime: number;
	    inaltime: number;
	    font: number;

	    static createFrom(source: any = {}) {
	        return new ElementRaport(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.stil = this.convertValues(source["stil"], StilText);
	        this.repeta_rand = source["repeta_rand"];
	        this.id = source["id"];
	        this.text = source["text"];
	        this.x = source["x"];
	        this.y = source["y"];
	        this.latime = source["latime"];
	        this.inaltime = source["inaltime"];
	        this.font = source["font"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class RaportFlexibil {
	    zerouri_goale?: boolean;
	    coloane_zero_sql?: string[];
	    numeroteaza_randuri?: boolean;
	    coloana_personal_sql?: string;
	    extinde_zile_libere_inceput?: boolean;
	    extinde_zile_libere_final?: boolean;
	    extinde_zile_libere?: boolean;
	    bold_weekend?: boolean;
	    bold_sarbatori?: boolean;
	    coloana_data?: string;
	    coloana_fundal?: string;
	    fundal_coloane?: string[];
	    inaltime_rand: number;
	    ascunse: string[];
	    sql: string;
	    mod_aspect: string;
	    markdown: string;
	    sablon?: string;
	    elemente: ElementRaport[];
	    calculate: ColoanaCalculata[];
	    concedii_tipuri: string[];
	    concedii_categorii: string[];
	    weekend: boolean;
	    sarbatori: boolean;

	    static createFrom(source: any = {}) {
	        return new RaportFlexibil(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.zerouri_goale = source["zerouri_goale"];
	        this.coloane_zero_sql = source["coloane_zero_sql"];
	        this.numeroteaza_randuri = source["numeroteaza_randuri"];
	        this.coloana_personal_sql = source["coloana_personal_sql"];
	        this.extinde_zile_libere_inceput = source["extinde_zile_libere_inceput"];
	        this.extinde_zile_libere_final = source["extinde_zile_libere_final"];
	        this.extinde_zile_libere = source["extinde_zile_libere"];
	        this.bold_weekend = source["bold_weekend"];
	        this.bold_sarbatori = source["bold_sarbatori"];
	        this.coloana_data = source["coloana_data"];
	        this.coloana_fundal = source["coloana_fundal"];
	        this.fundal_coloane = source["fundal_coloane"];
	        this.inaltime_rand = source["inaltime_rand"];
	        this.ascunse = source["ascunse"];
	        this.sql = source["sql"];
	        this.mod_aspect = source["mod_aspect"];
	        this.markdown = source["markdown"];
	        this.sablon = source["sablon"];
	        this.elemente = this.convertValues(source["elemente"], ElementRaport);
	        this.calculate = this.convertValues(source["calculate"], ColoanaCalculata);
	        this.concedii_tipuri = source["concedii_tipuri"];
	        this.concedii_categorii = source["concedii_categorii"];
	        this.weekend = source["weekend"];
	        this.sarbatori = source["sarbatori"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class StilText {
	    font_pt?: number;
	    aliniere?: string;
	    aldin?: boolean;
	    cursiv?: boolean;

	    static createFrom(source: any = {}) {
	        return new StilText(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.font_pt = source["font_pt"];
	        this.aliniere = source["aliniere"];
	        this.aldin = source["aldin"];
	        this.cursiv = source["cursiv"];
	    }
	}
	export class PrezentareRaport {
	    stiluri?: Record<string, StilText>;
	    etichete?: Record<string, any>;

	    static createFrom(source: any = {}) {
	        return new PrezentareRaport(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.stiluri = this.convertValues(source["stiluri"], StilText, true);
	        this.etichete = source["etichete"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Continut {
	    prezentare?: PrezentareRaport;
	    ascunde_explicatii?: boolean;
	    flexibil?: RaportFlexibil;
	    sursa: string;
	    coloane: string[];
	    text: Record<string, string>;

	    static createFrom(source: any = {}) {
	        return new Continut(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.prezentare = this.convertValues(source["prezentare"], PrezentareRaport);
	        this.ascunde_explicatii = source["ascunde_explicatii"];
	        this.flexibil = this.convertValues(source["flexibil"], RaportFlexibil);
	        this.sursa = source["sursa"];
	        this.coloane = source["coloane"];
	        this.text = source["text"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Definitie {
	    id: string;
	    denumire: Record<string, string>;
	    antet: Bloc;
	    continut: Continut;
	    subsol: Bloc;
	    pagina: Pagina;
	    activ: boolean;
	    revizie: string;

	    static createFrom(source: any = {}) {
	        return new Definitie(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.denumire = source["denumire"];
	        this.antet = this.convertValues(source["antet"], Bloc);
	        this.continut = this.convertValues(source["continut"], Continut);
	        this.subsol = this.convertValues(source["subsol"], Bloc);
	        this.pagina = this.convertValues(source["pagina"], Pagina);
	        this.activ = source["activ"];
	        this.revizie = source["revizie"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Configuratie {
	    modele: Definitie[];
	    surse: Sursa[];
	    variabile: string[];

	    static createFrom(source: any = {}) {
	        return new Configuratie(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.modele = this.convertValues(source["modele"], Definitie);
	        this.surse = this.convertValues(source["surse"], Sursa);
	        this.variabile = source["variabile"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}


	export class Rand {
	    aldin?: boolean;
	    grup?: boolean;
	    valori: string[];
	    culori: string[];

	    static createFrom(source: any = {}) {
	        return new Rand(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.aldin = source["aldin"];
	        this.grup = source["grup"];
	        this.valori = source["valori"];
	        this.culori = source["culori"];
	    }
	}
	export class TabelRaport {
	    cod: string;
	    campuri: string[];

	    static createFrom(source: any = {}) {
	        return new TabelRaport(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cod = source["cod"];
	        this.campuri = source["campuri"];
	    }
	}
	export class IntervalPrevizualizare {
	    de_la: string;
	    pana_la: string;
	    randuri_de_la?: string;
	    randuri_pana_la?: string;

	    static createFrom(source: any = {}) {
	        return new IntervalPrevizualizare(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.de_la = source["de_la"];
	        this.pana_la = source["pana_la"];
	        this.randuri_de_la = source["randuri_de_la"];
	        this.randuri_pana_la = source["randuri_pana_la"];
	    }
	}
	export class Document {
	    interval?: IntervalPrevizualizare;
	    stiluri?: Record<string, StilText>;
	    personalizat?: boolean;
	    variabile_raport?: Record<string, string>;
	    flexibil?: RaportFlexibil;
	    schema?: TabelRaport[];
	    legenda?: string[];
	    titlu: string;
	    sursa: string;
	    versiune_raport: number;
	    revizie_model: string;
	    pagina: Pagina;
	    antet: string[];
	    antet_imagini?: Record<string, Imagine>;
	    introducere: string;
	    coloane: Coloana[];
	    randuri: Rand[];
	    subsol: string[];
	    subsol_imagini?: Record<string, Imagine>;
	    metadate: string;
	    nota: string;
	    fara_date: string;
	    paginare: string;

	    static createFrom(source: any = {}) {
	        return new Document(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.interval = this.convertValues(source["interval"], IntervalPrevizualizare);
	        this.stiluri = this.convertValues(source["stiluri"], StilText, true);
	        this.personalizat = source["personalizat"];
	        this.variabile_raport = source["variabile_raport"];
	        this.flexibil = this.convertValues(source["flexibil"], RaportFlexibil);
	        this.schema = this.convertValues(source["schema"], TabelRaport);
	        this.legenda = source["legenda"];
	        this.titlu = source["titlu"];
	        this.sursa = source["sursa"];
	        this.versiune_raport = source["versiune_raport"];
	        this.revizie_model = source["revizie_model"];
	        this.pagina = this.convertValues(source["pagina"], Pagina);
	        this.antet = source["antet"];
	        this.antet_imagini = this.convertValues(source["antet_imagini"], Imagine, true);
	        this.introducere = source["introducere"];
	        this.coloane = this.convertValues(source["coloane"], Coloana);
	        this.randuri = this.convertValues(source["randuri"], Rand);
	        this.subsol = source["subsol"];
	        this.subsol_imagini = this.convertValues(source["subsol_imagini"], Imagine, true);
	        this.metadate = source["metadate"];
	        this.nota = source["nota"];
	        this.fara_date = source["fara_date"];
	        this.paginare = source["paginare"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class EditareTextRaport {
	    cheie: string;
	    text: string;
	    stil?: StilText;

	    static createFrom(source: any = {}) {
	        return new EditareTextRaport(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.cheie = source["cheie"];
	        this.text = source["text"];
	        this.stil = this.convertValues(source["stil"], StilText);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}







	export class RezultatConversie {
	    id: string;
	    denumire: Record<string, string>;
	    note?: string[];
	    eroare?: string;

	    static createFrom(source: any = {}) {
	        return new RezultatConversie(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.denumire = source["denumire"];
	        this.note = source["note"];
	        this.eroare = source["eroare"];
	    }
	}



}

export namespace raportare {

	export class Cerere {
	    tip: string;
	    descriere: string;
	    pasi: string;
	    cu_jurnal: boolean;
	    ecran: string;

	    static createFrom(source: any = {}) {
	        return new Cerere(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.tip = source["tip"];
	        this.descriere = source["descriere"];
	        this.pasi = source["pasi"];
	        this.cu_jurnal = source["cu_jurnal"];
	        this.ecran = source["ecran"];
	    }
	}

}

export namespace stocare {

	export class Backup {
	    nume: string;
	    dimensiune: number;
	    modificat: string;
	    manual: boolean;

	    static createFrom(source: any = {}) {
	        return new Backup(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nume = source["nume"];
	        this.dimensiune = source["dimensiune"];
	        this.modificat = source["modificat"];
	        this.manual = source["manual"];
	    }
	}

}

export namespace tipizate {

	export class Zone {
	    stanga: string;
	    centru: string;
	    dreapta: string;

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.stanga = source["stanga"];
	        this.centru = source["centru"];
	        this.dreapta = source["dreapta"];
	    }
	}

	export class AntetSubsol {
	    antet: Zone;
	    subsol: Zone;

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.antet = new Zone(source["antet"]);
	        this.subsol = new Zone(source["subsol"]);
	    }
	}

	export class Coloana {
	    titlu: string;
	    latime_procent: number;
	    valoare_fixa?: string;

	    static createFrom(source: any = {}) {
	        return new Coloana(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.titlu = source["titlu"];
	        this.latime_procent = source["latime_procent"];
	        this.valoare_fixa = source["valoare_fixa"];
	    }
	}
	export class Fisa {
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

	    static createFrom(source: any = {}) {
	        return new Fisa(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.sablon_id = source["sablon_id"];
	        this.compartiment = source["compartiment"];
	        this.denumire = source["denumire"];
	        this.camera = source["camera"];
	        this.parametri = source["parametri"];
	        this.serie = source["serie"];
	        this.copii_implicite = source["copii_implicite"];
	        this.ordine = source["ordine"];
	        this.activ = source["activ"];
	    }
	}
	export class Sablon {
	    antet_subsol?: AntetSubsol;
	    id: string;
	    denumire: string;
	    titlu: string;
	    subtitlu: string;
	    cod_formular: string;
	    coloane: Coloana[];
	    sigla_base64: string;
	    hasureaza_weekend: boolean;
	    activ: boolean;

	    static createFrom(source: any = {}) {
	        return new Sablon(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.denumire = source["denumire"];
	        this.titlu = source["titlu"];
	        this.subtitlu = source["subtitlu"];
	        this.cod_formular = source["cod_formular"];
	        this.coloane = this.convertValues(source["coloane"], Coloana);
	        this.sigla_base64 = source["sigla_base64"];
	        this.antet_subsol = this.convertValues(source["antet_subsol"], AntetSubsol);
	        this.hasureaza_weekend = source["hasureaza_weekend"];
	        this.activ = source["activ"];
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Pachet {
	    sabloane: Sablon[];
	    fise: Fisa[];

	    static createFrom(source: any = {}) {
	        return new Pachet(source);
	    }

	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.sabloane = this.convertValues(source["sabloane"], Sablon);
	        this.fise = this.convertValues(source["fise"], Fisa);
	    }

		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

