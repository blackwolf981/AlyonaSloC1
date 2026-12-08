# 📊 NAPREDEK PROJEKTA: Aljonina spletna vadnica slovenščine (B2–C1)

**Zadnja posodobitev:** 8. december 2026  
**Ekipa (Playbook v3.1):** Antigravity/Gemini (glavni vodja & vizualni QA) · Claude Code (`src/`, `scripts/`, unit + Playwright E2E) · Codex (`naloge.json`) · DeepSeek (neodvisni revizor)  
**Status projekta:** 🟢 **STIL-F1 + STIL-F2 objavljena in preverjena na živo** — sodobno uredniško-knjižna prenova vmesnika (topel papir + topel temni način, indigo + žgano oranžna, lokalni `Source Serif 4` + `Inter`, 26 SVG ikon, enovrstični `Vse | B2 | C1`, **0 sprememb vsebine**), **850 nalog** (826 B2 / 24 C1), **9 kategorij** (min **40**/kategorijo), **790 `.mp3`** (`sl-SI-PetraNeural`) in avtomatska preverba **`npm run preveri:vse`** (**115/115 unit + 62/62 Playwright E2E**, preverjeno tudi na živo)

---

## 🎯 Pregled stanja (Dashboard)

| Metrika | Vrednost | Cilj |
| :--- | :--- | :--- |
| **Nalog v bazi B2–C1** | `850` (826 B2, 24 C1) | `≥ 110` ✅ |
| **Zvočni posnetki (`.mp3`)** | `790` (`sl-SI-PetraNeural`, vse naloge razen 60 `prakticna_besedila`) | 100 % pokritost ✅ |
| **Tematski moduli z nalogami** | `9 / 9` (vse kategorije ≥ 40 nalog ✅) | `9 / 9` ✅ |
| **Spletni vmesnik & QA** | 🟢 Uredniško-knjižni dizajn (`Source Serif 4` + `Inter`, svetli + topli temni način, 26 SVG ikon, enovrstični `Vse \| B2 \| C1`) · Vadnica (oblike A–E) + Splošni kviz + Sestavi poved (340, izbirnik 7 področij) + Narek + Pisanje (samopregled) + Uredi dopis + TTS `.mp3` + `npm run preveri:vse` (115/115 unit, 62/62 Playwright E2E) | Objavljeno na GitHub Pages ✅ |

---

## 🚀 Faze projekta

### Faza 1: Nastavitev temeljev in arhitekture
- [x] Priprava projektne strukture in delovnega prostora (`AlyonaSloC1`)
- [x] Priprava operativnih navodil in vlog agentov (`NAVODILA.md`)
- [x] Vzpostavitev sistema za spremljanje napredka (`napredek.md`)
- [x] Izdelava začetnega pilotnega nabora nalog v `naloge.json` *(Codex)*
- [x] Slovnični pregled in odobritev pilotnih nalog *(Gemini)*

### Faza 2: Razvoj spletne aplikacije (Frontend & UX)
- [x] Priprava Git repozitorija, GitHub Pages konfiguracije in base URL poti *(Claude Code)*
- [x] Izbira in postavitev razvojnega ogrodja spletne strani (Vite + TS + Tailwind) *(Claude Code)*
- [x] Mehanizem za dinamično branje `naloge.json` ob zagonu in buildu *(Claude Code)*
- [x] Uspešna objava delujoče spletne strani na GitHub Pages (`https://blackwolf981.github.io/AlyonaSloC1/`)
- [x] Izdelava celovitega odzivnega vmesnika z interaktivnim reševanjem vseh 4 tipov nalog *(Claude Code)*
- [x] Prikaz takojšnje povratne informacije, slovničnih razlag in tipičnih napak *(Claude Code)*
- [x] Lokalno shranjevanje napredka (LocalStorage) in filtri po kategorijah *(Claude Code)*
- [x] Filter »Samo nerešene / napačne« in stikalo za svetlo/temno temo *(Claude Code)*
- [x] Filter po tipu naloge ter optimizacija mobilne odzivnosti z gumbi >= 44 px *(Claude Code)*
- [x] Optimizacija odzivne orodjarne na desktopu: stranska letev na >= 1024 px, širina 72rem *(Claude Code)*

### Faza 3: Širitev vsebinske baze B2–C1
- [x] Modul 1: Vezljivost glagolov in predložne zveze (21 nalog; cilj 15 presežen)
- [x] Modul 2: Rodilnik zanikanja in delni rodilnik (21 nalog; cilj 15 presežen)
- [x] Modul 3: Napredna frazeologija in idiomi (20 / 20 nalog; cilj modula dosežen)
- [x] Modul 4: Glagolski vid in pomeni v kontekstu (20 nalog)
- [x] Modul 5: Dvojina in zahtevna ujemanja (20 nalog)
- [x] Modul 6: Polstavčne strukture in skladnja (20 nalog)
- [x] Modul 7: Slogovni registri in sopomenke (20 nalog)
- [x] Jezikovni pregled 49 novih B2 nalog (Codex; 21 popravljenih polj pri 18 nalogah; commit `1911aed`; sanity check DeepSeek OK)

### Faza 4: Uporabniško testiranje, jezikovno brušenje in napredne funkcije (»Pika na i«)
- [ ] Testiranje uporabniške izkušnje z Aljono na telefonu
- [ ] Odprava morebitnih hroščev in optimizacija delovanja na mobilnih napravah
- [x] **Način »Osredotočena vaja« (Dnevni kviz):** Način reševanja 10 naključnih nalog po korakih (ena naloga naenkrat) s končnim povzetkom uspešnosti *(Claude Code — implementirano v commitu de62611!)*
- [x] **Zvočna izgovorjava (Text-to-Speech):** Gumb »🔊 Izgovori« ob povedi (`window.speechSynthesis` z `sl-SI`, brez API-ja se ne izriše) *(Claude Code — `0a264ac`, 28. 11. 2026)*
- [x] **Prikaz končnega ločila v »Vaša poved«:** končno ločilo (`.` `?` `!`) se pri sestavljankah izriše iz `pravilni_odgovor` v »Vaša poved«/sr-only/»Vaš odgovor«/povzetku; preverjanje `normaliziraj` nespremenjeno *(Claude Code — `0a264ac`, 28. 11. 2026)*
- [x] **Nov tip naloge `stavcni_puzzle` (»Sestavi poved«, B2):** učenka sestavi pravilno poved iz premešanih besed in ločil (kot puzzle) *(Claude Code — podpora v UI `063a834`; Codex — predlog `2621eed`; vnos 5 nalog v bazo `b5f2087`; **27. 11. 2026 dodanih še 25 sestavljank** (`9c4f23c`) → **30 sestavljank, 142 nalog**; **28. 11. 2026 dodanih še 8 sestavljank z mešanimi vrstami povedi** (`f972a7f`) → **38 sestavljank, 150 nalog**; sanity check DeepSeek OK — 38/38 sestavljank, min 21/kategorijo)*
- [ ] Končna jezikovna revizija vseh nalog in razlag *(Codex; po novem dogovoru z uporabnikom)*

---

## 📚 Stanje tematskih modulov (Naloge B2–C1)

Raven določa obstoječe polje `raven`: dovoljeni vrednosti sta `B2` in `C1`. Claude naj filter in prikaz ravni veže na to polje, ne na predpono ID-ja. Obstoječi ID-ji ostajajo nespremenjeni zaradi shranjenega napredka uporabnice.

Razvrstitev je začetna uredniška ocena zahtevnosti posamezne naloge, ne uradna kalibracija SEJO. B2 vključuje vodeno uporabo vezav, oblik in običajnih frazemov; C1 vključuje povezovanje več slovničnih zahtev, razlikovanje dosega zanikanja, skladenjske pretvorbe ter presojo registra. Upoštevata se sobesedilo in pomoč v navodilu, ne le dolžina razlage. Po preizkusu z Aljono lahko raven prilagodimo.

| Šifra | Tematski modul (kategorija) | B2 | C1 | Skupaj | Cilj |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **MOD-01** | Vezljivost in predlogi (`vezljivost_in_predlogi`) | 113 | 6 | 119 | 15 |
| **MOD-02** | Rodilnik ob zanikanju (`rodilnik_zanikanja`) | 72 | 13 | 85 | 15 |
| **MOD-03** | Frazeologija in pregovori (`frazeologija_in_pregovori`) | 83 | 2 | 85 | 20 |
| **MOD-04** | Glagolski vid (`glagolski_vid`) | 84 | 1 | 85 | 15 |
| **MOD-05** | Dvojina in ujemanje (`dvojina`) | 79 | 1 | 80 | 15 |
| **MOD-06** | Skladnja in deležniki (`skladnja_in_slog`) | 188 | 1 | 189 | 15 |
| **MOD-07** | Slog in sopomenke (`slog_in_sopomenke`) | 107 | 0 | 107 | 15 |
| **MOD-08** | Praktična besedila (`prakticna_besedila`) | 60 | 0 | 60 | 15 |
| **MOD-09** | Pravopis (`pravopis`) | 40 | 0 | 40 | 15 |
| **SKUPAJ** | | **826** | **24** | **850** | **135+** |

---

## 📝 Dnevnik sprememb in aktivnosti (Changelog)
### [8. 12. 2026, pozna noč] — STIL-F1 + STIL-F2: sodobno uredniško-knjižna stilska preobrazba (0 sprememb vsebine)
* **Delfski posvet (`brain/12-POSVET-STILSKA-PREOBRAZBA.md`, 4/4 soglasje):** sodobno uredniško-knjižni slog (topel papir + topel temni način), barvni par indigo + žgano oranžna z nebarvnimi znaki ✓/!, lokalne pisave `Source Serif 4` + `Inter` (`@fontsource`, `latin` + `latin-ext`), enotne inline SVG ikone brez emojijev, prečiščene kartice in enovrstični izbirnik `Vse | B2 | C1`.
* **Claude Code (`5878e13` STIL-F1 + `4ccc076` STIL-F2) + DeepSeek Vratnica 2 (`deepseek-v4-flash`, ODOBRENO):** `src/ikone.ts` (26 SVG ikon), `src/pisave.css`, preload v `vite.config.ts`, enotni `light-dark()` tokeni v `src/style.css`, poliranje vseh 5 pogledov (Seznam, Splošni kviz, Sestavi poved, Narek, Pisanje + dopisi), novi unit testi (`scripts/test-ikone.mjs`, `scripts/test-kontrast.mjs` za WCAG AA kontraste) ter razširjeni E2E testi (temni način, tipkovnica, 200 % povečava `640×400`, mobilna tipkovnica `375×360`).
* **QA, objava in živa preverba:** `npm run preveri:vse` v celoti zelen (850 nalog, 790/790 `.mp3`, **115/115 unit**, **62/62 Playwright E2E PASS**, vizualni QA vseh 8 posnetkov zaslona OK); objavljeno na GitHub Pages (`index-C4REb9fC.css`, `index-DGBtFbpo.js`) in potrjeno s **62/62 živimi Playwright E2E testi** proti produkcijskemu URL-ju.

### [8. 12. 2026, pozni večer] — H16: 5 novih B2 oblik A–E + uravnoteženje do 850 nalog in 790 `.mp3`
* **Načrt in pilot (`brain/11-NACRT-NOVE-OBLIKE-B2.md`):** 12 pilotnih vzorcev A–E (Codex `gpt-6-astra` HIGH) → DeepSeek slepo reševanje 5/5 (100 %) → Claude presoja prikaza.
* **Claude Code (`25c8dfa`, `claude-opus-5-5` MEDIUM):** oznaka »Besedilo« pri večpovednih kontekstih + inline prelom `.vrzel-polna` na 320 px.
* **Codex (`184b4b5`, `300b90e`, `7c9381c`, `gpt-6.1-sol` HIGH) + DeepSeek (`deepseek-v4-flash`, 5/5 ODOBRENO) + TTS (`ec76f98`):** +107 novih avtorskih B2 nalog (`743 → 850`, min **40**/kategorijo: 8× A, 12× B, 11× C, 8× D, 12× E + uravnoteženje `pravopis → 40`, `prakticna_besedila → 60`, `dvojina → 80`, `frazeologija/glagolski_vid/rodilnik → 85`) + 83 novih `.mp3` (`707 → 790`).
* **QA in objava:** `npm run preveri:vse` v celoti zelen (850 nalog, 790/790 `.mp3`, 77/77 unit, 42/42 Playwright E2E, vizualni QA OK); objavljeno na GitHub Pages in preverjeno na živo.

### [8. 12. 2026, večer] — H15: Izbirnik slovničnih področij pri »🧩 Sestavi poved«
* **Delfski posvet (`brain/10-POSVET-SESTAVLJANKE-PODTIPI.md`):** 4/4 soglasje za 7 slovničnih področij iz obstoječe `kategorija`, krožno (enakomerno) vzorčenje in shranjevanje zadnjega izbora v `sestavljanke-izbor.v1`.
* **Claude Code (`a936fd8`, `claude-opus-5-5` HIGH) + DeepSeek (`deepseek-v4-flash`, ODOBRENO):** nov modul `src/sestavljanke.ts`, inline izbirnik v `src/main.ts` / `src/style.css`, +23 unit testov (`scripts/test-sestavljanke.mjs`) in razširjeni Playwright E2E testi + posnetka zaslona `05`/`06`.
* **QA in objava:** `npm run preveri:vse` zelen (77/77 unit, 42/42 Playwright E2E, vizualni QA OK); objavljeno na GitHub Pages in preverjeno na živo.

### [8. 12. 2026] — Paket H14 (+46 avtorskih B2 nalog + 46 TTS `.mp3`): 697 → 743 nalog, 707 `.mp3`
* **Delfski posvet (`brain/09-POSVET-B2-VADNICA-HTML.md`):** neodvisni pregled `ucbeniki/Slovenščina B2 – vadnica.html` (4/4 soglasje za paket manjkajočih B2 tem pred Ciklom 4, brez kartic/ujemanja in brez C1 deležij).
* **Codex (`d6606d7`, `gpt-6.1-sol` HIGH) + DeepSeek (`deepseek-v4-flash`, ODOBRENO) + TTS (`8b30a43`):** +46 avtorskih B2 nalog (`ki/kar` + `kdor/kar` 10, deležnik `-n/-t` 8, preteklik brez osebka 6, velelnik 6, prebivalci/vrstni pridevniki + velika/mala začetnica 8, branje datumov/ur/letnic 4, uradno strinjanje/nestrinjanje 4) + 46 novih `.mp3` (`sl-SI-PetraNeural`).
* **QA in objava:** `npm run preveri:vse` v celoti zelen (743 nalog, 707/707 `.mp3`, 54/54 unit, 30/30 Playwright E2E, vizualni QA posnetkov zaslona OK); objavljeno na GitHub Pages in preverjeno na živo.

### [5.–8. 12. 2026] — Objava Cikla 3 + Playbook v3.1 (Playwright E2E & H13-QA)
* **Objava Cikla 3 (`f93c6db`, živo preverjeno):** `naloge.json` na GitHub Pages = **697 nalog** (673 B2 / 24 C1, 9 kategorij), pogled **»✍️ Pisanje (samopregled)«** aktiven, zadnji TTS `audio/C1-SKL-149.mp3` HTTP 200.
* **Playbook v3.1 & H13-QA (`42bbf73`, Claude Code + Gemini):** dodani `scripts/test-e2e.mjs` (3 velikosti zaslona + posnetki zaslona v `tmp/qa-screenshots/`), strogi validator nalog/zvoka, unit testi za `preverjanje.ts` in `pisanje.ts` ter združen ukaz **`npm run preveri:vse`**; vizualni QA opravljen, vse objavljeno na `origin/main`.
* **Uskladitev procesa (`b5e7c20`):** dokumentacija in načrt za Cikel 4 (`brain/08-CIKEL-4-NACRT.md`) posodobljena na delfski posvet, izrecne modele/effort in `deepseek-v4-flash`; dodano pravilo za sprotno posodabljanje `napredek.md` ob vsaki objavi na GitHub.

### [4. 12. 2026] — Cikel 2 (H6–H10) in Cikel 3 (H11–H13/F5): 596 → 697 nalog, 661 `.mp3`
* **Cikel 2 SBŽ 3a (`6ad834b`, objavljeno):** H6–H10 + H5-FIX (Codex + TTS `sl-SI-PetraNeural`) → **667 nalog** (643 B2 / 24 C1), **639 `.mp3`**, 0 poškodovanih šumnikov.
* **Cikel 3 (`c7c030f`, `4d04620`, `55d90b8`):** H11 bralno razumevanje (+8), H12 preostale B2 teme SBŽ 3a (+22 + 22 `.mp3` → **697 nalog / 661 `.mp3`**), H12-FIX (5 starih razlag) ter **H13/F5** — nov pogled **»✍️ Pisanje (samopregled)«** (3 B2 izhodišča, kontrolni seznam, `localStorage`, 18/18 unit testov; DeepSeek pregled ODOBRENO).

### [3. 12. 2026] — Cikel 1 SBŽ 3a (H-UI + H1–H5): 504 → 596 nalog, 9 kategorij
* **Claude Code (`e3bf13c`, `a3cba3f`, `73af8d7`):** nov način **»🎧 Narek«** (`0.8×`, šumniki, ločila kot opozorilo) in 9. kategorija **MOD-09 `pravopis`** (vključno s popravkom velikih začetnic v `src/preverjanje.ts`).
* **Codex + TTS:** H1–H5 (+92 B2 nalog + 92 `.mp3` → **596 nalog / 568 `.mp3`**; `340/340` sestavljank OK).

### [1. 12. 2026] — Dopolnitev B2 po učbenikih (F0 → F4b): 450 → 504 nalog
* **Codex + Claude Code + TTS (objavljeno):** F0–F4b — 8. kategorija **MOD-08 `prakticna_besedila`** (36 nalog, zložljiva glava `.kontekst-dopis`), nov tip **`razvrsti_dele`** (»Uredi dopis«) in +26 B2 nalog z `.mp3`. Sklep uporabnika: do opravljenega izpita B2 ostajamo izključno na **B2** (F2/C1 zamrznjena).

### [30. 11. 2026] — TTS `.mp3` za vseh 450 nalog + preureditev UI
* **TTS (`sl-SI-PetraNeural`, 0 €):** zgeneriranih prvih **450** `.mp3` posnetkov v `public/audio/`; Claude Code dodal gumb `🔊 Izgovori` po pravilni rešitvi, izbirnik ravni na vrhu glave in ločena gumba za kviz; objavljeno na GitHub Pages.

### [28. 11. 2026, zvečer]
* **Claude Code (kviz »Sestavi poved«, `54b1796`):** tretji pogled `'sestavljanke'` — gumb »🧩 Sestavi poved (N)«; kviz do 10 naključnih **nerešenih** sestavljank, pravilna rešitev zmanjša bazen, ob praznem bazenu »To je to, naredila si vse.«; navadni kviz nespremenjen. Samo `src/main.ts` (+69/−11).
* **Codex (300 sestavljank, `a1d0c95`):** v `naloge.json` dodanih 300 sestavljank `stavcni_puzzle` (B2) po razporeditvi (VEZ/ROD +43, FRA/VID/DVO/SKL +43, SLO +42). Baza **450 nalog** (426 B2 / 24 C1), **338 sestavljank**, kategorije 64–65. Samo `naloge.json` (+9140, 0 izbrisov); prvih 150 nalog JSON-identičnih.
* **DeepSeek (orkestrator, sanity check + objava):** oba commita preverjena (git show --stat, shema 450/338/0/0/64, `tmp/preveri-puzzle.cjs` 338/338, UTF-8 brez BOM, build, brez lock); integracijski preizkus — gumb »Sestavi poved (338)«, 450 kartic. Po izrecni potrditvi uporabnika `git push origin main`.
### [28. 11. 2026]
* **Claude Code (UI — končno ločilo + TTS, `0a264ac`):** Pri »Sestavi poved« se končno ločilo iz `pravilni_odgovor` (`.` `?` `!`) zdaj izriše v »Vaša poved«/sr-only/»Vaš odgovor«/povzetku (preverjanje `normaliziraj` nespremenjeno); dodan gumb »🔊 Izgovori« (`speechSynthesis`, `sl-SI`, brez API-ja se ne izriše). Build OK; spremenjena samo `src/main.ts`, `src/style.css`.
* **Codex (vsebina — 8 sestavljank, `f972a7f`):** V `naloge.json` dodanih 8 sestavljank `stavcni_puzzle` (B2) z mešanimi vrstami povedi: `C1-VEZ-022`, `C1-ROD-022`, `C1-FRA-021`, `C1-VID-021`, `C1-DVO-021`, `C1-SKL-021`, `C1-SLO-021`, `C1-SLO-022`. Baza: **150 nalog** (126 B2 / 24 C1), **38 sestavljank**, kategorije 21–22.
* **DeepSeek (orkestrator, sanity check obeh):** Claude `0a264ac` — samo `src/`, build zelen, TTS gumb izrisan 150×; Codex `f972a7f` — samo `naloge.json` (+233 vrstic), 150 nalog / 0 podvojenih / 0 manjkajočih / min 21, `tmp/preveri-puzzle.cjs` → **38/38 OK**. Brez lock datotek, delovno drevo čisto.
* **DeepSeek (objava):** Po izrecni potrditvi uporabnika `git push origin main` (`361986a..f972a7f`, 4 commiti). **Živo preverjeno:** `naloge.json` na GitHub Pages = **150 nalog / 38 sestavljank / 0 podvojenih / min 21** (VEZ 22, ROD 22, FRA 21, VID 21, DVO 21, SKL 21, SLO 22).
### [27. 11. 2026]
* **Codex (vsebina):** V `naloge.json` vnesenih 5 potrjenih nalog tipa `stavcni_puzzle` (`C1-SKL-016`, `C1-DVO-016`, `C1-VID-016`, `C1-FRA-016`, `C1-SLO-016`), prepis 1:1 iz predloga; `predlogi-stavcni-puzzle.json` izbrisan. Baza: **117 nalog** (93 B2 / 24 C1), vsaka kategorija vsaj 16 nalog. Commit `b5f2087`, brez `git push`.
* **DeepSeek (Orkestrator, sanity check vnosa):** Spremenjeni samo `naloge.json` (+75 vrstic, brez izbrisov) in `.ai-tasks/2-codex.md`; prvih 112 nalog JSON-identičnih prejšnji različici in v istem vrstnem redu; vseh 5 novih objektov **1:1** s predlogom iz commita `2621eed` (13 polj, enak vrstni red polj); 117 nalog, 0 podvojenih ID-jev, 0 manjkajočih polj, min **16**/kategorijo, UTF-8 brez BOM; brez lock datotek; `npm run build` uspešen. Sestavljanke preverjene s prepisom normalizacije iz `src/preverjanje.ts` (osnutek, kot ga shrani vmesnik, je sprejet pri vseh 7 sprejemljivih odgovorih). Neodvisni preizkus v brskalniku (glava Chrome nad `vite preview`): 5 kartic »Sestavi poved«, 39 gumbov sestavin, filter s števcem 5.
* **DeepSeek (dokumentacija):** Usklajeni `brain/00-INDEX.md` in `napredek.md` na 117 nalog (dashboard, tabela modulov, checklist, changelog, naslednji koraki); commit `dc7494d`. Pripravljena naloga za Claude Code (`.ai-tasks/1-claude.md`): mikro popravek dostopnosti pri »Sestavi poved« — `.sestavljeno` preneha biti `role="status"` (vsebuje gumbe), edino živo območje postane `p.sr-only`.
* **DeepSeek (objava):** Po izrecni potrditvi uporabnika izveden `git push origin main` (7 commitov, `origin/main` = `4fc049c`). GitHub Actions je objavil nov paket **`index-C-COV7AK.js`** + `index-B-68-mKZ.css`; živo preverjeno na [https://blackwolf981.github.io/AlyonaSloC1/](https://blackwolf981.github.io/AlyonaSloC1/): **117 kartic**, 5 kartic »Sestavi poved«, 5 živih območij `p.sr-only[role="status"]`, 0 `role` na `.sestavljeno`; na strežniku `naloge.json` = 117 nalog (93 B2 / 24 C1), vseh 5 novih ID-jev po enkrat.
* **Claude (dostopnost):** Popravek `19d5e4c` — `role="status"`/`aria-live` odstranjen z `.sestavljeno`, `p.sr-only` se izriše **vedno** kot edino živo območje (prazno: »Trenutna poved je prazna.«); obseg +4 / −2 vrstici, samo `src/main.ts`. Sanity check DeepSeek: shema 117 nalog nespremenjena, brez lock datotek, `npm run build` OK, v brskalniku 5/5 kartic z enim živim območjem in brez `role` na vsebniku z gumbi. Znano: ob vsakem kliku se kartica zamenja (`outerHTML`), zato je območje novo vozlišče — če bralnik zaslona ne prebere ničesar, sledi trajno območje zunaj kartice.
* **Claude Code (UI):** Podpora tipu `stavcni_puzzle` (»Sestavi poved«) — `src/types.ts` (`TipNaloge`), `TIPI`, nova veja v `odgovorHtml` (sestavine kot gumbi: dotik doda v poved, dotik na sestavini v povedi jo odstrani; »Počisti«), brez prikaza praznega `konteksta`, čiščenje stanja ob ponastavitvi/znova/kvizu, prikaz odgovora brez presledka pred vejico, `aria-live` in `sr-only` povzetek povedi, novi razredi v `src/style.css` (>= 44 px). Živi preizkus v brskalniku uspešen; commit `063a834`, brez `git push`.
* **DeepSeek (Orkestrator, sanity check):** Spremenjene samo datoteke v `src/`, `naloge.json` nespremenjen (112 nalog, 13 polj, 0 podvojenih ID-jev, min 15/kategorijo), brez lock datotek, `npm run build` uspešen. Dodatno neodvisno preverjanje: 5 predlogov začasno združenih v bazo, `vite preview` + glava Chrome (`--dump-dom`) — 5 kartic »Sestavi poved«, 39 gumbov sestavin (8+7+7+8+9), 5 praznih blokov »Vaša poved«, filter s števcem 5; po preizkusu baza obnovljena (`git diff --quiet`). Predaja Codexu za vnos v `naloge.json`.
* **DeepSeek (Orkestrator, predaja Codexu):**
  - Opredeljen nov tip naloge `stavcni_puzzle` (v UI »Sestavi poved«, raven B2): učenka sestavi pravilno poved iz premešanih besed in ločil. Shema `naloge.json` ostaja nespremenjena — sestavine so v obstoječem polju `moznosti`, `kontekst` je prazen, končno ločilo ni sestavina.
  - V `.ai-tasks/2-codex.md` pripravljena naloga za Codex: predlog natanko 5 stavkov v novi datoteki `predlogi-stavcni-puzzle.json` — `C1-SKL-016` (naslonski niz), `C1-DVO-016` (dvojina), `C1-VID-016` (glagolski vid), `C1-FRA-016` (frazem), `C1-SLO-016` (slogovni register). Vsi ID-ji preverjeno prosti.
  - V `naloge.json` se predlog še ne vpisuje: vmesnik tipa še ne podpira, zato bi naloge delovale kot navadno besedilno polje. Vnos sledi po objavi podpore v UI (Claude Code).
  - Usklajena dokumentacija: `NAVODILA.md` (5. dovoljeni tip), `brain/02-SLOVENSCINA.md` (pravila za sestavine), `brain/00-INDEX.md`, `napredek.md`. Brez posegov v `src/` in `naloge.json`.
* **DeepSeek (predaja Codexu — 25 novih sestavljank):** V `.ai-tasks/2-codex.md` pripravljena naloga za **25 novih sestavljank `stavcni_puzzle` (B2)**; baza po vnosu **142 nalog** (118 B2 / 24 C1), sestavljank 30. Razporeditev (kategorije po vnosu 20–21): VEZ +2 (`C1-VEZ-020`, `C1-VEZ-021`), ROD +3 (`C1-ROD-019`…`021`), FRA/VID/DVO/SKL/SLO po +4 (`C1-XXX-017`…`020`). Pravila: 7–9 različnih sestavin, natanko ena z veliko začetnico, končno ločilo samo v odgovoru, enolična rešljivost, alternative le, če so resnično sprejemljive; kratke B2 razlage v vsakdanji slovenščini. Preverjanje: `node tmp/preveri-puzzle.cjs` (nova skripta orkestratorja; na obstoječih 5 sestavljankah `VSE PREVERBE OK (5/5)`) + ročno branje rešitev. `brain/02-SLOVENSCINA.md`: tip prestavljen iz »v pripravi« v aktivnega in dopolnjen s pravili o enoličnosti.
* **Codex (vsebina — 25 novih sestavljank):** V `naloge.json` dodanih 25 novih sestavljank `stavcni_puzzle` (B2) na konec polja: `C1-VEZ-020`–`021`, `C1-ROD-019`–`021`, `C1-FRA-017`–`020`, `C1-VID-017`–`020`, `C1-DVO-017`–`020`, `C1-SKL-017`–`020`, `C1-SLO-017`–`020`. Baza: **142 nalog** (118 B2 / 24 C1), **30 sestavljank**, vse kategorije **20–21** nalog (MOD-03 dosegel cilj 20). Commit `9c4f23c`, samo `naloge.json` (+712 vrstic, brez izbrisov), brez `git push`.
* **DeepSeek (Orkestrator, sanity check `9c4f23c`):** Prvih **117 nalog JSON-identičnih** prejšnji različici (primerjava z `git show HEAD~1:naloge.json`); 142 nalog, 0 podvojenih ID-jev, 0 manjkajočih polj, min **20**/kategorijo, UTF-8 brez BOM; `tmp/preveri-puzzle.cjs` → **VSE PREVERBE OK (30/30)** (7–9 različnih sestavin, natanko ena velika začetnica, odgovori in alternative sestavljivi iz sestavin, brez podvojenih rešitev); brez lock datotek; `npm run build` uspešen (135 ms). Vsebinski pregled vseh 25 rešitev: povedi slovnično pravilne in naravne (npr. `nismo mogli dokončati prenosa podatkov`, `nobenega obvestila … še nisem prejela`, `nisem vrgel puške v koruzo`, `novima sodelavcema smo omogočili`, `sporočite nam, ali vam predlagani termin ustreza`).
* **Raznolikost novih sestavljank (ugotovitev za naslednji korak):** 25 novih prinaša **zanikanje** (ROD-019–021, FRA-017), **dvojino** (DVO-017–020), **množino** (DVO-019, FRA-020, SLO-018), **ženski spol** (VID-018, ROD-020, SKL-017/019, SLO-017), **2. osebo** (SKL-020) in **velelnik z odvisnim vprašanjem** (SLO-019). **Neposredne vprašalne povedi ni nobene** (0 od 30), velelnik je en sam, v celotni bazi pa se z `?` končata le 2 odgovora. Predlog za naslednji paket: 6–8 nalog z mešanimi vrstami povedi (vprašanja z `Ali` + naslonke, vprašalnice, velelniki, zanikanje), po potrebi s prikazom končnega ločila v vrstici »Vaša poved«.
* **DeepSeek (objava — 27. 11. 2026 zvečer):** po izrecni potrditvi uporabnika `git push origin main` (`4fc049c..3a320a0`, 4 commiti). **V živo preverjeno:** `naloge.json` na GitHub Pages ima **142 nalog**, **30 sestavljank**, 0 podvojenih ID-jev, min 20/kategorijo, UTF-8 brez BOM; paket `index-C-COV7AK.js`.
* **Načrt za naslednjo sejo (28. 11. 2026):** podrobno v `brain/00-INDEX.md` → »Za naslednjo sejo« (tabela s 5 prednostnimi točkami in 5 dodatnimi). Kratko: (1) Aljonin preizkus v živo; (2) trajno živo območje zunaj kartice, le če bralnik ne bere; (3) prikaz končnega ločila v »Vaša poved«; (4) paket 6–8 sestavljank z mešanimi vrstami povedi (vprašanja, velelniki, želelni) — do 150 nalog; (5) TTS gumb. Dodatno: končna jezikovna revizija 142 nalog, C1 delež (MOD-07 brez C1), `scripts/preveri-puzzle.cjs` + npm skript, statistika napredka.

### [25. 11. 2026]
* **Claude Code (Frontend & UX):**
  - Dodan gumb »↺ Ponastavi nalogo« na vsako kartico: pobriše rezultat, vpisan odgovor in odprto razlago; v kvizu izprazni tudi segment na traku.
  - Gumb »Ponastavi« zamenjan z »↻ Ponastavi izbor (N)«: pobriše rezultate samo za trenutni izbor raven + kategorija + tip (stikalo »samo nerešene« ne vpliva), dosegljiv tudi v kvizu.
  - Uspešen `npm run build`, testirano v Chromu (seznam in kviz); lokalni commit `e94bf18` brez `git push`.
  - Gumb »↺ Ponastavi nalogo« je viden le ob rezultatu, osnutku ali odprti razlagi (sproti med tipkanjem, tudi v kvizu) in ima `aria-label` z ID-jem naloge; commit `438da21`, `npm run build` uspešen.
  - Sanity check orkestratorja (DeepSeek): spremenjen samo `src/main.ts`, shema `naloge.json` OK, brez lock datotek, build uspešen; 36 px na namizju je obstoječa velikost `.gumb-mali`, na telefonu ≥ 44 px.
* **DeepSeek (Orkestrator):**
  - Vzpostavljena enakopravna vloga orkestratorja ob Geminiju (model routing, oznaka `[DeepSeek]`) in obvezni sanity check po vsakem delu Claude Code ali Codexa.
  - Usklajeni `.clinerules`, `CLAUDE.md`, `AGENTS.md`, `NAVODILA.md`, `brain/00-INDEX.md`, `napredek.md` in `.gitignore`; dashboard osvežen na 112 nalog (88 B2 / 24 C1).
* **Codex (Vsebina & UI copy):**
  - Jezikovni pregled 49 novih B2 nalog: popravljenih 21 besedilnih polj pri 18 nalogah (`navodilo`, `slovnicna_razlaga`, `tipicna_napaka`); ID-ji, rešitve in metapodatki nespremenjeni; lokalni commit `1911aed` brez `git push`.
  - Pripravljeni predlogi UI besedil (izbirnik ravni, gumb »Ponastavi rezultate (N)«, opisi, `aria-label`, potrditvena sporočila) — v `src/` ni posegal.
  - Rešeno 25. 11. 2026: kratka kontrola petih B2 nalog iz commita `045f848` (VEZ-019, ROD-018, DVO-005, VID-012, SKL-004) — commit `00311d2`.
* **DeepSeek (Orkestrator):**
  - Sanity check: 18 nalog / 21 polj, samo dovoljena besedilna polja; shema OK (112 nalog: 88 B2 / 24 C1, enolični ID-ji, min 15/kategorijo); brez lock datotek; `npm run build` uspešen.
  - Pripravljena naloga za Claude Code v `.ai-tasks/1-claude.md`: prenos potrjenih UI predlogov v `src/main.ts`.
* **Claude Code (UI besedila):**
  - Prenesena potrjena Codexova besedila v `src/main.ts`: »Samo B2« / »Samo C1« / »Vse ravni (B2 in C1)«, nadnaslov »Ravni B2 in C1«, gumb »↻ Ponastavi rezultate (N)« z novim `title` in `aria-label`, potrditveno sporočilo z dodatkom za kviz, nov `title` gumba »Ponastavi nalogo«; logika nespremenjena; lokalni commit `7f047db` brez `git push`.
* **DeepSeek (Orkestrator):**
  - Sanity check #2: spremenjen samo `src/main.ts` (+18/−12; besedila in trije komentarji), shema `naloge.json` OK (112 nalog: 88 B2 / 24 C1, min 15/kategorijo), brez lock datotek, `npm run build` uspešen; v `index.html` in `src/style.css` ni ostankov starih nizov.
  - Objava: `git push origin main` (`8769961..63cecfa`, 8 commitov) → GitHub Actions deploy; na živo preverjeno, da stran streže nov paket `index-DhED8cZy.js` z novimi UI besedili.

* **Codex (Kratka kontrola petih B2 nalog iz `045f848`):**
  - Pregledanih natanko 5 nalog: novo navodilo in razlaga pri `C1-ROD-018`, novo navodilo pri `C1-VID-012`; `C1-VEZ-019`, `C1-DVO-005` in `C1-SKL-004` brez popravkov. 3 spremenjena besedilna polja; ID-ji, rešitve in metapodatki nespremenjeni; lokalni commit `00311d2` brez `git push`.
* **DeepSeek (Orkestrator):**
  - Sanity check: diff omejen na `navodilo` in `slovnicna_razlaga` pri ROD-018 ter `navodilo` pri VID-012; shema OK (112 nalog: 88 B2 / 24 C1, 0 podvojenih ID-jev, min 15/kategorijo); UTF-8 brez BOM; brez lock datotek; `npm run build` uspešen.
  - Mikro-popravek opravljen: v navodilu ROD-018 zveza `sodi za` zamenjana z `dopolnjuje` (commit `e941ff3`, 1 polje, sanity check ponovljen).
* **DeepSeek (Orkestrator, objava):**
  - Po potrditvi uporabnika `git push origin main` (`63cecfa..50313f6`, 6 commitov, fast-forward); živa stran po ~20 s streže `naloge.json`, ki je po SHA-256 enak lokalnemu `dist/naloge.json` (112 nalog, novi navodili ROD-018 in VID-012).

### [23. 11. 2026]
* **Codex (razvrstitev B2/C1):**
  - Pregledanih vseh 50 nalog: 26 označenih B2, 24 ohranjenih C1. Spremenjeno je samo polje raven; ID-ji, besedila in rešitve so ohranjeni.
  - B2: VEZ-001, 002, 006, 007, 008, 009, 011, 014, 015; ROD-007, 013; FRA-001, 004–010; VID-001, 002, 004–008. Vsi navedeni ID-ji ohranjajo zgodovinsko predpono C1-.
  - Preverjena nespremenjenost vseh drugih polj in uspešen `npm run build`. Filtre pripravi Claude; Codex prevzame vsebino in uredniški pregled med odsotnostjo Gemini.
* **Gemini (avtor) / Codex (recenzent):**
  - Dodanih 8 nalog `C1-VID-001`–`C1-VID-008` za MOD-04: 3 izbire, 3 vnosi, 1 parafraza in 1 popravek napake. MOD-04: **8/15**, skupaj **50/110**. Prejšnjih 42 nalog je ohranjenih brez sprememb.
  - VID-001: velelnik prestavljen iz odvisnika v samostojno svarilo; VID-003: ločena slogovna nevtralnost od slovnične dopustnosti oblike naprošamo.
  - VID-002 in VID-004: navodili natančno določata zahtevani vid in obseg vnosa; VID-005: popravljeno sklicevanje na odvisnik s preden ter usklajeni pomen ponavljanja in alternativni besedni redi.
  - VID-006: nedvoumna napaka ob faznem glagolu namesto neutemeljene prepovedi dovršnika za medtem ko. VID-007: dodan dopustni odgovor odpravila; sproti ne zahteva samo nedovršnika. VID-008: pojasnjena razlika med ciljnim odvisnikom in namenilnikom.
  - Odpravljene absolutne trditve o glagolskem vidu. Slovarski register preverjen na [Franu](https://fran.si/iskanje?Query=napro%C5%A1ati); ponavljanje z dovršnikom primerjano s [Slavističnim zbornikom 2011](https://zdsds.si/wp-content/uploads/2019/01/zbornik2011.pdf). Spremenjene različice so pripravljene za končno uredniško potrditev Gemini.
  - Uspešni preverjanje UTF-8, sheme, 50 enoličnih ID-jev, vrzeli, odgovorov in nespremenjenosti prejšnjih 42 nalog ter `npm run build`.
* **Codex / ChatGPT (Vsebina):**
  - Dodanih 9 nalog `C1-ROD-007`–`C1-ROD-015` (3 izbire, 6 vnosov). MOD-02 ima pripravljenih 15/15 nalog.
  - Dodanih 8 nalog za MOD-03 (`C1-FRA-003`–`C1-FRA-010`): parafraze s telesnimi in živalskimi frazemi (*iti na roko*, *delati iz muhe slona*), popravki zamešanih frazemov (*maslo na glavi*, *puška v koruzo*), dopolnjevanje ključnih sestavin (*mačka v žaklju*, *jabolko spora*) ter pregovori (*tiha voda bregove dere*, *po toči zvoniti je prepozno*).
  - Skupna baza narasla na **42 nalog**. Uspešno preverjeni UTF-8, enolični ID-ji, shema in `npm run build`.
* **Gemini (Slovnični urednik in vodja projekta):**
  - Opravljen celovit jezikovni in skladenjski pregled vseh novih nalog rodilnika zanikanja in frazeologije.
  - Vseh **42 nalog** v bazi je uradno **odobrenih**!
  - V `NAVODILA.md` sprejeto in vpisano pravilo Claude Code o selektivnem commitanju lastnih datotek in obveznem `git pull` pred objavo.
* **Claude Code (Arhitekt & Frontend):**
  - **UX nadgradnja 3 (commit 8f64a8d):** Odzivna orodjarna na namiznih računalnikih:
    * Na zaslonih >= 1024 px se vsebina razširi na 72rem (1152 px), statistika in filtri so prestavljeni v elegantno lepljivo stransko letev (sidebar).
    * Prva naloga se na namizju začne že pri 13–15 % višine zaslona (prej pri skoraj 50 %).
    * Na telefonih in tablicah: statistika v eni vrstici, filtri zloženi pod »Filtri ▾«, ohranjeni drsni filtri in gumbi >= 44 px. Brez vodoravnega drsenja na vseh resolucijah (1920×1080 do 375 px).

---

## 🔜 Naslednji delovni sklop
1. **Cikel 4 — 📖 Bralni članki B2 (`brain/08-CIKEL-4-NACRT.md`):**
   - **Korak 1 (G0):** delfski posvet v Prometniku (Režim A, `nacin_posveta: "delfski"`) za uskladitev podatkovne sheme (`public/clanki.json`), mobilnega UX (`320–375 px`), nabora 6–8 avtorskih tem in meril Vratnice 2.
   - **Korak 2 (G1):** pilot 2 članka (Codex) → UI + unit & Playwright E2E (Claude Code) → `npm run preveri:vse` + DeepSeek Vratnica 2 + Antigravity vizualni QA.
   - **Korak 3 (G2):** preostali članki → `npm run preveri:vse` → uporabnik (`objavi`) → `git push` + živa preverba + sprotna posodobitev `brain/00-INDEX.md` in `napredek.md`.
2. **Zamrznjeno do opravljenega izpita B2:** F2 (C1 nadgradnja) ostaja na čakanju.

### [22. 11. 2026]
* **Gemini (Vodja projekta in urednik):** 
  - Uradni zagon projekta.
  - Sestavljena datoteka `NAVODILA.md` z določenimi pravili sodelovanja za Gemini, Codex in Claude Code ter JSON shemo.
  - Vzpostavljena datoteka `napredek.md` za sledenje ciljem in fazam.
  - Pregledanih in odobrenih prvih 7 pilotnih nalog v `naloge.json`. Slovnična ustreznost, didaktična struktura in razlage ocenjene z odlično oceno.
* **Codex / ChatGPT (Vsebina):**
  - Izdelana začetna datoteka `naloge.json` s 7 pilotnimi nalogami C1 (vezljivost, rodilnik zanikanja, frazeologija, dvojina mešanega osebka, skladenjski deležijski polstavek).
  - Dodan paket 8 nalog za MOD-01 (`C1-VEZ-003`–`C1-VEZ-010`): 3 naloge tipa `izbira` in 5 tipa `vnos`; prvotnih 7 nalog je ohranjenih. Skupaj je pripravljenih 15 nalog, od tega 10 za MOD-01.
  - Preverjeni UTF-8 JSON, shema, enoličnost ID-jev, vrzeli `___` in ločila `; ` pri več rešitvah; uspešno izveden `npm run build`.
  - Dodan naslednji paket 10 nalog: `C1-VEZ-011`–`C1-VEZ-015` za zaključek priprave MOD-01 in `C1-ROD-002`–`C1-ROD-006` za razširitev MOD-02 (3 izbire, 7 vnosov). Obstoječih 15 nalog je ohranjenih brez sprememb; novih 10 čaka na Geminijev pregled.
  - Posebej obravnavani pomenska razlika med bati se česa in bati se za kaj, predložni tožilnik ob zanikanju, delni rodilnik, zanikani deležijski polstavek, nikalni deležnik ter skladenjske meje zanikanja v odvisnikih. Ponovno uspešni validacija JSON in UTF-8, preverjanje vrzeli in rešitev ter `npm run build`.
* **Gemini (Slovnični urednik):**
  - Opravljen poglobljen jezikovni in didaktični pregled vseh novih nalog (`C1-VEZ-003`–`C1-VEZ-015` ter `C1-ROD-002`–`C1-ROD-006`).
  - Potrjene razlage vezav z zanikanjem, pomenskih razlik (*bati se* vs. *bati se za*), delnega rodilnika, deležij ter dosega zanikanja v odvisnikih.
  - Vseh **25 nalog** v bazi je uradno **odobrenih**. Modul 1 (*Vezljivost in predlogi*) je v celoti zaključen (15/15)!
* **Claude Code (Arhitekt & Frontend):**
  - Postavljeno ogrodje Vite + TypeScript + Tailwind CSS v4 (`index.html`, `src/`, `vite.config.ts`).
  - `base: './'`: relativne poti, pripravljeno za GitHub Pages podmapo `/AlyonaSloC1/`.
  - Avtomatiziran build test s preverjanjem veljavnosti `naloge.json` ob buildu.
  - Dodani `.gitignore`, `.github/workflows/deploy.yml` (CI/CD za avtomatsko objavo) in `README.md`.
  - Repozitorij uspešno povezan z GitHubom (`blackwolf981/AlyonaSloC1`), opravljen prvi push na vejo `main`.
  - **Faza 2 zaključena (commita 8f2fe4b in bdaac15):** Polno interaktivno reševanje vseh 4 tipov nalog z dinamičnimi vrzelmi, karticami možnosti A–D, hitrimi tipkami (Enter / Ctrl+Enter), gumbom »Vstavi izhodiščno poved«, takojšnjo povratno informacijo, izpisom didaktičnih razlag in tipičnih napak.
  - Dodana nadzorna vrstica (statistika, filtri kategorij, LocalStorage).
  - Uspešno opravljeno testiranje v Chromu (namizje in 375 px mobilni pogled) ter odprava 3 vizualnih napak.
  - **UX nadgradnja 1 (commit c751799):** 
    * Dodan kombiniran filter »Samo nerešene / napačne« s sprotnim števcem odprtih nalog.
    * Dodano stikalo za temo (☀️ / 🌙) z ohranjanjem v LocalStorage brez utripanja ob zagonu.
    * Uspešno testirano v Chromu (ohranitev stanja, preklop teme, kombinacija filtrov).
  - **UX nadgradnja 2 (commit c0d40eb):**
    * Dodan sekundarni filter po tipu naloge (`tip_naloge`: Vse, Izbira, Vnos, Parafraza, Popravek).
    * Filtri so urejeni v ločene drsne vrstice, optimizirane za enoročno uporabo na telefonih.
    * Vsi klikabilni gumbi imajo višino >= 44 px za udobno zadevanje s palcem.

---

## 🔜 Naslednji takojšnji koraki
Isti seznam kot »Naslednji delovni sklop« zgoraj; stanje in dnevnik se vzdržujeta na enem mestu.
