// Unit test WCAG 2.1 AA kontrastov barvnih tokenov (STIL-F2).
//
// Prebere DEJANSKE pare light-dark(svetlo, temno) iz :root v src/style.css in za OBA načina
// (svetli + topli temni) izračuna relativno svetlost in kontrastno razmerje po WCAG 2.1:
//   besedilo ≥ 4,5 : 1 (1.4.3), meje kontrolnikov, fokus in znaki stanja ≥ 3 : 1 (1.4.11).
// Brez npm odvisnosti: node --test scripts/test-kontrast.mjs

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CSS = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'style.css'), 'utf8');

/* ---------- branje tokenov ---------- */

/** Vsebina prvega bloka `:root { … }` (ta nosi barvne tokene). */
function korenskiBlok(css) {
  const zacetek = css.search(/^:root\s*\{/m);
  assert.ok(zacetek >= 0, 'v src/style.css ni bloka :root { … }');
  const odprt = css.indexOf('{', zacetek);
  let globina = 0;
  for (let i = odprt; i < css.length; i++) {
    if (css[i] === '{') globina++;
    else if (css[i] === '}' && --globina === 0) return { od: zacetek, do: i + 1, telo: css.slice(odprt + 1, i) };
  }
  throw new Error(':root blok ni zaprt');
}

const KOREN = korenskiBlok(CSS);

/** { ime: { svetlo: '#RRGGBB', temno: '#RRGGBB' } } za vse tokene oblike --ime: light-dark(#hex, #hex). */
function preberiTokene(telo) {
  const tokeni = {};
  const re = /--([\w-]+)\s*:\s*light-dark\(\s*(#[0-9a-fA-F]{6})\s*,\s*(#[0-9a-fA-F]{6})\s*\)/g;
  for (const [, ime, svetlo, temno] of telo.matchAll(re)) tokeni[ime] = { svetlo, temno };
  return tokeni;
}

const TOKENI = preberiTokene(KOREN.telo);
const NACINA = ['svetlo', 'temno'];

/* ---------- WCAG 2.1 ---------- */

function kanal(c8) {
  const c = c8 / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Relativna svetlost (WCAG 2.1, sRGB). */
export function svetlost(hex) {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!m) throw new Error(`neveljavna barva ${hex}`);
  const [r, g, b] = m.slice(1).map((x) => kanal(parseInt(x, 16)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Kontrastno razmerje (L1 + 0,05) / (L2 + 0,05), 1 … 21. */
export function kontrast(a, b) {
  const [l1, l2] = [svetlost(a), svetlost(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

function barva(ime, nacin) {
  const t = TOKENI[ime];
  assert.ok(t, `token --${ime} ni definiran kot light-dark(#hex, #hex) v :root`);
  return t[nacin];
}

/** Preveri par v obeh načinih; vrne razmerja za izpis. */
function preveriPar(spredaj, zadaj, prag) {
  for (const nacin of NACINA) {
    const r = kontrast(barva(spredaj, nacin), barva(zadaj, nacin));
    assert.ok(
      r >= prag,
      `--${spredaj} na --${zadaj} (${nacin}: ${barva(spredaj, nacin)} / ${barva(zadaj, nacin)}) = ${r.toFixed(2)} : 1 < ${prag} : 1`,
    );
  }
}

/* ---------- samopreverba formule ---------- */

test('formula WCAG: črno/belo = 21 : 1, enaki barvi = 1 : 1, znan par #767676 na belem ≈ 4,54 : 1', () => {
  assert.equal(Number(kontrast('#000000', '#FFFFFF').toFixed(2)), 21);
  assert.equal(kontrast('#57534E', '#57534E'), 1);
  assert.equal(Number(kontrast('#767676', '#FFFFFF').toFixed(2)), 4.54);
  assert.equal(kontrast('#2B4593', '#FFFFFF'), kontrast('#FFFFFF', '#2B4593'), 'razmerje ni simetrično');
});

test('tokeni: vsi pričakovani barvni pari so prebrani iz src/style.css (light-dark za oba načina)', () => {
  const potrebni = [
    'bg', 'surface', 'surface-2', 'border', 'border-strong', 'text', 'muted',
    'ok', 'ok-hover', 'on-ok', 'ok-tint', 'ok-text',
    'napaka', 'on-napaka', 'napaka-tint', 'napaka-text', 'accent', 'accent-text',
  ];
  for (const ime of potrebni) assert.ok(TOKENI[ime], `manjka token --${ime}`);
  assert.ok(/color-scheme:\s*light dark/.test(KOREN.telo), ':root nima color-scheme: light dark');
});

/* ---------- besedilo ≥ 4,5 : 1 (WCAG 1.4.3) ---------- */

const BESEDILO = [
  ['text', 'bg'],
  ['text', 'surface'],
  ['text', 'surface-2'],
  ['muted', 'bg'],
  ['muted', 'surface'],
  ['muted', 'surface-2'],
  ['on-ok', 'ok'],
  ['on-ok', 'ok-hover'],
  ['ok-text', 'ok-tint'],
  ['ok-text', 'surface'],
  ['ok-text', 'surface-2'],
  ['on-napaka', 'napaka'],
  ['napaka-text', 'napaka-tint'],
  ['napaka-text', 'surface'],
  ['text', 'ok-tint'],       // besedilo izbrane možnosti / žetona v sestavi
  ['text', 'napaka-tint'],   // besedilo napačne možnosti, dopisa, nareka
  ['accent-text', 'bg'],     // nadnaslov glave
  ['accent-text', 'surface'], // oznaka kviza na kartici povzetka
];

for (const [spredaj, zadaj] of BESEDILO) {
  test(`besedilo: --${spredaj} na --${zadaj} ≥ 4,5 : 1 (svetlo + temno)`, () => preveriPar(spredaj, zadaj, 4.5));
}

/* ---------- meje kontrolnikov, fokus, znaki stanja ≥ 3 : 1 (WCAG 1.4.11) ---------- */

const UI = [
  ['border-strong', 'surface'],   // rob vnosnih polj, krogci A–D, kvadratki izbirnika
  ['border-strong', 'bg'],
  ['border-strong', 'surface-2'], // rob ob vdolbinah (dopis, sestava)
  ['ok', 'surface'],              // :focus-visible okvir, izbrana možnost, polna leva črta
  ['ok', 'bg'],
  ['ok', 'ok-tint'],              // rob izbrane možnosti na indigo tintu
  ['napaka', 'surface'],          // črtkana leva črta / rob napačne možnosti
  ['napaka', 'napaka-tint'],
  ['ok-text', 'ok-tint'],         // ✓ v števcu besed in nareku
  ['napaka-text', 'napaka-tint'], // ! v števcu besed in nareku
];

for (const [spredaj, zadaj] of UI) {
  test(`meja / znak: --${spredaj} na --${zadaj} ≥ 3 : 1 (svetlo + temno)`, () => preveriPar(spredaj, zadaj, 3));
}

test('ločljivost robov: tihi --border je viden (≥ 1,15 : 1), a šibkejši od --border-strong; kontrolniki imajo --border-strong ≥ 3 : 1', () => {
  for (const nacin of NACINA) {
    const tihi = kontrast(barva('border', nacin), barva('surface', nacin));
    const mocni = kontrast(barva('border-strong', nacin), barva('surface', nacin));
    assert.ok(tihi >= 1.15, `--border na --surface (${nacin}) = ${tihi.toFixed(2)} : 1 — okrasni rob ni viden`);
    assert.ok(mocni > tihi, `--border-strong (${mocni.toFixed(2)}) ni močnejši od --border (${tihi.toFixed(2)}) v načinu ${nacin}`);
  }
});

/** Odtenek (HSL, 0–360°). */
function odtenek(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  if (d === 0) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

test('stanji pravilno / napačno: modri indigo ↔ oranžna (par, ločljiv pri rdeče-zeleni barvni slepoti)', () => {
  // svetlost se v temnem načinu lahko približa, zato stanje vedno nosijo še ✓ / ! in polna / črtkana črta
  for (const nacin of NACINA) {
    const ok = odtenek(barva('ok', nacin));
    const napaka = odtenek(barva('napaka', nacin));
    assert.ok(ok >= 200 && ok <= 250, `--ok (${nacin}) ni modri indigo: ${ok.toFixed(0)}°`);
    assert.ok(napaka >= 10 && napaka <= 40, `--napaka (${nacin}) ni oranžna: ${napaka.toFixed(0)}°`);
  }
});

/* ---------- brez trdo kodiranih barv zunaj tokenov ---------- */

test('src/style.css: zunaj :root ni trdo kodiranih barv (#hex, rgb(), hsl()) — vse gre prek tokenov', () => {
  const zunaj = (CSS.slice(0, KOREN.od) + CSS.slice(KOREN.do))
    .replace(/\/\*[\s\S]*?\*\//g, '') // komentarji
    .split('\n');
  const najdene = zunaj
    .map((vrstica, i) => ({ vrstica: vrstica.trim(), i }))
    .filter(({ vrstica }) => /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/.test(vrstica));
  assert.deepEqual(najdene.map((n) => n.vrstica), [], 'trdo kodirane barve zunaj :root');
});

test('src/style.css: ni ostankov stare palete (#0072B2, #CC79A7, #E69F00, #f8fafc, #0b1220 …)', () => {
  const STARE = ['#0072B2', '#CC79A7', '#E69F00', '#56B4E9', '#D55E00', '#009E73', '#f8fafc', '#0b1220', '#0f172a', '#1e293b', '#e2e8f0'];
  const css = CSS.toLowerCase();
  const ostanki = STARE.filter((h) => css.includes(h.toLowerCase()));
  assert.deepEqual(ostanki, [], `ostanki stare palete: ${ostanki.join(', ')}`);
});
