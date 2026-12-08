// Playwright E2E testi (namizje + telefon + ozki telefon + 200 % povečava / odprta tipkovnica)
// s posnetki zaslona za vizualni QA.
//
// Uporaba:
//   npm run test:e2e                       → zažene `vite preview` nad dist/ in testira lokalno
//   BASE_URL=https://.../ npm run test:e2e → testira neposredno proti BASE_URL (brez strežnika)
//
// Ob vsaki napaki: izpis FAIL in izhodna koda 1.

import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:net';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { jePravilno } from '../src/preverjanje.ts';

const KOREN = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MAPA_POSNETKOV = join(KOREN, 'tmp', 'qa-screenshots');
const CAS_ZAGONA_MS = 30_000;

const VELIKOSTI = [
  {
    ime: 'namizje',
    width: 1280,
    height: 800,
    stolpciIzbirnika: 2,
    posnetki: {
      seznam: '01-namizje-seznam.png',
      pisanje: '02-namizje-pisanje.png',
      izbirnik: '05-namizje-sestavljanke-izbirnik.png',
      temno: '07-namizje-seznam-temno.png',
    },
  },
  {
    ime: 'telefon',
    width: 375,
    height: 812,
    stolpciIzbirnika: 1,
    prvaKarticaNaPrvemZaslonu: true,
    posnetki: {
      seznam: '03-telefon-seznam.png',
      pisanje: '04-telefon-pisanje.png',
      izbirnik: '06-telefon-sestavljanke-izbirnik.png',
      temno: '08-telefon-seznam-temno.png',
    },
  },
  { ime: 'ozki telefon', width: 320, height: 568, stolpciIzbirnika: 1, posnetki: null },
];

/* Izbirnik področij »Sestavi poved« (H15) */
const KLJUC_IZBOR = 'sestavljanke-izbor.v1';
const KLJUC_NAPREDEK = 'aljona-c1:napredek:v1';
const IZBRANA_PODROCJA = ['dvojina', 'glagolski_vid'];

/** Zanesljivo napačen zapis/odgovor (ni slovenska poved iz baze). */
const NAPACEN_ZAPIS = 'Qwx zagotovo napačen zapis brez pomena';

/** Seme za deterministični Math.random v brskalniku (vrstni red kviza in nareka je ob vsakem zagonu enak). */
const SEME_NAKLJUCNOSTI = 0x5eed2026;

const VZORCNO_BESEDILO =
  'Spoštovani, obračam se na vas zaradi težave z dostavo paketa, ki sem ga naročila prejšnji teden. ' +
  'Prosim vas za hiter odgovor in rešitev. Lep pozdrav.';

/* ---------- izpis ---------- */

let stPass = 0;
let stFail = 0;

async function korak(opis, fn) {
  try {
    await fn();
    stPass++;
    console.log(`  PASS  ${opis}`);
  } catch (e) {
    stFail++;
    console.log(`  FAIL  ${opis}`);
    console.log(`        → ${(e instanceof Error ? e.message : String(e)).split('\n')[0]}`);
    throw e; // naslednji koraki iste velikosti so odvisni od tega
  }
}

function zahtevaj(pogoj, sporocilo) {
  if (!pogoj) throw new Error(sporocilo);
}

/* ---------- strežnik (vite preview) ---------- */

function prostiPort() {
  return new Promise((res, rej) => {
    const s = createServer();
    s.unref();
    s.on('error', rej);
    s.listen(0, '127.0.0.1', () => {
      const { port } = s.address();
      s.close(() => res(port));
    });
  });
}

async function pocakajNaStreznik(url, proces) {
  const konec = Date.now() + CAS_ZAGONA_MS;
  while (Date.now() < konec) {
    if (proces.exitCode !== null) throw new Error(`vite preview se je končal (koda ${proces.exitCode})`);
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {
      /* še ni pripravljen */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`strežnik ${url} se ni odzval v ${CAS_ZAGONA_MS / 1000} s`);
}

async function zazeniPreview() {
  if (!existsSync(join(KOREN, 'dist', 'index.html'))) {
    throw new Error('dist/index.html ne obstaja — najprej poženi `npm run build`');
  }
  const port = await prostiPort();
  const viteBin = join(KOREN, 'node_modules', 'vite', 'bin', 'vite.js');
  const proces = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    { cwd: KOREN, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true },
  );
  let izpis = '';
  proces.stdout.on('data', (d) => (izpis += d));
  proces.stderr.on('data', (d) => (izpis += d));
  const url = `http://127.0.0.1:${port}/`;
  try {
    await pocakajNaStreznik(url, proces);
  } catch (e) {
    ubijDrevo(proces);
    throw new Error(`${e.message}\n${izpis}`);
  }
  return { proces, url };
}

/** Zanesljivo ubije proces in vse njegove podprocese (na Windows s taskkill /T /F). */
function ubijDrevo(proces) {
  if (!proces || proces.exitCode !== null || proces.pid === undefined) return;
  try {
    if (process.platform === 'win32') {
      execFileSync('taskkill', ['/PID', String(proces.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      proces.kill('SIGTERM');
    }
  } catch {
    try {
      proces.kill('SIGKILL');
    } catch {
      /* že končan */
    }
  }
}

/* ---------- pomožne funkcije za stran ---------- */

async function preveriBrezPrelivanja(page, kje) {
  const { sw, cw } = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
  zahtevaj(sw <= cw, `vodoravno prelivanje (${kje}): scrollWidth ${sw} > clientWidth ${cw}`);
}

const kartice = (page) => page.locator('#seznam article.kartica');

async function naSeznamu(page) {
  await page.locator('#seznam').waitFor({ state: 'visible' });
}

async function nazajNaSeznam(page) {
  await page.locator('[data-akcija="kviz-izhod"]', { hasText: 'Nazaj na vse naloge' }).first().click();
  await naSeznamu(page);
}

async function odpriPogled(page, vrednost) {
  await page.locator(`[data-akcija="pogled"][data-vrednost="${vrednost}"]`).click();
  await page.locator('#kviz').waitFor({ state: 'visible' });
}

/** Odpre »Filtri seznama« (na ožjih zaslonih zloženi) in izbere tip naloge; vrne, ali je filtre odprl. */
async function izberiTip(page, vrednost) {
  const preklop = page.locator('.filtri-preklop');
  let odprl = false;
  if ((await preklop.isVisible()) && (await preklop.getAttribute('aria-expanded')) !== 'true') {
    await preklop.click();
    odprl = true;
  }
  await page.locator(`[data-akcija="tip"][data-vrednost="${vrednost}"]`).click();
  await page.locator(`[data-akcija="tip"][data-vrednost="${vrednost}"][aria-pressed="true"]`).waitFor();
  return odprl;
}

/** Naloge iz istega naloge.json, kot ga dobi aplikacija (lokalno ali BASE_URL). */
async function naloziNaloge(baseUrl) {
  const r = await fetch(new URL('naloge.json', baseUrl));
  zahtevaj(r.ok, `naloge.json: HTTP ${r.status}`);
  const { naloge } = await r.json();
  return new Map(naloge.map((n) => [n.id, n]));
}

/** Trenutna naloga v kvizu: { id, naloga, kartica }. */
async function trenutnaVKvizu(page, naloge) {
  const kartica = page.locator('#kviz article.kartica').first();
  await kartica.waitFor({ state: 'visible' });
  const id = await kartica.getAttribute('data-id');
  const naloga = naloge.get(id);
  zahtevaj(naloga, `naloga ${id} iz kviza ni v naloge.json`);
  return { id, naloga, kartica };
}

/** V kartici izbire klikne možnost, ki je (ne)pravilna po isti jePravilno() kot v aplikaciji, in »Preveri«. */
async function oddajIzbiro(kartica, naloga, pravilno) {
  const moznost = naloga.moznosti.find((m) => jePravilno(naloga, m) === pravilno);
  zahtevaj(moznost !== undefined, `naloga ${naloga.id} nima ${pravilno ? 'pravilne' : 'napačne'} možnosti`);
  // točno ujemanje vrednosti možnosti (data-vrednost), ne podniz besedila
  let izbran = null;
  for (const g of await kartica.locator('[data-akcija="izberi"]').all()) {
    if ((await g.getAttribute('data-vrednost')) === moznost) izbran = g;
  }
  zahtevaj(izbran, `gumb za možnost »${moznost}« ni najden`);
  await izbran.click();
  await kartica.locator(`[data-akcija="izberi"][aria-pressed="true"]`).waitFor();
  const preveri = kartica.locator('[data-akcija="preveri"]');
  zahtevaj(await preveri.isEnabled(), 'gumb »Preveri« je po izbiri onemogočen');
  await preveri.click();
  await kartica.locator('.odziv').waitFor({ state: 'visible' });
  return moznost;
}

/** Stanje izbirnika področij, kot ga vidi učenka (in bralnik zaslona). */
async function stanjeIzbirnika(page) {
  await page.locator('#izbirnik').waitFor({ state: 'visible' });
  return page.evaluate(() => {
    const zacni = document.querySelector('#izbirnik-zacni');
    return {
      vsa: document.querySelector('[data-akcija="sest-vsa"]')?.getAttribute('aria-pressed'),
      vsaZnak: document.querySelector('[data-akcija="sest-vsa"] .izbirnik-znak')?.textContent.trim(),
      vsaOpis: document.querySelector('[data-akcija="sest-vsa"] .izbirnik-namig')?.textContent.trim(),
      vrstice: [...document.querySelectorAll('[data-akcija="sest-podrocje"]')].map((e) => ({
        k: e.dataset.vrednost,
        izbrano: e.getAttribute('aria-pressed') === 'true',
        znak: e.querySelector('.izbirnik-znak')?.textContent.trim(),
        st: e.querySelector('.izbirnik-st')?.textContent.replace(/\s+/g, ' ').trim(),
      })),
      zacni: zacni?.textContent.replace(/\s+/g, ' ').trim(),
      onemogocen: !!zacni?.disabled,
      status: document.querySelector('#izbirnik-status')?.textContent.trim(),
    };
  });
}

/** Klik na kontrolnik izbirnika in čakanje na nov izris (gumb »Začni kviz« se vedno na novo izriše). */
async function klikniVIzbirniku(page, selektor) {
  const prej = await page.locator('#izbirnik-zacni').elementHandle();
  await page.locator(selektor).click();
  await page.waitForFunction((el) => !el.isConnected, prej);
}

/** Izbirnik: brez vodoravnega drsenja (stran in vsaka vrstica), vrstice ≥ 44 px, pričakovano število stolpcev. */
async function preveriPostavitevIzbirnika(page, v) {
  await preveriBrezPrelivanja(page, 'izbirnik');
  const m = await page.evaluate(() => {
    const vrstice = [...document.querySelectorAll('.izbirnik-vrstica')];
    return {
      prelivanja: vrstice
        .filter((e) => e.scrollWidth > e.clientWidth)
        .map((e) => `${e.dataset.vrednost ?? 'vsa'} ${e.scrollWidth}>${e.clientWidth}`),
      nizke: vrstice.map((e) => e.getBoundingClientRect().height).filter((h) => h < 44),
      izven: vrstice.filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 0.5).length,
      stolpci: getComputedStyle(document.querySelector('.izbirnik-seznam')).gridTemplateColumns.split(' ').length,
    };
  });
  zahtevaj(m.prelivanja.length === 0, `vrstica izbirnika se preliva: ${m.prelivanja.join(', ')}`);
  zahtevaj(m.nizke.length === 0, `vrstice izbirnika nižje od 44 px: ${m.nizke.join(', ')}`);
  zahtevaj(m.izven === 0, `${m.izven} vrstic sega čez desni rob zaslona`);
  zahtevaj(m.stolpci === v.stolpciIzbirnika, `izbirnik ima ${m.stolpci} stolpcev, pričakovano ${v.stolpciIzbirnika}`);
}

async function izberiRaven(page, vrednost) {
  const gumb = page.locator(`#raven-preklop [data-akcija="raven"][data-vrednost="${vrednost}"]`);
  await gumb.click();
  await page.locator(`#raven-preklop [data-akcija="raven"][data-vrednost="${vrednost}"][aria-pressed="true"]`).waitFor();
  return kartice(page).count();
}

/** Izbirnik ravni (STIL-F1): enovrstični »Vse | B2 | C1«, segmenti ≥ 44 px, brez prelivanja, polna imena. */
async function preveriIzbirnikRavni(page) {
  const m = await page.evaluate(() => {
    const skupina = document.querySelector('#raven-preklop');
    const gumbi = [...document.querySelectorAll('#raven-preklop [data-akcija="raven"]')];
    return {
      oznaka: document.querySelector('#raven-oznaka')?.textContent.replace(/\s+/g, ' ').trim(),
      skupinaPreliv: skupina ? skupina.scrollWidth > skupina.clientWidth : true,
      gumbi: gumbi.map((g) => {
        const r = g.getBoundingClientRect();
        return {
          v: g.dataset.vrednost,
          besedilo: g.querySelector('.raven-ime')?.textContent.trim(),
          aria: g.getAttribute('aria-label'),
          title: g.getAttribute('title'),
          top: Math.round(r.top),
          visina: r.height,
          desno: r.right,
          preliv: g.scrollWidth > g.clientWidth,
        };
      }),
      sirina: document.documentElement.clientWidth,
    };
  });
  const vrstni = m.gumbi.map((g) => g.v).join('|');
  zahtevaj(vrstni === 'vse|B2|C1', `vrstni red izbirnika ravni: ${vrstni}`);
  zahtevaj(new Set(m.gumbi.map((g) => g.top)).size === 1, `izbirnik ravni ni v eni vrstici: ${m.gumbi.map((g) => g.top).join(', ')}`);
  zahtevaj(m.gumbi.every((g) => g.visina >= 44), `segment nižji od 44 px: ${m.gumbi.map((g) => g.visina).join(', ')}`);
  zahtevaj(!m.skupinaPreliv && m.gumbi.every((g) => !g.preliv), 'izbirnik ravni se preliva');
  zahtevaj(m.gumbi.every((g) => g.desno <= m.sirina + 0.5), 'izbirnik ravni sega čez desni rob');
  const [vse, b2, c1] = m.gumbi;
  zahtevaj(/^Vse\b/.test(vse.besedilo) && /^B2\b/.test(b2.besedilo) && /^C1\b/.test(c1.besedilo), `napisi: ${m.gumbi.map((g) => g.besedilo).join(' | ')}`);
  zahtevaj(/^Vse ravni: B2 \+ C1 \(\d+ nalog\)$/.test(vse.aria ?? ''), `aria-label »Vse«: ${vse.aria}`);
  zahtevaj(/^Samo B2 \(\d+ nalog[aie]?\)$/.test(b2.aria ?? ''), `aria-label »B2«: ${b2.aria}`);
  zahtevaj(/^Samo C1 \(\d+ nalog[aie]?\)$/.test(c1.aria ?? ''), `aria-label »C1«: ${c1.aria}`);
  zahtevaj(m.gumbi.every((g) => g.title === g.aria), 'title in aria-label se ne ujemata');
  zahtevaj((m.oznaka ?? '').includes('B2 + C1'), `oznaka izbirnika ne pojasni »Vse = B2 + C1«: ${m.oznaka}`);
}

/** Lokalni pisavi (latin + latin-ext za č š ž) sta naloženi; vse zahteve gredo na isti izvor (brez CDN). */
async function preveriPisave(page) {
  const pisave = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts]
      .filter((f) => f.status === 'loaded')
      .map((f) => ({ druzina: f.family.replace(/["']/g, ''), razpon: f.unicodeRange }));
  });
  for (const druzina of ['Inter', 'Source Serif 4']) {
    const nalozene = pisave.filter((p) => p.druzina === druzina);
    zahtevaj(nalozene.some((p) => /U\+0?100-/i.test(p.razpon)), `${druzina}: podmnožica latin-ext (č š ž) ni naložena`);
    zahtevaj(nalozene.some((p) => /U\+0+-0*FF\b/i.test(p.razpon)), `${druzina}: podmnožica latin ni naložena`);
  }
}

/** Sistemski emojiji v vidnem besedilu vmesnika (dovoljeni so le besedilni znaki ✓ – ! in SVG ikone). */
async function emojijiVBesedilu(page, selektor) {
  return page.evaluate(
    (sel) => [...(document.querySelector(sel)?.textContent ?? '').matchAll(/\p{Emoji_Presentation}|️/gu)].map((x) => x[0]),
    selektor,
  );
}

/** Fokusirani element, kot ga vidi uporabnica tipkovnice: akcija, vrednost, stanje in viden okvir. */
async function stanjeFokusa(page) {
  return page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return null;
    const cs = getComputedStyle(el);
    return {
      akcija: el.getAttribute('data-akcija'),
      vrednost: el.getAttribute('data-vrednost'),
      pressed: el.getAttribute('aria-pressed'),
      focusVisible: el.matches(':focus-visible'),
      okvir: cs.outlineStyle !== 'none' ? parseFloat(cs.outlineWidth) : 0,
    };
  });
}

function zahtevajVidenFokus(f, kje) {
  zahtevaj(f, `${kje}: fokus ni na nobenem kontrolniku`);
  zahtevaj(f.focusVisible, `${kje}: fokusiran element nima :focus-visible`);
  zahtevaj(f.okvir >= 2, `${kje}: okvir fokusa ni viden (outline ${f.okvir}px)`);
}

/** Lepljivi števec v »Pisanju« ne sme prekriti vidnega dela urejevalnika (tudi pri nizkem zaslonu). */
async function prekrivanjeStevca(page) {
  return page.evaluate(() => {
    const vnos = document.querySelector('#pisanje-vnos').getBoundingClientRect();
    const st = document.querySelector('#pisanje-stevec').getBoundingClientRect();
    const vh = document.documentElement.clientHeight;
    const vidnoOd = Math.max(vnos.top, 0);
    const vidnoDo = Math.min(vnos.bottom, vh);
    const prekrito = Math.max(0, Math.min(vidnoDo, st.bottom) - Math.max(vidnoOd, st.top));
    return { prekrito: Math.round(prekrito), vnos: [Math.round(vnos.top), Math.round(vnos.bottom)], stevec: [Math.round(st.top), Math.round(st.bottom)], vh };
  });
}

/* ---------- scenariji za eno velikost zaslona ---------- */

async function testirajVelikost(browser, baseUrl, v) {
  console.log(`\n▶ ${v.ime} (${v.width}×${v.height})`);
  const context = await browser.newContext({ viewport: { width: v.width, height: v.height } });
  // deterministični Math.random (mulberry32) ob vsakem nalaganju strani
  await context.addInitScript((seme) => {
    let a = seme >>> 0;
    Math.random = () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }, SEME_NAKLJUCNOSTI);
  const page = await context.newPage();
  const napake = [];
  page.on('console', (m) => {
    if (m.type() === 'error') napake.push(`console.error: ${m.text()}`);
  });
  page.on('pageerror', (e) => napake.push(`pageerror: ${e.message}`));
  const zahteve = [];
  page.on('request', (r) => zahteve.push(r.url()));

  try {
    await korak('nalaganje aplikacije in kartice nalog', async () => {
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await naSeznamu(page);
      await kartice(page).first().waitFor({ state: 'visible' });
      zahtevaj((await kartice(page).count()) > 0, 'ni prikazanih kartic nalog');
      await preveriBrezPrelivanja(page, 'seznam');
    });

    await korak('glava: izbirnik ravni »Vse | B2 | C1« v eni vrstici (≥ 44 px, polna imena v aria-label)', async () => {
      await preveriIzbirnikRavni(page);
      if (v.prvaKarticaNaPrvemZaslonu) {
        const okvir = await kartice(page).first().boundingBox();
        zahtevaj(okvir && okvir.y < v.height, `prva kartica ni na prvem zaslonu (y = ${okvir?.y}, višina ${v.height})`);
      }
    });

    await korak('pisave in ikone: lokalni Source Serif 4 + Inter (latin + latin-ext), brez CDN in brez emojijev', async () => {
      await preveriPisave(page);
      const tuje = zahteve.filter((u) => !u.startsWith(new URL(baseUrl).origin) && !u.startsWith('data:'));
      zahtevaj(tuje.length === 0, `zahteve na tuje izvore: ${tuje.join(', ')}`);
      const emojiji = await emojijiVBesedilu(page, '#app');
      zahtevaj(emojiji.length === 0, `emojiji v vmesniku: ${emojiji.join(' ')}`);
      const kartica = kartice(page).first();
      zahtevaj((await kartica.locator('.navodilo-oznaka').count()) === 0, 'kartica ima še značko »NAVODILO«');
      const meta = await kartica.locator('.kartica-meta .meta-vrstica').evaluate((el) => ({
        kat: el.querySelector('.meta-kat')?.textContent.trim(),
        tip: el.querySelector('.meta-tip')?.textContent.trim(),
        raven: el.querySelector('.meta-raven')?.textContent.trim(),
        locil: el.querySelectorAll('.meta-locilo').length,
      }));
      zahtevaj(meta.kat && meta.tip && /(B2|C1)$/.test(meta.raven ?? '') && meta.locil === 2, `metavrstica ni »Kategorija · Tip · Raven«: ${JSON.stringify(meta)}`);
      zahtevaj(
        ((await kartica.locator('.meta-id').textContent()) ?? '').trim() === (await kartica.getAttribute('data-id')),
        'ID naloge ni v metavrstici',
      );
    });

    await korak('filtri ravni (Samo B2 / Samo C1 / Vse ravni) spremenijo število nalog', async () => {
      const b2 = await izberiRaven(page, 'B2');
      const c1 = await izberiRaven(page, 'C1');
      const vse = await izberiRaven(page, 'vse');
      zahtevaj(b2 > 0 && c1 > 0, `prazna raven (B2: ${b2}, C1: ${c1})`);
      zahtevaj(vse > b2 && vse > c1, `»Vse ravni« (${vse}) ni večje od B2 (${b2}) in C1 (${c1})`);
      console.log(`        B2: ${b2} · C1: ${c1} · vse: ${vse}`);
      await preveriBrezPrelivanja(page, 'seznam po filtrih');
      if (v.posnetki) await page.screenshot({ path: join(MAPA_POSNETKOV, v.posnetki.seznam) });
    });

    await korak('Splošni kviz: odpre se in »← Nazaj na vse naloge« vrne na seznam', async () => {
      await odpriPogled(page, 'kviz');
      await page.locator('#kviz-glava').waitFor({ state: 'visible' });
      await page.locator('#kviz article.kartica').first().waitFor({ state: 'visible' });
      await preveriBrezPrelivanja(page, 'splošni kviz');
      await nazajNaSeznam(page);
    });

    await korak('Splošni kviz (Izbira): napačen odgovor → popravek, pravilen odgovor → »Pravilno!«', async () => {
      const naloge = await naloziNaloge(baseUrl);
      const odprlFiltre = await izberiTip(page, 'izbira');
      await odpriPogled(page, 'kviz');

      // 1. naloga: napačna možnost
      const prva = await trenutnaVKvizu(page, naloge);
      zahtevaj(prva.naloga.tip_naloge === 'izbira', `kviz s filtrom »Izbira« je ponudil ${prva.naloga.tip_naloge}`);
      const napacna = await oddajIzbiro(prva.kartica, prva.naloga, false);
      const odzivN = prva.kartica.locator('.odziv');
      zahtevaj(await odzivN.evaluate((el) => el.classList.contains('odziv-napaka')), 'napačen odgovor ni označen kot napaka');
      const besediloN = await odzivN.textContent();
      zahtevaj(besediloN.includes('Ni povsem pravilno'), 'manjka povratna informacija »Ni povsem pravilno«');
      zahtevaj(besediloN.includes('Pričakovana rešitev'), 'manjka popravek »Pričakovana rešitev«');
      zahtevaj(
        (await odzivN.locator('.resitev').first().textContent()).trim() === prva.naloga.pravilni_odgovor.trim(),
        'prikazana rešitev ni pravilni_odgovor naloge',
      );
      await prva.kartica.locator('.znacka-napaka').waitFor({ state: 'visible' });
      await prva.kartica.locator('.moznost-napacna').waitFor({ state: 'visible' });
      await prva.kartica.locator('.moznost-pravilna').first().waitFor({ state: 'visible' });
      zahtevaj(
        (await prva.kartica.locator('.moznost-napacna').getAttribute('data-vrednost')) === napacna,
        'napačno označena ni izbrana možnost',
      );
      await preveriBrezPrelivanja(page, 'kviz — napačen odgovor');
      await prva.kartica.locator('[data-akcija="naprej"]').click();

      // 2. naloga: pravilna možnost
      const druga = await trenutnaVKvizu(page, naloge);
      zahtevaj(druga.id !== prva.id, 'po »Naslednja naloga« je prikazana ista naloga');
      await oddajIzbiro(druga.kartica, druga.naloga, true);
      const odzivP = druga.kartica.locator('.odziv');
      zahtevaj(await odzivP.evaluate((el) => el.classList.contains('odziv-ok')), 'pravilen odgovor ni označen kot uspeh');
      zahtevaj((await odzivP.textContent()).includes('Pravilno!'), 'manjka potrditev »Pravilno!«');
      await druga.kartica.locator('.znacka-ok').waitFor({ state: 'visible' });
      zahtevaj((await druga.kartica.locator('.moznost-napacna').count()) === 0, 'pri pravilnem odgovoru je označena napačna možnost');
      await druga.kartica.locator('[data-akcija="naprej"]').waitFor({ state: 'visible' });
      await preveriBrezPrelivanja(page, 'kviz — pravilen odgovor');

      await nazajNaSeznam(page);
      await izberiTip(page, 'vse');
      if (odprlFiltre) await page.locator('.filtri-preklop').click();
    });

    await korak('Sestavi poved: izbirnik področij z »Vsa področja« (polno / prazno / delno stanje)', async () => {
      await odpriPogled(page, 'sestavljanke');
      const naslov = page.locator('#izbirnik-naslov');
      await naslov.waitFor({ state: 'visible' });
      zahtevaj((await naslov.textContent()).includes('izberi slovnična področja'), 'manjka naslov izbirnika');
      zahtevaj((await page.locator('#kviz article.kartica').count()) === 0, 'kviz se je zagnal brez izbirnika');
      await page.locator('#kviz [data-akcija="kviz-izhod"]', { hasText: 'Nazaj na vse naloge' }).waitFor({ state: 'visible' });

      // privzeto (brez zapisa): vsa področja izbrana
      let s = await stanjeIzbirnika(page);
      zahtevaj(s.vrstice.length === 7, `pričakovanih 7 področij, dobljeno ${s.vrstice.length}`);
      zahtevaj(s.vsa === 'true' && s.vsaZnak === '✓' && s.vsaOpis === 'vsa izbrana', `»Vsa področja« ni polno: ${JSON.stringify(s)}`);
      zahtevaj(s.vrstice.every((r) => r.izbrano && r.znak === '✓'), 'niso izbrana vsa področja (z ✓)');
      zahtevaj(s.vrstice.every((r) => /^nerešenih \d+ \/ od \d+$/.test(r.st)), `števec ni »nerešene / vse«: ${s.vrstice[0].st}`);
      zahtevaj(s.zacni.includes('Začni kviz (10)') && !s.onemogocen, `gumb: ${s.zacni} (onemogočen: ${s.onemogocen})`);
      for (const k of IZBRANA_PODROCJA) zahtevaj(s.vrstice.some((r) => r.k === k), `manjka področje ${k}`);
      await preveriPostavitevIzbirnika(page, v);

      // »Vsa področja« → nobeno: gumb onemogočen, jasno sporočilo
      await klikniVIzbirniku(page, '[data-akcija="sest-vsa"]');
      s = await stanjeIzbirnika(page);
      zahtevaj(s.vsa === 'false' && s.vsaZnak === '' && s.vsaOpis === 'nobeno izbrano', `»Vsa področja« ni prazno: ${JSON.stringify(s)}`);
      zahtevaj(s.vrstice.every((r) => !r.izbrano && r.znak === ''), 'po odznačitvi ostaja izbrano področje');
      zahtevaj(s.onemogocen && s.zacni.includes('(0)'), `gumb pri 0 izbranih: ${s.zacni}`);
      zahtevaj(s.status.includes('Izberi vsaj eno področje'), `sporočilo pri 0 izbranih: ${s.status}`);
      zahtevaj(
        await page.evaluate(() => document.activeElement?.getAttribute('data-akcija') === 'sest-vsa'),
        'fokus po kliku ni ostal na »Vsa področja«',
      );

      // izbor dveh področij → delno stanje
      for (const k of IZBRANA_PODROCJA) await klikniVIzbirniku(page, `[data-akcija="sest-podrocje"][data-vrednost="${k}"]`);
      s = await stanjeIzbirnika(page);
      zahtevaj(s.vsa === 'mixed' && s.vsaZnak === '–' && s.vsaOpis === `izbrana 2 / 7`, `»Vsa področja« ni delno: ${JSON.stringify(s)}`);
      zahtevaj(
        JSON.stringify(s.vrstice.filter((r) => r.izbrano).map((r) => r.k).sort()) === JSON.stringify([...IZBRANA_PODROCJA].sort()),
        'izbrana niso pričakovana področja',
      );
      zahtevaj(s.zacni.includes('Začni kviz (10)') && !s.onemogocen, `gumb po izboru: ${s.zacni}`);
      zahtevaj(s.status.includes('enakomerno iz izbranih področij'), `sporočilo po izboru: ${s.status}`);
      const zapis = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), KLJUC_IZBOR));
      zahtevaj(
        Array.isArray(zapis?.podrocja) && JSON.stringify([...zapis.podrocja].sort()) === JSON.stringify([...IZBRANA_PODROCJA].sort()),
        `localStorage ${KLJUC_IZBOR}: ${JSON.stringify(zapis)}`,
      );
      await preveriPostavitevIzbirnika(page, v);

      // »Začni kviz« je viden brez drsenja do dna (lepljiva noga)
      await naslov.evaluate((el) => el.scrollIntoView({ block: 'start' }));
      const okvir = await page.locator('#izbirnik-zacni').boundingBox();
      zahtevaj(okvir && okvir.y >= 0 && okvir.y + okvir.height <= v.height + 1, `»Začni kviz« ni v vidnem delu zaslona (${JSON.stringify(okvir)})`);
      if (v.posnetki) await page.screenshot({ path: join(MAPA_POSNETKOV, v.posnetki.izbirnik) });
    });

    await korak('Sestavi poved: izbor se ohrani po osvežitvi, kviz vzame naloge le iz izbranih področij', async () => {
      const naloge = await naloziNaloge(baseUrl);
      await page.reload({ waitUntil: 'networkidle' });
      await naSeznamu(page);
      await odpriPogled(page, 'sestavljanke');
      const s = await stanjeIzbirnika(page);
      zahtevaj(s.vsa === 'mixed', `po osvežitvi »Vsa področja« ni delno (${s.vsa})`);
      zahtevaj(
        JSON.stringify(s.vrstice.filter((r) => r.izbrano).map((r) => r.k).sort()) === JSON.stringify([...IZBRANA_PODROCJA].sort()),
        `izbor se po osvežitvi ni ohranil: ${s.vrstice.filter((r) => r.izbrano).map((r) => r.k).join(', ')}`,
      );

      await page.locator('#izbirnik-zacni').click();
      const prva = await trenutnaVKvizu(page, naloge);
      zahtevaj(prva.naloga.tip_naloge === 'stavcni_puzzle', `kviz je ponudil ${prva.naloga.tip_naloge}`);
      zahtevaj(IZBRANA_PODROCJA.includes(prva.naloga.kategorija), `naloga ${prva.id} je iz neizbranega področja ${prva.naloga.kategorija}`);
      const glava = await page.locator('#kviz-glava').textContent();
      zahtevaj(glava.includes('/ 10'), `kviz nima 10 nalog: ${glava.replace(/\s+/g, ' ')}`);
      zahtevaj(glava.includes('Dvojina') && glava.includes('Glagolski vid'), `glava ne navaja izbranih področij: ${glava.replace(/\s+/g, ' ')}`);
      await preveriBrezPrelivanja(page, 'kviz sestavljank');
    });

    await korak('Sestavi poved: ploščica doda besedo, »Počisti« jo počisti, vrnitev na področja in na vse naloge', async () => {
      const izbrane = page.locator('#kviz [data-akcija="sestavina-odstrani"]');
      zahtevaj((await izbrane.count()) === 0, 'poved ni prazna ob odprtju');
      await page.locator('#kviz [data-akcija="sestavina"]:not([disabled])').first().click();
      await izbrane.first().waitFor({ state: 'visible' });
      zahtevaj((await izbrane.count()) === 1, `po kliku pričakovana 1 beseda, dobljeno ${await izbrane.count()}`);
      await preveriBrezPrelivanja(page, 'sestavi poved');
      await page.locator('#kviz [data-akcija="pocisti-sestavo"]').click();
      await izbrane.first().waitFor({ state: 'detached' });
      zahtevaj((await izbrane.count()) === 0, 'po »Počisti« poved ni prazna');

      // iz kviza nazaj na izbirnik (izbor ostane), nato na vse naloge
      await page.locator('#kviz .kviz-vrh [data-akcija="sest-izbirnik"]').click();
      const s = await stanjeIzbirnika(page);
      zahtevaj(s.vsa === 'mixed' && s.vrstice.filter((r) => r.izbrano).length === IZBRANA_PODROCJA.length, 'po vrnitvi na področja izbor ni enak');
      zahtevaj((await page.locator('#kviz article.kartica').count()) === 0, 'po vrnitvi na področja je kviz še prikazan');
      await nazajNaSeznam(page);
    });

    await korak('Sestavi poved: izčrpano področje → »Začni kviz (0)« onemogočen + sporočilo; »Vključi že rešene« (ni shranjeno)', async () => {
      const naloge = await naloziNaloge(baseUrl);
      const ids = [...naloge.values()].filter((n) => n.tip_naloge === 'stavcni_puzzle' && n.kategorija === 'dvojina').map((n) => n.id);
      const prej = await page.evaluate((k) => localStorage.getItem(k), KLJUC_NAPREDEK);
      await page.evaluate(
        ({ ids, prej, kN, kI }) => {
          const napredek = prej ? JSON.parse(prej) : {};
          for (const id of ids) napredek[id] = { odgovor: '', pravilno: true };
          localStorage.setItem(kN, JSON.stringify(napredek));
          localStorage.setItem(kI, JSON.stringify({ podrocja: ['dvojina'] }));
        },
        { ids, prej, kN: KLJUC_NAPREDEK, kI: KLJUC_IZBOR },
      );
      try {
        await page.reload({ waitUntil: 'networkidle' });
        await naSeznamu(page);
        await odpriPogled(page, 'sestavljanke');
        let s = await stanjeIzbirnika(page);
        const dvojina = s.vrstice.find((r) => r.k === 'dvojina');
        zahtevaj(dvojina?.izbrano && dvojina.st === `nerešenih 0 / od ${ids.length}`, `števec izčrpanega področja: ${dvojina?.st}`);
        zahtevaj(s.onemogocen && s.zacni.includes('Začni kviz (0)'), `gumb pri N = 0: ${s.zacni} (onemogočen: ${s.onemogocen})`);
        zahtevaj(s.status.includes('V izbranih področjih si rešila vse'), `manjka kontekstno sporočilo: ${s.status}`);
        zahtevaj(!s.status.includes('naredila si vse'), 'zavajajoče sporočilo »naredila si vse«');
        const stikalo = page.locator('[data-sest-resene]');
        zahtevaj(!(await stikalo.isChecked()), '»Vključi že rešene« ni privzeto izklopljeno');
        await preveriPostavitevIzbirnika(page, v);

        const posnetekShrambe = () => page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
        const shrambaPrej = await posnetekShrambe();
        await klikniVIzbirniku(page, '[data-sest-resene]');
        s = await stanjeIzbirnika(page);
        zahtevaj(!s.onemogocen && s.zacni.includes('Začni kviz (10)'), `z »Vključi že rešene«: ${s.zacni}`);
        zahtevaj(await page.locator('[data-sest-resene]').isChecked(), 'stikalo po kliku ni vklopljeno');
        zahtevaj((await posnetekShrambe()) === shrambaPrej, 'stikalo »Vključi že rešene« je spremenilo localStorage');
        await page.locator('#izbirnik-zacni').click();
        const prva = await trenutnaVKvizu(page, naloge);
        zahtevaj(prva.naloga.kategorija === 'dvojina', `kviz z rešenimi je ponudil ${prva.naloga.kategorija}`);
        await nazajNaSeznam(page);

        // po osvežitvi je stikalo spet izklopljeno (ni shranjeno), izbor področij pa ostane
        await page.reload({ waitUntil: 'networkidle' });
        await naSeznamu(page);
        await odpriPogled(page, 'sestavljanke');
        zahtevaj(!(await page.locator('[data-sest-resene]').isChecked()), 'stikalo se je ohranilo po osvežitvi');
        await nazajNaSeznam(page);
      } finally {
        await page.evaluate(
          ({ prej, kN, kI }) => {
            if (prej === null) localStorage.removeItem(kN);
            else localStorage.setItem(kN, prej);
            localStorage.removeItem(kI);
          },
          { prej, kN: KLJUC_NAPREDEK, kI: KLJUC_IZBOR },
        );
        await page.reload({ waitUntil: 'networkidle' });
        await naSeznamu(page);
      }
    });

    await korak('Sestavi poved: poškodovan zapis izbora → privzeto »Vsa področja« brez napake', async () => {
      await page.evaluate((k) => localStorage.setItem(k, '{poškodovan'), KLJUC_IZBOR);
      await page.reload({ waitUntil: 'networkidle' });
      await naSeznamu(page);
      await odpriPogled(page, 'sestavljanke');
      const s = await stanjeIzbirnika(page);
      zahtevaj(s.vsa === 'true' && s.vrstice.every((r) => r.izbrano), `po poškodovanem zapisu ni »Vsa področja«: ${s.vsa}`);
      await page.evaluate((k) => localStorage.removeItem(k), KLJUC_IZBOR);
      await nazajNaSeznam(page);
    });

    await korak('Narek: vmesnik s stikalom 0.8× in poljem za vnos', async () => {
      await odpriPogled(page, 'narek');
      const hitrost = page.locator('#narek-hitrost');
      await hitrost.waitFor({ state: 'visible' });
      zahtevaj((await hitrost.textContent()).includes('0.8×'), 'stikalo ne prikazuje »0.8×«');
      const vnos = page.locator('#narek-vnos');
      await vnos.waitFor({ state: 'visible' });
      await vnos.fill('Preizkusni zapis');
      zahtevaj(await page.locator('[data-akcija="narek-preveri"]').isEnabled(), 'gumb »Preveri« ostaja onemogočen');
      await hitrost.click();
      await page.locator('#narek-hitrost[aria-pressed="true"]').waitFor();
      await preveriBrezPrelivanja(page, 'narek');
      await nazajNaSeznam(page);
    });

    // Narek ne prikaže ID-ja povedi, zato pravilno poved preberemo iz popravka po napačnem zapisu.
    // Math.random je v brskalniku sejan (addInitScript), zato je po osvežitvi + odprtju nareka
    // prva poved spet ista in jo lahko v naslednjem koraku zapišemo pravilno.
    let narekPoved = '';
    async function odpriSvezNarek() {
      await page.reload({ waitUntil: 'networkidle' });
      await naSeznamu(page);
      await odpriPogled(page, 'narek');
      await page.locator('#narek-kartica').waitFor({ state: 'visible' });
    }
    async function oddajNarek(zapis) {
      const vnos = page.locator('#narek-vnos');
      await vnos.fill(zapis);
      const gumb = page.locator('#narek-kartica [data-akcija="narek-preveri"]');
      zahtevaj(await gumb.isEnabled(), 'gumb »Preveri« ostaja onemogočen');
      await gumb.click();
      const odziv = page.locator('#narek-kartica .narek-odziv');
      await odziv.waitFor({ state: 'visible' });
      zahtevaj((await vnos.getAttribute('readonly')) !== null, 'polje za zapis po preverjanju ni zaklenjeno');
      await page.locator('#narek-kartica [data-akcija="narek-naprej"]').waitFor({ state: 'visible' });
      zahtevaj((await page.locator('#narek-kartica [data-akcija="narek-preveri"]').count()) === 0, 'gumb »Preveri« ostaja po preverjanju');
      return odziv;
    }

    await korak('Narek: napačen zapis → »Preveri« prikaže primerjavo po besedah in pravilno poved', async () => {
      await odpriSvezNarek();
      const odziv = await oddajNarek(NAPACEN_ZAPIS);
      zahtevaj(await odziv.evaluate((el) => el.classList.contains('odziv-napaka')), 'napačen zapis ni označen kot napaka');
      zahtevaj((await odziv.textContent()).includes('Ni povsem pravilno'), 'manjka povratna informacija »Ni povsem pravilno«');
      await odziv.locator('.narek-primerjava').waitFor({ state: 'visible' });
      zahtevaj((await odziv.locator('.narek-primerjava s').count()) > 0, 'primerjava ne prečrta napačnih besed');
      await page.locator('#narek-kartica .znacka-napaka').waitFor({ state: 'visible' });
      narekPoved = ((await odziv.locator('.resitev').last().textContent()) ?? '').trim();
      zahtevaj(narekPoved.length > 0, 'manjka »Pravilna poved«');
      await preveriBrezPrelivanja(page, 'narek — napačen zapis');
    });

    await korak('Narek: pravilen zapis → »Preveri« prikaže »Pravilno!« in »Naslednja poved«', async () => {
      await odpriSvezNarek();
      const odziv = await oddajNarek(narekPoved);
      zahtevaj(
        await odziv.evaluate((el) => el.classList.contains('odziv-ok')),
        `pravilen zapis ni sprejet (po osvežitvi ni ista poved? »${narekPoved}«)`,
      );
      zahtevaj((await odziv.textContent()).includes('Pravilno!'), 'manjka potrditev »Pravilno!«');
      zahtevaj(((await odziv.locator('.resitev').textContent()) ?? '').trim() === narekPoved, 'prikazana poved se ne ujema');
      await page.locator('#narek-kartica .znacka-ok').waitFor({ state: 'visible' });
      zahtevaj(
        ((await page.locator('#narek-kartica [data-akcija="narek-naprej"]').textContent()) ?? '').includes('Naslednja poved'),
        'manjka gumb »Naslednja poved«',
      );
      await preveriBrezPrelivanja(page, 'narek — pravilen zapis');
      await nazajNaSeznam(page);
    });

    await korak('Pisanje (samopregled): števec besed, kljukica in ohranitev po osvežitvi', async () => {
      await odpriPogled(page, 'pisanje');
      const vnos = page.locator('#pisanje-vnos');
      const stevec = page.locator('#pisanje-stevec .pisanje-stevec-st');
      await vnos.fill('');
      const pred = await stevec.textContent();
      await vnos.fill(VZORCNO_BESEDILO);
      const st = VZORCNO_BESEDILO.trim().split(/\s+/).length;
      await page.waitForFunction(
        (n) => document.querySelector('#pisanje-stevec .pisanje-stevec-st')?.textContent?.trim().startsWith(`${n} `),
        st,
      );
      zahtevaj((await stevec.textContent()) !== pred, 'števec besed se ni posodobil');

      const kljukica = page.locator('[data-pisanje-kljukica]').first();
      const idKljukice = await kljukica.getAttribute('data-pisanje-kljukica');
      await kljukica.check();
      zahtevaj(await kljukica.isChecked(), 'kljukica ni odkljukana');
      await vnos.blur(); // takojšnje shranjevanje (brez zakasnitve)
      await preveriBrezPrelivanja(page, 'pisanje');

      await page.reload({ waitUntil: 'networkidle' });
      await naSeznamu(page);
      await odpriPogled(page, 'pisanje');
      const vrednost = await page.locator('#pisanje-vnos').inputValue();
      zahtevaj(vrednost === VZORCNO_BESEDILO, 'besedilo se po osvežitvi ni ohranilo');
      zahtevaj(
        await page.locator(`[data-pisanje-kljukica="${idKljukice}"]`).isChecked(),
        'odkljukana točka se po osvežitvi ni ohranila',
      );
      await preveriBrezPrelivanja(page, 'pisanje po osvežitvi');
      // Polje za pisanje na vrh vidnega dela, da se na posnetku vidita obnovljeno besedilo in števec.
      // (Brez fullPage: Chromium tam napačno postavi lepljivi števec `position: sticky` čez polje.)
      if (v.posnetki) {
        await page.locator('#pisanje-vnos').evaluate((el) => el.scrollIntoView({ block: 'start' }));
        await page.screenshot({ path: join(MAPA_POSNETKOV, v.posnetki.pisanje) });
      }
      await nazajNaSeznam(page);
    });

    await korak('temni način: sistemski temni → topel oglje; ročna izbira »svetlo« ga prepiše (en sistem tokenov)', async () => {
      const ozadje = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      await page.emulateMedia({ colorScheme: 'dark' });
      try {
        await page.evaluate((k) => localStorage.removeItem(k), 'aljona-c1:tema');
        await page.reload({ waitUntil: 'networkidle' });
        await naSeznamu(page);
        zahtevaj((await ozadje()) === 'rgb(22, 20, 18)', `temno ozadje po sistemu: ${await ozadje()}`);
        const gumb = page.locator('#gumb-tema');
        zahtevaj((await gumb.getAttribute('aria-label')) === 'Preklopi na svetli način', 'gumb teme ne ponuja svetlega načina');
        await preveriBrezPrelivanja(page, 'temni način');
        if (v.posnetki) await page.screenshot({ path: join(MAPA_POSNETKOV, v.posnetki.temno) });
        await gumb.click();
        await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
        zahtevaj((await ozadje()) === 'rgb(247, 244, 238)', `ročno svetlo ozadje: ${await ozadje()}`);
        zahtevaj(
          (await page.locator('meta[name="theme-color"]').first().getAttribute('content')) === '#F7F4EE',
          'theme-color ne sledi ročni izbiri teme',
        );
      } finally {
        await page.evaluate((k) => localStorage.removeItem(k), 'aljona-c1:tema');
        await page.emulateMedia({ colorScheme: 'light' });
        await page.reload({ waitUntil: 'networkidle' });
        await naSeznamu(page);
      }
    });

    await korak('tipkovnica: Tab po izbirniku ravni in možnostih A–D, viden :focus-visible okvir, Enter / Space izbere', async () => {
      // izbirnik ravni: Tab → »B2«, Enter izbere; Shift+Tab → »Vse«, Space izbere
      await page.locator('#raven-preklop [data-akcija="raven"][data-vrednost="vse"]').focus();
      await page.keyboard.press('Tab');
      let f = await stanjeFokusa(page);
      zahtevaj(f?.akcija === 'raven' && f.vrednost === 'B2', `Tab iz »Vse« ni na »B2«: ${JSON.stringify(f)}`);
      zahtevajVidenFokus(f, 'izbirnik ravni');
      const vse = await kartice(page).count();
      await page.keyboard.press('Enter');
      await page.locator('#raven-preklop [data-vrednost="B2"][aria-pressed="true"]').waitFor();
      zahtevaj((await kartice(page).count()) < vse, 'Enter na »B2« ni filtriral nalog');
      f = await stanjeFokusa(page);
      zahtevaj(f?.vrednost === 'B2', `fokus po Enter ni ostal na »B2«: ${JSON.stringify(f)}`);
      zahtevajVidenFokus(f, 'izbirnik ravni po Enter');
      await page.keyboard.press('Shift+Tab');
      f = await stanjeFokusa(page);
      zahtevaj(f?.vrednost === 'vse', `Shift+Tab ni na »Vse«: ${JSON.stringify(f)}`);
      await page.keyboard.press('Space');
      await page.locator('#raven-preklop [data-vrednost="vse"][aria-pressed="true"]').waitFor();
      zahtevaj((await kartice(page).count()) === vse, 'Space na »Vse« ni vrnil vseh nalog');

      // možnosti A–D: Tab na naslednjo možnost, Space jo izbere, fokus ostane na izbrani
      const odprlFiltre = await izberiTip(page, 'izbira');
      const kartica = kartice(page).first();
      const moznosti = kartica.locator('[data-akcija="izberi"]');
      zahtevaj((await moznosti.count()) >= 2, 'kartica izbire nima vsaj dveh možnosti');
      const druga = await moznosti.nth(1).getAttribute('data-vrednost');
      await moznosti.first().focus();
      await page.keyboard.press('Tab');
      f = await stanjeFokusa(page);
      zahtevaj(f?.akcija === 'izberi' && f.vrednost === druga, `Tab ni na naslednji možnosti: ${JSON.stringify(f)}`);
      zahtevajVidenFokus(f, 'možnost A–D');
      await page.keyboard.press('Space');
      await kartice(page).first().locator(`[data-akcija="izberi"][aria-pressed="true"]`).waitFor();
      f = await stanjeFokusa(page);
      zahtevaj(f?.akcija === 'izberi' && f.vrednost === druga && f.pressed === 'true', `Space ni izbral možnosti ali fokus ni na njej: ${JSON.stringify(f)}`);
      zahtevajVidenFokus(f, 'izbrana možnost');
      zahtevaj(await kartice(page).first().locator('[data-akcija="preveri"]').isEnabled(), '»Preveri« po izbiri s tipkovnico ni omogočen');

      await izberiTip(page, 'vse');
      if (odprlFiltre) await page.locator('.filtri-preklop').click();
      await page.reload({ waitUntil: 'networkidle' });
      await naSeznamu(page);
    });

    await korak('0 napak console.error in 0 neujetih izjem (pageerror)', async () => {
      zahtevaj(napake.length === 0, `${napake.length} napak: ${napake.join(' | ')}`);
    });
  } catch {
    // napaka je že izpisana v korak(); napake konzole izpišemo za lažje razhroščevanje
    if (napake.length) console.log(`        konzola: ${napake.join(' | ')}`);
  } finally {
    await context.close();
  }
}

/* ---------- 200 % povečava in nizek zaslon (odprta mobilna tipkovnica) ---------- */

const NIZKI_ZASLONI = [
  { ime: '200 % povečava namizja (1280×800 → 640×400)', width: 640, height: 400 },
  { ime: 'telefon z odprto tipkovnico', width: 375, height: 360 },
];

async function testirajNizekZaslon(browser, baseUrl, v) {
  console.log(`\n▶ ${v.ime} (${v.width}×${v.height})`);
  const context = await browser.newContext({ viewport: { width: v.width, height: v.height } });
  const page = await context.newPage();
  const napake = [];
  page.on('console', (m) => {
    if (m.type() === 'error') napake.push(`console.error: ${m.text()}`);
  });
  page.on('pageerror', (e) => napake.push(`pageerror: ${e.message}`));
  try {
    await korak('seznam in glava: brez vodoravnega prelivanja, izbirnik ravni v eni vrstici', async () => {
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await naSeznamu(page);
      await kartice(page).first().waitFor({ state: 'visible' });
      await preveriBrezPrelivanja(page, 'seznam');
      await preveriIzbirnikRavni(page);
    });

    await korak('Splošni kviz, Sestavi poved in Narek: brez vodoravnega prelivanja', async () => {
      for (const pogled of ['kviz', 'sestavljanke', 'narek']) {
        await odpriPogled(page, pogled);
        await preveriBrezPrelivanja(page, pogled);
        await nazajNaSeznam(page);
      }
    });

    await korak('Pisanje: brez prelivanja, lepljivi števec ne prekrije urejevalnika (vrh, dno, med pisanjem)', async () => {
      await odpriPogled(page, 'pisanje');
      const vnos = page.locator('#pisanje-vnos');
      await vnos.fill(Array(8).fill(VZORCNO_BESEDILO).join('\n\n'));
      await vnos.focus();
      await vnos.press('Control+End'); // kazalec na konec, kot med pisanjem
      await preveriBrezPrelivanja(page, 'pisanje');
      for (const blok of ['start', 'center', 'end']) {
        await vnos.evaluate((el, b) => el.scrollIntoView({ block: b }), blok);
        const m = await prekrivanjeStevca(page);
        zahtevaj(m.prekrito <= 1, `števec prekrije urejevalnik (${blok}): ${JSON.stringify(m)}`);
      }
      // števec je dosegljiv takoj pod poljem
      await page.locator('#pisanje-stevec').scrollIntoViewIfNeeded();
      const st = await page.locator('#pisanje-stevec').boundingBox();
      zahtevaj(st && st.y >= 0 && st.y + st.height <= v.height + 1, `števec ni viden: ${JSON.stringify(st)}`);
      await page.evaluate(() => localStorage.clear());
      await nazajNaSeznam(page);
    });

    await korak('0 napak console.error in 0 neujetih izjem (pageerror)', async () => {
      zahtevaj(napake.length === 0, `${napake.length} napak: ${napake.join(' | ')}`);
    });
  } catch {
    if (napake.length) console.log(`        konzola: ${napake.join(' | ')}`);
  } finally {
    await context.close();
  }
}

/* ---------- glavni tok ---------- */

async function main() {
  mkdirSync(MAPA_POSNETKOV, { recursive: true });
  let streznik = null;
  let browser = null;
  try {
    let baseUrl = process.env.BASE_URL;
    if (baseUrl) {
      console.log(`E2E proti BASE_URL: ${baseUrl}`);
    } else {
      streznik = await zazeniPreview();
      baseUrl = streznik.url;
      console.log(`E2E proti lokalnemu vite preview: ${baseUrl}`);
    }
    browser = await chromium.launch();
    for (const v of VELIKOSTI) await testirajVelikost(browser, baseUrl, v);
    for (const v of NIZKI_ZASLONI) await testirajNizekZaslon(browser, baseUrl, v);
  } catch (e) {
    stFail++;
    console.log(`  FAIL  priprava okolja\n        → ${e instanceof Error ? e.message : String(e)}`);
  } finally {
    if (browser) await browser.close().catch(() => {});
    if (streznik) ubijDrevo(streznik.proces);
  }

  console.log(`\nE2E: ${stPass} PASS, ${stFail} FAIL`);
  if (stFail > 0) process.exit(1);
  console.log(`Posnetki zaslona: ${MAPA_POSNETKOV}`);
}

await main();
