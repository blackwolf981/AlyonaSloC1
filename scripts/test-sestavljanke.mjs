// Unit testi za izbirnik področij »🧩 Sestavi poved« (H15) — čista logika iz src/sestavljanke.ts.
// Zagon: npm test (node --test; Node neposredno uvozi .ts z odstranjevanjem tipov, brez npm odvisnosti).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  KLJUC_IZBOR,
  PODROCJA_SESTAVLJANK,
  imePodrocja,
  podrocjaSestavljank,
  bazenSestavljank,
  uravnotezenIzbor,
  steviloZaKviz,
  stanjeVsehPodrocij,
  preklopiPodrocje,
  preklopiVsa,
  preberiIzbor,
  shraniIzbor,
  oblikaPoStevilu,
  opisIzboraPodrocij,
} from '../src/sestavljanke.ts';

/* ---------- pomožno ---------- */

/** Deterministični generator (mulberry32), da so testi ponovljivi. */
function seme(s) {
  let a = s >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Sintetične sestavljanke: { A: 3 } → A-1, A-2, A-3 (kategorija A). */
function baza(stevila, tip = 'stavcni_puzzle') {
  const out = [];
  for (const [k, n] of Object.entries(stevila)) for (let i = 1; i <= n; i++) out.push({ id: `${k}-${i}`, kategorija: k, tip_naloge: tip });
  return out;
}

const steviloPo = (izbor) => izbor.reduce((m, n) => ((m[n.kategorija] = (m[n.kategorija] ?? 0) + 1), m), {});

function mockShramba(zacetno = {}) {
  const m = new Map(Object.entries(zacetno));
  return { m, getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => void m.set(k, String(v)) };
}
const pokvarjenaShramba = {
  getItem() {
    throw new Error('SecurityError');
  },
  setItem() {
    throw new Error('QuotaExceededError');
  },
};

const VSA = ['dvojina', 'glagolski_vid', 'skladnja_in_slog'];

/* ---------- področja iz baze ---------- */

test('podrocjaSestavljank: samo kategorije sestavljank, brez podvajanja, v vrstnem redu pojava', () => {
  const naloge = [
    ...baza({ dvojina: 2 }),
    ...baza({ pravopis: 3 }, 'izbira'),
    ...baza({ glagolski_vid: 1 }),
    ...baza({ prakticna_besedila: 2 }, 'razvrsti_dele'),
    ...baza({ dvojina: 1 }).map((n) => ({ ...n, id: 'D-x' })),
  ];
  assert.deepEqual(podrocjaSestavljank(naloge), ['dvojina', 'glagolski_vid']);
  assert.deepEqual(podrocjaSestavljank([]), []);
});

test('podrocjaSestavljank na pravi bazi: 7 področij, vsa imajo ime in namig', () => {
  const pot = fileURLToPath(new URL('../naloge.json', import.meta.url));
  const { naloge } = JSON.parse(readFileSync(pot, 'utf8'));
  const p = podrocjaSestavljank(naloge);
  assert.equal(p.length, 7, `pričakovanih 7 področij, dobljeno ${p.join(', ')}`);
  for (const k of p) {
    assert.ok(PODROCJA_SESTAVLJANK[k]?.ime, `področje ${k} nima imena`);
    assert.ok(PODROCJA_SESTAVLJANK[k]?.namig, `področje ${k} nima namiga`);
  }
  // razvrsti_dele ostane ločen tip in ne prispeva področja
  assert.ok(!p.includes('prakticna_besedila'));
});

test('imePodrocja: znano ime ali berljiva oblika neznanega ključa', () => {
  assert.equal(imePodrocja('frazeologija_in_pregovori'), 'Frazemi in pregovori');
  assert.equal(imePodrocja('nova_kategorija'), 'Nova kategorija');
});

/* ---------- bazen ---------- */

test('bazenSestavljank: unija izbranih področij, privzeto le nerešene', () => {
  const naloge = [...baza({ dvojina: 3, glagolski_vid: 2, skladnja_in_slog: 2 }), ...baza({ dvojina: 2 }, 'izbira').map((n) => ({ ...n, id: `I-${n.id}` }))];
  const resene = new Set(['dvojina-1', 'glagolski_vid-1']);
  const jeResena = (n) => resene.has(n.id);
  const b = bazenSestavljank(naloge, ['dvojina', 'glagolski_vid'], jeResena);
  assert.deepEqual(b.map((n) => n.id).sort(), ['dvojina-2', 'dvojina-3', 'glagolski_vid-2']);
  const z = bazenSestavljank(naloge, ['dvojina', 'glagolski_vid'], jeResena, true);
  assert.equal(z.length, 5, '»Vključi že rešene« doda rešene iz izbranih področij');
  assert.ok(z.every((n) => n.tip_naloge === 'stavcni_puzzle'), 'v bazen pridejo samo sestavljanke');
});

test('bazenSestavljank: 0 izbranih področij → prazen bazen (tudi z »Vključi že rešene«)', () => {
  const naloge = baza({ dvojina: 3 });
  assert.equal(bazenSestavljank(naloge, [], () => false).length, 0);
  assert.equal(bazenSestavljank(naloge, [], () => false, true).length, 0);
});

test('bazenSestavljank: 0 nerešenih brez stikala → prazen; s stikalom → vse iz izbora', () => {
  const naloge = baza({ dvojina: 4, glagolski_vid: 4 });
  const vseResene = () => true;
  assert.equal(bazenSestavljank(naloge, ['dvojina'], vseResene).length, 0);
  assert.equal(steviloZaKviz(bazenSestavljank(naloge, ['dvojina'], vseResene).length), 0);
  const z = bazenSestavljank(naloge, ['dvojina'], vseResene, true);
  assert.equal(z.length, 4);
  assert.equal(steviloZaKviz(z.length), 4);
});

/* ---------- uravnoteženo vzorčenje ---------- */

test('uravnotezenIzbor: 7 področij po 46–51 → 10 nalog, vsako področje zastopano, brez podvojenih ID-jev', () => {
  const nabor = baza({ a: 51, b: 49, c: 49, d: 49, e: 49, f: 47, g: 46 });
  for (let s = 1; s <= 50; s++) {
    const izbor = uravnotezenIzbor(nabor, 10, seme(s));
    assert.equal(izbor.length, 10);
    assert.equal(new Set(izbor.map((n) => n.id)).size, 10, 'podvojen ID');
    const po = steviloPo(izbor);
    assert.equal(Object.keys(po).length, 7, `seme ${s}: manjka področje (${JSON.stringify(po)})`);
    assert.ok(Math.max(...Object.values(po)) - Math.min(...Object.values(po)) <= 1, `seme ${s}: neuravnoteženo ${JSON.stringify(po)}`);
  }
});

test('uravnotezenIzbor: 2 področji → 5 + 5; zelo neenaka podbazena → manjše vzame vse', () => {
  const po = steviloPo(uravnotezenIzbor(baza({ a: 40, b: 40 }), 10, seme(7)));
  assert.deepEqual(po, { a: 5, b: 5 });
  const neenako = steviloPo(uravnotezenIzbor(baza({ a: 40, b: 2 }), 10, seme(7)));
  assert.deepEqual(neenako, { a: 8, b: 2 }, 'manjše področje je v celoti zastopano, ostanek iz večjega');
});

test('uravnotezenIzbor: pri čistem naključju bi področje z 1 nalogo pogosto izpadlo — krožno ne', () => {
  const nabor = baza({ a: 100, b: 1 });
  for (let s = 1; s <= 30; s++) {
    const izbor = uravnotezenIzbor(nabor, 10, seme(s));
    assert.ok(izbor.some((n) => n.kategorija === 'b'), `seme ${s}: področje b manjka`);
  }
});

test('uravnotezenIzbor: < 10 razpoložljivih → vse razpoložljive, vsaka enkrat', () => {
  const nabor = baza({ a: 3, b: 2 });
  const izbor = uravnotezenIzbor(nabor, 10, seme(3));
  assert.equal(izbor.length, 5);
  assert.deepEqual(izbor.map((n) => n.id).sort(), nabor.map((n) => n.id).sort());
  assert.equal(steviloZaKviz(nabor.length), 5);
});

test('uravnotezenIzbor: prazen nabor, velikost 0 in podvojeni ID-ji v vhodu', () => {
  assert.deepEqual(uravnotezenIzbor([], 10, seme(1)), []);
  assert.deepEqual(uravnotezenIzbor(baza({ a: 5 }), 0, seme(1)), []);
  const podvojeni = [...baza({ a: 3 }), ...baza({ a: 3 })];
  const izbor = uravnotezenIzbor(podvojeni, 10, seme(1));
  assert.equal(izbor.length, 3);
  assert.equal(new Set(izbor.map((n) => n.id)).size, 3);
});

test('uravnotezenIzbor: več kot 10 področij → 10 različnih področij po 1 nalogo', () => {
  const st = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`k${i}`, 5]));
  const po = steviloPo(uravnotezenIzbor(baza(st), 10, seme(11)));
  assert.equal(Object.keys(po).length, 10);
  assert.ok(Object.values(po).every((v) => v === 1));
});

test('steviloZaKviz: N = min(10, razpoložljive), nikoli negativno', () => {
  assert.equal(steviloZaKviz(0), 0);
  assert.equal(steviloZaKviz(7), 7);
  assert.equal(steviloZaKviz(10), 10);
  assert.equal(steviloZaKviz(340), 10);
  assert.equal(steviloZaKviz(-3), 0);
});

/* ---------- »Vsa področja« in preklopi ---------- */

test('stanjeVsehPodrocij: vsa / delno / nobeno', () => {
  assert.equal(stanjeVsehPodrocij(VSA, VSA), 'vsa');
  assert.equal(stanjeVsehPodrocij(['dvojina'], VSA), 'delno');
  assert.equal(stanjeVsehPodrocij([], VSA), 'nobeno');
  assert.equal(stanjeVsehPodrocij(['neznano'], VSA), 'nobeno');
  assert.equal(stanjeVsehPodrocij([], []), 'nobeno');
});

test('preklopiVsa: vsa → nobeno; delno ali nobeno → vsa', () => {
  assert.deepEqual(preklopiVsa(VSA, VSA), []);
  assert.deepEqual(preklopiVsa(['glagolski_vid'], VSA), VSA);
  assert.deepEqual(preklopiVsa([], VSA), VSA);
});

test('preklopiPodrocje: doda/odstrani in ohrani vrstni red področij', () => {
  assert.deepEqual(preklopiPodrocje(['skladnja_in_slog'], 'dvojina', VSA), ['dvojina', 'skladnja_in_slog']);
  assert.deepEqual(preklopiPodrocje(VSA, 'glagolski_vid', VSA), ['dvojina', 'skladnja_in_slog']);
});

/* ---------- shranjevanje izbora (sestavljanke-izbor.v1) ---------- */

test('shraniIzbor + preberiIzbor: veljaven izbor se ohrani pod ločenim ključem', () => {
  const s = mockShramba({ 'aljona-c1:napredek:v1': '{"X":{"odgovor":"a","pravilno":true}}' });
  assert.equal(shraniIzbor(s, ['glagolski_vid']), true);
  assert.equal(KLJUC_IZBOR, 'sestavljanke-izbor.v1');
  assert.ok(s.m.has(KLJUC_IZBOR));
  assert.equal(s.m.get('aljona-c1:napredek:v1'), '{"X":{"odgovor":"a","pravilno":true}}', 'napredek ostane nedotaknjen');
  assert.deepEqual(preberiIzbor(s, VSA), ['glagolski_vid']);
});

test('preberiIzbor: neznana kategorija se izloči, vrstni red po področjih', () => {
  const s = mockShramba({ [KLJUC_IZBOR]: JSON.stringify({ podrocja: ['skladnja_in_slog', 'izbrisana_kategorija', 'dvojina'] }) });
  assert.deepEqual(preberiIzbor(s, VSA), ['dvojina', 'skladnja_in_slog']);
  // starejša oblika: gola tabela
  const t = mockShramba({ [KLJUC_IZBOR]: '["glagolski_vid", 42, null]' });
  assert.deepEqual(preberiIzbor(t, VSA), ['glagolski_vid']);
});

test('preberiIzbor: same neznane kategorije, prazen seznam, prazen ali poškodovan JSON → vsa področja', () => {
  const primeri = [
    JSON.stringify({ podrocja: ['neznano'] }),
    JSON.stringify({ podrocja: [] }),
    '',
    '{poškodovan',
    'null',
    '42',
    '"dvojina"',
    '{"podrocja":"dvojina"}',
  ];
  for (const surovo of primeri) {
    assert.deepEqual(preberiIzbor(mockShramba({ [KLJUC_IZBOR]: surovo }), VSA), VSA, `zapis: ${surovo}`);
  }
  assert.deepEqual(preberiIzbor(mockShramba(), VSA), VSA, 'brez zapisa');
});

test('onemogočen localStorage: branje in pisanje brez izjeme', () => {
  assert.doesNotThrow(() => preberiIzbor(pokvarjenaShramba, VSA));
  assert.deepEqual(preberiIzbor(pokvarjenaShramba, VSA), VSA);
  assert.doesNotThrow(() => shraniIzbor(pokvarjenaShramba, ['dvojina']));
  assert.equal(shraniIzbor(pokvarjenaShramba, ['dvojina']), false);
  assert.deepEqual(preberiIzbor(null, VSA), VSA);
  assert.equal(shraniIzbor(null, VSA), false);
});

test('preberiIzbor vrne kopijo (sprememba rezultata ne spremeni seznama področij)', () => {
  const vsa = [...VSA];
  const r = preberiIzbor(null, vsa);
  r.pop();
  assert.deepEqual(vsa, VSA);
});

/* ---------- besedila ---------- */

test('oblikaPoStevilu: slovenske števne oblike', () => {
  const o = ['sestavljanka', 'sestavljanki', 'sestavljanke', 'sestavljank'];
  assert.equal(oblikaPoStevilu(1, o), 'sestavljanka');
  assert.equal(oblikaPoStevilu(2, o), 'sestavljanki');
  assert.equal(oblikaPoStevilu(3, o), 'sestavljanke');
  assert.equal(oblikaPoStevilu(4, o), 'sestavljanke');
  assert.equal(oblikaPoStevilu(5, o), 'sestavljank');
  assert.equal(oblikaPoStevilu(0, o), 'sestavljank');
  assert.equal(oblikaPoStevilu(101, o), 'sestavljanka');
  assert.equal(oblikaPoStevilu(112, o), 'sestavljank');
});

test('opisIzboraPodrocij: vsa / imena / število področij / z rešenimi', () => {
  assert.equal(opisIzboraPodrocij(VSA, VSA, false), 'Sestavi poved — vsa področja');
  assert.equal(opisIzboraPodrocij(['dvojina'], VSA, true), 'Sestavi poved — Dvojina (z rešenimi)');
  const sedem = Object.keys(PODROCJA_SESTAVLJANK);
  assert.equal(opisIzboraPodrocij(sedem.slice(0, 3), sedem, false), 'Sestavi poved — 3 področja');
  assert.equal(opisIzboraPodrocij(sedem.slice(0, 5), sedem, false), 'Sestavi poved — 5 področij');
});
