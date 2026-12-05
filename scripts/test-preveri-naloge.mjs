// Unit testi za validator baze nalog (scripts/preveri-naloge.mjs) na sintetičnih podatkih:
// vsaka kršitev mora vrniti NAPAKO (→ process.exitCode = 1 v CLI), ne le izpisa.
// Zagon: npm test
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { preveriNaloge } from './preveri-naloge.mjs';

function naloga(id, prepis = {}) {
  return {
    id,
    kategorija: 'skladnja_in_slog',
    podkategorija: 'test',
    raven: 'B2',
    tip_naloge: 'vnos',
    navodilo: 'Dopolnite poved.',
    kontekst: 'Jutri ___ v šolo.',
    moznosti: [],
    pravilni_odgovor: 'odgovor ' + id,
    alternativni_odgovori: [],
    slovnicna_razlaga: 'Kratka razlaga z zgledom.',
    tipicna_napaka: 'Tipična napaka.',
    oznake: ['b2'],
    ...prepis,
  };
}

const sestavljanka = (id, prepis = {}) =>
  naloga(id, {
    tip_naloge: 'stavcni_puzzle',
    kontekst: '',
    moznosti: ['Jutri', 'bomo', 'skupaj', 'šli', 'v', 'kino', 'zvečer'],
    pravilni_odgovor: 'Jutri bomo skupaj šli v kino zvečer.',
    slovnicna_razlaga: 'Pomožni glagol »bomo« stoji na drugem mestu v povedi, za prvim stavčnim členom.',
    tipicna_napaka: 'Pomožni glagol na začetku povedi.',
    oznake: ['skladnja', 'b2', 'stavcni_puzzle'],
    ...prepis,
  });

const buf = (naloge, bom = false) =>
  Buffer.concat([bom ? Buffer.from([0xef, 0xbb, 0xbf]) : Buffer.alloc(0), Buffer.from(JSON.stringify({ naloge }), 'utf8')]);

const sporocila = (r) => r.napake.flatMap((e) => e.n.map((s) => `${e.id}: ${s}`));
function imaNapako(r, vzorec) {
  assert.ok(sporocila(r).some((s) => vzorec.test(s)), `pričakovana napaka ${vzorec}, dobljeno:\n${sporocila(r).join('\n')}`);
}

describe('preveriNaloge', () => {
  test('veljavna baza: 0 napak', () => {
    const r = preveriNaloge(buf([naloga('C1-SKL-001'), naloga('C1-SKL-002'), sestavljanka('C1-SKL-003')]));
    assert.deepEqual(sporocila(r), []);
    assert.equal(r.povzetek.okSestavljank, 1);
  });

  test('BOM je napaka', () => {
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001')], true)), /BOM/);
  });

  test('podvojen ID je napaka', () => {
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001'), naloga('C1-SKL-001', { pravilni_odgovor: 'drugo' })])), /podvojen ID/);
  });

  test('prazna baza (min/kategorijo < 1) je napaka', () => {
    imaNapako(preveriNaloge(buf([])), /min\/kategorijo < 1/);
  });

  test('neveljaven JSON je napaka', () => {
    imaNapako(preveriNaloge(Buffer.from('{"naloge": [', 'utf8')), /neveljaven JSON/);
  });

  test('shema vseh tipov: manjkajoče polje, napačen tip, prazen niz, neveljavna raven, neznano polje', () => {
    const brez = naloga('C1-SKL-001');
    delete brez.tipicna_napaka;
    imaNapako(preveriNaloge(buf([brez])), /manjkajoča polja: tipicna_napaka/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { moznosti: 'a, b' })])), /moznosti ni polje/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { oznake: ['b2', 3] })])), /oznake vsebuje element/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { navodilo: '   ' })])), /navodilo je prazen/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { pravilni_odgovor: '' })])), /pravilni_odgovor je prazen/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { slovnicna_razlaga: '' })])), /slovnicna_razlaga je prazen/);
    imaNapako(preveriNaloge(buf([naloga('', {})])), /id je prazen/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { raven: 'B1' })])), /neveljavna raven/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { tip_naloge: 'kviz' })])), /neznan tip_naloge/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { opomba: 'x' })])), /neznana polja: opomba/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { raven: 2 })])), /raven ni niz/);
  });

  test('izbira: pravilni odgovor mora biti med možnostmi', () => {
    const iz = { tip_naloge: 'izbira', moznosti: ['na', 'v'], pravilni_odgovor: 'pri' };
    imaNapako(preveriNaloge(buf([naloga('C1-VEZ-001', iz)])), /ni med možnostmi/);
  });

  test('poškodovani šumniki: U+FFFD, »?« sredi besede, mojibake', () => {
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { navodilo: 'Sporo�ilo.' })])), /U\+FFFD/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { slovnicna_razlaga: 'To je sporo?ilo za vas.' })])), /sredi besede/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { kontekst: 'MoÄŤ in Ĺˇola.' })])), /mojibake/);
    imaNapako(preveriNaloge(buf([naloga('C1-SKL-001', { alternativni_odgovori: ['ĂÄ\u008d'] })])), /mojibake/);
    // vprašaj na koncu povedi ali pred narekovajem ni napaka
    const ok = preveriNaloge(buf([naloga('C1-SKL-001', { slovnicna_razlaga: 'Ali pridete? Primer: »Kdo?«' })]));
    assert.deepEqual(sporocila(ok), []);
  });

  test('podvojen pravilni odgovor (po isti normaliziraj kot v aplikaciji) je napaka', () => {
    const r = preveriNaloge(buf([naloga('C1-SKL-001', { pravilni_odgovor: 'Grem domov.' }), naloga('C1-SKL-002', { pravilni_odgovor: '  grem   domov' })]));
    imaNapako(r, /se ponovi z C1-SKL-001/);
  });

  test('sestavljanka: pravilni odgovor mora biti sestavljiv iz sestavin', () => {
    imaNapako(preveriNaloge(buf([sestavljanka('C1-SKL-001', { pravilni_odgovor: 'Jutri bomo šli v kino zvečer.' })])), /ni sestavljiv/);
  });

  describe('zvok (public/audio)', () => {
    const baza = () => buf([naloga('C1-SKL-001'), naloga('C1-PRA-001', { kategorija: 'prakticna_besedila' })]);

    test('vse zvočne naloge imajo posnetek, praktična besedila ne: 0 napak, 0 opozoril', () => {
      const r = preveriNaloge(baza(), { zvoki: new Map([['C1-SKL-001', 1000]]) });
      assert.deepEqual(sporocila(r), []);
      assert.deepEqual(r.opozorila, []);
      assert.equal(r.povzetek.zvok.brezZvoka, 1);
    });

    test('sirota (.mp3 brez naloge) je napaka', () => {
      imaNapako(preveriNaloge(baza(), { zvoki: new Map([['C1-SKL-001', 1000], ['C1-SKL-999', 1000]]) }), /C1-SKL-999\.mp3: sirota/);
    });

    test('prazen posnetek (0 B) je napaka', () => {
      imaNapako(preveriNaloge(baza(), { zvoki: new Map([['C1-SKL-001', 0]]) }), /prazen \(0 B\)/);
    });

    test('manjkajoč posnetek: privzeto opozorilo, z --strogo-zvok napaka', () => {
      const r = preveriNaloge(baza(), { zvoki: new Map() });
      assert.deepEqual(sporocila(r), []);
      assert.match(r.opozorila.join('\n'), /manjka \.mp3 za 1 zvočnih nalog: C1-SKL-001/);
      imaNapako(preveriNaloge(baza(), { zvoki: new Map(), strogoZvok: true }), /manjka \.mp3 .*C1-SKL-001/);
    });

    test('posnetek pri praktičnem besedilu je le opozorilo', () => {
      const r = preveriNaloge(baza(), { zvoki: new Map([['C1-SKL-001', 1000], ['C1-PRA-001', 1000]]) });
      assert.deepEqual(sporocila(r), []);
      assert.match(r.opozorila.join('\n'), /C1-PRA-001/);
    });
  });
});
