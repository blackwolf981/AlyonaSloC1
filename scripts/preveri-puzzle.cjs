// Preverjanje sestavljank (stavcni_puzzle) in osnovne sheme v naloge.json.
// Zagon iz korena projekta: node scripts/preveri-puzzle.cjs (ali npm run preveri:naloge)
// Skripta ne spreminja podatkov; izpiše OK/FAIL za vsako sestavljanko.
const fs = require('fs');
const pot = 'naloge.json';
const surovo = fs.readFileSync(pot);
const BOM = surovo[0] === 0xef && surovo[1] === 0xbb && surovo[2] === 0xbf;
const vse = JSON.parse(surovo.toString('utf8')).naloge;

// Enaka normalizacija kot v src/preverjanje.ts
function normaliziraj(s) {
  return s
    .normalize('NFC')
    .replace(/[‘’‚′`]/g, "'")
    .replace(/[“”„«»″]/g, '"')
    .replace(/[–—−]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/([,;:])(?=\S)/g, '$1 ')
    .replace(/[\s.!?…]+$/u, '')
    .toLocaleLowerCase('sl');
}

const POLJA = ['id', 'kategorija', 'podkategorija', 'raven', 'tip_naloge', 'navodilo', 'kontekst',
  'moznosti', 'pravilni_odgovor', 'alternativni_odgovori', 'slovnicna_razlaga', 'tipicna_napaka', 'oznake'];

const puzzle = vse.filter((t) => t.tip_naloge === 'stavcni_puzzle');
const napake = [];
let ok = 0;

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

for (const t of puzzle) {
  const n = [];
  const id = t.id || '(brez id)';
  if (!/^C1-[A-Z]{3}-\d{3}$/.test(id)) n.push('ID ni v obliki C1-XXX-000');

  const manjka = POLJA.filter((k) => !(k in t));
  if (manjka.length) n.push('manjkajoča polja: ' + manjka.join(', '));
  if (Object.keys(t).length !== POLJA.length) n.push('polj je ' + Object.keys(t).length + ', pričakovano 13');

  if (t.kontekst !== '') n.push('kontekst ni prazen niz');
  if (t.raven !== 'B2') n.push('raven ni B2: ' + t.raven);
  if (!Array.isArray(t.moznosti)) n.push('moznosti ni polje');
  else if (t.moznosti.length < 7 || t.moznosti.length > 9) n.push('število sestavin ni 7–9: ' + t.moznosti.length);
  if (!Array.isArray(t.alternativni_odgovori)) n.push('alternativni_odgovori ni polje');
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
  if (typeof r !== 'string' || !r.length) n.push('pravilni_odgovor je prazen');
  else {
    if (!enKoncni.test(r)) n.push('pravilni_odgovor se ne konča s končnim ločilom');
    if (/\s{2,}/.test(r)) n.push('pravilni_odgovor ima večkratne presledke');
    if (/\s[,;:]/.test(r)) n.push('pravilni_odgovor ima presledek pred ločilom');
    if (!enakiKotSestavine(r, sest)) {
      n.push('pravilni_odgovor ni sestavljiv iz sestavin (permutacija se ne ujema)');
    }
  }

  (t.alternativni_odgovori || []).forEach((alt, i) => {
    if (typeof alt !== 'string' || !alt.length) { n.push('alternativa ' + i + ' ni neprazen niz'); return; }
    if (!enKoncni.test(alt)) n.push('alternativa ' + i + ' se ne konča s končnim ločilom');
    if (/\s{2,}/.test(alt)) n.push('alternativa ' + i + ' ima večkratne presledke');
    if (/\s[,;:]/.test(alt)) n.push('alternativa ' + i + ' ima presledek pred ločilom');
    if (!enakiKotSestavine(alt, sest)) {
      n.push('alternativa ' + i + ' ni sestavljiva iz sestavin');
    }
    if (normaliziraj(alt) === normaliziraj(r)) n.push('alternativa ' + i + ' je enaka pravilnemu odgovoru');
  });

  if (typeof t.slovnicna_razlaga !== 'string' || t.slovnicna_razlaga.length < 40) n.push('slovnicna_razlaga je prekratka');
  if (typeof t.tipicna_napaka !== 'string' || t.tipicna_napaka.length < 20) n.push('tipicna_napaka je prekratka');

  if (n.length) napake.push({ id, n });
  else ok++;
}

// podvojeni pravilni odgovori med vsemi nalogami
const videli = new Map();
for (const t of vse) {
  const k = normaliziraj(String(t.pravilni_odgovor));
  if (videli.has(k)) napake.push({ id: t.id, n: ['pravilni_odgovor se ponovi z ' + videli.get(k)] });
  else videli.set(k, t.id);
}

const poKat = {};
vse.forEach((t) => { poKat[t.kategorija] = (poKat[t.kategorija] || 0) + 1; });
const ids = vse.map((t) => t.id);
console.log('BOM:', BOM);
console.log('skupaj nalog:', vse.length, '| sestavljank:', puzzle.length);
console.log('podvojeni ID-ji:', ids.filter((x, i) => ids.indexOf(x) !== i).length,
  '| min/kategorijo:', Math.min(...Object.values(poKat)));
console.log('kategorije:', JSON.stringify(poKat));
if (napake.length) {
  console.log('\nNAPAKE:');
  napake.forEach((e) => console.log(' - ' + e.id + ': ' + e.n.join('; ')));
} else {
  console.log('\nVSE PREVERBE OK (' + ok + '/' + puzzle.length + ' sestavljank).');
}
process.exitCode = napake.length ? 1 : 0;
