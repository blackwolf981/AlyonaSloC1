# 📋 Cikel 3 — Načrt za avtonomno izvedbo (B2)

**Namen:** Zaključni B2 paket po celotnem življenjskem ciklu **Playbook v2.1**:
1. **Najprej 3-krožni avtonomni posvetni loop (Prometnik, Režim A — `c:\AIProgs\multiagent-handoff\06-AVTONOMNI-AGENTNI-LOOP.md`):** vsi 4 AI (`gemini`, `claude`, `deepseek`, `codex`) uskladijo odprte odločitve za Cikel 3 → **zapornica G0 (potrditev načrta)**.
2. **Nato avtonomna izvedba po fazah (`c:\AIProgs\multiagent-handoff\07-AVTONOMNA-IZVEDBA.md`):** pilot **H11 → zapornica G1** → **H12 (+ TTS) → H13 (F5-UI)** → **zapornica G2 (`objavi`)**.

**Obseg Cikla 3 (tri B2 točke izven Ciklov 1–2):**
1. **§7.3 Bralno razumevanje B2**
2. **F5 Samopregled prostega pisanja B2**
3. **Preostale manjše B2 teme iz SBŽ 3a** (besedotvorje, strinjanje po registru U14, stopnjevanje, ženska sklanjatev na soglasnik, deležnik na *-č*)

### Odprte odločitve za 3-krožni posvetni loop (Režim A)
* **a) Bralno razumevanje (§7.3):** ali zadošča obstoječi `.kontekst-dopis` + `izbira` brez sprememb `src/`, ali je smiselna manjša prilagoditev prikaza (npr. ločitev besedila in vprašanja na telefonu)?
* **b) F5 Samopregled dopisa B2 (Claude Code):** naj bo ločen pogled iz stranske plošče (kot »🎧 Narek«) ali razdelek v MOD-08? Kateri elementi kontrolnega seznama in ciljni razpon besed (npr. 100–160) so najboljši za B2 izpit?
* **c) Preostale teme H12 (Codex):** potrditev izbora 22 nalog (besedotvorje, U14 register, stopnjevanje, ženska sklanjatev na soglasnik, deležnik na *-č*) + normativne pasti (katerih spornih oblik se izogniti) + ali vključimo mikro-čiščenje narekovajev v starih H5 razlagah.
* **d) Vrstni red in merila sprejema pilota H11** pred zapornico G1.

**Izhodišče (4. 12. 2026, objavljeno na `origin/main` `6ad834b`):**
* **667 nalog** (**643 B2** / 24 C1), **9 kategorij**, **639 `.mp3`** (`sl-SI-PetraNeural`), **0** poškodovanih šumnikov, **0** aktivnih lock datotek.
* **Pravilo:** do opravljenega izpita B2 ostajamo izključno na **B2** (F2/C1 ostaja zamrznjena). Vse naloge so 100 % avtorske priredbe brez kopiranja iz SBŽ 3a.

---

## Fazni načrt Cikla 3 (H11 → H12 → H13)

### 1. Faza **H11 (pilot, zapornica G1): Bralno razumevanje B2 (§7.3)** — **+8 nalog B2** (`667 → 675`)
* **Izvajalec:** `codex` (samo `naloge.json`; brez sprememb `src/`, brez TTS — `prakticna_besedila` TTS že samodejno preskoči).
* **Kategorija (Modul):** `prakticna_besedila` (MOD-08) · **Podkategorija:** `bralno_razumevanje`
* **ID-ji:** `C1-PRA-029` … `C1-PRA-036` (8 nalog, vse `tip_naloge: "izbira"`, `raven: "B2"`)
* **Vsebinski fokus:** 8 kratkih, sodobnih avtorskih besedil dolžine **80–150 besed** (obvestilo, kratka novica, oglas, vabilo/navodilo, povzetek ankete) v formatu `.kontekst-dopis`, z jasnim vprašanjem razumevanja (glavna misel, podrobnost, namen ali »drži / ne drži / ni podatka«).
* **Oznake:** `["MOD-08", "bralno_razumevanje", "ucbenik_sbz3a_s58"]` (oz. `s116` / `s135`).

### 2. Faza **H12: Preostale B2 teme iz SBŽ 3a + TTS** — **+22 nalog B2** (`675 → 697`) + **22 `.mp3`** (`639 → 661`)
* **Izvajalec:** `codex` (`naloge.json`) + orkestrator (`tmp/generiraj-vse-tts.py`).
* **Razporeditev ID-jev in podsklopov:**

| Podsklop | Kategorija (Modul) | Podkategorija | ID-ji | Tipi | Vsebinski fokus |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Besedotvorje (G4 #9)** | `slog_in_sopomenke` (MOD-07) | `besedotvorje_pridevniki_prebivalci` | `C1-SLO-073` … `080` (8) | `izbira` 4, `vnos` 4 | Vrstni pridevniki iz zemljepisnih imen (*kraški, dunajski, koprski*), snovni pridevniki (*lesen, usnjen, papirnat*), prebivalska imena (*Koprčan, Kranjčanka, Rusinja*). |
| **Strinjanje po registru (U14) + Stopnjevanje (§7.2)** | `slog_in_sopomenke` (MOD-07) | `register_strinjanje_in_stopnjevanje` | `C1-SLO-081` … `088` (8) | `izbira` 6, `vnos` 2 | 4× U14 strinjanje/nestrinjanje po registru (*Ne morem vam pritrditi* vs. pogovorno) + 4× stopnjevanje (*boljši, večji, slabši, čim prej, vedno več*). |
| **Ženska sklanjatev na soglasnik (G4 #12)** | `vezljivost_in_predlogi` (MOD-01) | `zenska_sklanjatev_soglasnik` | `C1-VEZ-117` … `119` (3) | `izbira` 2, `vnos` 1 | *-ost, pot, kri, sol* s pridevnikom (*kljub številnim prepovedim, s pomočjo, na poti*). |
| **Deležnik na *-č* (G2 #8)** | `skladnja_in_slog` (MOD-06) | `deleznik_na_c` | `C1-SKL-147` … `149` (3) | `izbira` 3 | Samo prepoznava in najpogostejše sodobne oblike (*tekoča voda, vladajoča stranka, sodelujoči*). |

* **Opcijsko mikro-čiščenje (H12-FIX):** popraviti vprašaje namesto narekovajev v razlagah 5 starih H5 nalog (`C1-VEZ-101/102/104`, `C1-SKL-116/117`).

### 3. Faza **H13 (F5-UI): Samopregled prostega pisanja B2** (`src/`)
* **Izvajalec:** `claude` (`claude.exe` — samo `src/`, brez sprememb `naloge.json`).
* **Cilj:** Dodati čist, 100 % lokalni način/orodje **»✍️ Samopregled dopisa (B2)«** (brez zunanjih API-jev):
  * Izbira kratkega izpitnega izhodišča (npr. pritožba, prošnja, uradno obvestilo) + polje za pisanje besedila s števcem besed (ciljni razpon B2: npr. 100–160 besed).
  * Interaktivni kontrolni seznam za samopregled pred oddajo (glava in zadeva, ustrezen nagovor in pozdrav, jasen namen in jedro, vljudnostni register, vejice pred *da/ki/ko/če/ali*, velika začetnica, šumniki `č/š/ž`).
  * Lokalno shranjevanje osnutka v `localStorage` + gumb za počistitev; dostopno iz stranske plošče (poleg kvizov / nareka), odzivno na telefonu (320–375 px).
* **Preverjanje orkestratorja:** `npm run preveri:naloge`, `npm run build`, pregled `git diff` in preizkus v brskalniku.

---

## Stanje po zaključku Cikla 3
* **Skupaj nalog:** **697** (**673 B2** / 24 C1)
* **Skupaj TTS posnetkov:** **661 `.mp3`**
* **Nova funkcija v UI:** **»✍️ Samopregled dopisa (B2)«**
* **Zapornice:** **3-krožni posvetni loop (Režim A) → G0 (potrditev načrta)** → pilot **H11 → G1** → nadaljevanje **H12 → H13** → **G2 (`objavi`)** pred `git push origin main`.

## Hitri zagon v novi seji
```text
CIKEL 3 za vadnico — preberi AGENTS.md, brain/00-INDEX.md in brain/06-CIKEL-3-NACRT.md. Najprej pripravi in zaženi 3-krožni avtonomni posvetni loop (Prometnik, Režim A po 06-AVTONOMNI-AGENTNI-LOOP.md) za uskladitev odprtih odločitev a)–d) do zapornice G0, nato pa po potrditvi nadaljujva z avtonomno izvedbo (07-AVTONOMNA-IZVEDBA.md: H11 → G1 → H12 → H13 → G2).
```
