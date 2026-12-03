/**
 * »🎧 Narek«: primerjava zapisane povedi s posneto povedjo.
 * Pravila (Cikel 1): velike/male črke in odvečni presledki ne štejejo, č/š/ž se štejejo,
 * ločila ne odbijajo točk (razlike v ločilih vrnemo le kot opombe).
 * Ločeno od preverjanje.ts, ki ostane nespremenjen.
 */

const BESEDA = /[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*/gu;

interface Razclenjeno {
  /** besede, kot so zapisane (za prikaz) */
  besede: string[];
  /** besede za primerjavo (male črke) */
  kljuci: string[];
  /** ločila pred 1. besedo, med besedami in za zadnjo (dolžina = besede.length + 1), brez presledkov */
  locila: string[];
}

function poenoti(s: string): string {
  return s
    .normalize('NFC')
    .replace(/[‘’‚′`]/g, "'")
    .replace(/[“”„«»″]/g, '"')
    .replace(/[–—−]/g, '-')
    .replace(/\.{3}/g, '…');
}

function razcleni(s: string): Razclenjeno {
  const besedilo = poenoti(s);
  const besede: string[] = [];
  const locila: string[] = [];
  let konec = 0;
  for (const m of besedilo.matchAll(BESEDA)) {
    locila.push(besedilo.slice(konec, m.index).replace(/\s+/g, ''));
    besede.push(m[0]);
    konec = m.index! + m[0].length;
  }
  locila.push(besedilo.slice(konec).replace(/\s+/g, ''));
  return { besede, kljuci: besede.map((b) => b.toLocaleLowerCase('sl')), locila };
}

const brezStresic = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '');

export type DelPrimerjave =
  | { vrsta: 'ok'; beseda: string }
  | { vrsta: 'zamenjava'; beseda: string; vpisano: string; sumnik: boolean }
  | { vrsta: 'manjka'; beseda: string }
  | { vrsta: 'odvec'; vpisano: string };

export interface IzidNareka {
  /** vse besede pravilne (ločila ne štejejo) */
  pravilno: boolean;
  /** pri pravilnih besedah: opisi razlik v ločilih (prazno = tudi ločila se ujemajo) */
  opombeLocil: string[];
  /** primerjava besedo za besedo (v vrstnem redu pravilne povedi, z vrinjenimi odvečnimi besedami) */
  deli: DelPrimerjave[];
}

/** Poravnava besed z najdaljšim skupnim podzaporedjem; zaporedne izpuste/vrinke združi v zamenjave. */
function poravnaj(cilj: Razclenjeno, vpis: Razclenjeno): DelPrimerjave[] {
  const a = cilj.kljuci;
  const b = vpis.kljuci;
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);

  const deli: DelPrimerjave[] = [];
  let manjka: number[] = [];
  let odvec: number[] = [];
  const izprazni = () => {
    const par = Math.min(manjka.length, odvec.length);
    for (let k = 0; k < par; k++) {
      const beseda = cilj.besede[manjka[k]];
      const vpisano = vpis.besede[odvec[k]];
      deli.push({ vrsta: 'zamenjava', beseda, vpisano, sumnik: brezStresic(a[manjka[k]]) === brezStresic(b[odvec[k]]) });
    }
    for (const i of manjka.slice(par)) deli.push({ vrsta: 'manjka', beseda: cilj.besede[i] });
    for (const j of odvec.slice(par)) deli.push({ vrsta: 'odvec', vpisano: vpis.besede[j] });
    manjka = [];
    odvec = [];
  };

  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      izprazni();
      deli.push({ vrsta: 'ok', beseda: cilj.besede[i] });
      i++;
      j++;
    } else if (j < b.length && (i >= a.length || dp[i][j + 1] >= dp[i + 1][j])) {
      odvec.push(j++);
    } else {
      manjka.push(i++);
    }
  }
  izprazni();
  return deli;
}

function opisiLocila(cilj: Razclenjeno, vpis: Razclenjeno): string[] {
  const opombe: string[] = [];
  const n = cilj.besede.length;
  for (let i = 0; i <= n; i++) {
    const c = cilj.locila[i] ?? '';
    const v = vpis.locila[i] ?? '';
    if (c === v) continue;
    const kje = i === 0 ? 'na začetku' : i === n ? 'na koncu' : `za besedo »${cilj.besede[i - 1]}«`;
    if (!v) opombe.push(`${kje} manjka »${c}«`);
    else if (!c) opombe.push(`${kje} je odveč »${v}«`);
    else opombe.push(`${kje} pričakujemo »${c}« namesto »${v}«`);
  }
  return opombe;
}

export function primerjajNarek(pravilno: string, odgovor: string): IzidNareka {
  const cilj = razcleni(pravilno);
  const vpis = razcleni(odgovor);
  const deli = poravnaj(cilj, vpis);
  const besedeOk = vpis.besede.length > 0 && deli.every((d) => d.vrsta === 'ok');
  return { pravilno: besedeOk, opombeLocil: besedeOk ? opisiLocila(cilj, vpis) : [], deli };
}

/** Število besed v povedi (za izbor krajših povedi v nareku). */
export const steviloBesed = (s: string) => razcleni(s).besede.length;
