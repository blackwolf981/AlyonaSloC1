# 🔗 Stranski projekt: Multi-Agent Development Playbook

* **Ime:** Multi-Agent Development Playbook (s Google Antigravity kot »second in command«)
* **Mapa:** `c:\AIProgs\multiagent-handoff`
* **Kaj je:** prenosljiv sistem (output-handoff) za vodenje razvoja s **4 AI sodelavci**, uporaben v kateremkoli novem projektu (ne glede na tehnologijo, jezik ali domeno). Nastal iz prakse te učilnice (AlyonaSloC1) in razširjen s četrtim sodelavcem.

## Štiri vloge

| # | Vloga | Orodje | Površina (lasti si) |
|---|-------|--------|---------------------|
| 1 | Orkestrator (vodja) | Cline (DeepSeek/Gemini) | `brain/`, `.ai-tasks/`, pravila, dnevnik |
| 2 | Graditelj (koda/UI) | Claude Code | `src/` |
| 3 | Specialist (vsebina/podatki) | Codex (ChatGPT) | podatkovne datoteke (npr. `naloge.json`) |
| 4 | Verifikator (QA) | Google Antigravity | `brain/verifikacije/` |

## Kje so navodila

* `README.md` — koncept, ekipa, zlata pravila.
* `01-VLOGE-IN-PROTOKOL.md` — vloge, lastniška matrika, lock/predaja/commit.
* `04-SANITY-GATES.md` — tri vratnice preverjanja (brez trojnega preverjanja).
* `05-BOOTSTRAP.md` — podroben postopek postavitve v nov repo.
* `starter-kit/00-START-HERE.md` — aktivacija v 6 korakih.
* **`ZACNI-TUKAJ.md`** — preprosta navodila za človeka (začetnika).

> Povezava: ta učilnica je bila izvor prakse (Cline + Claude Code + Codex + Obsidian brain + lock/sanity check), na kateri playbook temelji.
