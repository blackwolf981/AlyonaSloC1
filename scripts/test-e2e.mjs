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
import { jePravilno } from '../src/preverjanje.ts';

const KOREN = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MAPA_POSNETKOV = join(KOREN, 'tmp', 'qa-screenshots');
const CAS_ZAGONA_MS = 30_000;

const VELIKOSTI = [
  { ime: 'namizje', width: 1280, height: 800, posnetki: { seznam: '01-namizje-seznam.png', pisanje: '02-namizje-pisanje.png' } },
  { ime: 'telefon', width: 375, height: 812, posnetki: { seznam: '03-telefon-seznam.png', pisanje: '04-telefon-pisanje.png' } },
  { ime: 'ozki telefon', width: 320, height: 568, posnetki: null },
];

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
