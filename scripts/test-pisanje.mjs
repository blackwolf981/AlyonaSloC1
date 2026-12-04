// Unit testi za »✍️ Pisanje (samopregled)« — čista logika iz src/pisanje.ts.
// Zagon: npm test (node --test; Node neposredno uvozi .ts z odstranjevanjem tipov, brez npm odvisnosti).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  IZHODISCA,
  SKUPNE_KLJUKICE,
  OZNAKE_CILJA,
  vseKljukice,
  prestejBesede,
  oblikaBesed,
  ocenaCilja,
  kljucIzhodisca,
  KLJUC_IZBRANO,
  preberiStanje,
  shraniStanje,
  pobrisiStanje,
  preberiIzbrano,
  shraniIzbrano,
  preklopiKljukico,
} from '../src/pisanje.ts';

/** Pomnilniški Storage mock. */
function mockShramba(zacetno = {}) {
  const m = new Map(Object.entries(zacetno));
  return {
    m,
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => void m.set(k, String(v)),
    removeItem: (k) => void m.delete(k),
  };
}
/** Shramba, ki ob vsakem dostopu vrže napako (onemogočen localStorage). */
const pokvarjenaShramba = {
  getItem() {
    throw new Error('SecurityError');
  },
  setItem() {
    throw new Error('QuotaExceededError');
  },
  removeItem() {
    throw new Error('SecurityError');
  },
};

const [pritozba, prosnja, obvestilo] = IZHODISCA;
const besede = (n, b = 'beseda') => Array.from({ length: n }, () => b).join(' ');

/* ---------- 1. štetje besed ---------- */

test('prestejBesede: prazno in samo presledki/ločila', () => {
  assert.equal(prestejBesede(''), 0);
  assert.equal(prestejBesede('   \n\n\t  '), 0);
  assert.equal(prestejBesede(' , . ! ? – … '), 0);
});

test('prestejBesede: šumniki č/š/ž ne razbijejo besede', () => {
  assert.equal(prestejBesede('čaša šček žaba'), 3);
  assert.equal(prestejBesede('Ščitnik, žličnik in Čiček'), 4);
  assert.equal(prestejBesede('ŽIVJO'), 1);
  // razstavljeni zapis (c + kombinirani strešica) šteje kot ena beseda
  assert.equal(prestejBesede('čas'), 1);
});

test('prestejBesede: več presledkov, nove vrstice in tabulatorji', () => {
  assert.equal(prestejBesede('Spoštovani,\n\n  pišem   vam\tzaradi\r\nnaročila.'), 5);
  assert.equal(prestejBesede('\n\nena\n\n\ndve\n'), 2);
});

test('prestejBesede: ločila niso besede, števila in zloženke z vezajem so ena beseda', () => {
  assert.equal(prestejBesede('Lep pozdrav!'), 2);
  assert.equal(prestejBesede('Pozdravljeni – hvala … »Da«, (res) ne?'), 5);
  assert.equal(prestejBesede('Naročilo št. 12345 z dne 3. 12. 2026'), 8);
  assert.equal(prestejBesede('e-pošta in SMS-sporočilo'), 3);
});

test('oblikaBesed: slovenska dvojina in množina', () => {
  assert.equal(oblikaBesed(0), 'besed');
  assert.equal(oblikaBesed(1), 'beseda');
  assert.equal(oblikaBesed(2), 'besedi');
  assert.equal(oblikaBesed(3), 'besede');
  assert.equal(oblikaBesed(4), 'besede');
  assert.equal(oblikaBesed(5), 'besed');
  assert.equal(oblikaBesed(101), 'beseda');
  assert.equal(oblikaBesed(102), 'besedi');
  assert.equal(oblikaBesed(111), 'besed');
  assert.equal(oblikaBesed(120), 'besed');
});

/* ---------- 2. ocena cilja ---------- */

test('ocenaCilja: meje 119/120 in 160/161', () => {
  assert.equal(ocenaCilja(0), 'premalo');
  assert.equal(ocenaCilja(119), 'premalo');
  assert.equal(ocenaCilja(120), 'v_cilju');
  assert.equal(ocenaCilja(140), 'v_cilju');
  assert.equal(ocenaCilja(160), 'v_cilju');
  assert.equal(ocenaCilja(161), 'nad_ciljem');
  assert.equal(ocenaCilja(1000), 'nad_ciljem');
});

test('ocenaCilja: z mejami izhodišča in s števcem besed', () => {
  assert.equal(ocenaCilja(prestejBesede(besede(119)), pritozba.cilj_min, pritozba.cilj_max), 'premalo');
  assert.equal(ocenaCilja(prestejBesede(besede(120, 'žličnik')), pritozba.cilj_min, pritozba.cilj_max), 'v_cilju');
  assert.equal(ocenaCilja(prestejBesede(besede(161)), pritozba.cilj_min, pritozba.cilj_max), 'nad_ciljem');
});

test('OZNAKE_CILJA: vsako stanje ima znak in besedilo (ne le barve)', () => {
  assert.deepEqual(OZNAKE_CILJA.premalo, { znak: '–', besedilo: 'premalo' });
  assert.deepEqual(OZNAKE_CILJA.v_cilju, { znak: '✓', besedilo: 'v cilju' });
  assert.deepEqual(OZNAKE_CILJA.nad_ciljem, { znak: '!', besedilo: 'nad ciljem' });
});

/* ---------- 3. integriteta vsebine ---------- */

test('3 izhodišča (pritožba, prošnja, obvestilo) z vsemi polji', () => {
  assert.equal(IZHODISCA.length, 3);
  assert.deepEqual(
    IZHODISCA.map((i) => i.id),
    ['pritozba', 'prosnja', 'obvestilo'],
  );
  assert.deepEqual(
    IZHODISCA.map((i) => i.naslov),
    ['Uradna pritožba', 'Uradna prošnja', 'Uradno obvestilo'],
  );
  for (const iz of IZHODISCA) {
    assert.equal(iz.cilj_min, 120, iz.id);
    assert.equal(iz.cilj_max, 160, iz.id);
    for (const polje of [iz.id, iz.naslov, iz.vrsta, iz.situacija]) assert.ok(polje.trim().length > 0, iz.id);
    assert.ok(iz.alineje.length >= 3, iz.id);
    for (const a of iz.alineje) assert.ok(a.trim().length > 0, iz.id);
    assert.equal(iz.kljukice.length, 5, iz.id);
    for (const k of iz.kljukice) {
      assert.ok(k.id.startsWith(`${iz.id}-`), k.id);
      assert.ok(k.besedilo.trim().length > 0, k.id);
    }
  }
  assert.equal(obvestilo.alineje.length, 4);
  assert.equal(prosnja.vrsta, 'prošnja');
});

test('4 skupne kljukice, brez praznih nizov', () => {
  assert.equal(SKUPNE_KLJUKICE.length, 4);
  assert.deepEqual(
    SKUPNE_KLJUKICE.map((k) => k.id),
    ['skupna-1', 'skupna-2', 'skupna-3', 'skupna-4'],
  );
  for (const k of SKUPNE_KLJUKICE) assert.ok(k.besedilo.trim().length > 0, k.id);
});

test('ID-ji so edinstveni (izhodišča in vse kljukice skupaj)', () => {
  const ids = [...IZHODISCA.map((i) => i.id), ...SKUPNE_KLJUKICE.map((k) => k.id), ...IZHODISCA.flatMap((i) => i.kljukice.map((k) => k.id))];
  assert.equal(new Set(ids).size, ids.length);
  for (const iz of IZHODISCA) assert.equal(vseKljukice(iz).length, 9, iz.id);
});

/* ---------- 4. branje in shranjevanje stanja ---------- */

test('shrani + preberi: obnova osnutka in kljukic', () => {
  const s = mockShramba();
  const stanje = { besedilo: 'Spoštovani,\n\npišem vam zaradi naročila št. 123.', kljukice: ['pritozba-1', 'skupna-3'] };
  assert.equal(shraniStanje(s, 'pritozba', stanje), true);
  assert.ok(s.m.has(kljucIzhodisca('pritozba')));
  assert.deepEqual(preberiStanje(s, pritozba), stanje);
});

test('stanje je ločeno po izhodiščih', () => {
  const s = mockShramba();
  shraniStanje(s, 'pritozba', { besedilo: 'pritožba', kljukice: ['pritozba-2'] });
  shraniStanje(s, 'prosnja', { besedilo: 'prošnja', kljukice: ['prosnja-4', 'skupna-1'] });
  assert.deepEqual(preberiStanje(s, pritozba), { besedilo: 'pritožba', kljukice: ['pritozba-2'] });
  assert.deepEqual(preberiStanje(s, prosnja), { besedilo: 'prošnja', kljukice: ['prosnja-4', 'skupna-1'] });
  assert.deepEqual(preberiStanje(s, obvestilo), { besedilo: '', kljukice: [] });
});

test('pobrisiStanje (»Nov osnutek«) pobriše le trenutno izhodišče', () => {
  const s = mockShramba();
  shraniStanje(s, 'pritozba', { besedilo: 'a', kljukice: ['pritozba-1'] });
  shraniStanje(s, 'obvestilo', { besedilo: 'b', kljukice: ['obvestilo-1'] });
  pobrisiStanje(s, 'pritozba');
  assert.deepEqual(preberiStanje(s, pritozba), { besedilo: '', kljukice: [] });
  assert.deepEqual(preberiStanje(s, obvestilo), { besedilo: 'b', kljukice: ['obvestilo-1'] });
});

test('varen padec nazaj: manjkajoč, poškodovan ali napačno oblikovan zapis', () => {
  const k = kljucIzhodisca('pritozba');
  const prazno = { besedilo: '', kljukice: [] };
  assert.deepEqual(preberiStanje(mockShramba(), pritozba), prazno);
  for (const surovo of ['{ne-json', '', 'null', '42', '"niz"', '[]', '{"besedilo": 5, "kljukice": "x"}']) {
    assert.deepEqual(preberiStanje(mockShramba({ [k]: surovo }), pritozba), prazno, surovo);
  }
  // delno veljavno: ohrani besedilo, izpusti neznane/neveljavne kljukice in podvojitve
  const delno = JSON.stringify({ besedilo: 'ž', kljukice: ['pritozba-1', 7, 'prosnja-1', 'neznana', 'pritozba-1', 'skupna-4'] });
  assert.deepEqual(preberiStanje(mockShramba({ [k]: delno }), pritozba), { besedilo: 'ž', kljukice: ['pritozba-1', 'skupna-4'] });
});

test('varen padec nazaj: onemogočen localStorage ne vrže napake', () => {
  assert.deepEqual(preberiStanje(pokvarjenaShramba, pritozba), { besedilo: '', kljukice: [] });
  assert.equal(shraniStanje(pokvarjenaShramba, 'pritozba', { besedilo: 'x', kljukice: [] }), false);
  assert.doesNotThrow(() => pobrisiStanje(pokvarjenaShramba, 'pritozba'));
  assert.equal(preberiIzbrano(pokvarjenaShramba).id, 'pritozba');
  assert.doesNotThrow(() => shraniIzbrano(pokvarjenaShramba, 'prosnja'));
});

test('zadnje izbrano izhodišče: obnova in neznana vrednost', () => {
  const s = mockShramba();
  assert.equal(preberiIzbrano(s).id, 'pritozba');
  shraniIzbrano(s, 'obvestilo');
  assert.equal(preberiIzbrano(s).id, 'obvestilo');
  s.setItem(KLJUC_IZBRANO, 'ne-obstaja');
  assert.equal(preberiIzbrano(s).id, 'pritozba');
});

test('preklopiKljukico: dodaj/odstrani, brez podvojitev, vrstni red po izhodišču', () => {
  let st = { besedilo: 'x', kljukice: [] };
  st = preklopiKljukico(pritozba, st, 'skupna-2', true);
  st = preklopiKljukico(pritozba, st, 'pritozba-3', true);
  st = preklopiKljukico(pritozba, st, 'pritozba-3', true);
  assert.deepEqual(st, { besedilo: 'x', kljukice: ['pritozba-3', 'skupna-2'] });
  st = preklopiKljukico(pritozba, st, 'pritozba-3', false);
  assert.deepEqual(st.kljukice, ['skupna-2']);
  // kljukica drugega izhodišča se ne doda
  st = preklopiKljukico(pritozba, st, 'prosnja-1', true);
  assert.deepEqual(st.kljukice, ['skupna-2']);
});
