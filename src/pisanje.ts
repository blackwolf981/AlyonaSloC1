/**
 * »✍️ Pisanje (samopregled)«: prosto pisanje uradnih besedil na ravni B2.
 * 100 % lokalno: brez zunanjih API-jev, brez samodejnih namigov in brez ocenjevanja —
 * učenka sama odkljuka kontrolni seznam. Osnutek in kljukice se hranijo v localStorage
 * ločeno za vsako izhodišče.
 *
 * Modul je brez DOM-a in brez relativnih uvozov, da ga lahko testi (node --test)
 * uvozijo neposredno kot .ts (Node odstrani tipe).
 * Vsebina (izhodišča in kljukice) je dobesedno iz .ai-tasks/h13-vzorci-pisanje.json (Codex).
 */

export interface Kljukica {
  id: string;
  besedilo: string;
}

export interface Izhodisce {
  id: string;
  naslov: string;
  vrsta: string;
  situacija: string;
  alineje: string[];
  cilj_min: number;
  cilj_max: number;
  kljukice: Kljukica[];
}

export const SKUPNE_KLJUKICE: readonly Kljukica[] = [
  { id: 'skupna-1', besedilo: 'Ali sem že na začetku jasno povedala, zakaj pišem?' },
  { id: 'skupna-2', besedilo: 'Ali sem uporabila ton, primeren naslovniku, in dosledno vikanje pri neposrednem nagovarjanju?' },
  { id: 'skupna-3', besedilo: 'Ali sem besedilo pregledno razdelila na odstavke?' },
  {
    id: 'skupna-4',
    besedilo:
      'Ali sem preverila sklone po predlogih, dvojino, vejice pred da, ki, ko, če in ali v odvisnih stavkih, velike začetnice ter šumnike č, š in ž?',
  },
];

export const IZHODISCA: readonly Izhodisce[] = [
  {
    id: 'pritozba',
    naslov: 'Uradna pritožba',
    vrsta: 'pritožba',
    situacija:
      'V spletni trgovini ste naročili pisalno mizo, vendar ste ob dostavi opazili poškodovano ploščo in manjkajoče vijake. Mizo potrebujete za delo od doma, zato službi za pomoč strankam napišite uradno pritožbo in predlagajte rešitev. Podatke o naročilu in datume si izmislite.',
    alineje: [
      'Navedite številko naročila, naročeni izdelek in datum dostave.',
      'Opišite obe težavi in pojasnite, kako vplivata na vaše delo.',
      'Predlagajte konkretno rešitev in navedite, do kdaj pričakujete odgovor. Dopis začnite z nagovorom ter končajte s pozdravom in podpisom.',
    ],
    cilj_min: 120,
    cilj_max: 160,
    kljukice: [
      { id: 'pritozba-1', besedilo: 'Ali sem dodala nagovor?' },
      { id: 'pritozba-2', besedilo: 'Ali sem navedla številko naročila, izdelek in datum dostave?' },
      { id: 'pritozba-3', besedilo: 'Ali sem opisala poškodovano ploščo in manjkajoče vijake ter pojasnila posledice za svoje delo?' },
      { id: 'pritozba-4', besedilo: 'Ali sem predlagala konkretno rešitev in navedla rok za odgovor?' },
      { id: 'pritozba-5', besedilo: 'Ali sem dopis končala s pozdravom in podpisom?' },
    ],
  },
  {
    id: 'prosnja',
    naslov: 'Uradna prošnja',
    vrsta: 'prošnja',
    situacija:
      'Prijavljeni ste na zaključni izpit pri jezikovni šoli, vendar morate na dan izpita na službeno pot. Referatu šole napišite uradno prošnjo za prestavitev izpita na drug termin. Ime tečaja, datume in druge potrebne podatke si izmislite.',
    alineje: [
      'Navedite, kateri tečaj obiskujete in na kateri datum izpita ste prijavljeni.',
      'Pojasnite, zakaj se izpita ne morete udeležiti, in ponudite dokazilo o službeni poti.',
      'Zaprosite za prestavitev, predlagajte nov datum in prosite za potrditev dogovora. Dopis začnite z nagovorom ter končajte s pozdravom in podpisom.',
    ],
    cilj_min: 120,
    cilj_max: 160,
    kljukice: [
      { id: 'prosnja-1', besedilo: 'Ali sem dodala nagovor?' },
      { id: 'prosnja-2', besedilo: 'Ali sem navedla ime tečaja in prvotni datum izpita?' },
      { id: 'prosnja-3', besedilo: 'Ali sem pojasnila razlog za odsotnost in ponudila dokazilo o službeni poti?' },
      { id: 'prosnja-4', besedilo: 'Ali sem zaprosila za prestavitev izpita, predlagala nov datum in prosila za potrditev dogovora?' },
      { id: 'prosnja-5', besedilo: 'Ali sem dopis končala s pozdravom in podpisom?' },
    ],
  },
  {
    id: 'obvestilo',
    naslov: 'Uradno obvestilo',
    vrsta: 'obvestilo',
    situacija:
      'Kot predstavnica stanovalcev pripravljate uradno obvestilo za oglasno desko bloka, ker bodo v kolesarnici potekala vzdrževalna dela. Stanovalci morajo pred začetkom del umakniti kolesa, med deli pa jih lahko shranijo v začasnem prostoru. Datum, ure, lokacijo začasnega prostora in kontaktne podatke si izmislite.',
    alineje: [
      'Dodajte jasen naslov in navedite, katerim stanovalcem je obvestilo namenjeno.',
      'Pojasnite razlog za zaprtje kolesarnice ter navedite datum in uro začetka in konca del.',
      'Povejte, do kdaj morajo stanovalci umakniti kolesa in kje jih lahko začasno shranijo.',
      'Navedite, na koga se lahko obrnejo z vprašanji, in dodajte kontaktni podatek.',
    ],
    cilj_min: 120,
    cilj_max: 160,
    kljukice: [
      { id: 'obvestilo-1', besedilo: 'Ali sem dodala jasen naslov obvestila?' },
      { id: 'obvestilo-2', besedilo: 'Ali sem navedla, katerim stanovalcem je obvestilo namenjeno?' },
      { id: 'obvestilo-3', besedilo: 'Ali sem pojasnila razlog za zaprtje ter navedla datum in uro začetka in konca del?' },
      { id: 'obvestilo-4', besedilo: 'Ali sem napisala, do kdaj morajo stanovalci umakniti kolesa in kje jih lahko začasno shranijo?' },
      { id: 'obvestilo-5', besedilo: 'Ali sem navedla kontaktno osebo in njen kontaktni podatek za vprašanja?' },
    ],
  },
];

export const poIdIzhodisca = (id: string | null | undefined): Izhodisce | undefined => IZHODISCA.find((i) => i.id === id);

/** Vse kljukice izhodišča: najprej zahteve izhodišča, nato splošni samopregled. */
export const vseKljukice = (iz: Izhodisce): Kljukica[] => [...iz.kljukice, ...SKUPNE_KLJUKICE];

/* ---------- štetje besed in cilj ---------- */

/** Beseda = zaporedje črk/številk (tudi č/š/ž in drugi Unicode znaki), lahko z vezajem ali opuščajem v sredini. */
const BESEDA = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;

/** Število besed; ločila, presledki in nove vrstice se ne štejejo. */
export function prestejBesede(besedilo: string): number {
  if (!besedilo) return 0;
  return besedilo.normalize('NFC').match(BESEDA)?.length ?? 0;
}

/** Slovenska oblika samostalnika »beseda« ob številu (1 beseda, 2 besedi, 3/4 besede, 5 besed; po zadnjih dveh mestih). */
export function oblikaBesed(st: number): string {
  const ost = Math.abs(st) % 100;
  if (ost === 1) return 'beseda';
  if (ost === 2) return 'besedi';
  if (ost === 3 || ost === 4) return 'besede';
  return 'besed';
}

export type OcenaCilja = 'premalo' | 'v_cilju' | 'nad_ciljem';

/** Položaj glede na cilj vaje (meji sta vključeni). Pisanje se pri nobeni dolžini ne blokira. */
export function ocenaCilja(stBesed: number, min = 120, max = 160): OcenaCilja {
  if (stBesed < min) return 'premalo';
  if (stBesed > max) return 'nad_ciljem';
  return 'v_cilju';
}

/** Znak + besedilo za vsako stanje (barva ni edini znak). */
export const OZNAKE_CILJA: Readonly<Record<OcenaCilja, { znak: string; besedilo: string }>> = {
  premalo: { znak: '–', besedilo: 'premalo' },
  v_cilju: { znak: '✓', besedilo: 'v cilju' },
  nad_ciljem: { znak: '!', besedilo: 'nad ciljem' },
};

/* ---------- shranjevanje (localStorage, ločeno po izhodiščih) ---------- */

/** Najmanjši del vmesnika Storage, ki ga potrebujemo (v testih ga nadomesti mock). */
export interface Shramba {
  getItem(kljuc: string): string | null;
  setItem(kljuc: string, vrednost: string): void;
  removeItem(kljuc: string): void;
}

export interface StanjePisanja {
  besedilo: string;
  kljukice: string[];
}

const PREDPONA = 'aljona-c1:pisanje:';
export const kljucIzhodisca = (id: string) => `${PREDPONA}${id}`;
export const KLJUC_IZBRANO = `${PREDPONA}izbrano`;

export const praznoStanje = (): StanjePisanja => ({ besedilo: '', kljukice: [] });

/** Prebere stanje izhodišča; ob manjkajočem ali poškodovanem zapisu vrne prazno stanje.
    Neznane ID-je kljukic (npr. po spremembi vsebine) izpusti. */
export function preberiStanje(shramba: Shramba, iz: Izhodisce): StanjePisanja {
  let surovo: string | null;
  try {
    surovo = shramba.getItem(kljucIzhodisca(iz.id));
  } catch {
    return praznoStanje();
  }
  if (!surovo) return praznoStanje();
  let p: unknown;
  try {
    p = JSON.parse(surovo);
  } catch {
    return praznoStanje();
  }
  if (!p || typeof p !== 'object') return praznoStanje();
  const o = p as Record<string, unknown>;
  const znani = new Set(vseKljukice(iz).map((k) => k.id));
  const besedilo = typeof o.besedilo === 'string' ? o.besedilo : '';
  const kljukice = Array.isArray(o.kljukice)
    ? [...new Set(o.kljukice.filter((k): k is string => typeof k === 'string' && znani.has(k)))]
    : [];
  return { besedilo, kljukice };
}

/** Shrani stanje izhodišča; vrne false, če shranjevanje ni uspelo (npr. poln ali onemogočen localStorage). */
export function shraniStanje(shramba: Shramba, id: string, stanje: StanjePisanja): boolean {
  try {
    shramba.setItem(kljucIzhodisca(id), JSON.stringify({ besedilo: stanje.besedilo, kljukice: stanje.kljukice }));
    return true;
  } catch {
    return false;
  }
}

/** »Nov osnutek«: pobriše osnutek in vse kljukice izhodišča. */
export function pobrisiStanje(shramba: Shramba, id: string): void {
  try {
    shramba.removeItem(kljucIzhodisca(id));
  } catch {
    /* nič za brisati */
  }
}

/** Zadnje izbrano izhodišče (privzeto prvo). */
export function preberiIzbrano(shramba: Shramba): Izhodisce {
  try {
    return poIdIzhodisca(shramba.getItem(KLJUC_IZBRANO)) ?? IZHODISCA[0];
  } catch {
    return IZHODISCA[0];
  }
}

export function shraniIzbrano(shramba: Shramba, id: string): void {
  try {
    shramba.setItem(KLJUC_IZBRANO, id);
  } catch {
    /* izbira velja do osvežitve */
  }
}

/** Preklopi kljukico in vrne novo stanje (vrstni red kljukic sledi vrstnemu redu v izhodišču). */
export function preklopiKljukico(iz: Izhodisce, stanje: StanjePisanja, id: string, oznaceno: boolean): StanjePisanja {
  const izbrane = new Set(stanje.kljukice);
  if (oznaceno) izbrane.add(id);
  else izbrane.delete(id);
  const kljukice = vseKljukice(iz)
    .map((k) => k.id)
    .filter((k) => izbrane.has(k));
  return { besedilo: stanje.besedilo, kljukice };
}
