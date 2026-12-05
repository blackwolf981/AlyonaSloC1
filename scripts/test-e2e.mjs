// Playwright E2E testi (namizje + telefon + ozki telefon) s posnetki zaslona za vizualni QA.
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

const KOREN = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MAPA_POSNETKOV = join(KOREN, 'tmp', 'qa-screenshots');
const CAS_ZAGONA_MS = 30_000;

const VELIKOSTI = [
  { ime: 'namizje', width: 1280, height: 800, posnetki: { seznam: '01-namizje-seznam.png', pisanje: '02-namizje-pisanje.png' } },
  { ime: 'telefon', width: 375, height: 812, posnetki: { seznam: '03-telefon-seznam.png', pisanje: '04-telefon-pisanje.png' } },
  { ime: 'ozki telefon', width: 320, height: 568, posnetki: null },
];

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

async function izberiRaven(page, vrednost) {
  const gumb = page.locator(`#raven-preklop [data-akcija="raven"][data-vrednost="${vrednost}"]`);
  await gumb.click();
  await page.locator(`#raven-preklop [data-akcija="raven"][data-vrednost="${vrednost}"][aria-pressed="true"]`).waitFor();
  return kartice(page).count();
}

/* ---------- scenariji za eno velikost zaslona ---------- */

async function testirajVelikost(browser, baseUrl, v) {
  console.log(`\n▶ ${v.ime} (${v.width}×${v.height})`);
  const context = await browser.newContext({ viewport: { width: v.width, height: v.height } });
  const page = await context.newPage();
  const napake = [];
  page.on('console', (m) => {
    if (m.type() === 'error') napake.push(`console.error: ${m.text()}`);
  });
  page.on('pageerror', (e) => napake.push(`pageerror: ${e.message}`));

  try {
    await korak('nalaganje aplikacije in kartice nalog', async () => {
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await naSeznamu(page);
      await kartice(page).first().waitFor({ state: 'visible' });
      zahtevaj((await kartice(page).count()) > 0, 'ni prikazanih kartic nalog');
      await preveriBrezPrelivanja(page, 'seznam');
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

    await korak('Sestavi poved: ploščica doda besedo, »Počisti« jo počisti, vrnitev deluje', async () => {
      await odpriPogled(page, 'sestavljanke');
      const izbrane = page.locator('#kviz [data-akcija="sestavina-odstrani"]');
      zahtevaj((await izbrane.count()) === 0, 'poved ni prazna ob odprtju');
      await page.locator('#kviz [data-akcija="sestavina"]:not([disabled])').first().click();
      await izbrane.first().waitFor({ state: 'visible' });
      zahtevaj((await izbrane.count()) === 1, `po kliku pričakovana 1 beseda, dobljeno ${await izbrane.count()}`);
      await preveriBrezPrelivanja(page, 'sestavi poved');
      await page.locator('#kviz [data-akcija="pocisti-sestavo"]').click();
      await izbrane.first().waitFor({ state: 'detached' });
      zahtevaj((await izbrane.count()) === 0, 'po »Počisti« poved ni prazna');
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
