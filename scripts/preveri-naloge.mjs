// Validator baze nalog (naloge.json) in zvočnih posnetkov (public/audio/*.mp3).
//
// Zagon iz korena projekta:  npm run preveri:naloge   (= node scripts/preveri-naloge.mjs)
//   --strogo-zvok   manjkajoč .mp3 pri zvočni nalogi je NAPAKA (privzeto le OPOZORILO, ker TTS
//                   po delovnem toku pride šele po validaciji; pred objavo: npm run preveri:zvok)
//
// Skripta ne spreminja podatkov. Vsaka napaka nastavi process.exitCode = 1.
// Normalizacija odgovorov je ISTA funkcija kot v aplikaciji (uvoz iz src/preverjanje.ts;
// Node neposredno uvozi .ts z odstranjevanjem tipov, brez npm odvisnosti).

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { normaliziraj } from '../src/preverjanje.ts';

export const POLJA = ['id', 'kategorija', 'podkategorija', 'raven', 'tip_naloge', 'navodilo', 'kontekst',
  'moznosti', 'pravilni_odgovor', 'alternativni_odgovori', 'slovnicna_razlaga', 'tipicna_napaka', 'oznake'];
const NIZI = ['id', 'kategorija', 'podkategorija', 'raven', 'tip_naloge', 'navodilo', 'kontekst',
  'pravilni_odgovor', 'slovnicna_razlaga', 'tipicna_napaka'];
const POLJA_NIZOV = ['moznosti', 'alternativni_odgovori', 'oznake'];
const NEPRAZNI = ['id', 'kategorija', 'tip_naloge', 'navodilo', 'pravilni_odgovor', 'slovnicna_razlaga'];
export const RAVNI = ['B2', 'C1'];
/** Enako kot TipNaloge v src/types.ts. */
export const TIPI = ['izbira', 'vnos', 'popravek_napake', 'parafraza', 'stavcni_puzzle', 'razvrsti_dele'];
/** Brez TTS posnetkov: kategorija dopisov in bralnih besedil ter tip »Uredi dopis« (aplikacija jih ne
    izgovarja — KAT_DOPIS / jeRazvrsti v src/main.ts; enako pravilo v scripts/tts/generiraj-vse-tts.py). */
export const KAT_BREZ_ZVOKA = 'prakticna_besedila';
export const TIP_BREZ_ZVOKA = 'razvrsti_dele';
export const jeZvocna = (t) => t?.kategorija !== KAT_BREZ_ZVOKA && t?.tip_naloge !== TIP_BREZ_ZVOKA;
const OPIS_BREZ_ZVOKA = `${KAT_BREZ_ZVOKA} / ${TIP_BREZ_ZVOKA}`;

/** Poškodovani šumniki / mojibake: nadomestni znak, »?« sredi besede, UTF-8 prebran kot Latin-1/CP1250. */
export const MOJIBAKE = [
  { re: /�/u, opis: 'nadomestni znak U+FFFD' },
  { re: /[a-zčšžA-ZČŠŽ]\?[a-zčšžA-ZČŠŽ]/u, opis: '»?« sredi besede (npr. sporo?ilo)' },
  { re: /[ÃÄÅĹÂ]/u, opis: 'mojibake (Ã/Ä/Å/Ĺ/Â)' },
];

/* ---------- sestavljanke (stavcni_puzzle) ---------- */

const enKoncni = /[.!?]$/;
const zacVelika = /^\p{Lu}/u;

function zetoni(poved) {
  // odreže končno ločilo in loči notranja ločila kot samostojne enote
  return poved
    .replace(/[\s.!?…]+$/u, '')
    .replace(/([,;:])/g, ' $1 ')
    .split(/\s+/)
    .filter(Boolean);
}

function enakiKotSestavine(poved, sest) {
  const a = zetoni(poved).slice().sort().join('\u0001');
  const b = sest.slice().sort().join('\u0001');
  return a === b;
}

function preveriSestavljanko(t, n) {
  if (t.kontekst !== '') n.push('kontekst ni prazen niz');
  if (t.raven !== 'B2') n.push('raven sestavljanke ni B2: ' + t.raven);
  if (Array.isArray(t.moznosti) && (t.moznosti.length < 7 || t.moznosti.length > 9)) {
    n.push('število sestavin ni 7–9: ' + t.moznosti.length);
  }
  const imaVeljavnoTretjo =
    Array.isArray(t.oznake) &&
    (t.oznake.includes('stavcni_puzzle') || t.oznake.some((o) => /^(zvezek|ucbenik)_/.test(o)));
  if (!Array.isArray(t.oznake) || t.oznake.length !== 3 || !imaVeljavnoTretjo) {
    n.push('oznake niso tri ali ne vsebujejo "stavcni_puzzle" oz. vira (zvezek_/ucbenik_)');
  }

  const sest = Array.isArray(t.moznosti) ? t.moznosti : [];
  sest.forEach((s, i) => {
    if (typeof s !== 'string' || !s.length) { n.push('sestavina ' + i + ' ni neprazen niz'); return; }
    if (/\s/.test(s)) n.push('sestavina "' + s + '" vsebuje presledek');
    if (enKoncni.test(s)) n.push('sestavina "' + s + '" se konča s končnim ločilom');
  });
  if (new Set(sest).size !== sest.length) n.push('sestavine niso med seboj različne');
  const velike = sest.filter((s) => typeof s === 'string' && zacVelika.test(s));
  if (velike.length !== 1) n.push('z veliko začetnico se začne ' + velike.length + ' sestavin (pričakovano 1): ' + velike.join(', '));

  const r = t.pravilni_odgovor;
  if (typeof r === 'string' && r.length) {
    if (!enKoncni.test(r)) n.push('pravilni_odgovor se ne konča s končnim ločilom');
    if (/\s{2,}/.test(r)) n.push('pravilni_odgovor ima večkratne presledke');
    if (/\s[,;:]/.test(r)) n.push('pravilni_odgovor ima presledek pred ločilom');
    if (!enakiKotSestavine(r, sest)) n.push('pravilni_odgovor ni sestavljiv iz sestavin (permutacija se ne ujema)');
  }

  (Array.isArray(t.alternativni_odgovori) ? t.alternativni_odgovori : []).forEach((alt, i) => {
    if (typeof alt !== 'string' || !alt.length) { n.push('alternativa ' + i + ' ni neprazen niz'); return; }
    if (!enKoncni.test(alt)) n.push('alternativa ' + i + ' se ne konča s končnim ločilom');
    if (/\s{2,}/.test(alt)) n.push('alternativa ' + i + ' ima večkratne presledke');
    if (/\s[,;:]/.test(alt)) n.push('alternativa ' + i + ' ima presledek pred ločilom');
    if (!enakiKotSestavine(alt, sest)) n.push('alternativa ' + i + ' ni sestavljiva iz sestavin');
    if (typeof r === 'string' && normaliziraj(alt) === normaliziraj(r)) n.push('alternativa ' + i + ' je enaka pravilnemu odgovoru');
  });

  if (typeof t.slovnicna_razlaga !== 'string' || t.slovnicna_razlaga.length < 40) n.push('slovnicna_razlaga je prekratka');
  if (typeof t.tipicna_napaka !== 'string' || t.tipicna_napaka.length < 20) n.push('tipicna_napaka je prekratka');
}

/* ---------- shema in besedilo vseh nalog ---------- */

function preveriShemo(t, n) {
  if (!t || typeof t !== 'object' || Array.isArray(t)) { n.push('naloga ni objekt'); return false; }
  const manjka = POLJA.filter((k) => !(k in t));
  if (manjka.length) n.push('manjkajoča polja: ' + manjka.join(', '));
  const odvec = Object.keys(t).filter((k) => !POLJA.includes(k));
  if (odvec.length) n.push('neznana polja: ' + odvec.join(', '));

  for (const k of NIZI) if (k in t && typeof t[k] !== 'string') n.push(`${k} ni niz`);
  for (const k of POLJA_NIZOV) {
    if (!(k in t)) continue;
    if (!Array.isArray(t[k])) n.push(`${k} ni polje`);
    else if (t[k].some((x) => typeof x !== 'string')) n.push(`${k} vsebuje element, ki ni niz`);
  }
  for (const k of NEPRAZNI) if (typeof t[k] === 'string' && !t[k].trim()) n.push(`${k} je prazen`);

  if (typeof t.id === 'string' && t.id && !/^C1-[A-Z]{3}-\d{3}$/.test(t.id)) n.push('ID ni v obliki C1-XXX-000');
  if (typeof t.raven === 'string' && !RAVNI.includes(t.raven)) n.push(`neveljavna raven »${t.raven}« (dovoljeno: ${RAVNI.join(', ')})`);
  if (typeof t.tip_naloge === 'string' && t.tip_naloge && !TIPI.includes(t.tip_naloge)) n.push(`neznan tip_naloge »${t.tip_naloge}«`);
  if (t.tip_naloge === 'izbira' && Array.isArray(t.moznosti)) {
    if (t.moznosti.length < 2) n.push('izbira ima manj kot 2 možnosti');
    else if (typeof t.pravilni_odgovor === 'string' && !t.moznosti.includes(t.pravilni_odgovor)) {
      n.push('pravilni_odgovor ni med možnostmi');
    }
  }
  return true;
}

function preveriBesedilo(t, n) {
  for (const [k, v] of Object.entries(t)) {
    const nizi = typeof v === 'string' ? [v] : Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
    for (const s of nizi) {
      for (const { re, opis } of MOJIBAKE) {
        const m = s.match(re);
        if (m) {
          const i = m.index ?? 0;
          n.push(`poškodovani šumniki v »${k}« (${opis}): …${s.slice(Math.max(0, i - 12), i + 12)}…`);
        }
      }
    }
  }
}

/* ---------- glavna preverba ---------- */

/**
 * Preveri surovo vsebino naloge.json (Buffer) in (opcijsko) zvočne posnetke.
 * @param {Buffer} surovo
 * @param {{ zvoki?: Map<string, number> | null, strogoZvok?: boolean }} [moznosti]
 *   zvoki: ime posnetka brez `.mp3` → velikost v bajtih (null = preverbo zvoka preskoči)
 * @returns {{ napake: {id: string, n: string[]}[], opozorila: string[], povzetek: object }}
 */
export function preveriNaloge(surovo, { zvoki = null, strogoZvok = false } = {}) {
  const napake = [];
  const opozorila = [];
  const dodaj = (id, sporocilo) => napake.push({ id, n: [sporocilo] });

  const BOM = surovo.length >= 3 && surovo[0] === 0xef && surovo[1] === 0xbb && surovo[2] === 0xbf;
  if (BOM) dodaj('naloge.json', 'datoteka se začne z BOM (shrani kot UTF-8 brez BOM)');

  let vse;
  try {
    const besedilo = surovo.toString('utf8').replace(/^﻿/, '');
    const json = JSON.parse(besedilo);
    vse = json?.naloge;
    if (!Array.isArray(vse)) throw new Error('ključ »naloge« ni polje');
  } catch (e) {
    dodaj('naloge.json', 'neveljaven JSON: ' + (e instanceof Error ? e.message : String(e)));
    return { napake, opozorila, povzetek: { BOM, skupaj: 0, sestavljank: 0, okSestavljank: 0, poKat: {}, podvojeni: [], min: 0 } };
  }

  let okSestavljank = 0;
  let sestavljank = 0;
  vse.forEach((t, i) => {
    const n = [];
    const id = typeof t?.id === 'string' && t.id ? t.id : `(naloga #${i + 1} brez id)`;
    if (preveriShemo(t, n)) {
      preveriBesedilo(t, n);
      if (t.tip_naloge === 'stavcni_puzzle') {
        sestavljank++;
        const prej = n.length;
        preveriSestavljanko(t, n);
        if (n.length === prej) okSestavljank++;
      }
    }
    if (n.length) napake.push({ id, n });
  });

  // podvojeni ID-ji
  const ids = vse.map((t) => t?.id);
  const podvojeni = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
  for (const id of podvojeni) dodaj(String(id), `podvojen ID (${ids.filter((x) => x === id).length}×)`);

  // podvojeni pravilni odgovori med vsemi nalogami
  const videli = new Map();
  for (const t of vse) {
    if (typeof t?.pravilni_odgovor !== 'string' || !t.pravilni_odgovor.trim()) continue;
    const k = normaliziraj(t.pravilni_odgovor);
    if (videli.has(k)) dodaj(t.id, 'pravilni_odgovor se ponovi z ' + videli.get(k));
    else videli.set(k, t.id);
  }

  // število nalog po kategorijah
  const poKat = {};
  vse.forEach((t) => { if (typeof t?.kategorija === 'string') poKat[t.kategorija] = (poKat[t.kategorija] || 0) + 1; });
  const stevila = Object.values(poKat);
  const min = stevila.length ? Math.min(...stevila) : 0;
  if (min < 1) dodaj('naloge.json', 'min/kategorijo < 1 (baza nima nobene kategorije z nalogami)');

  // ujemanje naloge.json ↔ public/audio/*.mp3
  let zvok = null;
  if (zvoki) {
    const idSet = new Set(ids.filter((x) => typeof x === 'string'));
    const zvocne = vse.filter((t) => typeof t?.id === 'string' && jeZvocna(t));
    const manjkajo = zvocne.filter((t) => !zvoki.has(t.id)).map((t) => t.id);
    const sirote = [...zvoki.keys()].filter((ime) => !idSet.has(ime));
    const prazni = [...zvoki].filter(([, velikost]) => !(velikost > 0)).map(([ime]) => ime);
    const odvecni = vse.filter((t) => typeof t?.id === 'string' && !jeZvocna(t) && zvoki.has(t.id)).map((t) => t.id);

    for (const ime of sirote) dodaj(ime + '.mp3', 'sirota: posnetek nima naloge z ustreznim ID v naloge.json');
    for (const ime of prazni) dodaj(ime + '.mp3', 'posnetek je prazen (0 B)');
    if (manjkajo.length) {
      const sp = `manjka .mp3 za ${manjkajo.length} zvočnih nalog: ${manjkajo.join(', ')}`;
      if (strogoZvok) dodaj('public/audio', sp);
      else opozorila.push(sp + ' (generiraj TTS: scripts/tts/; pred objavo npm run preveri:zvok)');
    }
    if (odvecni.length) opozorila.push(`posnetki za naloge brez zvoka (${OPIS_BREZ_ZVOKA}): ${odvecni.join(', ')}`);
    zvok = { posnetkov: zvoki.size, zvocnih: zvocne.length, brezZvoka: vse.length - zvocne.length, manjkajo, sirote, prazni };
  }

  return {
    napake,
    opozorila,
    povzetek: { BOM, skupaj: vse.length, sestavljank, okSestavljank, poKat, podvojeni, min, zvok },
  };
}

/** Prebere public/audio/*.mp3 → Map(ime brez .mp3 → velikost). */
export function preberiZvoke(mapa) {
  const zvoki = new Map();
  if (!existsSync(mapa)) return zvoki;
  for (const f of readdirSync(mapa)) {
    if (f.toLowerCase().endsWith('.mp3')) zvoki.set(f.slice(0, -4), statSync(join(mapa, f)).size);
  }
  return zvoki;
}

/* ---------- zagon iz ukazne vrstice ---------- */

/** Zažene preverbo nad naloge.json in public/audio/, izpiše poročilo in nastavi process.exitCode. */
export function zazeni() {
  const koren = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const strogoZvok = process.argv.includes('--strogo-zvok');
  const surovo = readFileSync(join(koren, 'naloge.json'));
  const zvoki = preberiZvoke(join(koren, 'public', 'audio'));
  const { napake, opozorila, povzetek: p } = preveriNaloge(surovo, { zvoki, strogoZvok });

  console.log('BOM:', p.BOM);
  console.log('skupaj nalog:', p.skupaj, '| sestavljank:', p.sestavljank);
  console.log('podvojeni ID-ji:', p.podvojeni.length, '| min/kategorijo:', p.min);
  console.log('kategorije:', JSON.stringify(p.poKat));
  if (p.zvok) {
    console.log(
      `zvok: ${p.zvok.posnetkov} .mp3 | zvočnih nalog: ${p.zvok.zvocnih} (brez zvoka: ${p.zvok.brezZvoka}, ${OPIS_BREZ_ZVOKA})` +
        ` | manjka: ${p.zvok.manjkajo.length} | sirote: ${p.zvok.sirote.length} | prazni: ${p.zvok.prazni.length}`,
    );
  }
  if (opozorila.length) {
    console.log('\nOPOZORILA:');
    opozorila.forEach((o) => console.log(' - ' + o));
  }
  if (napake.length) {
    console.log(`\nNAPAKE (${napake.length}):`);
    napake.forEach((e) => console.log(' - ' + e.id + ': ' + e.n.join('; ')));
    process.exitCode = 1;
  } else {
    console.log(`\nVSE PREVERBE OK (${p.skupaj} nalog: shema, šumniki, ID-ji, zvok; ${p.okSestavljank}/${p.sestavljank} sestavljank).`);
    process.exitCode = 0;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) zazeni();
