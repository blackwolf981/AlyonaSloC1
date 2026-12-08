# 🧠 Obsidian Znanje in Arhitektura: Aljonina spletna vadnica slovenščine (C1)

Vstopna točka v projektno dokumentacijo in bazo znanja. Vsi agenti (DeepSeek/Gemini, Claude, Codex) obvezno berejo to datoteko pred začetkom dela.

---

## 📋 Kazalo vsebine
* [[01-ARHITEKTURA]] — Tehnični sklad, struktura projekta in ločevanje kode od vsebine.
* [[02-SLOVENSCINA]] — Jezikovna pravila, norme in smernice za Codex (slovnica, slog, oblike nalog).
* [[03-STRANSKI-PROJEKT]] — naš stranski projekt (Multi-Agent Development Playbook).
* [[04-DOPOLNITEV-UCBENIKI]] — 3-krožni posvet vseh 4 AI sodelavcev za dopolnitev vadnice po `ucbeniki/analiza_u_nega_gradiva_sloven_ina_c1.md`.
* [[05-POSVET-SBZ3A]] — 3-krožni avtonomni posvet (Prometnik) za dopolnitev B2 vadnice po učbeniku in delovnem zvezku *Slovenska beseda v živo 3a*.
* [[06-CIKEL-3-NACRT]] — Načrt za avtonomno izvedbo **Cikla 3** (H11 bralno razumevanje B2 + H12 preostale B2 teme SBŽ 3a + H13/F5 samopregled prostega pisanja B2).
* [[07-POSVET-CIKEL-3]] — 3-krožni avtonomni posvet (Prometnik, 4/4 soglasje) za Cikel 3.
* [[08-CIKEL-4-NACRT]] — Osnutek načrta za **Cikel 4** (📖 Bralni članki B2: daljši avtorski članki o slovenskem turizmu, jedeh, običajih in vsakdanjem življenju s 5–6 vprašanji na članek) — za 3-krožni posvet po zaključku Cikla 3.
* [[09-POSVET-B2-VADNICA-HTML]] — Delfski posvet (Playbook v3.1) nad `ucbeniki/Slovenščina B2 – vadnica.html` za izbor paketa H14 (+46 manjkajočih B2 nalog).
* [[10-POSVET-SESTAVLJANKE-PODTIPI]] — Delfski posvet (Playbook v3.1, 4/4 soglasje) za H15: izbirnik slovničnih področij pri kvizu »🧩 Sestavi poved«.
* [[11-NACRT-NOVE-OBLIKE-B2]] — Fazni načrt za 7 novih B2 oblik (A–E pilot H16, slušno razumevanje H17, večstopenjski pogovori H18) in povezava s Ciklom 4.
* [[12-POSVET-STILSKA-PREOBRAZBA]] — Delfski posvet (Playbook v3.1, 4/4 soglasje) za celostno sodobno uredniško-knjižno stilsko preobrazbo vmesnika (brez sprememb vsebine).

---

## 🔗 Naš stranski projekt (Centralni štab — Playbook v3.1)
* **Ime:** Multi-Agent Development Playbook v3.1 (Varianta B — Centralni štab)
* **Mapa:** `c:\AIProgs\multiagent-handoff` *(ostane na enem mestu; novi projekti se le sklicujejo nanjo, brez kopiranja)*
* **Namen:** prenosljiv sistem s **4 nepodvojenimi vlogami**: **Antigravity (Gemini)** = Glavni vodja & Vizualni QA (`npm run preveri:vse` + pregled posnetkov zaslona), **Claude Code** = Graditelj (`src/`, `scripts/`, unit + Playwright E2E), **Codex** = Specialist (`naloge.json`, vzorci pred kodo), **DeepSeek** = Neodvisni revizor.
* **Podrobnosti:** [[03-STRANSKI-PROJEKT]] · 1-klik navodila za človeka: `ZACNI-TUKAJ.html` v centralni mapi.

---

## 📊 Trenutno stanje projekta
* **Status:** 🟢 **STIL-F1 + STIL-F2 (sodobno uredniško-knjižna prenova) objavljena in preverjena na živo** (8. 12. 2026: **850 nalog** — 826 B2 / 24 C1, **9 kategorij**, min **40**/kategorijo; **790** `.mp3` posnetkov `sl-SI-PetraNeural`; lokalni `Source Serif 4` + `Inter`, enotni `light-dark()` tokeni indigo + žgano oranžna, 26 inline SVG ikon brez emojijev, enovrstični izbirnik `Vse | B2 | C1`; `npm run preveri:vse` zelen: **115/115 unit + 62/62 Playwright E2E** tudi na živo; **⚠️ samo B2 do izpita**, F2/C1 zamrznjena)
* **Obseg nalog:** 850 nalog: 826 B2 in 24 C1; vseh 9 kategorij ima najmanj **40** nalog (`pravopis`: 40, `prakticna_besedila`: 60, ostalih 7 kategorij: 80–189); vse B2 razlage so poenostavljene in vsebujejo praktični zgled.
* **Tematski moduli:** MOD-01 do MOD-09 aktivni z B2/C1 filtri; vse kategorije imajo vsaj **40** nalog.
* **Nov tip naloge `stavcni_puzzle` (v UI »Sestavi poved«, raven B2):** učenka sestavi poved iz premešanih besed in ločil. **340 nalog v bazi**, izbirnik 7 slovničnih področij, končno ločilo, TTS `sl-SI-PetraNeural` (`.mp3` za vseh 790 nalog brez dopisov/bralnih besedil), kviz »Sestavi poved« (samo nerešene ali z »Vključi že rešene«).
* **Spletni vmesnik (Claude Code):** Izbirnik »Izberi raven nalog« (»Samo B2« / »Samo C1« / »Vse ravni (B2 in C1)«) na vrhu glave; v stranski plošči razdelki Napredek / Kviz (»Splošni kviz«, »Sestavi poved (N)«, **»🎧 Narek (10 nalog)«** in **»✍️ Pisanje (samopregled)«**) / Filtri seznama; v kvizu gumb »← Nazaj na vse naloge«; gumb »🔊 Izgovori« šele po pravilni rešitvi (predvaja `audio/<id>.mp3`, sicer `speechSynthesis`).
* **Lock datoteke:** Ni aktivnih lock datotek.

---

## 📝 Dnevnik dela (Work Log)
### [8. 12. 2026, pozna noč] — Antigravity / Gemini + Claude Code + Codex + DeepSeek (STIL-F1 + STIL-F2: sodobno uredniško-knjižna stilska preobrazba)
* **Delfski posvet (`73e0c90`..`c8b5f70`, `[[12-POSVET-STILSKA-PREOBRAZBA]]`):** 3 krogi, 10 korakov, **4/4 soglasje** za sodobno uredniško-knjižno preobrazbo brez sprememb vsebine (`naloge.json`/`.mp3`/`localStorage` 100 % nedotaknjeni): topel slonokoščeni papir + topel ogljeni temni način, barvni par **globoki indigo + žgano oranžna** (ločljiv tudi pri rdeče-zeleni barvni slepoti, vedno z nebarvnimi znaki ✓/!), lokalni `Source Serif 4` + `Inter` (`@fontsource`, `latin` + `latin-ext`), enotne inline SVG ikone brez emojijev, prečiščene kartice brez 5 tekmujočih značk in enovrstični mobilni izbirnik `Vse | B2 | C1`.
* **STIL-F1 (`5878e13`, Claude Code `claude-opus-5-5` HIGH):** lokalne pisave (`@fontsource/source-serif-4`, `@fontsource/inter`, `src/pisave.css`, preload v `vite.config.ts`), enotni `light-dark()` tokeni v `src/style.css`, 26 SVG ikon (`src/ikone.ts`, `scripts/test-ikone.mjs`), prenovljene kartice/glava/stranska letev/mobilni vrh ter temni posnetki zaslona `07`/`08`.
* **STIL-F2 (`4ccc076`, Claude Code `claude-opus-5-5` MEDIUM) + DeepSeek Vratnica 2 (`deepseek-v4-flash`, ODOBRENO):** fino poliranje vseh 5 pogledov (Narek, Pisanje z neprekrivajočim števcem pri nizki višini zaslona, Sestavi poved, Kviz, dopisi), nov avtomatski unit test WCAG AA kontrastov (`scripts/test-kontrast.mjs`, +34 testov) ter razširjeni Playwright E2E testi (tipkovnična navigacija, 200 % povečava `640×400`, mobilna tipkovnica `375×360`).
* **QA, objava in živa preverba:** `npm run preveri:vse` zelen (`850` nalog, `790/790` `.mp3`, **115/115 unit**, `vite build` 896 ms, **62/62 Playwright E2E PASS**); vizualni QA vseh 8 posnetkov zaslona (`01`–`08`, svetli + temni način) potrjen. Objavljeno na `origin/main` (`4ccc076`) in **preverjeno na živo** proti `https://blackwolf981.github.io/AlyonaSloC1/` (`index-C4REb9fC.css`, `index-DGBtFbpo.js`, 4 prednaložene pisave, **62/62 živi Playwright E2E PASS**). Naslednji korak po izbiri: **Cikel 4** (`[[08-CIKEL-4-NACRT]]`) ali **H17 slušni dialogi** (`[[11-NACRT-NOVE-OBLIKE-B2]]`).

### [8. 12. 2026, pozni večer] — Antigravity / Gemini + Claude Code + Codex + DeepSeek (H16: 5 novih B2 oblik A–E + uravnoteženje do 850 nalog in 790 `.mp3`)
* **Načrt in pilot (`d48ac35`, `[[11-NACRT-NOVE-OBLIKE-B2]]`):** pripravljen fazni načrt za 7 novih B2 oblik (H16 A–E, H17 slušni dialogi, H18 večstopenjski pogovori) v povezavi s Ciklom 4; Codex (`gpt-6-astra` HIGH) pripravil 12 pilotnih vzorcev A–E → DeepSeek slepo reševanje **5/5 (100 %)** → Claude presoja prikaza.
* **H16-UI (`25c8dfa`, Claude Code `claude-opus-5-5` MEDIUM):** oznaka »Besedilo« pri večpovednih kontekstih (oblika D) + `.vrzel-polna` inline prelom za dolge vstavljene povedi na 320 px (oblika A).
* **H16-1..3 (`184b4b5`, `300b90e`, `7c9381c`, Codex `gpt-6.1-sol` HIGH + DeepSeek `deepseek-v4-flash` + TTS `ec76f98`):** +107 novih avtorskih B2 nalog (`743 → 850`: 8× A, 12× B, 11× C, 8× D, 12× E ter uravnoteženje `pravopis → 40`, `prakticna_besedila → 60`, `dvojina → 80`, `frazeologija/glagolski_vid/rodilnik → 85`); DeepSeek slepo reševanje še **5/5 (100 %)** (**ODOBRENO**); +83 `.mp3` (`707 → 790`, `sl-SI-PetraNeural`).
* **QA in objava:** `npm run preveri:vse` v celoti zelen (`850` nalog, `790/790` `.mp3`, `340/340` sestavljank, `77/77` unit testov, `vite build` 793 ms, `42/42` Playwright E2E PASS); vizualni QA potrjen. Objavljeno na `origin/main` in preverjeno na živo. Naslednji korak po izbiri: **Cikel 4** (`[[08-CIKEL-4-NACRT]]`) ali **H17 slušni dialogi** (`[[11-NACRT-NOVE-OBLIKE-B2]]`).

### [8. 12. 2026, večer] — Antigravity / Gemini + Claude Code + DeepSeek (Delfski posvet + H15: izbirnik slovničnih področij pri »🧩 Sestavi poved«)
* **Delfski posvet (`0f28883`..`d8b4450`, `[[10-POSVET-SESTAVLJANKE-PODTIPI]]`):** prvi celoten delfski posvet z `gemini-4-neon` (`HIGH`/`MEDIUM`) na naročnini Google AI Pro (`agy.exe`, 0 USD) + DeepSeek veto (`max_tokens: 16000`) → 4/4 soglasje za 7 slovničnih področij iz obstoječe `kategorija`, enakomerno (krožno) vzorčenje, ločen `localStorage` ključ `sestavljanke-izbor.v1` in stikalo »Vključi že rešene« brez shranjevanja.
* **H15 (`a936fd8`, Claude Code `claude-opus-5-5` HIGH + DeepSeek `deepseek-v4-flash`):** nov modul `src/sestavljanke.ts`, inline izbirnik v `src/main.ts` in `src/style.css` (0 sprememb `naloge.json`), +23 novih unit testov (`scripts/test-sestavljanke.mjs`) in razširjeni Playwright E2E testi + posnetka `05`/`06`. DeepSeek Vratnica 2 **ODOBRENO**.
* **QA in objava:** `npm run preveri:vse` zelen (`743` nalog, `707/707` `.mp3`, **77/77** unit testov, `vite build` 752 ms, **42/42** Playwright E2E PASS); vizualni QA (`05-namizje-sestavljanke-izbirnik.png`, `06-telefon-sestavljanke-izbirnik.png`) potrjen. Objavljeno na `origin/main` in preverjeno na živo. Naslednji korak: **Cikel 4** (`[[08-CIKEL-4-NACRT]]`).

### [8. 12. 2026] — Antigravity / Gemini + Codex + DeepSeek (Delfski posvet B2 HTML + paket H14: 697 → 743 nalog, 707 `.mp3`)
* **Delfski posvet (`06e4373`, `bb7968a`, `338a7b5`, `[[09-POSVET-B2-VADNICA-HTML]]`):** slepi Krog 1 vseh 4 agentov nad `ucbeniki/Slovenščina B2 – vadnica.html` + neposredni pregled Vodje → soglasje za en strnjen paket manjkajočih B2 tem pred Ciklom 4 (brez kartic/match in brez C1 deležij). Hkrati je bil Prometnikov `gemini.mjs` v centralnem štabu (`a88bdf6`) preklopljen na `agy.exe` (naročnina Google AI Pro, 24/24 + 21/21 PASS).
* **H14 (`d6606d7`, Codex `gpt-6.1-sol` HIGH + DeepSeek `deepseek-v4-flash` + TTS `8b30a43`):** +46 novih avtorskih B2 nalog (`697 → 743`, prvih 697 nedotaknjenih, 0 posegov v `src/`): `ki/kar` + sklanjanje `kdor/kar` (10), deležnik `-n/-t` (8), preteklik brez osebka (6), velelnik z vikanjem/zanikanjem (6), prebivalci vs. vrstni pridevniki + velika/mala začetnica (8), branje datumov/ur/letnic/odstotkov (4) in uradno strinjanje/nestrinjanje (4). DeepSeek Vratnica 2 **ODOBRENO** (5/5 OK); +46 `.mp3` (`661 → 707`).
* **QA in objava:** `npm run preveri:vse` v celoti zelen (`743` nalog, `707/707` `.mp3`, `340/340` sestavljank, `54/54` unit testov, `vite build` 723 ms, `30/30` Playwright E2E PASS); vizualni pregled posnetkov zaslona (namizje + telefon) potrjen. Objavljeno na `origin/main` in preverjeno na živo. Naslednji korak: **Cikel 4** (`[[08-CIKEL-4-NACRT]]`).

### [5. 12. 2026] — Antigravity / Gemini + Claude Code (Uvedba Playbook v3.1: Playwright E2E + `npm run preveri:vse` + vizualni QA)
* **Playbook v3.1 (`C:\AIProgs\multiagent-handoff` + `AGENTS.md`, `CLAUDE.md`, `.clinerules`):** brskalniški QA ni več odvisen od Chrome `DevToolsActivePort` — Vodja določi E2E scenarije v `.ai-tasks/`, Claude vzdržuje deterministične Playwright E2E teste v `npm run preveri:vse`, Gemini pa požene `npm run preveri:vse` in vizualno pregleda posnetke zaslona iz `tmp/qa-screenshots/`.
* **Claude Code (avtonomno):** dodana `scripts/test-e2e.mjs` (samodejni `vite preview` + `taskkill /T /F` v `finally`, opcijski `BASE_URL` za živo preverbo, 3 velikosti zaslona `1280×800`, `375×812`, `320×568`, 5 uporabniških scenarijev vključno z obnovitvijo `localStorage` pri Pisanju, 0 `console.error`/`pageerror`, `scrollWidth <= clientWidth`, 4 posnetki zaslona v `tmp/qa-screenshots/`) ter `test:e2e` in `preveri:vse` v `package.json`.
* **Vodja QA:** `npm run preveri:vse` zelen v 20 s (`340/340` sestavljank, `18/18` unit testov, `vite build` 676 ms, **`21/21` Playwright E2E PASS**); vsi 4 posnetki zaslona (`01-namizje-seznam.png`, `02-namizje-pisanje.png`, `03-telefon-seznam.png`, `04-telefon-pisanje.png`) vizualno pregledani in potrjeni (brez prekrivanja ali prelivanja). Lokalni commit brez `git push`.
* **Centralni štab (`C:\AIProgs\multiagent-handoff`, Playbook v3.1 + Prometnik):** uveden **delfski posvet** (slepi K1: `gemini-4-neon` HIGH, `deepseek-v4-flash`, `claude-opus-5-5` HIGH, `gpt-6-astra` HIGH, 1 commit → K2 sinteza `gemini-4-neon` MEDIUM + `deepseek-v4-flash` veto → pogojni K3 na `MEDIUM` / `deepseek-v4-flash` / Codex `gpt-6.1-sol` HIGH), testi Prometnika `20/20` + `24/24` PASS, `starter-kit/` v celoti usklajen na v3.1.

### [4. 12. 2026] — Antigravity / Gemini (Zaključek Cikla 3 po Playbook v3.0: H12 + H12-FIX + H13/F5 → 697 nalog, 661 mp3, čaka G2)
* **H12 (`c7c030f`, Codex + DeepSeek + TTS):** +22 novih B2 nalog za preostale teme SBŽ 3a (`675 → 697`: besedotvorje 8, U14 register 4, stopnjevanje 4, ž. sklanjatev na soglasnik 3, deležnik na *-č* 3); stroga validacija (shema, brez BOM, 0 poškodovanih šumnikov, `340/340` sestavljank OK, `npm run build` zelen); DeepSeek neodvisni pregled 5 vzorcev **ODOBRENO**; +22 `.mp3` (`639 → 661`).
* **H12-FIX (`4d04620`, Codex):** popravljenih 5 starih H5 razlag (`C1-VEZ-101/102/104`, `C1-SKL-116/117`: `?` → `»…«` in `zažetku` → `začetku`); validacija + build zelena.
* **H13 / F5 (`55d90b8`, Codex vzorci → Claude Code + DeepSeek):** najprej 3 avtorska B2 izhodišča (pritožba, prošnja, uradno obvestilo) in dvo-nivojski kontrolni seznam (Codex → `.ai-tasks/h13-vzorci-pisanje.json`), nato nov pogled **»✍️ Pisanje (samopregled)«** (`src/pisanje.ts`, `src/main.ts`, `src/style.css`, 100 % lokalno, `localStorage` po izhodišču, lepljiv števec 120–160 besed s 3 dostopnimi stanji, brez regex namigov) + **18/18 unit testov** (`scripts/test-pisanje.mjs`, `npm test`, 0 novih odvisnosti). DeepSeek pregled diffa **ODOBRENO**. Opozorilo: interaktivni brskalniški podagent ni dosegel Chrome DevTools (`DevToolsActivePort` ni vklopljen), odzivna CSS pravila (`min-width: 0`, `overflow-wrap: anywhere`, `position: sticky`) in unit testi preverjeni.
* **Stanje:** **Objavljeno na `origin/main` (`f93c6db`) in preverjeno na živo** (5. 12. 2026: `naloge.json` 697 nalog = 673 B2 / 24 C1, JSON-identičen lokalnemu; paket `assets/index-BFBT5E0Z.js` vsebuje »Pisanje (samopregled)«; zadnji TTS `audio/C1-SKL-149.mp3` vrača HTTP 200 / 33 552 B). Naslednji korak po želji: nadgradnja procesa na **Playbook v3.1** (Playwright E2E + `npm run preveri:vse`) in nato **Cikel 4** (`[[08-CIKEL-4-NACRT]]`).

### [4. 12. 2026] — Antigravity / Gemini (Prehod na Playbook v3.0 — Varianta B + uskladitev pravil in stanja)
* **Centralni štab (`C:\AIProgs\multiagent-handoff`):** posodobljen na **Playbook v3.0 (Varianta B)** — 4 nepodvojene vloge (Antigravity/Gemini = Glavni vodja & Brskalniški QA, Claude Code = `src/` + `scripts/`, Codex = vsebina + vzorci pred kodo, DeepSeek = Neodvisni revizor), enotna pravila za commite/locke, 3 tokovi dela (vzorec pred kodo, TTS na koncu, živa preverba po `git push`), centralni zagon novih projektov brez kopiranja + prenovljena **`ZACNI-TUKAJ.html`** z 1-klik kopiranjem promptov.
* **Uskladitev `AlyonaSloC1`:** posodobljeni `AGENTS.md`, `CLAUDE.md`, `.clinerules`, `brain/00-INDEX.md` in `napredek.md` (osvežen na dejanskih **675 nalog**: 651 B2 / 24 C1, 9 kategorij, H11 že zaključen).
* **Naslednji koraki:** v naslednji (2.) seji dokončamo **Cikel 3** (H12 + H13/F5) že 100 % po Playbook v3.0; v 3. seji začnemo **Cikel 4** (`[[08-CIKEL-4-NACRT]]`).

### [4. 12. 2026] — Gemini (Avtonomna izvedba Cikla 2 SBŽ 3a po Playbook v2.1: H6–H10 + H5-FIX: 596 → 667 nalog, 639 mp3)
* **Avtonomna izvedba celotnega Cikla 2** (`codex.exe` + TTS `sl-SI-PetraNeural`, vse faze v 1. poskusu, 6/6 varovalk OK, brez posegov v `src/`):
  - **H6 — pilot (G1 potrjen in objavljen na `origin/main`):** `74816b7` Codex + `6d095bd` TTS (+15 B2 vezniki in časovni/vid: *kajti/saj/namreč*, *in sicer/to se pravi*, *niti…niti*, *ko↔kadar*, *dokler ne*; `596 → 611`, +15 `.mp3`).
  - **H5-FIX (`42ab4d8`):** Codex popravil 28 poškodovanih šumnikov v H5 (`C1-VEZ-101/102/104`, `C1-SKL-116/117`) + ponovno zgeneriranih 5 `.mp3` posnetkov → **0 poškodovanih šumnikov v celotni bazi**.
  - **H7 (`31eacc8` Codex + `c486e17` TTS):** +26 B2 (`611 → 637`; biografska vezljivost 6, glagoli premikanja 6, tematske kolokacije 8, odvisni govor 6) + 26 `.mp3`.
  - **H8 (`4003883` Codex + `bd4c402` TTS):** +12 B2 (`637 → 649`; števniki od 5 dalje / *en↔eden* / datumi 6, sklanjanje lastnih imen in priimkov 6) + 12 `.mp3`.
  - **H9 (`fa8002e` Codex + `ae8780e` TTS):** +6 B2 (`649 → 655`; trpnik — prepoznava in vodena pretvorba) + 6 `.mp3`.
  - **H10 (`06be5a6` Codex + `cba19b3` TTS):** +12 B2 (`655 → 667`; 12 preverjeno prostih sodobnih frazemov iz SBŽ 3a U13) + 12 `.mp3` → skupaj **639 `.mp3`**.
* **Končno stanje:** `667` nalog (`643` B2 / `24` C1), `340/340` sestavljank OK, `npm run build` zelen, ni aktivnih lock datotek. **Objavljeno na `origin/main`** (`6ad834b`).
* **Naslednji načrtovani cikel:** **Cikel 3** zapisan v `[[06-CIKEL-3-NACRT]]` (H11 bralno razumevanje +8, H12 preostale B2 teme +22 + TTS, H13/F5 samopregled prostega pisanja B2) — pripravljen za avtonomno izvedbo v novi seji.

### [3. 12. 2026] — Gemini (Avtonomni posvet SBŽ 3a + popolna izvedba Cikla 1 H-UI → H5: 504 → 596 nalog, 9 kategorij)
* **3-krožni avtonomni posvet (Prometnik v2.0, 12 korakov, 293,6 s, `0,8447 USD`):** vsi 4 AI (`gemini`, `claude`, `deepseek`, `codex`) so v `brain/05-POSVET-SBZ3A.md` in `brain/04-DOPOLNITEV-UCBENIKI.md` (`ab0e308`) uskladili Akcijski načrt za *Slovenska beseda v živo 3a* (Cikel 1 = +90–92 B2 nalog + 🎧 Narek; Cikel 2 čaka na potrditev izpitnega kataloga B2).
* **Avtonomna izvedba Cikla 1 (vse avtorske B2 priredbe, brez kopiranja):**
  - **H-UI (`e3bf13c`, Claude Code):** način vadbe **»🎧 Narek«** (`src/narek.ts`, `src/main.ts`, `src/style.css`; stikalo `0.8×`, šumniki `č/š/ž` se štejejo, ločila kot opozorilo brez odbitka, prikaz napak besedo za besedo z znakom, ločena statistika).
  - **H1 (`bc65e43` Codex + `a519867` TTS):** +22 B2 (`504 → 526`; nosilec stanja 10, U12 *ni zdravnica ↔ ni zdravnice* 4, *ni treba / ne sme / ne more* 8) + 22 `.mp3`; Andrej potrdil razlage na kontrolni točki.
  - **H2 (`dc9b8c2` Codex + `8d69a31` TTS):** +28 B2 zaimkov (`526 → 554`; navezne oblike, *nihče/nobeden*, *svoj↔njegov*, oziralni, *kdo/marsikdo*, *se↔si*) + 28 `.mp3`.
  - **H3 (`540e440` Codex + `4199532` TTS):** +20 B2 (`554 → 574`; količina in ujemanje 10, predlogi kraja in smeri U3 10) + 20 `.mp3`.
  - **H4 (`a3cba3f` Claude H4-UI + `7470e44` Codex + `73af8d7` Claude H4-FIX + `419abb0` TTS):** nova 9. kategorija **MOD-09 `pravopis`** (+15 B2: vejica 8 vključno pred *ali* v odvisnem vprašanju + velika začetnica 7; `574 → 589`) + popravek občutljivosti na velikost črk pri `velika_zacetnica` v `src/preverjanje.ts` (ujel Codex!) + 15 `.mp3`.
  - **H5 (Codex + TTS):** +7 B2 (`589 → 596`; *razen* + rodilnik 5, U5 `stavcni_puzzle` besedni red v zanikanem stavku 2 → `340/340` sestavljank OK) + 7 `.mp3` → skupaj **568 `.mp3`**.
* **Odprto:** Cikel 2 SBŽ 3a (53–71 nalog: vezniki, kolokacije, odvisni govor, števniki/lastna imena, izbirno trpnik/frazemi) po preverbi izpitnega kataloga B2; F2 (C1) zamrznjena do opravljenega izpita B2.

### [1. 12. 2026] — Gemini (3-krožni posvet vseh 4 AI + popolna B2 izvedba F0 → F4b: 450 → 504 nalog)
* **3-krožni posvet (Gemini, Claude Code, DeepSeek, ChatGPT/Codex):** v `brain/04-DOPOLNITEV-UCBENIKI.md` (`ca4cf65`) usklajen celoten načrt po `ucbeniki/analiza_u_nega_gradiva_sloven_ina_c1.md` (Codex ujel napačne popravke v prvotni analizi; soglasno zaporedno izvajanje `F3a → F1`).
* **Odločitev uporabnika:** do opravljenega izpita B2 delamo izključno **B2** (F2/C1 zamrznjena; filter čip »Iz učbenika« opuščen za čist enoten vmesnik).
* **Izvedeno in objavljeno na GitHub Pages:**
  - **F0 (`1c019aa`):** `scripts/preveri-puzzle.cjs` + pravila oznak in dopisov v `NAVODILA.md` / `brain/02-SLOVENSCINA.md` + preskok dopisov v TTS skripti.
  - **F3a + F3a-B (`abd5d86`, `0d43d3c`, Claude Code):** `.kontekst-dopis` (zložljiva glava pred *Zadevo* na telefonu, povzetek iz *Zadeve*, izključitev gumba Izgovori pri dopisih, `KATEGORIJE['prakticna_besedila']`, `npm run preveri:naloge`).
  - **F1 (`76cdb97` Codex + `00b689b` Gemini TTS):** +26 B2 nalog po delovnem zvezku (`450 → 476`) + 26 novih `.mp3` posnetkov (`sl-SI-PetraNeural`, `-10 %`, 0 €).
  - **F3b + F3c (`35ae0d0`, `08e8b67`, Codex):** nova 8. kategorija `prakticna_besedila` (MOD-08) z 21 B2 nalogami (`pritozba` 5, `prosnja` 5, `obvestilo` 5, `vabilo` 2, `odjava` 2, `izjava` 2; `476 → 497`).
  - **F4a + F4b (`7811a75` Claude Code + `f406efa` NAVODILA + `11ef0f5` Codex):** nov interaktivni tip `razvrsti_dele` (»Uredi dopis« z `Oznaka::besedilo`, navpične kartice, oznake + ✓/! šele po preverjanju) + 7 B2 nalog (`C1-PRA-022..028`; `497 → 504`).
* **Odprto:** F5 (samopregled prostega pisanja B2) šele po Aljoninem preizkusu in »da«; F2 (C1) šele po opravljenem izpitu B2.

### [30. 11. 2026] — Gemini (TTS za vseh 450 nalog + preureditev UI s Claude Code)
* **Narejeno:**
  - Preverjen setup z enakopravnim orkestratorjem DeepSeek, posodobljena opomba `stavcni_puzzle` v `NAVODILA.md` (`f94e3b4`), izbrisani `.gitignore.bak` in `AGENTS.md.bak`.
  - **Claude Code (`c41e8c4`, `e389cc2`, `998b4e1`, `acf7d2d`):** gumb `🔊 Izgovori` pri vseh 5 tipih šele po pravilni rešitvi (pri `popravek_napake` in `parafraza` bere `pravilni_odgovor`), podpora za `public/audio/<id>.mp3` s padcem nazaj na `speechSynthesis`, izbirnik »Izberi raven nalog« na začetku glave, dva gumba za kviz v stranski plošči in gumb »← Nazaj na vse naloge« v kvizu. Vsi sanity checki uspešni.
  - **TTS (`8b8a2e2`, `2fe79a9`, `3e4dbf2`, `f6bec55`, `fe6ac51`):** po testu Gemini TTS (`Aoede`) zgeneriranih vseh **450** `.mp3` posnetkov v `public/audio/` s pristnim slovenskim nevronskim glasom `sl-SI-PetraNeural` (`-10 %`, `edge-tts`, 0 €).
  - **Codex:** pojasnil izvor nalog (brez sprememb datotek); opomba glede dokumentiranja normativnih virov.
* **Objava:** vse spremembe zgrajene (`npm run build`) in objavljene na GitHub Pages (`origin/main`).
* **Odprto za naslednjič:** po želji skrajšati napis »Vse ravni (B2 in C1)« na ozkih zaslonih (320–375 px) in »Splošni kviz (10 nalog)« v ozki stranski plošči ter prilagoditi besedilo »v pogledu ›Vse naloge‹« ob praznem kvizu.
### [29. 11. 2026] — DeepSeek (Zabeležen stranski projekt)
* **Narejeno:** V `brain/` zapisan naš stranski projekt — **Multi-Agent Development Playbook** (mapa `c:\AIProgs\multiagent-handoff`) — nova nota `brain/03-STRANSKI-PROJEKT.md` + povezava in sekcija v `brain/00-INDEX.md`. Gre za prenosljiv sistem za vodenje razvoja s 4 AI sodelavci (Cline/orkestrator, Claude Code, Codex, Google Antigravity) + Obsidian brain. Za človeka (uporabnika) so pripravljena preprosta navodila `ZACNI-TUKAJ.md` v isti mapi.
* **Spremenjene datoteke:** `brain/03-STRANSKI-PROJEKT.md` (novo), `brain/00-INDEX.md`; zunaj tega repa `c:\AIProgs\multiagent-handoff\ZACNI-TUKAJ.md` (novo). `src/` in `naloge.json` nedotaknjena.

### [28. 11. 2026] — DeepSeek (Predaja: končno ločilo + TTS → Claude Code; 8 sestavljank → Codex)
* **Stanje ob začetku:** delovno drevo čisto, ni lock datotek, `origin/main` = `361986a`, `HEAD` = `efa9b55` (1 dokumentacijski commit pred objavo). Baza 142 nalog (30 sestavljank), objavljeno.
* **Predano v delo (vzporedno, ločeni datoteki):** Claude Code (`.ai-tasks/1-claude.md`) — prikaz končnega ločila pri »Sestavi poved« + gumb TTS (`speechSynthesis`, `sl-SI`); Codex (`.ai-tasks/2-codex.md`) — 8 novih sestavljank `stavcni_puzzle` (B2) z mešanimi vrstami povedi (vprašanja z `Ali`, vprašalnice, velelniki, želelni) → baza 150 nalog / 38 sestavljank.
* **Razporeditev novih sestavljank:** VEZ-022, ROD-022, FRA-021, VID-021, DVO-021, SKL-021, SLO-021, SLO-022 (kategorije po vnosu 21–22).
* **Izid:** obe predaji opravljeni in objavljeni (vnos spodaj).

### [28. 11. 2026] — DeepSeek (Sanity check + objava 150 nalog)
* **Claude (`0a264ac`) preverjen:** spremenjena samo `src/main.ts` + `src/style.css`; končno ločilo iz `pravilni_odgovor` (`.` `?` `!`) + gumb »🔊 Izgovori« (TTS `sl-SI`, brez API-ja se ne izriše); `npm run build` zelen; TTS gumb izrisan 150× (glava Chrome). `naloge.json` nedotaknjen.
* **Codex (`f972a7f`) preverjen:** spremenjen samo `naloge.json` (+233 vrstic); 150 nalog / 0 podvojenih / 0 manjkajočih / min 21; `tmp/preveri-puzzle.cjs` → **38/38 OK**. Brez lock datotek, delovno drevo čisto.
* **Objava:** po izrecni potrditvi uporabnika `git push origin main` (`361986a..f972a7f`, 4 commiti). **Živo preverjeno:** `naloge.json` = **150 nalog / 38 sestavljank / 0 podvojenih / min 21** (VEZ 22, ROD 22, FRA 21, VID 21, DVO 21, SKL 21, SLO 22).

### [28. 11. 2026, zvečer] — DeepSeek (Kviz »Sestavi poved« + 300 sestavljank → objava 450)
* **Claude (`54b1796`) preverjen:** samo `src/main.ts` (+69/−11); tretji pogled »🧩 Sestavi poved (N)«, bazen nerešenih se manjša, prazen → »To je to, naredila si vse.«; navadni kviz nespremenjen; build zelen.
* **Codex (`a1d0c95`) preverjen:** samo `naloge.json` (+9140, 0 izbrisov); 450 nalog / 338 sestavljank / 0 podvojenih / 0 manjkajočih / min 64; `tmp/preveri-puzzle.cjs` → **338/338 OK**; prvih 150 JSON-identičnih; build zelen.
* **Integracija:** gumb »Sestavi poved (338)«, 450 kartic (glava Chrome).
* **Objava:** po izrecni potrditvi uporabnika `git push origin main`.

### [27. 11. 2026, večer] — DeepSeek (Objava 142 nalog + načrt za naslednjo sejo)
* **Objava:** po izrecni potrditvi uporabnika `git push origin main` → `4fc049c..3a320a0` (4 commiti: `0cf886d`, `cd4d494`, `9c4f23c`, `3a320a0`). GitHub Actions objavil posodobljeni `naloge.json`.
* **Živo preverjanje (`https://blackwolf981.github.io/AlyonaSloC1/`):** `naloge.json` = **142 nalog**, **30 sestavljank**, 0 podvojenih ID-jev, min **20**/kategorijo, UTF-8 brez BOM; vsi novi ID-ji prisotni (`C1-VEZ-021`, `C1-ROD-021`, `C1-FRA-020`, `C1-VID-020`, `C1-DVO-020`, `C1-SKL-020`, `C1-SLO-020`); paket `index-C-COV7AK.js` (nespremenjen — spremenjeni so samo podatki).
* **Zapisano:** v tem dnevniku je spodaj dodan razdelek »Za naslednjo sejo« z vsemi odprtimi točkami, lastniki in kriteriji dokončanja; `napredek.md` usklajen (Faza 4, tabela modulov, changelog).
### [27. 11. 2026] — DeepSeek (Sanity check 25 novih sestavljank — `9c4f23c`)
* **Codexovo delo preverjeno:** commit `9c4f23c` spremenil samo `naloge.json` (+712 vrstic, **brez izbrisov**); prvih **117 nalog JSON-identičnih** prejšnji različici (`git show HEAD~1:naloge.json`); novih 25 sestavljank v celoti po razporeditvi iz predaje (VEZ +2, ROD +3, FRA/VID/DVO/SKL/SLO po +4).
* **Shema:** 142 nalog, 0 podvojenih ID-jev, 0 manjkajočih polj, min **20**/kategorijo (VEZ 21, ROD 21, ostale 20), UTF-8 brez BOM; brez lock datotek; `npm run build` uspešen (135 ms).
* **Sestavljanke:** `tmp/preveri-puzzle.cjs` → **VSE PREVERBE OK (30/30)** — 7–9 različnih sestavin, natanko ena velika začetnica, `pravilni_odgovor` in alternative sestavljivi iz sestavin, brez podvojenih pravih odgovorov. Vseh 25 rešitev tudi vsebinsko pregledanih (npr. `Zaradi okvare nismo mogli dokončati prenosa podatkov.`, `Nobenega obvestila o spremembi urnika še nisem prejela.`, `Zaradi neuspeha še nisem vrgel puške v koruzo.`, `Novima sodelavcema smo omogočili udeležbo na strokovnem izobraževanju.`, `Sporočite nam, ali vam predlagani termin ustreza.`).
* **Raznolikost (odgovor na vprašanje uporabnika):** novih 25 prinaša zanikanje (ROD-019–021, FRA-017), dvojino (DVO-017–020), množino (DVO-019, FRA-020, SLO-018), ženski spol (VID-018, ROD-020, SKL-017/019, SLO-017), 2. osebo (SKL-020) in velelnik z odvisnim vprašanjem (SLO-019); **neposredne vprašalne povedi ni nobene** (0/30), v celem korpusu pa se z `?` končata le 2 odgovora.
* **Naslednji korak:** objava paketa s 142 nalogami šele po izrecni potrditvi uporabnika (`main` pred `origin/main` za 3 commite + ta dokumentacija); predlog za naslednji paket: 6–8 sestavljank z mešanimi vrstami povedi (vprašanja z `Ali`, vprašalnice, velelniki) in neobvezno prikaz končnega ločila v vrstici »Vaša poved«.
### [27. 11. 2026] — DeepSeek (Predaja 25 novih sestavljank `stavcni_puzzle` Codexu)
* **Narejeno:** V `.ai-tasks/2-codex.md` pripravljena naloga za Codexa: **25 novih sestavljank istega tipa** (raven B2), baza po vnosu **142 nalog**. Razporeditev je določena tako, da so kategorije uravnotežene: VEZ +2 (`C1-VEZ-020`, `021`), ROD +3 (`C1-ROD-019`…`021`), FRA, VID, DVO, SKL in SLO po +4 (`C1-XXX-017`…`020`) → vse kategorije 20–21 nalog.
* **Pravila v predaji:** 13 polj, `kontekst` = `""`, `raven` = `"B2"`, 7–9 sestavin brez presledkov, ločila kot samostojne sestavine, končno ločilo samo v odgovoru, sestavine med seboj različne, **natanko ena** z veliko začetnico, enolična rešljivost, alternative le, če so resnično sprejemljive; razlage kratke in v vsakdanji slovenščini.
* **Orodje:** Pripravljena je bila skripta `tmp/preveri-puzzle.cjs` (mapa `tmp/` je v `.gitignore`) — preveri shemo sestavljank, dolžino in obliko sestavin, unikatnost, eno veliko začetnico, sestavljivost odgovorov in alternativ iz sestavin ter podvajanje pravih odgovorov; na obstoječih 5 sestavljankah izpiše `VSE PREVERBE OK (5/5)`.
* **Dokumentacija:** V `brain/02-SLOVENSCINA.md` je tip `stavcni_puzzle` prestavljen iz »v pripravi« v aktivnega (B2, po vnosu 30 nalog) in dopolnjen s pravili o različnih sestavinah, eni veliki začetnici in enolični rešljivosti.
* **Naslednji korak:** Codex vnese 25 sestavljank (lokalni commit, brez `git push`); nato sanity check orkestratorja in po izrecni potrditvi uporabnika objava.
### [27. 11. 2026] — DeepSeek (Objava na GitHub Pages — 117 nalog + dostopnostni popravek)
* **Narejeno:** Po izrecni potrditvi uporabnika izveden `git push origin main` (7 commitov: `063a834`, `aeeb8de`, `b5f2087`, `dc7494d`, `49a4301`, `19d5e4c`, `4fc049c`); `origin/main` = `4fc049c`.
* **Objava preverjena na živo:** GitHub Actions je objavil nov paket `index-C-COV7AK.js` + `index-B-68-mKZ.css` (prejšnji `index-DhED8cZy.js`); v paketu je novi niz `Trenutna poved je prazna.`
* **Preizkus objavljene strani (glava Chrome nad `https://blackwolf981.github.io/AlyonaSloC1/`):** **117 kartic**, **5** kartic »Sestavi poved«, **5×** `p.sr-only[role="status"]`, **0** `role` na `.sestavljeno`; na strežniku `naloge.json` ima **117 nalog** (93 B2 / 24 C1), vseh 5 novih ID-jev (`C1-SKL-016`, `C1-DVO-016`, `C1-VID-016`, `C1-FRA-016`, `C1-SLO-016`) po enkrat.
* **Spremenjene datoteke:** `brain/00-INDEX.md`, `napredek.md` (lokalni commit dokumentacije; objava tega commita še ni izvedena).
* **Naslednji korak:** Aljonin preizkus na telefonu; neobvezno trajno živo območje, če bralnik zaslona ne prebere sestavljene povedi.
### [27. 11. 2026] — DeepSeek (Sanity check mikro popravka dostopnosti — `19d5e4c`)
* **Narejeno:** Preverjeno Claudeovo delo: spremenjena samo `src/main.ts` (+4 / −2, natanko predpisani dve vrstici); `.sestavljeno` nima več `role="status"`/`aria-live` (vsebuje gumbe), `p.sr-only` je edino in **vedno** izrisano živo območje (`Trenutna poved je prazna.` pri praznem izboru). `naloge.json` in `src/style.css` nespremenjena, delovno drevo čisto.
* **Shema + build:** 117 nalog, 0 podvojenih ID-jev, 0 manjkajočih polj, min 16/kategorijo; brez lock datotek; `npm run build` uspešen (131 ms); nov niz `Trenutna poved je prazna.` je v novo zgrajenem paketu.
* **Neodvisni preizkus v brskalniku:** `vite preview` + glava Chrome nad zgrajeno aplikacijo — **5×** `class="sestavljeno"` **brez** `role`, **5×** `<p class="sr-only" role="status" aria-live="polite">Trenutna poved je prazna.</p>`, **0** preostalih `aria-live` na `.sestavljeno`. Interaktivna vsebina torej ni več v živem območju.
* **Znano in sprejeto (Claudeovo opozorilo):** `osveziKartico` zamenja kartico prek `outerHTML`, zato je živo območje ob vsakem kliku **novo vozlišče**; bralniki zaslona ga v praksi pogosto preberejo, a to ni zajamčeno (zlasti VoiceOver/TalkBack na telefonu). Stanje je kljub temu strogo boljše kot prej (prej je bilo isto + neveljavna interaktivna vsebina v `role="status"`). Trajna rešitev, če bo preizkus z bralnikom pokazal tišino: **eno stalno** `div.sr-only[role="status"]` zunaj kartice (npr. ob `#vsebina`) in `oznani(...)` v treh vejah dejanj, hkrati **brez** odstavka v kartici (da ne pride do dvojnega branja).
* **Spremenjene datoteke:** `brain/00-INDEX.md`, `napredek.md`.
* **Naslednji korak:** objava po izrecni potrditvi uporabnika (neobjavljeni: `063a834`, `aeeb8de`, `b5f2087`, `dc7494d`, `49a4301`, `19d5e4c`).
### [27. 11. 2026] — DeepSeek (Sanity check vnosa 5 nalog `stavcni_puzzle` v bazo)
* **Narejeno:** Preverjen Codexov vnos (`b5f2087`): spremenjena samo `naloge.json` (+75 vrstic, 0 izbrisov) in `.ai-tasks/2-codex.md`, `predlogi-stavcni-puzzle.json` izbrisan. Prvih 112 nalog je JSON-identičnih prejšnji različici in v istem vrstnem redu; vseh 5 novih objektov je **1:1** s predlogom iz commita `2621eed` (13 polj, enak vrstni red polj, nobenega mikro-popravka).
* **Shema:** 117 nalog (93 B2 / 24 C1), 0 podvojenih ID-jev, 0 manjkajočih polj, min **16**/kategorijo (prej 15 — vseh pet kategorij se je dvignilo na 16; Codexova opomba je pravilna), UTF-8 brez BOM, brez lock datotek, `npm run build` uspešen (134 ms).
* **Preverjanje rešljivosti:** s prepisom `normaliziraj` iz `src/preverjanje.ts` preverjeno, da vmesnikov osnutek (sestavine, ločene s presledki, npr. `… mu , da …`) ustreza vsem 7 sprejemljivim odgovorom (5 nalog; VID, FRA in SLO imajo po 2). Vseh 5 nalog ima 7–9 sestavin, prazen `kontekst`, končno ločilo samo v rešitvi.
* **Neodvisni preizkus v brskalniku:** `vite preview` + glava Chrome (`--dump-dom`) nad zgrajeno aplikacijo z novo bazo — 5 kartic »Sestavi poved«, 39 gumbov sestavin, 5 blokov »Vaša poved« v praznem stanju, filter »Sestavi poved« s števcem 5.
* **Spremenjene datoteke:** `brain/00-INDEX.md`, `napredek.md` (dashboard 117 nalog, tabela modulov, checklist, changelog).
* **Naslednji korak:** objava (`git push origin main`) šele po izrecni potrditvi uporabnika; nato Aljonin preizkus sestavljank na telefonu. Odprta neblokirajoča opomba: podvojen `aria-live` pri sestavljeni povedi (glej vnos zgoraj).
### [27. 11. 2026] — DeepSeek (Sanity check UI podpore `stavcni_puzzle` in predaja Codexu)
* **Narejeno:** Preverjeno Claudeovo delo (`063a834`): spremenjene samo `src/types.ts`, `src/main.ts`, `src/style.css` (+130 / −9 vrstic), `naloge.json` nespremenjen (112 nalog, 13 polj, 0 podvojenih ID-jev, min 15/kategorijo), ni lock datotek, `npm run build` uspešen.
* **Neodvisno preverjanje v brskalniku:** 5 predlogov začasno združenih v `naloge.json`, zgrajeno, postreženo z `vite preview` in izpisan DOM z glavo Chrome (`--headless --dump-dom`). Izid: 5 kartic »Sestavi poved«, 5 blokov »Vaša poved« v praznem stanju, **39 gumbov sestavin** (8+7+7+8+9, natanko kot v predlogu), 5 namigov, filter »Sestavi poved« s števcem 5; »Preveri« je ob praznem sestavljanju onemogočen, »Počisti« se prikaže šele ob izbiri. Po preizkusu je bil `naloge.json` obnovljen in s `git diff --quiet` potrjen kot nespremenjen (tudi `dist/` je znova zgrajen z originalno bazo).
* **Spremenjene datoteke:** `.ai-tasks/2-codex.md` (nova naloga: vnos 5 nalog v bazo), `brain/00-INDEX.md`, `napredek.md`.
* **Opomba (ne blokira):** `aria-live`/`role="status"` je na vsebniku sestavljene povedi, ki vsebuje tudi gumbe, obenem pa je dodan `sr-only` odstavek s celotno povedjo; za bralnike zaslona bi zadoščal samo eden. Priporočilo za kasnejši mikro-popravek: obdržati `sr-only` odstavek, z gumbov odstraniti `role="status"`.
* **Naslednji korak:** Codex vnese 5 potrjenih nalog v `naloge.json` in izbriše `predlogi-stavcni-puzzle.json`; nato končni sanity check in dnevnik; objava (`git push`) samo po izrecni potrditvi uporabnika.
### [27. 11. 2026] — DeepSeek (Sanity check predloga `stavcni_puzzle` in predaja Claude Code)
* **Narejeno:** Pregledan Codexov predlog (`2621eed`, `predlogi-stavcni-puzzle.json`): 5 nalog (`C1-SKL-016`, `C1-DVO-016`, `C1-VID-016`, `C1-FRA-016`, `C1-SLO-016`), vsaka s 13 polji, po 7–9 sestavin, brez presledkov znotraj sestavin, brez končnega ločila med sestavinami, vsaka sestavina uporabljena natanko enkrat (množično ujemanje z `pravilni_odgovor` in vsemi alternativami), prve tri sestavine niso začetek rešitve, veljaven UTF-8 brez BOM. V `naloge.json` ni poseženo (112 nalog, 0 podvojenih ID-jev); vseh pet novih ID-jev je prostih.
* **Spremenjene datoteke:** `.ai-tasks/1-claude.md` (nova naloga: podpora tipu `stavcni_puzzle` v vmesniku), `brain/00-INDEX.md`.
* **Opomba:** Codex sam opozarja na omejitev formata pri VID in SLO — ker je treba uporabiti vse sestavine, ni odvečnih variant, zato povedi utrjujeta rabo ponujenih oblik in ne preverjata samostojne izbire vida oziroma sopomenke. Za ta tip je to pričakovano; samostojno izbiro še naprej pokrivata `izbira` in `vnos`.
* **Naslednji korak:** Claude Code doda podporo tipu (`src/types.ts`, `src/main.ts`, `src/style.css`); po objavi podpore Codex vnese 5 nalog v `naloge.json`.
### [27. 11. 2026] — DeepSeek (Predaja novega tipa naloge `stavcni_puzzle` Codexu)
* **Narejeno:** Opredeljen nov tip naloge `stavcni_puzzle` (v UI »Sestavi poved«): učenka iz premešanih besed in ločil sestavi pravilno poved. Shema ostaja nespremenjena — sestavine so v obstoječem polju `moznosti`, `kontekst` je prazen, končno ločilo ni sestavina. Pripravljena navodila v `.ai-tasks/2-codex.md` za predlog natanko 5 stavkov (B2) v novi datoteki `predlogi-stavcni-puzzle.json`: `C1-SKL-016` (naslonski niz), `C1-DVO-016` (dvojina), `C1-VID-016` (glagolski vid), `C1-FRA-016` (frazem), `C1-SLO-016` (register). Preverjeno, da so vsi ID-ji prosti.
* **Zakaj predlog in ne takojšnji vnos v `naloge.json`:** vmesnik tipa še ne podpira, zato bi se naloge prikazale kot navodno besedilno polje in bi jih bilo mogoče rešiti s prepisovanjem. Vnos v bazo sledi po objavi podpore v UI.
* **Spremenjene datoteke:** `.ai-tasks/2-codex.md`, `NAVODILA.md` (5. dovoljeni tip), `brain/02-SLOVENSCINA.md` (pravila za sestavine), `brain/00-INDEX.md`, `napredek.md`.
* **Naslednji korak:** Codex pripravi predlog; nato Claude Code doda podporo tipu; šele zatem vnos v `naloge.json`.
### [25. 11. 2026] — DeepSeek (Objava popravkov ROD-018 in VID-012)
* **Narejeno:** Po izrecni potrditvi uporabnika izveden `git push origin main` (`63cecfa..50313f6`, 6 commitov, fast-forward, brez force).
* **Preverjeno na živo:** https://blackwolf981.github.io/AlyonaSloC1/naloge.json je po ~20 s enak lokalnemu `dist/naloge.json` (SHA-256 `98e357e8…`, 112 nalog); navodili `C1-ROD-018` (nova zveza `dopolnjuje »nimamo«`) in `C1-VID-012` (sklic na `besedo »nehali«`) sta novi, starih nizov ni več. Paket `index-DhED8cZy.js` in `index-DHzShGcO.css` nespremenjen, ker se JS/CSS nista spreminjala.
* **Opomba:** prvi HTTP test je bil lažno pozitiven (beseda `dopolnjuje` se pojavi tudi v drugi nalogi), zato je bilo preverjanje ponovljeno z natančnima nizoma in s primerjavo SHA-256.

### [25. 11. 2026] — Codex (Kratka kontrola petih B2 nalog iz commita `045f848`)
* **Narejeno:** Pregledanih natanko pet B2 nalog iz commita `045f848`. Novo navodilo in razlaga pri `C1-ROD-018`, novo navodilo pri `C1-VID-012`; `C1-VEZ-019`, `C1-DVO-005` in `C1-SKL-004` po pregledu brez popravkov. Skupaj 3 spremenjena besedilna polja; ID-ji, rešitve in metapodatki nespremenjeni.
* **Spremenjene datoteke:** `naloge.json` (3 vrstice); lokalni commit `00311d2`, brez `git push`.
* **Sanity check (DeepSeek):** git status čist, diff omejen na `C1-ROD-018` (`navodilo`, `slovnicna_razlaga`) in `C1-VID-012` (`navodilo`); shema OK (112 nalog: 88 B2 / 24 C1, 0 podvojenih ID-jev, 0 manjkajočih polj, min 15/kategorijo); UTF-8 brez BOM; brez lock datotek; `npm run build` uspešen (131 ms, paket `index-DhED8cZy.js` nespremenjen).
* **Opomba:** v navodilu `C1-ROD-018` je bila zveza `sodi za` neknjižna; Codex jo je v mikro-popravku zamenjal z `dopolnjuje` (commit `e941ff3`, 1 polje, sanity check ponovljen).

### [25. 11. 2026] — DeepSeek (Objava na GitHub Pages)
* **Narejeno:** Po izrecni potrditvi uporabnika izveden `git push origin main` (`8769961..63cecfa`, 8 commitov); GitHub Actions (`deploy.yml`) je objavil novo različico.
* **Preverjeno na živo:** https://blackwolf981.github.io/AlyonaSloC1/ streže nov paket `./assets/index-DhED8cZy.js`; v njem so nizi »Ponastavi rezultate«, »Samo B2«, »Vse ravni (B2 in C1)« in »Ravni B2 in C1«, starega »Ponastavi izbor« ni več.
* **Opomba:** `gh` CLI ni prijavljen (brez `GH_TOKEN`), zato je bila objava preverjena neposredno prek HTTP in ne prek `gh run list`.

### [25. 11. 2026] — Claude Code (UI besedila po jezikovnem pregledu)
* **Narejeno:** Preneseni potrjeni predlogi Codexa v `src/main.ts`: izbirnik ravni »Samo B2« / »Samo C1« / »Vse ravni (B2 in C1)« z nadnaslovom »Ravni B2 in C1«; gumb »↻ Ponastavi rezultate (N)« z novim `title` in `aria-label`; potrditveno sporočilo z obrazložitvijo filtra in dodatkom za kviz; nov `title` gumba »Ponastavi nalogo«. Posodobljeni tudi trije komentarji v kodi; logika in stanja nespremenjeni.
* **Spremenjene datoteke:** `src/main.ts` (+18/−12); lokalni commit `7f047db`, brez `git push`.
* **Sanity check (DeepSeek):** git status/diff OK (samo `src/main.ts`, samo besedilni nizi in komentarji), shema `naloge.json` OK (112 nalog: 88 B2 / 24 C1, 0 podvojenih ID-jev, min 15/kategorijo), brez lock datotek, `npm run build` uspešen; v `index.html` in `src/style.css` ni ostankov starih nizov.
* **Opomba:** v brskalniku ni testirano (Claude); najdaljši možen `aria-label` meri ~115 znakov, torej znotraj dogovorjene meje.

### [25. 11. 2026] — Codex (Jezikovni pregled 49 novih B2 nalog in predlogi UI besedil)
* **Narejeno:** Pregledanih 49 novih B2 nalog (dopolnitev seznama s petimi nalogami iz dnevnika 24. 11. + FRA-011–015, VID-013–015, DVO-006–015, SKL-005–015, SLO-001–015); popravljenih 21 besedilnih polj pri 18 nalogah (`navodilo`, `slovnicna_razlaga`, `tipicna_napaka`), ID-ji, rešitve in metapodatki nespremenjeni. Pripravljeni predlogi novih UI besedil (izbirnik ravni, »Ponastavi rezultate (N)«, opisi, `aria-label`, potrditvena sporočila); v `src/` ni posegal.
* **Spremenjene datoteke:** `naloge.json`, `.ai-tasks/2-codex.md`; lokalni commit `1911aed`, brez `git push`.
* **Sanity check (DeepSeek):** git status/diff OK (18 nalog / 21 polj, samo dovoljena besedilna polja), shema `naloge.json` OK (112 nalog: 88 B2 / 24 C1, 0 podvojenih ID-jev, 0 manjkajočih polj, min 15/kategorijo), brez lock datotek, `npm run build` uspešen.
* **Odprto vprašanje:** v seznamu pregledanih nalog ni petih B2 nalog iz commita `045f848` (VEZ-019, ROD-018, DVO-005, VID-012, SKL-004); priporočena kratka dodatna kontrola. Kratka kontrola izvedena 25. 11. 2026 (`00311d2`, glej novejši vnos zgoraj).

### [25. 11. 2026] — Claude Code (Pogojna vidnost gumba za ponastavitev)
* **Narejeno:** Gumb »↺ Ponastavi nalogo« je viden le, kadar ima naloga rezultat, osnutek odgovora ali odprto razlago (tudi sproti med tipkanjem in v kvizu); dodan `aria-label` z ID-jem naloge.
* **Spremenjene datoteke:** `src/main.ts` (+7/−1); lokalni commit `438da21`, brez `git push`.
* **Sanity check (DeepSeek):** git status/diff OK (samo `src/main.ts`), shema `naloge.json` OK (112 nalog, 0 podvojenih ID-jev, min 15/kategorijo), brez lock datotek, `npm run build` uspešen.

### [25. 11. 2026] — DeepSeek (Orkestrator: pravila, sanity check, dokumentacija)
* **Narejeno:** Enakopravna vloga orkestratorja DeepSeek ob Geminiju (model routing `deepseek-v4-flash` privzeto / `deepseek-v4-pro` za zahtevnejše odločitve, oznaka `[DeepSeek]`) in obvezni sanity check po vsakem delu Claude Code ali Codexa (git status/diff, shema `naloge.json`, lock datoteke, build).
* **Spremenjene datoteke:** `.clinerules`, `CLAUDE.md`, `AGENTS.md`, `brain/00-INDEX.md`, `NAVODILA.md`, `napredek.md`, `.gitignore`. Lokalni commit brez `git push`.
* **Naslednji korak:** Codex pregleda UI copy novih gumbov; Aljona preizkusi ponastavitev naloge in izbora na telefonu.

### [25. 11. 2026] — Claude Code (Ponastavitev naloge in izbora)
* **Narejeno:** Gumb »↺ Ponastavi nalogo« na vsaki kartici (pobriše rezultat, osnutek in razlago; v kvizu tudi segment na traku) in »↻ Ponastavi izbor (N)«, ki pobriše rezultate samo za trenutni izbor raven + kategorija + tip (ne glede na stikalo »samo nerešene«); dosegljiv tudi v kvizu.
* **Spremenjene datoteke:** `src/main.ts`; lokalni commit `e94bf18`. `npm run build` uspešen, testirano v Chromu (seznam in kviz).
* **Sanity check (DeepSeek):** git status/diff OK (samo `src/main.ts`), shema `naloge.json` OK (112 nalog, brez podvojenih ID-jev in manjkajočih polj), brez lock datotek, `tsc --noEmit` brez napak.

### [25. 11. 2026] — Codex (Razširitev baze in poenostavitev razlag)
* **Narejeno:** Dodanih 44 novih B2 nalog; 27 razlag in 5 opozoril dodatno poenostavljenih; vseh 7 kategorij ima najmanj 15 nalog skupaj (skupno 112 nalog: 88 B2 / 24 C1).
* **Spremenjene datoteke:** `naloge.json`, `.ai-tasks/2-codex.md`. Uspešen build in UTF-8 validacija; lokalni commit `cf02d36`.
* **Naslednji korak:** Gemini posodobil `brain/00-INDEX.md` in izvedel `git push origin main` za objavo na GitHub Pages.

### [24. 11. 2026] — Codex (Poenostavitev B2 razlag)
* **Narejeno:** Poenostavljenih vseh 34 obstoječih B2 razlag na 1–2 kratki povedi s praktičnim zgledom. Dodanih pet B2 nalog: C1-VEZ-018, C1-ROD-017, C1-DVO-004, C1-SKL-003 in C1-VID-011. Skupaj 63 nalog (39 B2 / 24 C1).
* **Spremenjene datoteke:** `naloge.json`, `brain/00-INDEX.md` in lokalna `.ai-tasks/2-codex.md` z oznako `[OPRAVLJENO]`. Uspešni preverjanje UTF-8 brez BOM, sheme, ID-jev, vrzeli in odgovorov ter `npm run build`; obstoječe C1 naloge in vsa druga polja obstoječih B2 nalog so nespremenjeni.
* **Naslednji korak:** Aljona preizkusi razumljivost krajših razlag; Gemini opravi neodvisni pregled novih nalog. Lokalni commit brez `git push`; objavo izvede uporabnik.

### [24. 11. 2026] — Claude Code (Graditelj)
* **Narejeno:** Izbirnik ravni ima tretjo možnost »Samo C1« (B2 / C1 / Vse); na telefonu se besedilo gumbov prelomi v dve vrstici. Build OK, testirano v Chromu (namizje, 375 in 320 px).
* **Spremenjene datoteke:** `src/main.ts` (`BESEDILA_RAVEN.c1`, `ravenPreklop`), `src/style.css` (`.preklopnik-3`).
* **Naslednji korak:** Codex pregleda oznake `BESEDILA_RAVEN` (»B2 (jedro)« / »Samo C1« / »Vse ravni (B2+C1)« niso poimenovane enotno); objava z `git push` (Andrej).

### [24. 11. 2026] — Claude Code & Codex & Gemini
* **Claude Code:**
  - Dodal izpostavljen B2 filter v uporabniški vmesnik ter posodobil tipe za podporo ravni B2/C1 (ef53896).
* **Codex:**
  - Pregledal, prilagodil in označil obstoječe ter dodal nove B2 naloge v naloge.json (baf5cc9).
* **Gemini (Arhitekt & Vodja):**
  - Preveril stanje repozitorija (git status), potrdil odsotnost lock datotek ter posodobil brain/00-INDEX.md.
* **Spremenjene datoteke:**
  - brain/00-INDEX.md, src/ (Claude), naloge.json (Codex).
* **Naslednji korak:**
  - Uporabniško testiranje z Aljono na GitHub Pages (git push za objavo).

---

## 🎯 Naslednji logični korak
1. **Codex — opravljeno 27. 11. 2026** (`2621eed`, `b5f2087`): predlog 5 nalog tipa `stavcni_puzzle`, nato vnos 1:1 v `naloge.json` (117 nalog) in izbris predloga; sanity check orkestratorja uspešen.
2. **Claude Code — opravljeno 27. 11. 2026** (`063a834`): podpora tipu `stavcni_puzzle` v vmesniku (`TipNaloge` in `TIPI` »Sestavi poved«, veja v `odgovorHtml`, čiščenje stanja ob ponastavitvi, brez prikaza `kontekst`, povzetek kviza, razredi v `style.css`); sanity check in neodvisni preizkus v brskalniku uspešna.
3. **DeepSeek — opravljeno 27. 11. 2026** (`dc7494d`, `49a4301`): dokumentacija usklajena (117 nalog, tabela modulov, checklist, changelog) in pripravljena navodila za mikro popravek dostopnosti.
4. **Claude Code — opravljeno 27. 11. 2026** (`19d5e4c`): eno samo živo območje — `role="status"` odstranjen z `.sestavljeno` (vsebuje gumbe), `p.sr-only` se izriše vedno; sanity check in preizkus v brskalniku uspešna (5/5 kartic). Odprto le, če bralnik zaslona ne prebere ničesar (kartica se zamenja prek `outerHTML`): trajno območje zunaj kartice.
5. **DeepSeek — opravljeno 27. 11. 2026:** **objavljeno na GitHub Pages** (`git push origin main`, `origin/main` = `4fc049c`); nov paket `index-C-COV7AK.js` preverjen na živo (117 kartic, 5 sestavljank, 5 živih območij, `naloge.json` na strežniku 117 nalog).
6. **Codex — opravljeno 27. 11. 2026** (`9c4f23c`): 25 novih sestavljank `stavcni_puzzle` (B2) vnesenih po razporeditvi (VEZ +2, ROD +3, FRA/VID/DVO/SKL/SLO po +4) → **142 nalog, 30 sestavljank**, kategorije 20–21; sanity check DeepSeek uspešen (prvih 117 nalog nespremenjenih, 30/30 sestavljank, `npm run build` OK).
7. **DeepSeek — opravljeno 27. 11. 2026 (večer):** dokumentacija usklajena na 142 nalog; **objavljeno** po izrecni potrditvi uporabnika (`4fc049c..3a320a0`), v živo preverjeno 142 nalog / 30 sestavljank.
8. **Aljona:** preizkus objavljene različice na telefonu in namizju (izbirnik ravni, oba gumba za ponastavitev, potrditveno sporočilo, prelom gumbov, sestavljanke »Sestavi poved«); po potrebi preizkus z bralnikom zaslona (VoiceOver/TalkBack).
9. **Claude Code:** gumb za zvočno izgovorjavo povedi (TTS, `window.speechSynthesis` s `sl-SI`) — v kodi še ni začet; po potrebi trajno živo območje zunaj kartice; neobvezno prikaz končnega ločila (`.`, `?`, `!`) v vrstici »Vaša poved«.
10. **Naslednji paket (odločitev uporabnika):** 6–8 sestavljank z **mešanimi vrstami povedi** — vprašanja z `Ali` + naslonski niz, vprašalnice (`Kdaj`, `Zakaj`, `Kako`), velelniki/vljudno-velelne, želelni; trenutno je med 30 sestavljankami 0 neposrednih vprašanj.
11. Zaključeno 25. 11. 2026: kratka kontrola petih B2 nalog iz commita `045f848` (VEZ-019, ROD-018, DVO-005, VID-012, SKL-004) — commit `00311d2`; mikro-popravek zveze `sodi za` v navodilu ROD-018 (opravljen v `e941ff3`).

---

## 📋 Za naslednjo sejo (28. 11. 2026) — vse odprte točke

**Stanje ob zaključku 28. 11. 2026:** baza **450 nalog** (426 B2 / 24 C1, od tega 338 sestavljank), **objavljeno** na GitHub Pages, delovno drevo čisto, ni aktivnih lock datotek, `npm run build` uspešen. Vsi načrtovani koraki Faze 4 (končno ločilo, TTS, 8+300 sestavljank, kviz »Sestavi poved«) so **opravljeni**.

### Vrstni red (priporočeno)

| # | Točka | Lastnik | Kriterij dokončanja |
| :--- | :--- | :--- | :--- |
| 1 | **Aljonin preizkus objavljene različice** — telefon + namizje: izbirnik ravni (Vse/B2/C1), oba gumba za ponastavitev s potrditvenim sporočilom, prelom gumbov, 30 sestavljank (dodajanje/odstranjevanje besed, »Počisti«, »Preveri«, razlaga) | Aljona | Ugotovitve zapisane v ta dnevnik in `napredek.md`; seznam morebitnih napak za Claude Code |
| 2 | **Bralnik zaslona — samo če točka 1 pokaže težavo:** če VoiceOver/TalkBack ne prebere sestavljene povedi, trajno živo območje **zunaj** kartice (kartica se zamenja prek `outerHTML`, zato se lahko živo območje izgubi) | Claude Code | Govor potrdi vsaj eno spremembo v vrstici »Vaša poved« |
| 3 | **Prikaz končnega ločila v »Vaša poved«** (`.`, `?`, `!` iz pravilnega odgovora). Zdaj UI sestavine le združi s presledkom, zato učenka pri vprašanjih ne vidi `?` — **pogoj za točko 4** | Claude Code | Povedne naloge kažejo piko, vprašanja vprašaj; preverjanje nespremenjeno (`normaliziraj` končno ločilo odreže) |
| 4 | **Paket 6–8 sestavljank z mešanimi vrstami povedi:** 2–3 vprašanja z `Ali` + naslonski niz, 1–2 z vprašalnico, 1–2 velelnika/vljudno-velelna, 1 želelni → 36–38 sestavljank, baza 148–150 | DeepSeek pripravi brief → Codex vnese | Enolična rešljivost (vprašalnice dopuščajo več vrstnih redov — takrat obvezna alternativa), `brain/02-SLOVENSCINA.md` dopolnjen s pravili za vrsto povedi |
| 5 | **Gumb za zvočno izgovorjavo (TTS):** `window.speechSynthesis` + `sl-SI`, ob povedi tudi pri sestavljankah (prebere pravilni odgovor); če API ni na voljo, gumba ni; brez zunanjih storitev | Claude Code | Gumb dostopen z bralnikom, `aria-label` v slovenščini, izgovorjava pravilna |

### Še odprto (ni nujno jutri)
6. **Končna jezikovna revizija vseh 142 nalog** (Codex, po dogovoru z uporabnikom): poenotenje razlag, preverjanje alternativnih odgovorov, register in žargon.
7. **C1 delež:** 24 od 142; MOD-07 (`slog_in_sopomenke`) **nima nobene C1** naloge, MOD-04/05/06 po eno. Kandidat za paket 10–12 C1 nalog.
8. **Tehnični dolg:** `tmp/preveri-puzzle.cjs` ni v gitu (mapa `tmp/`); predlog: `scripts/preveri-puzzle.cjs` + `npm run preveri:naloge`, da imata Claude in Codex eno samo preverbo. `.ai-tasks/` je gitignored — potrdi, ali naj ostane lokalno.
9. **Statistika napredka:** lokalno shranjeni rezultati že omogočajo pregled uspešnosti po kategorijah; dodati le, če Aljona želi.
10. **Ritual:** pred delom preberi ta indeks, preveri lock datoteke, po delu sanity check (git status/diff, shema `naloge.json`, lock, build); `git push` **samo** po izrecni potrditvi uporabnika. **Dogovor o bloku »Prompt za Codex/Claude Code« (27. 11. 2026):** blok se doda v odgovor le, kadar je v `.ai-tasks/` nova ali vsebinsko spremenjena naloga, ki še ni opravljena; pri zaključevanju in arhiviranju opravljene naloge se izpusti (stanje je zabeleženo v sami datoteki `.ai-tasks/`).

### Hitri začetek jutri
```text
1. preberi brain/00-INDEX.md (ta razdelek) in brain/02-SLOVENSCINA.md
2. Aljonin preizkus (točka 1) -> ugotovitve zapiši v brain/00-INDEX.md in napredek.md
3. glede na ugotovitve: točka 2 (dostopnost) ALI 3+4 (vprašanja) ALI 5 (TTS)
4. ob koncu: git status --short, ni lock datotek, npm run build, nato (šele po potrditvi) push
```

