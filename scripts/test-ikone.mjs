// Unit testi za enoten nabor SVG ikon (src/ikone.ts) in za odsotnost sistemskih emojijev v kodi vmesnika.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ikona, IMENA_IKON } from '../src/ikone.ts';

const SRC = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'src');

test('nabor ikon pokrije vse nekdanje emojije vmesnika', () => {
  for (const ime of ['tarca', 'sestavi', 'slusalke', 'pero', 'zarnica', 'luna', 'sonce', 'zvocnik', 'znova', 'ponastavi', 'kljukica', 'klicaj']) {
    assert.ok(IMENA_IKON.includes(ime), `manjka ikona ${ime}`);
  }
});

test('vsaka ikona je enoten okrasni inline SVG v slogu Lucide', () => {
  for (const ime of IMENA_IKON) {
    const svg = ikona(ime);
    assert.match(svg, /^<svg class="ikona" [^>]*>.+<\/svg>$/s, ime);
    for (const atribut of [
      'viewBox="0 0 24 24"',
      'fill="none"',
      'stroke="currentColor"',
      'stroke-width="1.75"',
      'stroke-linecap="round"',
      'stroke-linejoin="round"',
      'aria-hidden="true"',
      'focusable="false"',
    ]) {
      assert.ok(svg.includes(atribut), `${ime}: manjka ${atribut}`);
    }
    assert.doesNotMatch(svg, /<(script|text|title)\b|on\w+=/i, `${ime}: nedovoljena vsebina`);
    assert.match(svg, /<(path|circle|rect)\b/, `${ime}: ni oblike`);
  }
});

test('dodatni razred se doda za osnovnim', () => {
  assert.match(ikona('kljukica', 'ikona-znak'), /^<svg class="ikona ikona-znak" /);
});

test('koda vmesnika (src/*.ts) ne izrisuje sistemskih emojijev', () => {
  const emoji = /\p{Emoji_Presentation}|️/u;
  for (const datoteka of readdirSync(SRC).filter((f) => f.endsWith('.ts'))) {
    // komentarji smejo omenjati nekdanje emojije, zato jih pred preverjanjem odstranimo
    readFileSync(join(SRC, datoteka), 'utf-8')
      .replace(/\/\*[\s\S]*?\*\//g, (k) => k.replace(/[^\n]/g, ' '))
      .split(/\r?\n/)
      .forEach((vrstica, i) => {
        const koda = vrstica.replace(/(^|\s)\/\/.*$/, '').trim();
        assert.doesNotMatch(koda, emoji, `${datoteka}:${i + 1}: ${koda.slice(0, 80)}`);
      });
  }
});
