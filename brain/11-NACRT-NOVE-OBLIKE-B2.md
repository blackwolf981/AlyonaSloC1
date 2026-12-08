# 🗺️ Načrt razširitve vadnice: 7 novih B2 oblik (A–G) in povezava s Ciklom 4

**Namen:** Organizirati sedem novih B2 vsebinskih oblik (bralno razumevanje, slušno razumevanje, večstopenjsko sporazumevanje) v jasne, obvladljive faze po Playbook v3.1 ter jih **uskladiti z načrtom Cikla 4** (`[[08-CIKEL-4-NACRT]]`), da ne nastaneta dva nepovezana sistema.

**Nepreklicni pravili:**
1. Do opravljenega izpita B2 ostajamo **izključno na ravni B2** (F2/C1 zamrznjena).
2. **Vzorec pred kodo (`AGENTS.md` §1):** Codex (`gpt-6-astra` HIGH) vedno najprej pripravi avtorske vzorce v ločeno datoteko v `.ai-tasks/`, šele nato Claude Code presoja ali gradi UI, DeepSeek opravi neodvisno slepo reševanje, TTS pa teče šele po vsebinski potrditvi.

---

## 1. Povezava s Ciklom 4 (enoten bralni sistem, ne dva ločena)
* **Faza 1 (`H16`, oblike A–E — kratke samostojne B2 naloge v `naloge.json`, tip `izbira`):**
  - Takoj prinesejo 5 novih izpitnih veščin (*manjkajoča poved*, *napačen povzetek*, *različni stališči*, *nanašanje izraza*, *poveži osebo s ponudbo*) z **nič ali minimalnimi spremembami v `src/`** (Claude le preveri prikaz daljših kontekstov in označevanje ciljnega izraza v D).
  - Pozneje (v **Ciklu 4** — daljši bralni članki 250–350 besed v `public/clanki.json`) se isti miselni vzorci (npr. *nanašanje izraza*, *napačen povzetek*, *stališče*) naravno uporabijo kot vprašanja pod daljšimi članki — brez podvajanja arhitekture.
* **Priporočeno zaporedje (čaka potrditev uporabnika — G0):**
  1. **H16 — Faza 1 (pilot A–E, 12 vzorcev → pregled → polni paket):** najhitrejša učna vrednost, obstoječi tip `izbira`.
  2. **Cikel 4 (`[[08-CIKEL-4-NACRT]]`)** *ali* **H17 — Faza 2 (Slušno razumevanje F):** po izbiri uporabnika (slušno razumevanje pokriva povsem novo izpitno veščino — poslušanje dialoga z 2 glasovoma — in je najmočnejši kandidat za prvo večjo UI nadgradnjo).
  3. **H18 — Faza 3 (Večstopenjski pogovori G):** 3-stopenjski vodeni dialogi do komunikacijskega cilja.

---

## 2. Pregled faz, taskov in lastnikov

| Faza | Task v `.ai-tasks/` | Obseg | Lastniki in tok (Playbook v3.1) |
| :--- | :--- | :--- | :--- |
| **Faza 1 (H16)** | `.ai-tasks/h16-vzorci-ae-codex.md` | **12 vzorcev** A–E (3× A, 3× B, 2× C, 2× D, 2× E) v `.ai-tasks/h16-vzorci-ae.json` | Codex (`gpt-6-astra` HIGH) → Claude (presoja prikaza) → DeepSeek (slepo reševanje 5 vzorcev) → **G1** → polni paket A–E (`gpt-6.1-sol` HIGH) → TTS (kjer je smiselno) → `npm run preveri:vse` → **G2** |
| **Faza 2 (H17)** | `.ai-tasks/h17-slusni-dialogi-brief.md` | **3 vzorci dialogov** (2 govorca: `sl-SI-PetraNeural` + `sl-SI-RokNeural`) + nov slušni pogled | Delfski posvet (opcijsko) → Codex vzorci (`gpt-6-astra` HIGH) → DeepSeek vsebinski pregled → TTS (2 glasova) → Claude UI + unit & Playwright E2E → `npm run preveri:vse` + vizualni QA → **G1/G2** |
| **Faza 3 (H18)** | `.ai-tasks/h18-pogovori-cilj-brief.md` | **3 vzorčni scenariji** (vodeno zaporedje, 3 koraki × 3 možnosti) + pogovorni pogled | Codex vzorci (`gpt-6-astra` HIGH) → DeepSeek pregled → Claude UI + unit & Playwright E2E → `npm run preveri:vse` + vizualni QA → **G1/G2** |

---

## 3. Skupna merila kakovosti za vse tri faze
* **100 % avtorsko**, raven **B2**, naravna sodobna slovenščina, ena nedvoumna rešitev, verjetni a dokazljivo napačni distraktorji.
* Razlaga je kratka in pove, **kateri konkretni podatek v besedilu/dialogu odloči odgovor**.
* **Brez samodejnega dodajanja novih kategorij** v `naloge.json` (oblike A–E sodijo v obstoječe kategorije, npr. `prakticna_besedila` / `skladnja_in_slog` / `slog_in_sopomenke` — dokončno potrdimo po pilotu H16).
* Pri vsakem novem pogledu: `npm run preveri:vse` (unit + Playwright E2E na `1280×800`, `375×812`, `320×568`), DeepSeek Vratnica 2 in Antigravity vizualni pregled posnetkov zaslona pred zapornico G2 (`objavi`).
