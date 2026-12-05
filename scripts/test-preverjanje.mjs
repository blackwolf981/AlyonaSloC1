// Unit testi za preverjanje odgovorov — src/preverjanje.ts (normaliziraj, sprejemljiviOdgovori, jePravilno).
// Zagon: npm test (node --test; Node neposredno uvozi .ts z odstranjevanjem tipov, brez npm odvisnosti).
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { normaliziraj, sprejemljiviOdgovori, jePravilno } from '../src/preverjanje.ts';

/** Minimalna naloga po shemi (src/types.ts); posamezna polja prepišemo v testu. */
function naloga(prepis = {}) {
  return {
    id: 'C1-TST-001',
    kategorija: 'skladnja_in_slog',
    podkategorija: 'test',
    raven: 'B2',
    tip_naloge: 'vnos',
    navodilo: 'Dopolnite.',
    kontekst: 'Jutri ___ v Ljubljano.',
    moznosti: [],
    pravilni_odgovor: 'grem',
    alternativni_odgovori: [],
    slovnicna_razlaga: 'Razlaga.',
    tipicna_napaka: 'Napaka.',
    oznake: [],
    ...prepis,
  };
}

describe('normaliziraj', () => {
  test('NFC: razstavljeni č/š/ž (črka + strešica) je enak sestavljenemu', () => {
    const razstavljeno = 'čas, šola, žaba';
    assert.notEqual(razstavljeno, 'čas, šola, žaba');
    assert.equal(normaliziraj(razstavljeno), normaliziraj('čas, šola, žaba'));
    assert.equal(normaliziraj(razstavljeno), 'čas, šola, žaba');
  });

  test('šumniki se ohranijo in se NE poenostavijo v c/s/z', () => {
    assert.equal(normaliziraj('Čšž ČŠŽ'), 'čšž čšž');
    assert.notEqual(normaliziraj('čaša'), normaliziraj('casa'));
    assert.notEqual(normaliziraj('žaba'), normaliziraj('zaba'));
    assert.notEqual(normaliziraj('šola'), normaliziraj('sola'));
  });

  test('narekovaji: »«, „“, “”, ″ → " ter ‘’‚′` → \'', () => {
    assert.equal(normaliziraj('»Pridi«'), '"pridi"');
    assert.equal(normaliziraj('„Pridi“'), '"pridi"');
    assert.equal(normaliziraj('“Pridi”'), '"pridi"');
    assert.equal(normaliziraj('″Pridi″'), '"pridi"');
    assert.equal(normaliziraj("‘a’ ‚b′ `c`"), "'a' 'b' 'c'");
  });

  test('pomišljaji: – — − → -', () => {
    assert.equal(normaliziraj('od 5 – 7'), 'od 5 - 7');
    assert.equal(normaliziraj('a—b−c'), 'a-b-c');
  });

  test('odvečni presledki: začetek, konec, večkratni, tabulatorji in prelomi', () => {
    assert.equal(normaliziraj('  Grem   v\tšolo \n domov  '), 'grem v šolo domov');
  });

  test('presledki pred ločili se odstranijo, za notranjimi ločili poenotijo', () => {
    assert.equal(normaliziraj('Pridem , čeprav ne vem'), 'pridem, čeprav ne vem');
    assert.equal(normaliziraj('Pridem,čeprav ne vem'), 'pridem, čeprav ne vem');
    assert.equal(normaliziraj('Prinesi:kruh ;mleko'), 'prinesi: kruh; mleko');
  });

  test('končno ločilo ni obvezno (. ! ? … in kombinacije)', () => {
    const osnova = normaliziraj('Pridem jutri');
    for (const s of ['Pridem jutri.', 'Pridem jutri!', 'Pridem jutri?', 'Pridem jutri…', 'Pridem jutri ?!', 'Pridem jutri...']) {
      assert.equal(normaliziraj(s), osnova, s);
    }
  });

  test('notranja ločila ostanejo pomembna (vejica pred »čeprav«)', () => {
    assert.notEqual(normaliziraj('Pridem, čeprav sem utrujen'), normaliziraj('Pridem čeprav sem utrujen'));
  });

  test('velikost črk privzeto ne šteje (tudi pri Č/Š/Ž, slovenska locale)', () => {
    assert.equal(normaliziraj('ŠOLA Je ŽE Odprta'), 'šola je že odprta');
  });

  test('ohraniVelikost = true ohrani velike in male črke, ostala pravila veljajo', () => {
    assert.equal(normaliziraj('  Ljubljana  je lepa .', true), 'Ljubljana je lepa');
    assert.notEqual(normaliziraj('ljubljana', true), normaliziraj('Ljubljana', true));
    assert.equal(normaliziraj('»Živjo«', true), '"Živjo"');
  });

  test('prazen niz in samo presledki/ločila → prazen niz', () => {
    assert.equal(normaliziraj(''), '');
    assert.equal(normaliziraj('   '), '');
    assert.equal(normaliziraj(' . '), '');
  });
});

describe('sprejemljiviOdgovori', () => {
  test('najprej pravilni_odgovor, nato alternativni_odgovori v istem vrstnem redu', () => {
    const n = naloga({ pravilni_odgovor: 'grem', alternativni_odgovori: ['odidem', 'se odpravim'] });
    assert.deepEqual(sprejemljiviOdgovori(n), ['grem', 'odidem', 'se odpravim']);
  });

  test('brez alternativ (prazno polje ali manjkajoče polje) vrne samo pravilni odgovor', () => {
    assert.deepEqual(sprejemljiviOdgovori(naloga({ alternativni_odgovori: [] })), ['grem']);
    const brez = naloga();
    delete brez.alternativni_odgovori;
    assert.deepEqual(sprejemljiviOdgovori(brez), ['grem']);
  });
});

describe('jePravilno', () => {
  const n = naloga({ pravilni_odgovor: 'Jutri grem v šolo.', alternativni_odgovori: ['V šolo grem jutri.'] });

  test('pravilen odgovor (tudi brez končnega ločila, z drugo velikostjo črk in presledki)', () => {
    assert.equal(jePravilno(n, 'Jutri grem v šolo.'), true);
    assert.equal(jePravilno(n, 'jutri grem v šolo'), true);
    assert.equal(jePravilno(n, '  JUTRI   grem v šolo ! '), true);
  });

  test('alternativni odgovor je sprejet', () => {
    assert.equal(jePravilno(n, 'V šolo grem jutri.'), true);
    assert.equal(jePravilno(n, 'v šolo grem jutri'), true);
  });

  test('prazen niz in samo presledki/ločila nista pravilna', () => {
    assert.equal(jePravilno(n, ''), false);
    assert.equal(jePravilno(n, '   '), false);
    assert.equal(jePravilno(n, '.'), false);
  });

  test('prazen odgovor ni pravilen niti pri nalogi s praznim pravilnim odgovorom', () => {
    assert.equal(jePravilno(naloga({ pravilni_odgovor: '' }), ''), false);
  });

  test('napačen odgovor (druga beseda, manjkajoča strešica, manjkajoča vejica)', () => {
    assert.equal(jePravilno(n, 'Jutri grem v službo.'), false);
    assert.equal(jePravilno(n, 'Jutri grem v solo.'), false);
    const v = naloga({ pravilni_odgovor: 'Pridem, čeprav sem utrujen.' });
    assert.equal(jePravilno(v, 'Pridem čeprav sem utrujen.'), false);
    assert.equal(jePravilno(v, 'Pridem , čeprav sem utrujen'), true);
  });

  test('izbira: odgovor je besedilo izbrane možnosti', () => {
    const iz = naloga({ tip_naloge: 'izbira', moznosti: ['na', 'v', 'pri'], pravilni_odgovor: 'na' });
    assert.equal(jePravilno(iz, 'na'), true);
    assert.equal(jePravilno(iz, 'v'), false);
  });

  test('podkategorija velika_zacetnica: velikost črk ŠTEJE', () => {
    const vz = naloga({
      kategorija: 'pravopis',
      podkategorija: 'velika_zacetnica',
      pravilni_odgovor: 'Živim v Ljubljani.',
      alternativni_odgovori: ['V Ljubljani živim.'],
    });
    assert.equal(jePravilno(vz, 'Živim v Ljubljani.'), true);
    assert.equal(jePravilno(vz, 'Živim v Ljubljani'), true); // končno ločilo še vedno ni obvezno
    assert.equal(jePravilno(vz, 'Živim v ljubljani.'), false);
    assert.equal(jePravilno(vz, 'živim v Ljubljani.'), false);
    assert.equal(jePravilno(vz, 'ŽIVIM V LJUBLJANI.'), false);
    assert.equal(jePravilno(vz, 'V Ljubljani živim.'), true);
    assert.equal(jePravilno(vz, 'V ljubljani živim.'), false);
  });

  test('druge podkategorije: velikost črk NE šteje', () => {
    const d = naloga({ podkategorija: 'vejica', pravilni_odgovor: 'Živim v Ljubljani.' });
    assert.equal(jePravilno(d, 'živim v ljubljani'), true);
  });
});
