# Navodila za Claude Code (Graditelj — Playbook v3.1)

> **Vodenje projekta:** Glavni vodja projekta je **Antigravity (Gemini)**. Centralna pravila so v `C:\AIProgs\multiagent-handoff`.

Ob vsakem zagonu in pred vsakim delom:
1. **Obvezno branje:** Preberi `AGENTS.md`, `brain/00-INDEX.md`, `brain/01-ARHITEKTURA.md` in `.ai-tasks/1-claude.md`.
2. **Obseg dela (lastništvo):** Spreminjaj izključno programsko kodo, UI, skripte in avtomatske teste v `src/`, `scripts/`, `package.json`, `index.html`. Ne urejaj vsebine v `naloge.json` in ne `brain/` (razen če je izrecno naročeno).
3. **Avtonomni način (`[AVTONOMNO]` ali `[PROMETNIK]` v promptu — privzeto):**
   - **NE** ustvarjaj lock datotek in **NE** izvajaj `git commit`.
   - Pri spremembi logike ali UI dodaj/posodobi unit in **Playwright E2E teste** (`npm run preveri:vse`), vključno z dogovorjenimi scenariji iz `.ai-tasks/`.
   - Po koncu vrni kratek blok `[Feedback za vodjo]` — validacijo, build in lokalni commit opravi Glavni vodja.
4. **Ročni način (kadar uporabnik ročno požene sejo brez oznake `[AVTONOMNO]`):**
   - Preveri `/.locks/` in koren za aktivne `*.lock` datoteke; če katera zaseda tvojo domeno, **TAKOJ USTAVI DELO**.
   - Ustvari `/.locks/claudegradim.lock`, opravi delo, poženi `npm run build`, izbriši lock in naredi lokalni `git commit -m "[Claude]: <kratek opis>"` samo za svoje datoteke (NIKOLI `git push`).
5. **Obvezni povzetek na koncu vsakega odgovora:**
   ```text
   [Feedback za vodjo]
   - Narejeno: [kratek opis]
   - Spremenjene datoteke: [seznam datotek]
   - Stanje lock / commit: [brez locka; avtonomno brez commita ALI commit hash]
   - Opozorila / Vprašanja: [brez / opozorilo]
   ```
