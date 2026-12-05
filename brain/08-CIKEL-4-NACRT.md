# 📖 Cikel 4 — Načrt za avtonomno izvedbo: Bralni članki (B2)

**Namen:** Nadgraditi vadnico z daljšimi avtorskimi članki o Sloveniji in vsakdanjem življenju (**250–350 besed**, raven **B2**), kjer pod **istim člankom sledi sklop 5–6 povezanih vprašanj** — enako kot v učbenikih in na izpitu B2 iz bralnega razumevanja.

**Življenjski cikel (Playbook v3.1, šele po zaključku Cikla 3):**
1. **Delfski posvet (Prometnik, Režim A, `nacin_posveta: "delfski"` — `06-AVTONOMNI-AGENTNI-LOOP.md`):** slepi Krog 1 (vsi 4 AI na polni moči, 1 commit) → Krog 2 sinteza Vodje (`gemini-4-neon` MEDIUM) + DeepSeek veto (`deepseek-flash`; ob `blokirano` `deepseek-v4-pro`) → pogojni Krog 3 samo ob spornih točkah → **zapornica G0 (potrditev skupnega načrta)**.
2. **Avtonomna izvedba po fazah (`07-AVTONOMNA-IZVEDBA.md`, Tok 2):** Codex vzorci (pilotni članki pred kodo) → Claude UI + unit & Playwright E2E → `npm run preveri:vse` → **DeepSeek Vratnica 2 (slepo reševanje + diff)** + **Antigravity vizualni QA posnetkov zaslona** → **zapornica G1** → preostali članki → **zapornica G2 (`objavi`)** + živa preverba.

**Nepreklicno pravilo:** Do opravljenega izpita B2 ostajamo izključno na **B2** (F2/C1 zamrznjena). Vsi članki in vprašanja morajo biti **100 % avtorski** (nič kopiranja iz učbenikov ali spletnih člankov). Odgovor na vsako vprašanje mora izhajati **izključno iz besedila članka**, ne iz splošnega predznanja o Sloveniji.

---

## 1. Idejni okvir (po predlogu uporabnika)
* **Teme člankov (predlog za 6–8 člankov B2):**
  1. **Slovenski turizem** (npr. trajnostni turizem, obisk jam in obale, obiskovalci zunaj glavne sezone)
  2. **Tradicionalne slovenske jedi** (npr. potica, štruklji, kranjska klobasa, lokalne tržnice in sezonska hrana)
  3. **Ljudski običaji in prazniki** (npr. pust in kurentovanje, martinovanje, kresovanje, gregorjevo)
  4. **Narava in planinstvo** (npr. pohodništvo v Sloveniji, planinske koče, skrb za naravo v gorah)
  5. **Slovenska mesta in vsakdanje življenje** (npr. javni prevoz, kolesarjenje, kulturno dogajanje v mestih)
  6. **Kultura, delo ali izobraževanje v Sloveniji** (npr. učenje jezikov, knjižnice, prostovoljstvo, delo od doma)
  *(Po dogovoru na posvetu še 1–2 dodatni temi, npr. slovenska obrt/tradicija ali zdrav življenjski slog.)*
* **Struktura enega članka:**
  - Naslov, kratka tematska oznaka, 3–4 pregledni odstavki (**250–350 besed**, sodobna knjižna slovenščina B2).
  - **5–6 vprašanj pod istim člankom:** mešanica `izbira` (glavna misel, podrobnost, namen), `drži / ne drži / ni podatka` in po želji 1 vprašanje za pomen besede/zveze v sobesedilu.
  - Takojšnje preverjanje in kratka razlaga v vsakdanji B2 slovenščini, kateri odstavek odloči odgovor.

---

## 2. Odprte odločitve za delfski posvet (Režim A)
* **a) Podatkovna arhitektura:** ločena datoteka `public/clanki.json` (brez poseganja v atomarno shemo `naloge.json`) ali drug pristop? Natančna JSON shema članka in vprašanj ter validacijska skripta (UTF-8, število besed, enoličnost ID-jev in možnosti).
* **b) UI/UX na telefonu (320–375 px):** samostojen pogled `'clanki'` (»📖 Bralni članki«) v stranski plošči po vzorcu `'narek'`/`'pisanje'`. Kako rešiti branje daljšega članka in odgovarjanje na 5–6 vprašanj na majhnem zaslonu (oštevilčeni odstavki, prikaz vprašanj eno po eno vs. vsa skupaj, hiter skok na besedilo ali zložljiv članek)?
* **c) Obseg in izbor tem:** koliko člankov v Ciklu 4 (predlog: **6 člankov × 5 vprašanj = 30 vprašanj**; pilot = **2 članka** pred G1) in katere konkretne teme izbrati?
* **d) Merila kakovosti in normativne pasti (Codex):** razpored tipov vprašanj znotraj vsakega članka (npr. 2× izbira podrobnosti/glavne misli, 2× drži/ne drži/ni podatka, 1× pomen besede v sobesedilu), zaščita pred »odgovarjanjem iz splošnega znanja« ter merila neodvisne Vratnice 2 (slepo reševanje brez ključa).
* **e) Napredek, TTS in vrstni red faz:** ločeno shranjevanje napredka v `localStorage` (ne vpliva na statistiko `naloge.json`); ali so članki brez TTS (kot MOD-08); zaporedje faz (`H14` UI + pilot 2 članka → `G1` → `H15` preostali 4 članki → `G2`).

---

## 3. Predvideni hitri zagon (po zaključku in objavi Cikla 3)
```text
CIKEL 4 za vadnico — preberi AGENTS.md, brain/00-INDEX.md in brain/08-CIKEL-4-NACRT.md. Najprej pripravi in zaženi delfski posvet (Prometnik, Režim A, nacin_posveta: "delfski" po 06-AVTONOMNI-AGENTNI-LOOP.md) za uskladitev odprtih odločitev a)–e) do zapornice G0, nato pa po potrditvi nadaljujva z avtonomno izvedbo (07-AVTONOMNA-IZVEDBA.md).
```
