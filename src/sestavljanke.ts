/** Izbirnik slovničnih področij za kviz »🧩 Sestavi poved« — čista logika brez DOM (H15).
 *
 *  - Področja se izpeljejo iz polja `kategorija` nalog tipa `stavcni_puzzle` (brez sprememb naloge.json).
 *  - Izbor področij je unija; kviz vzame do 10 nalog z uravnoteženim (krožnim) vzorčenjem,
 *    da je zastopano vsako izbrano področje, ki ima naloge na voljo.
 *  - Zadnji izbor se hrani pod ločenim ključem `sestavljanke-izbor.v1` (napredek ostane nedotaknjen).
 *    Stikala »Vključi že rešene« ne shranjujemo. */

export const KLJUC_IZBOR = 'sestavljanke-izbor.v1';
export const VELIKOST_KVIZA_SESTAVLJANK = 10;
export const TIP_SESTAVLJANKA = 'stavcni_puzzle';

/** Minimalni podatki naloge, ki jih potrebuje izbirnik (Naloga iz types.ts jim ustreza). */
export interface NalogaPodrocja {
  id: string;
  kategorija: string;
  tip_naloge: string;
}

/** Del vmesnika Storage, ki ga uporabljamo (v testih nadomestimo z mockom). */
export interface ShrambaIzbora {
  getItem(kljuc: string): string | null;
  setItem(kljuc: string, vrednost: string): void;
}

export type Nakljucje = () => number;

/** Prikazna imena in kratki namigi. Namig pove, kaj poved v področju vsebuje — sestavljanka sama
 *  vadi predvsem besedni red, zato namigi ne obljubljajo tvorbe oblik. */
export const PODROCJA_SESTAVLJANK: Record<string, { ime: string; namig: string }> = {
  vezljivost_in_predlogi: { ime: 'Vezljivost in predlogi', namig: 'Glagol s pravim sklonom ali predlogom (čakati na …)' },
  rodilnik_zanikanja: { ime: 'Rodilnik zanikanja', namig: 'Zanikane povedi: nimam časa, ni ga doma' },
  frazeologija_in_pregovori: { ime: 'Frazemi in pregovori', namig: 'Ustaljene zveze s prenesenim pomenom' },
  glagolski_vid: { ime: 'Glagolski vid', namig: 'Dovršni in nedovršni glagoli v povedi' },
  dvojina: { ime: 'Dvojina', namig: 'Dve osebi ali stvari: midva, oba, obe' },
  skladnja_in_slog: { ime: 'Skladnja in besedni red', namig: 'Naslonke (sem se mu …) in vejica v povedi' },
  slog_in_sopomenke: { ime: 'Slog in sopomenke', namig: 'Vljudni in uradni izrazi namesto pogovornih' },
};

/** Ime področja; za neznano kategorijo berljiva oblika ključa. */
export function imePodrocja(kategorija: string): string {
  return (
    PODROCJA_SESTAVLJANK[kategorija]?.ime ??
    (kategorija.charAt(0).toUpperCase() + kategorija.slice(1)).replaceAll('_', ' ')
  );
}

export const namigPodrocja = (kategorija: string): string => PODROCJA_SESTAVLJANK[kategorija]?.namig ?? '';

export const jeSestavljanka = (n: NalogaPodrocja) => n.tip_naloge === TIP_SESTAVLJANKA;

/** Vsa področja, ki imajo vsaj eno sestavljanko — v vrstnem redu prvega pojava v bazi. */
export function podrocjaSestavljank(naloge: readonly NalogaPodrocja[]): string[] {
  const videna = new Set<string>();
  for (const n of naloge) if (jeSestavljanka(n) && n.kategorija) videna.add(n.kategorija);
  return [...videna];
}

/** Bazen za kviz: sestavljanke iz izbranih področij; privzeto le še nerešene. */
export function bazenSestavljank<T extends NalogaPodrocja>(
  naloge: readonly T[],
  izbrana: Iterable<string>,
  jeResena: (n: T) => boolean,
  vkljuciResene = false,
): T[] {
  const izbor = new Set(izbrana);
  return naloge.filter((n) => jeSestavljanka(n) && izbor.has(n.kategorija) && (vkljuciResene || !jeResena(n)));
}

/** Fisher–Yates; vrne novo tabelo. */
export function premesaj<T>(a: readonly T[], nakljucje: Nakljucje = Math.random): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(nakljucje() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** Uravnoteženo (krožno) vzorčenje: vsako področje premešamo posebej in jemljemo po eno nalogo
 *  iz vsakega v naključnem vrstnem redu področij, dokler ne dosežemo `velikost` ali zmanjka nalog.
 *  Tako je zastopano vsako področje z nalogami (če je področij ≤ velikost). ID-ji se ne podvajajo,
 *  končni vrstni red je premešan, da si področja ne sledijo v predvidljivem krogu. */
export function uravnotezenIzbor<T extends NalogaPodrocja>(
  nabor: readonly T[],
  velikost: number = VELIKOST_KVIZA_SESTAVLJANK,
  nakljucje: Nakljucje = Math.random,
): T[] {
  if (velikost <= 0) return [];
  const poPodrocjih = new Map<string, T[]>();
  const videni = new Set<string>();
  for (const n of nabor) {
    if (videni.has(n.id)) continue;
    videni.add(n.id);
    const s = poPodrocjih.get(n.kategorija);
    if (s) s.push(n);
    else poPodrocjih.set(n.kategorija, [n]);
  }
  const vrste = premesaj([...poPodrocjih.values()], nakljucje).map((s) => premesaj(s, nakljucje));
  const izbor: T[] = [];
  let krog = 0;
  while (izbor.length < velikost) {
    let dodano = false;
    for (const v of vrste) {
      if (krog < v.length && izbor.length < velikost) {
        izbor.push(v[krog]);
        dodano = true;
      }
    }
    if (!dodano) break;
    krog++;
  }
  return premesaj(izbor, nakljucje);
}

/** Število nalog v kvizu za trenutni izbor: N = min(10, razpoložljive). */
export const steviloZaKviz = (razpolozljive: number, velikost: number = VELIKOST_KVIZA_SESTAVLJANK) =>
  Math.max(0, Math.min(velikost, razpolozljive));

/** Stanje vrstice »Vsa področja«: vsa, nobeno ali delno izbrana. */
export type StanjeVseh = 'vsa' | 'nobeno' | 'delno';
export function stanjeVsehPodrocij(izbrana: readonly string[], vsa: readonly string[]): StanjeVseh {
  const izbor = new Set(izbrana);
  const st = vsa.filter((p) => izbor.has(p)).length;
  if (vsa.length > 0 && st === vsa.length) return 'vsa';
  return st === 0 ? 'nobeno' : 'delno';
}

/** Preklop enega področja; vrstni red ostane po `vsa`. */
export function preklopiPodrocje(izbrana: readonly string[], podrocje: string, vsa: readonly string[]): string[] {
  const izbor = new Set(izbrana);
  if (izbor.has(podrocje)) izbor.delete(podrocje);
  else izbor.add(podrocje);
  return vsa.filter((p) => izbor.has(p));
}

/** »Vsa področja«: če so izbrana vsa, odznači vse; sicer (prazno ali delno) označi vse. */
export function preklopiVsa(izbrana: readonly string[], vsa: readonly string[]): string[] {
  return stanjeVsehPodrocij(izbrana, vsa) === 'vsa' ? [] : [...vsa];
}

/** Zadnji izbor iz shrambe. Neznana področja izločimo; ob praznem, poškodovanem ali nedostopnem
 *  zapisu vrnemo vsa področja. Nikoli ne vrže izjeme. */
export function preberiIzbor(shramba: ShrambaIzbora | null | undefined, vsa: readonly string[]): string[] {
  try {
    const surovo = shramba?.getItem(KLJUC_IZBOR);
    if (!surovo) return [...vsa];
    const p: unknown = JSON.parse(surovo);
    const seznam: unknown = Array.isArray(p) ? p : (p as { podrocja?: unknown } | null)?.podrocja;
    if (!Array.isArray(seznam)) return [...vsa];
    const shranjena = new Set(seznam.filter((x): x is string => typeof x === 'string'));
    const veljavna = vsa.filter((k) => shranjena.has(k));
    return veljavna.length ? veljavna : [...vsa];
  } catch {
    return [...vsa];
  }
}

/** Shrani izbor (samo seznam področij). Vrne, ali je shranjevanje uspelo; nikoli ne vrže izjeme. */
export function shraniIzbor(shramba: ShrambaIzbora | null | undefined, izbrana: readonly string[]): boolean {
  if (!shramba) return false;
  try {
    shramba.setItem(KLJUC_IZBOR, JSON.stringify({ podrocja: [...izbrana] }));
    return true;
  } catch {
    return false;
  }
}

/** Slovenska števna oblika: [1, 2, 3–4, 0/5+] po zadnjih dveh števkah (1 / 101 sestavljanka, 2 sestavljanki …). */
export function oblikaPoStevilu(n: number, oblike: readonly [string, string, string, string]): string {
  const s = Math.abs(n) % 100;
  return s === 1 ? oblike[0] : s === 2 ? oblike[1] : s === 3 || s === 4 ? oblike[2] : oblike[3];
}

/** Kratek opis izbora za glavo kviza (»Izbor: …«). */
export function opisIzboraPodrocij(izbrana: readonly string[], vsa: readonly string[], vkljuciResene: boolean): string {
  const stanje = stanjeVsehPodrocij(izbrana, vsa);
  const podrocja =
    stanje === 'vsa'
      ? 'vsa področja'
      : izbrana.length <= 2
        ? izbrana.map(imePodrocja).join(', ')
        : `${izbrana.length} ${oblikaPoStevilu(izbrana.length, ['področje', 'področji', 'področja', 'področij'])}`;
  return `Sestavi poved — ${podrocja}${vkljuciResene ? ' (z rešenimi)' : ''}`;
}
