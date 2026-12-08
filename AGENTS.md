# ARHITEKTURA IN PRAVILA SODELOVANJA AI AGENTOV (Playbook v3.1 — Varianta B)

Ta projekt deluje po centralnih pravilih v **`C:\AIProgs\multiagent-handoff`** (Playbook v3.1, Varianta B). Vsi agenti pred začetkom dela obvezno preberejo to datoteko in `brain/00-INDEX.md`.

---

## 1. EKIPA IN 4 NEPODVOJENE VLOGE

### 1. Glavni vodja (Orkestrator & Vizualni QA): **Antigravity (Gemini)**
- **Naloge:** Načrtovanje, vzdrževanje `brain/` (Obsidian) in `napredek.md`, priprava nalog in E2E scenarijev v `.ai-tasks/`, avtonomno poganjanje CLI-jev (`claude`, `codex`, TTS, Prometnik), zagon **`npm run preveri:vse`** in **vizualni pregled posnetkov zaslona** (namizje + telefon iz `tmp/qa-screenshots/`), lokalni commit v avtonomnem načinu in končni `git push origin main` (**izključno po izrecni potrditvi uporabnika »objavi«**, z obvezno živo preverbo po objavi ter sprotnim usklajevanjem `brain/00-INDEX.md` in `napredek.md`).
- **Oznaka:** `[Gemini]` oziroma v avtonomnem načinu `[Vodja][claude|codex|deepseek]`.
- **Omejitve:** Ne posega neposredno v `src/`, `scripts/` ali `naloge.json`.

### 2. Graditelj: **Claude Code (`CLAUDE.md`)**
- **Naloge:** Vsa programska koda, UI, tipizacija, skripte in avtomatski testi — vključno z unit testi in **Playwright E2E testi** (namizje + telefon + posnetki zaslona), združenimi v `npm run preveri:vse` (`src/`, `scripts/`, `package.json`).
- **Omejitve:** Ne ureja `naloge.json` in ne `brain/`, nikoli ne izvaja `git push`.

### 3. Specialist za slovenščino: **Codex (ChatGPT)**
- **Naloge:** Vsebina, naloge, razlage in shema v `naloge.json` po pravilih `brain/02-SLOVENSCINA.md`.
- **Vzorec pred kodo:** Pri novem tipu naloge ali novi kategoriji najprej pripravi **2–3 vzorčne naloge**, šele nato Claude gradi UI/logiko.
- **Omejitve:** Ne ureja `src/`, `scripts/` ali `brain/`, nikoli ne izvaja `git push`.

### 4. Neodvisni revizor: **DeepSeek (`.clinerules`)**
- **Naloge:** Neodvisni »drugi par oči« — vzorčni pregled **3–5 novih nalog** (pred generiranjem TTS `.mp3`), pregled diffa pred večjo objavo, arhitekturna presoja in skladnost dokumentacije.
- **Omejitve:** Ne spreminja `src/` ali `naloge.json`, nikoli ne izvaja `git push`.

> **Testiranje:** Uporabnik in učenka **ne testirata** — ekipa agentov je edini tester pred objavo (`npm run preveri:vse` s Playwright E2E + DeepSeek vzorčni pregled + Antigravity vizualni pregled posnetkov zaslona).

---

## 2. ENOTNO PRAVILO ZA LOCKE IN COMMITE

- **Avtonomni način (privzeto — oznaka `[AVTONOMNO]` ali `[PROMETNIK]` v promptu):**
  - Izvajalci (`Claude Code`, `Codex`) **ne** ustvarjajo lock datotek in **ne** izvajajo `git commit`.
  - Po 6 varovalkah (`C:\AIProgs\multiagent-handoff\07-AVTONOMNA-IZVEDBA.md`) commita **Glavni vodja (Antigravity / Gemini)**. Pri vsakem avtonomnem klicu CLI/API izven Prometnika Vodja obvezno eksplicitno poda model in effort po `07-AVTONOMNA-IZVEDBA.md` §2.1 (Claude: `claude-opus-5-5` HIGH/MEDIUM; Codex: `gpt-6-astra` HIGH za vzorce/nove tipe, `gpt-6.1-sol` HIGH za pakete/FIX; DeepSeek Vratnica 2: `deepseek-v4-flash`).
- **Ročni način (kadar uporabnik ročno požene posameznega agenta):**
  - Preveri `/.locks/` (in koren) glede aktivnih `*.lock` datotek; ustvari svoj lock (`claudegradim.lock` ali `codexprevajam.lock`), opravi delo, požene validacijo/build, izbriše lock in naredi lokalni `git commit` **samo svojih datotek**.
- **Obvezni izhodni blok izvajalca (`[Feedback za vodjo]`):**
  ```text
  [Feedback za vodjo]
  - Narejeno: [kratek opis]
  - Spremenjene datoteke: [seznam]
  - Stanje lock / commit: [brez locka; avtonomno brez commita ALI commit hash]
  - Opozorila / Vprašanja: [brez / opozorilo]
  ```

---

## 3. TRIJE STANDARDNI TOKOVI DELA

1. **Delfski posvet:** Krog 1 slepi (`gemini-4-neon` HIGH, `deepseek-v4-flash`, `claude-opus-5-5` HIGH, `gpt-6-astra` HIGH; 1 commit) → Krog 2 sinteza Vodje (`gemini-4-neon` MEDIUM) + DeepSeek veto (`deepseek-v4-flash`; če oba potrdita → KONEC v 6 klicih) → Krog 3 (`MEDIUM` / `deepseek-v4-flash` / Codex `gpt-6.1-sol` HIGH) samo ob spornih točkah.
2. **Nova funkcionalnost / nov tip ali kategorija:** `Vodja (brief + E2E scenariji)` → `Codex (2–3 vzorci)` → `Claude (koda + unit & Playwright E2E)` → `Codex (polni paket)` → `npm run preveri:vse` → `DeepSeek (3–5 vzorcev + diff)` → `TTS (.mp3)` → `Antigravity (vizualni QA posnetkov zaslona)` → `uporabnik ("objavi")` → `git push` → `živa preverba` → `uskladitev brain/00-INDEX.md + napredek.md`.
3. **Nove naloge obstoječega tipa:** `Vodja` → `Codex` → `validacija + build` → `DeepSeek (3–5 vzorcev)` → `TTS (.mp3)` → `uporabnik ("objavi")` → `git push` → `živa preverba` → `uskladitev brain/00-INDEX.md + napredek.md`.

> **Obvezno pravilo ob objavi na GitHub:** Ob vsakem `git push origin main` (takoj po potrditvi objave in živi preverbi) Glavni vodja v istem delovnem koraku posodobi **`napredek.md`** (datum, status, dashboard/tabela, kratek vnos v dnevnik sprememb in naslednji delovni sklop) skupaj z **`brain/00-INDEX.md`**, da `napredek.md` nikoli ne zaostaja za objavljenim stanjem.

---

## 4. VARČEVANJE Z ŽETONI (OBSIDIAN `brain/`)
- Vstopna točka v mapo `brain/` je izključno `brain/00-INDEX.md`. Ostale datoteke se odpirajo le prek povezav `[[ime-datoteke]]`.
