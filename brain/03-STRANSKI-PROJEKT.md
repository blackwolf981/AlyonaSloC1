# 🔗 Stranski projekt: Multi-Agent Development Playbook (v3.1)

* **Ime:** Multi-Agent Development Playbook v3.1 (Centralni štab — Varianta B)
* **Mapa:** `C:\AIProgs\multiagent-handoff` *(ostane na enem mestu; novi projekti se le sklicujejo nanjo, brez kopiranja)*
* **Kaj je:** prenosljiv sistem za avtonomno vodenje razvoja s **4 nepodvojenimi vlogami AI sodelavcev**, delfskim posvetom (slepi K1 na `HIGH`/`deepseek-v4-flash` → K2 sinteza + DeepSeek veto na `MEDIUM`/`deepseek-v4-flash` → pogojni K3), Playwright E2E + vizualnim QA posnetkov zaslona ter Obsidian `brain/` kot skupnim spominom.

## Štiri nepodvojene vloge (Varianta B, v3.1)

| # | Vloga | AI sodelavec | Površina (lasti si) |
|---|---|---|---|
| 1 | **Glavni vodja & Vizualni QA** | **Antigravity (Gemini)** | `brain/`, `.ai-tasks/`, pravila, lokalni commiti v avtonomnem načinu, vizualni pregled `tmp/qa-screenshots/`, `git push` (samo po »objavi«) |
| 2 | **Graditelj** | **Claude Code** | `src/`, `scripts/`, konfiguracija, unit + Playwright E2E testi (`npm run preveri:vse`) |
| 3 | **Specialist *(če projekt ima podatke)*** | **Codex (ChatGPT)** | podatkovne/vsebinske datoteke (npr. `data/*.json`, vzorci pred kodo) |
| 4 | **Neodvisni revizor** | **DeepSeek** | vzorčni pregled vsebine, pregled diffa in pokritosti testov (ne spreminja izvorne kode/podatkov) |

## Kje so navodila (`C:\AIProgs\multiagent-handoff`)

* **`ZACNI-TUKAJ.html`** / **`ZACNI-TUKAJ.md`** — preprosta navodila za človeka + 1-klik kopiranje promptov za nov projekt.
* `README.md` — koncept, ekipa, zlata pravila, 3 tokovi dela.
* `01-VLOGE-IN-PROTOKOL.md` — vloge, lastniška matrika, delfski posvet, lock/commit pravila.
* `03-ANTIGRAVITY.md` — vloga Glavnega vodje in vizualnega QA.
* `04-SANITY-GATES.md` — tri vitke vratnice preverjanja (DeepSeek + Playwright E2E / vizualni QA + živa preverba).
* `05-BOOTSTRAP.md` — zagon novega projekta brez kopiranja Playbooka.
* `06-AVTONOMNI-AGENTNI-LOOP.md` — Prometnik v3.1 (delfski posvet: slepi K1 `HIGH`/`flash` → K2 sinteza + DeepSeek veto `MEDIUM`/`flash` → pogojni K3 `MEDIUM`/`flash`).
* `07-AVTONOMNA-IZVEDBA.md` — avtonomna izvedba faz prek CLI s 6 varovalkami in 3 zapornicami (G0/G1/G2).
