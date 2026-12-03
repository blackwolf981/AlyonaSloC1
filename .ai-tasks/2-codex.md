# [OPRAVLJENO] 3. 12. 2026 — Faza H3: Količina in ujemanje (10) + Predlogi kraja in smeri U3 (10) (+20 nalog B2; 554 → 574) (sanity check Gemini OK)

Spreminjaj **samo `naloge.json`** (ne `src/`, ne `brain/`, ne `napredek.md`). Pred delom preveri lock (`*.lock`), ustvari `codexprevajam.lock`, po koncu poženi `npm run preveri:naloge` in `npm run build`, izbriši `codexprevajam.lock` (lokalni `git commit` naredi orkestrator — ne izvajaj `git commit`/`git push`).

## Cilj (samo B2! Po Akcijskem načrtu SBŽ 3a v `brain/04-DOPOLNITEV-UCBENIKI.md`)
Dodaj natanko **20 novih avtorskih nalog ravni `B2`** na konec `naloge.json` (554 → **574 nalog**). Obstoječih 554 nalog **ne spreminjaj**.

## Natančna razporeditev ID-jev in podsklopov (20 nalog B2)

| Podsklop | Kategorija (Modul) | Podkategorija | ID-ji (od–do) | Tipi in število | Vsebinski fokus |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Količina in ujemanje (U1/U6)** | `skladnja_in_slog` (MOD-06) | `kolicina_in_ujemanje` | `C1-SKL-106` … `C1-SKL-115` (10) | `izbira` 10 | Ujemanje deležnika na *-l* brez osebka v imenovalniku (*veliko ljudi **je prišlo***, *pet prijav **je prispelo***, *malo časa **je ostalo***, *ni bilo pouka*) in oblika samostalnika ob *veliko / malo / precej* in števnikih **od 5 dalje** (5 nalog za ujemanje glagola, 5 nalog za obliko samostalnika). **1 odločitev na nalogo!** Brez *2–4* in brez *večina*; izogibaj se spornemu *pred nekaj dnevi/dni* kot distraktorju. |
| **2. Predlogi kraja in smeri (U3)** | `vezljivost_in_predlogi` (MOD-01) | `predlogi_kraja_in_smeri` *(nova podkat.)* | `C1-VEZ-090` … `C1-VEZ-099` (10) | `izbira` 6, `vnos` 4 | *kje ↔ kam* (*v pisarni / v pisarno*, *na obali / na obalo*, *pri zdravniku / k zdravniku*), *iz ↔ s/z* (*iz Italije, iz Maribora* vs. *s Krasa, z morja, s Pohorja, z Gorenjskega*) ter časovni predlogi (*čez, sredi, okoli, ob, pred*). |

## Obvezna pravila (enako kot H1/H2)
1. **Avtorske priredbe:** 100 % nove, sodobne povedi — **nič kopiranja** iz SBŽ 3a.
2. **Ena naloga = ena odločitev o obliki.** Pri `vnos` navedi vse sprejemljive alternative v `alternativni_odgovori` (brez `;` v odgovoru).
3. **Razlage B2:** 1–2 kratka stavka + praktični zgled; **prepovedani termini:** *prilastek, namenilnik, glagolnik, tvornik, naklon*.
4. **Oznake (`oznake`):** 3 oznake z virom s tiskano stranjo: `["MOD-06", "kolicina_in_ujemanje", "ucbenik_sbz3a_s22"]` (ali `s103`) in `["MOD-01", "predlogi_kraja_in_smeri", "ucbenik_sbz3a_s43"]` (ali `s44`/`s45`).
5. **Shema:** natanko 13 polj, UTF-8 brez BOM, brez podvojenih ID-jev ali podvojenih `pravilni_odgovor`.
6. **Validacija:** po vnosu obvezno poženi `npm run preveri:naloge` in `npm run build`.

## Zaključek
- Izbriši `codexprevajam.lock` (brez `git commit` in brez `git push`).
- Vrni obvezni `[Feedback za Cline]` (3–4 vrstice).

---

# [OPRAVLJENO] 3. 12. 2026 — Faza H2: Zaimki (+28 nalog B2; 526 → 554) (sanity check Gemini OK)

Spreminjaj **samo `naloge.json`** (ne `src/`, ne `brain/`, ne `napredek.md`). Pred delom preveri lock (`*.lock`), ustvari `codexprevajam.lock`, po koncu poženi `npm run preveri:naloge` in `npm run build`, izbriši `codexprevajam.lock` (lokalni `git commit` naredi orkestrator po tvojem poročilu — ne izvajaj `git commit`/`git push`).

## Cilj (samo B2! Po Akcijskem načrtu SBŽ 3a v `brain/04-DOPOLNITEV-UCBENIKI.md`)
Dodaj natanko **28 novih avtorskih nalog ravni `B2`** na konec `naloge.json` (526 → **554 nalog**). Obstoječih 526 nalog **ne spreminjaj**.

## Natančna razporeditev ID-jev in podsklopov (28 nalog B2)

| Podsklop | Kategorija (Modul) | ID-ji (od–do) | Tipi in število | Vsebinski fokus |
| :--- | :--- | :--- | :--- | :--- |
| **1. Navezne oblike** | `vezljivost_in_predlogi` (MOD-01) | `C1-VEZ-084` … `C1-VEZ-089` (6) | `vnos` 3, `popravek_napake` 3 | *zanj, vanj, nanj, zame, zanjo, zanje* (samo v tožilniku; pri `vnos` dodaj ustrezne alternative, če so sprejemljive). |
| **2. Nikalni / nedoločni zaimki** | `rodilnik_zanikanja` (MOD-02) | `C1-ROD-072` … `C1-ROD-076` (5) | `izbira` 4, `vnos` 1 | *nihče ↔ nobeden* (izbira iz skupine, spol, stvari), *z nikomer*, *nikomur*, *nečesa*. **Prepovedano:** para *ničesar/nič* in zamenljivi *nihče/nobeden* NISTA distraktorja! |
| **3. *svoj ↔ njegov/njen*** | `skladnja_in_slog` (MOD-06) | `C1-SKL-089` … `C1-SKL-094` (6) | `izbira` 4, `popravek_napake` 2 | Razlika med *svoj* (osebek = lastnik) in *njegov/njen* (druga oseba); jasen kontekst brez dvoumnosti. |
| **4. Oziralni zaimki v sklonih** | `skladnja_in_slog` (MOD-06) | `C1-SKL-095` … `C1-SKL-098` (4) | `izbira` 2, `vnos` 2 | *ki ga/mu*, *kateri* s predlogom (*brez katere, v katerem*), *kdor/kar* (*komur, s čimer*, *vse, kar*). |
| **5. *kdo / marsikdo / marsikaj*** | `skladnja_in_slog` (MOD-06) | `C1-SKL-099` … `C1-SKL-101` (3) | `izbira` 3 | Ujemanje glagola z *kdo / marsikdo / marsikaj* (kadar je *kdo* predmet, naj bo osebek izrecno naveden!). |
| **6. *se ↔ si*** | `skladnja_in_slog` (MOD-06) | `C1-SKL-102` … `C1-SKL-105` (4) | `izbira` 4 | Kontrast *se ↔ si* z istim glagolom (*umiva se / umiva si roke*, *kupuje si*, *ogleda si* vs. *oblači se*). |

## Obvezna pravila (enako kot H1)
1. **Avtorske priredbe:** 100 % nove, sodobne povedi — **nič kopiranja** iz SBŽ 3a.
2. **Ena naloga = ena odločitev o obliki.** Pri `vnos` navedi vse sprejemljive alternative v `alternativni_odgovori` (brez `;` v odgovoru).
3. **Razlage B2:** 1–2 kratka stavka + praktični zgled; **prepovedani termini:** *prilastek, namenilnik, glagolnik, tvornik, naklon*.
4. **Oznake (`oznake`):** 3 oznake z virom s tiskano stranjo: npr. `["MOD-01", "navezne_oblike", "ucbenik_sbz3a_s46"]`, `["MOD-02", "nikalni_zaimki", "ucbenik_sbz3a_s100"]`, `["MOD-06", "svoj_njegov", "zvezek_sbz3a_s114"]`, `["MOD-06", "oziralni_zaimki", "ucbenik_sbz3a_s99"]`, `["MOD-06", "kdo_marsikdo", "ucbenik_sbz3a_s70"]`, `["MOD-06", "se_si", "zvezek_sbz3a_s116"]`.
5. **Shema:** natanko 13 polj, UTF-8 brez BOM, brez podvojenih ID-jev ali podvojenih `pravilni_odgovor`.
6. **Validacija:** po vnosu obvezno poženi `npm run preveri:naloge` in `npm run build`.

## Zaključek
- Izbriši `codexprevajam.lock` (brez `git commit` in brez `git push`).
- Vrni obvezni `[Feedback za Cline]` (3–4 vrstice).

---

# [OPRAVLJENO] 3. 12. 2026 — Faza H1 (kontrolni paket): +22 nalog B2 (Nosilec stanja 10 + U12 4 + Modalni 8; 504 → 526) (sanity check Gemini OK, čaka na kontrolno točko)

Spreminjaj **samo `naloge.json`** (ne `src/`, ne `brain/`, ne `napredek.md`). Pred delom preveri lock (`*.lock`), ustvari `codexprevajam.lock`, po koncu poženi `npm run preveri:naloge` in `npm run build`, izbriši lock in naredi lokalni commit (brez `git push`).

## Cilj (samo B2! Kontrolna točka Cikla 1 po `brain/04-DOPOLNITEV-UCBENIKI.md`)
Dodaj natanko **22 novih avtorskih nalog ravni `B2`** na konec `naloge.json` (504 → **526 nalog**). Obstoječih 504 nalog **ne spreminjaj**. Po tem paketu bo Andrej pregledal razlage, preden nadaljujemo s H2–H5.

## Natančna razporeditev ID-jev in sklopov (22 nalog B2)

| Sklop | Kategorija (Modul) | ID-ji (od–do) | Tipi in število | Vsebinski fokus |
| :--- | :--- | :--- | :--- | :--- |
| **1. Nosilec stanja (U2)** | `vezljivost_in_predlogi` (MOD-01) | `C1-VEZ-074` … `C1-VEZ-083` (10) | `izbira` 6, `vnos` 4 | 3./4. sklon nosilca stanja (*skrbi me, zanima ga, sram ga je, mudi se mi, zdi se nam, dolgčas mu je, všeč ji je, žal mi je, strah jo je, boli me*). Jasno ločiti 3. vs. 4. sklon; preprečiti prenos *jaz sem sram*. |
| **2. Zanikanje poklica vs. obstoja (U12)** | `rodilnik_zanikanja` (MOD-02) | `C1-ROD-068` … `C1-ROD-071` (4) | `izbira` 4 | **Po 2 nalogi v vsako smer:** zanikanje poklica/lastnosti ostane v imenovalniku (*Nina ni zdravnica*), zanikanje prisotnosti/obstoja pa zahteva rodilnik (*Danes v ambulanti ni zdravnice*). Kontekst mora nedvoumno določati pomen. |
| **3. Naklonski izrazi v zanikanju (G2)** | `skladnja_in_slog` (MOD-06) | `C1-SKL-081` … `C1-SKL-088` (8) | `izbira` 8 | Jasno razlikovanje: **odsotnost obveznosti** (*ni treba / ni bilo treba*) ↔ **prepoved** (*ne sme*) ↔ **nezmožnost** (*ne more*), vključno z distraktorji *ne mora* (napaka!) in *noče*. |

## Obvezna pravila (po Akcijskem načrtu SBŽ 3a)
1. **Avtorske priredbe:** 100 % nove, sodobne povedi — **nič kopiranja** iz učbenika ali delovnega zvezka SBŽ 3a.
2. **Ena naloga = ena odločitev o obliki.** Pri `vnos` navedi vse sprejemljive alternative v `alternativni_odgovori` (brez `;` v odgovoru).
3. **Razlage B2 (`brain/02-SLOVENSCINA.md` §3):** 1–2 kratka stavka v vsakdanji slovenščini + praktični zgled; **prepovedani termini:** *prilastek, namenilnik, glagolnik, tvornik, naklon*.
4. **Oznake (`oznake`):** 3 oznake z novim formatom vira s **tiskano stranjo**: npr. `["MOD-01", "nosilec_stanja", "ucbenik_sbz3a_s20"]`, `["MOD-02", "biti_v_zanikanju", "ucbenik_sbz3a_s22"]`, `["MOD-06", "naklonski_zanikanje", "zvezek_sbz3a_s06"]`.
5. **Shema:** natanko 13 polj, UTF-8 brez BOM, brez podvojenih ID-jev ali podvojenih `pravilni_odgovor`.
6. **Validacija:** po vnosu obvezno poženi `npm run preveri:naloge` in `npm run build`.

## Zaključek
- Izbriši `codexprevajam.lock`.
- `git add naloge.json` in `git commit -m "[Codex]: H1 kontrolni paket — 22 B2 nalog (nosilec stanja, U12, modalni; 504 -> 526)"` — brez `git push`.
- Obvezni `[Feedback za Cline]` (3–4 vrstice).

---

# [OPRAVLJENO] 1. 12. 2026 — Faza F4b: +7 nalog B2 tipa `razvrsti_dele` (»Uredi dopis«, 497 → 504 nalog) (commit `11ef0f5`, sanity check Gemini OK)

Spreminjaj **samo `naloge.json`** (ne `src/`, ne `brain/`, ne `napredek.md`). Pred delom preveri lock (`*.lock`), ustvari `codexprevajam.lock`, po koncu poženi `npm run preveri:naloge` in `npm run build`, izbriši lock in naredi lokalni commit (brez `git push`).

## Cilj (samo B2!)
Dodaj **7 novih nalog ravni `B2`** tipa **`razvrsti_dele`** (»Uredi dopis«) v kategorijo **`prakticna_besedila`** (MOD-08) na konec `naloge.json` (497 → **504 naloge**, 28 v MOD-08). Obstoječih 497 nalog **ne spreminjaj**.

## Natančna razporeditev ID-jev in žanrov (7 nalog B2)

| Žanr (`podkategorija`) | ID-ji | Št. |
| :--- | :--- | :---: |
| `pritozba` | `C1-PRA-022`, `C1-PRA-023` | 2 |
| `prosnja` | `C1-PRA-024`, `C1-PRA-025` | 2 |
| `obvestilo` | `C1-PRA-026` | 1 |
| `vabilo` | `C1-PRA-027` | 1 |
| `odjava` | `C1-PRA-028` | 1 |

## Obvezna pravila za `razvrsti_dele` (usklajeno s Claude F4a `7811a75`)
1. **Samo raven `B2`**, `kategorija: "prakticna_besedila"`, `tip_naloge: "razvrsti_dele"`, `kontekst: ""`.
2. **`navodilo`:** **`Uredi dele v smiseln dopis.`** (po želji z enim kratkim stavkom konteksta, npr. za kakšen dopis gre).
3. **`moznosti`:** **5–7 premešanih delov** dopisa v zapisu **`Oznaka::besedilo`** (delitev pri prvem `::`, npr. `Pošiljatelj::Maja Kovač, Cesta 4, 1000 Ljubljana`, `Kraj in datum::Ljubljana, 14. marca 2026`, `Naslovnik::...`, `Zadeva::Zadeva: ...`, `Jedro::...`, `Pozdrav::Lepo vas pozdravljam,`, `Podpis::Maja Kovač`).
   - Deli v `moznosti` morajo biti **premešani** (ne v pravilnem vrstnem redu).
   - Upoštevaj dejansko zgradbo žanra (obvestilo in vabilo brez poštne glave/zadeve!).
   - Brez ponavljanja `::` v oznaki.
4. **`pravilni_odgovor`:** natanko **besedila delov (brez `Oznaka::`)** v pravilnem vrstnem redu, ločena z **`\n\n`**.
5. **`alternativni_odgovori`:** vključi vse jezikovno/žanrsko dopustne druge ureditve (npr. pri obvestilu datum na začetku ali na koncu; pri zamenljivih odstavkih jedra oba vrstna reda), prav tako **samo besedila delov (brez `Oznaka::`), ločena z `\n\n`**.
6. **Sodobne avtorske priredbe:** letnice 2026, jedrnati dopisi (~60–120 besed skupaj), brez podvajanja `pravilni_odgovor` z obstoječimi 497 nalogami.
7. **Shema & oznake:** natanko 13 polj, UTF-8 brez BOM, 3 oznake (npr. `["MOD-08", "pritozba", "ucbenik_s92"]`), B2 razlage (1–2 kratki povedi + praktični zgled).
8. **Validacija:** po vnosu obvezno poženi `npm run preveri:naloge` in `npm run build`.

## Zaključek
- Izbriši `codexprevajam.lock`.
- `git add naloge.json` in `git commit -m "[Codex]: F4b — +7 B2 nalog razvrsti_dele (Uredi dopis; 497 -> 504)"` — brez `git push`.
- Obvezni `[Feedback za Cline]` (3–4 vrstice).

---

# [OPRAVLJENO] 1. 12. 2026 — Faza F3c: Razširitev `prakticna_besedila` (MOD-08, +6 nalog B2: vabilo, odjava, izjava) (commit `08e8b67`, sanity check Gemini OK — 497 nalog)

Spreminjaj **samo `naloge.json`** (ne `src/`, ne `brain/`, ne `napredek.md`). Pred delom preveri lock (`*.lock`), ustvari `codexprevajam.lock`, po koncu poženi `npm run preveri:naloge` in `npm run build`, izbriši lock in naredi lokalni commit (brez `git push`).

## Cilj (samo B2!)
Dodaj **6 novih nalog ravni `B2`** v kategorijo **`prakticna_besedila`** (MOD-08) na konec `naloge.json` (491 → **497 nalog**, 21 v MOD-08). Obstoječih 491 nalog **ne spreminjaj**.

## Natančna razporeditev ID-jev in žanrov (6 nalog B2)

| Žanr (`podkategorija`) | ID-ji | Št. | Značilnosti žanra (sodobne B2 priredbe) |
| :--- | :--- | :---: | :--- |
| `vabilo` | `C1-PRA-016`, `C1-PRA-017` | 2 | Javno/strokovno vabilo (organizator, dogodek, datum, ura, kraj, tema, rok/način prijave, kontakt). Brez klasične poštne glave in brez `Zadeva:`. |
| `odjava` | `C1-PRA-018`, `C1-PRA-019` | 2 | Odjava tečaja/naročnine z utemeljitvijo in prošnjo za povračilo/zaključek obračuna (pošiljatelj, kraj/datum, naslovnik, `Zadeva:`, nagovor, jedro, pozdrav, podpis). |
| `izjava` | `C1-PRA-020`, `C1-PRA-021` | 2 | Osebna/uradna izjava (npr. izjava o izgubi osebnega dokumenta ali odsotnosti; podatki izjavitelja, kraj/datum, naslovnik, naslov `IZJAVA`, zaporedje dogodkov/dejstev, seznam prilog/dokazil, pozdrav, podpis). **Brez** zastarelih zakonskih členov (npr. 42. člen RTV 2005). |

## Obvezna pravila (enako kot F3b)
1. **Vseh 6 nalog je ravni `B2`** (`"raven": "B2"` — brez C1!).
2. **Sodobne avtorske priredbe:** letnice 2026, jedrnata dolžina (**~90–150 besed**), brez okrasnih podčrtajev `___` (edini `___` je dejanska vrzel).
3. **Tip naloge:** **`izbira`** (3–4 jasne možnosti, `pravilni_odgovor` = natančno besedilo pravilne možnosti).
4. **Shema:** natanko 13 polj, UTF-8 brez BOM, brez podvojenih ID-jev ali podvojenih `pravilni_odgovor`.
5. **Oznake (`oznake`):** 3 oznake, npr. `["MOD-08", "vabilo", "ucbenik_s94"]` (`ucbenik_s96` za odjavo, `ucbenik_s97` za izjavo).
6. **B2 razlage:** 1–2 kratki povedi v vsakdanji slovenščini + praktični zgled.
7. **Validacija:** po vnosu obvezno poženi `npm run preveri:naloge` in `npm run build`.

## Zaključek
- Izbriši `codexprevajam.lock`.
- `git add naloge.json` in `git commit -m "[Codex]: F3c — MOD-08 prakticna_besedila (+6 B2 nalog: vabilo, odjava, izjava; 491 -> 497)"` — brez `git push`.
- Obvezni `[Feedback za Cline]` (3–4 vrstice).

---

# [OPRAVLJENO] 1. 12. 2026 — Faza F3b: Nova kategorija `prakticna_besedila` (MOD-08, +15 nalog B2) (commit `35ae0d0`, sanity check Gemini OK — 491 nalog)

Spreminjaj **samo `naloge.json`** (ne `src/`, ne `brain/`, ne `napredek.md`). Pred delom preveri lock (`*.lock`), ustvari `codexprevajam.lock`, po koncu poženi `npm run preveri:naloge` in `npm run build`, izbriši lock in naredi lokalni commit (brez `git push`).

## Cilj (samo B2!)
Atomarno dodaj **15 novih nalog ravni `B2`** v novo kategorijo **`prakticna_besedila`** (MOD-08) na konec `naloge.json` (476 → **491 nalog**). Obstoječih 476 nalog **ne spreminjaj**.

## Natančna razporeditev ID-jev in žanrov (15 nalog B2)

| Žanr (`podkategorija`) | ID-ji | Št. | 5 ciljev znotraj žanra |
| :--- | :--- | :---: | :--- |
| `pritozba` | `C1-PRA-001` … `C1-PRA-005` | 5 | (1) namen in naslovnik, (2) prepoznavanje dela besedila, (3) manjkajoč bistveni podatek, (4) pomenska povezava med odstavkoma, (5) ustrezen zaključek glede na cilj |
| `prosnja` | `C1-PRA-006` … `C1-PRA-010` | 5 | Enakih 5 ciljev (npr. prošnja za tečaj, vračilo preplačila, potrdilo, prilagoditev termina, štipendijo/sofinanciranje) |
| `obvestilo` | `C1-PRA-011` … `C1-PRA-015` | 5 | Enakih 5 ciljev (npr. obnova kopalnice/zaprtje vode, selitev/hrup, sprememba delovnega časa, sestanek stanovalcev, izgubljen predmet) |

## Obvezna pravila (po F0, F3a in F3a-B)
1. **Samo raven `B2`** (`"raven": "B2"` za vseh 15 nalog).
2. **Sodobne avtorske priredbe:** izmišljena sodobna imena, letnice 2026, brez dobesednega prepisa učbenika (str. 92–95).
3. **Dolžina dopisov (ključno po meritvi 375 px):** vsak dopis naj bo jedrnat (**~90–160 besed**), da je na telefonu odlično berljiv!
4. **Oblika `kontekst` z `\n` in `\n\n`:**
   - Pri `pritozba` in `prosnja`: glava pošiljatelja, kraj in datum, naslovnik, vrstica `Zadeva: ...` (ta sproži zložljivo glavo na telefonu in povzetek v kvizu!), jedro, pozdrav, podpis (in priloga, kjer je smiselna).
   - Pri `obvestilo`: **brez** poštne glave in brez `Zadeva:` (nagovor npr. `Spoštovani sosedi!`, kratko jedro, pozdrav, podpis + kontakt, kraj in datum na koncu).
   - **Brez okrasnih podčrtajev `___`** (npr. za podpis) — `___` sme biti v `kontekst` samo tam, kjer je dejanska vrzel!
5. **Tip naloge:** privzeto **`izbira`** (jasne pomenske razlike, 3–4 možnosti, `pravilni_odgovor` = natančno besedilo pravilne možnosti). Če uporabiš `vnos`, dodaj vse smiselne alternative v `alternativni_odgovori` in ne uporabljaj `;` znotraj odgovora.
6. **Shema:** natanko 13 polj, UTF-8 brez BOM, brez podvojenih ID-jev ali podvojenih `pravilni_odgovor`.
7. **Oznake (`oznake`):** 3 oznake, npr. `["MOD-08", "pritozba", "ucbenik_s92"]` (oz. `ucbenik_s93` za prošnjo, `ucbenik_s95` za obvestilo).
8. **B2 razlage:** kratke (1–2 povedi v vsakdanji slovenščini) + praktični zgled.
9. **Validacija:** po vnosu obvezno poženi `npm run preveri:naloge` in `npm run build`.

## Zaključek
- Izbriši `codexprevajam.lock`.
- `git add naloge.json` in `git commit -m "[Codex]: F3b — MOD-08 prakticna_besedila (+15 B2 nalog: pritozba, prosnja, obvestilo; 476 -> 491)"` — brez `git push`.
- Obvezni `[Feedback za Cline]` (3–4 vrstice).

---

# [OPRAVLJENO] 1. 12. 2026 — Faza F1: Paket A (+26 nalog B2 po analizi delovnega zvezka) (commit `76cdb97`, sanity check Gemini OK — 476 nalog)

Spreminjaj **samo `naloge.json`** (ne `src/`, ne `brain/`, ne `napredek.md`). Pred delom preveri lock (`*.lock`), ustvari `codexprevajam.lock`, po koncu poženi `npm run preveri:naloge` in `npm run build`, izbriši lock in naredi lokalni commit (brez `git push`).

## Cilj
Dodaj **26 novih nalog ravni `B2`** (sodobne avtorske priredbe pojavov iz `ucbeniki/analiza_u_nega_gradiva_sloven_ina_c1.md`, **brez** napačnih popravkov iz prvotne analize!) na konec `naloge.json` (450 → **476 nalog**). Obstoječih 450 nalog **ne spreminjaj**.

## Natančna razporeditev ID-jev in blokov (26 nalog B2)

| Blok | Kategorija (Modul) | ID-ji (od–do) | Tipi in število | Vsebinski fokus |
| :--- | :--- | :--- | :--- | :--- |
| **B1** | `skladnja_in_slog` (MOD-06) | `C1-SKL-065` … `C1-SKL-074` (10) | `izbira` 4, `popravek_napake` 3, `parafraza` 1, `stavcni_puzzle` 2 | Naslonke in stopnjevalno priredje (*da mi izdelek ni všeč*, *ampak je postal tudi*, *ampak jih tudi ne proda*; pri parafrazi ohrani pomen brez dodajanja *odlično*). Če katera od 2 sestavljank ne prestane preverbe enoličnosti (7–9 različnih sestavin), jo zamenjaj z `izbira` in to zapiši v Feedback. |
| **B2** | `vezljivost_in_predlogi` (MOD-01) | `C1-VEZ-066` … `C1-VEZ-073` (8) | `izbira` 5, `vnos` 1, `popravek_napake` 2 | *slediti + 3.* (*ji*), *ustaviti komu* (*mi*, avtostop) proti *ustaviti koga* (*me*, varnostnica), povratni glagoli + 2./3. sklon (*držati se*, *dotakniti se*, *veseliti se* + 2.; *čuditi se*, *izogniti se* + 3.); pri *čuditi se lepotam dežele* (`vnos`) v navodilu izrecno določi: *lepota* v množini, *dežela* v ednini. |
| **B3** | `skladnja_in_slog` (MOD-06) | `C1-SKL-075` … `C1-SKL-078` (4) | `vnos` 3, `izbira` 1 | **Glagolnik v različnih sklonih** (*risanje*, *ribarjenje*, *modelarjenje* v povedih; *življenje* / *življenja* kot obliki istega samostalnika). Pri tvorbi osnovne oblike izrecno zahtevaj imenovalnik ednine. |
| **B4** | `skladnja_in_slog` (MOD-06) | `C1-SKL-079` … `C1-SKL-080` (2) | `izbira` 2 | Vprašanje z *kaj* (ednina) in odgovor v množini (*Kaj ga zanima? – Otoki ga zanimajo.*). Podano kot **razjasnitev pravila** (brez oznake »prej si se zmotila«). |
| **B5** | `rodilnik_zanikanja` (MOD-02) | `C1-ROD-066` … `C1-ROD-067` (2) | `izbira` 1, `popravek_napake` 1 | Rodilniški *je* ob dejanskem zanikanju (*… ampak **je** tudi nismo gledali.*); obravnavaj ločeno od vprašanja besednega reda. |

## Obvezna pravila (po F0 in `brain/02-SLOVENSCINA.md`)
1. **Shema:** natanko 13 polj, UTF-8 brez BOM, nobenega podvojenega ID-ja in nobenega podvojenega `pravilni_odgovor` z obstoječimi 450 nalogami.
2. **Oznake (`oznake`):** natanko 3 oznake v obliki `["MOD-0X", "<ucni_pojav>", "zvezek_sXX_nYY"]` (npr. `zvezek_s14_n19`, `zvezek_s12_n17`, `zvezek_s08`), kjer sta stran in številka v analizi znani (strani ne ugibamo — če številke naloge ni, uporabi `zvezek_s08`). Pri novih sestavljankah `stavcni_puzzle` ta 3. oznaka vira nadomesti redundantno oznako `stavcni_puzzle` (`scripts/preveri-puzzle.cjs` to že podpira).
3. **B2 razlage:** kratke (1–2 povedi v vsakdanji slovenščini) + praktični zgled, brez težkega jezikoslovja.
4. **Več vrzeli (`vnos`):** odgovori ločeni z `; `, posamezni odgovori ne smejo vsebovati `;`.
5. **Validacija:** po vnosu obvezno poženi `npm run preveri:naloge` (mora izpisati `VSE PREVERBE OK`) in `npm run build`.

## Zaključek
- Izbriši `codexprevajam.lock`.
- `git add naloge.json` in `git commit -m "[Codex]: F1 Paket A — 26 ciljnih B2 nalog po delovnem zvezku (450 -> 476)"` — brez `git push`.
- Obvezni `[Feedback za Cline]` (3–4 vrstice): kaj narejeno, spremenjene datoteke, stanje lock, izid `npm run preveri:naloge` in `npm run build`.

---

# [OPRAVLJENO] 1. 12. 2026 — 3-krožni posvet za dopolnitev vadnice (`brain/04-DOPOLNITEV-UCBENIKI.md`)

**Pomembno:** To je **načrtovalni posvet** (brez posegov v `naloge.json` ali `src/`). V tem posvetu urejaš **izključno svoj razdelek** v `brain/04-DOPOLNITEV-UCBENIKI.md`.

## Postopek za vsak krog (1, 2 in 3)
1. Preberi `ucbeniki/analiza_u_nega_gradiva_sloven_ina_c1.md` in **vse dosedanje prispevke** v `brain/04-DOPOLNITEV-UCBENIKI.md`.
2. Ne briši in ne spreminjaj prispevkov drugih agentov.
3. Izpolni samo svoj razdelek `### 4. ChatGPT / Codex (Krog X)` glede na krog, ki ga uporabnik zahteva (fokus: jezikovne nianse, konkretne vzorčne naloge iz učbenika/delovnega zvezka, Aljonine tipične napake, praktična besedila).
4. Naredi lokalni commit za `brain/04-DOPOLNITEV-UCBENIKI.md` (`[Codex]: Krog X posveta za dopolnitev vadnice`) — brez `git push`.
5. Vrni obvezni `[Feedback za Cline]` (3–4 vrstice).

---

# [OPRAVLJENO] 28. 11. 2026 — 300 novih sestavljank `stavcni_puzzle` (B2) (commit `a1d0c95`, sanity check DeepSeek OK — baza 450 nalog / 338 sestavljank)

Spreminjaj **samo `naloge.json`** (ne `src/`, ne `brain/`, ne `napredek.md`). Pred delom preveri lock (ustavi se, če lock zaseda tvojo domeno ali skupno datoteko), ustvari `codexprevajam.lock`, po koncu validacija + `npm run build`, izbriši lock in lokalni commit (brez `git push`).

## Cilj
Dodaj **300 novih** sestavljank, vse `raven: "B2"`, `tip_naloge: "stavcni_puzzle"`, `kontekst: ""`, natanko 13 polj. Trenutno: **150 nalog / 38 sestavljank**. Po vnosu: **450 nalog / 338 sestavljank**.

Delo razdeli na **serije po kategorijah** (tabela spodaj) in vsako serijo sproti preveri s skripto; **commit naredi enkrat na koncu** (vseh 300 skupaj).

## Obvezna razporeditev
| Kategorija | Novi ID-ji (od–do) | Št. | Skupaj v kategoriji |
| :--- | :--- | :---: | :---: |
| `vezljivost_in_predlogi` | C1-VEZ-023 … C1-VEZ-065 | 43 | 65 |
| `rodilnik_zanikanja` | C1-ROD-023 … C1-ROD-065 | 43 | 65 |
| `frazeologija_in_pregovori` | C1-FRA-022 … C1-FRA-064 | 43 | 64 |
| `glagolski_vid` | C1-VID-022 … C1-VID-064 | 43 | 64 |
| `dvojina` | C1-DVO-022 … C1-DVO-064 | 43 | 64 |
| `skladnja_in_slog` | C1-SKL-022 … C1-SKL-064 | 43 | 64 |
| `slog_in_sopomenke` | C1-SLO-023 … C1-SLO-064 | 42 | 64 |

ID-je uporabi zaporedno brez lukenj, v tem vrstnem redu (VEZ → ROD → FRA → VID → DVO → SKL → SLO). Skupaj natanko 300.

## Pravila (enako kot za dosedanjih 38 — glej `brain/02-SLOVENSCINA.md` §2.5)
1. 7–9 sestavin, premešane; vsaka = ena beseda ali eno ločilo, **brez presledkov**; končno ločilo (`. ? !`) **ni** med sestavinami, ampak samo v `pravilni_odgovor`.
2. Vse sestavine med seboj **različne**; natanko **ena** z veliko začetnico (začetek povedi). Brez lastnih imen sredi povedi.
3. `pravilni_odgovor` = sestavine v pravem vrstnem redu, en presledek med njimi, končno ločilo na koncu; pred vejico ni presledka, za njo je.
4. **Enoličnost:** iz sestavin mora biti mogoče sestaviti natanko eno poved (oz. le navedene alternative). Pred vnosom sestavine premešaj in poskusi sestaviti napačno poved; če je mogoča, zamenjaj/dodaj besedo.
5. **Raznolikost vrst povedi** (ključno pri 300): mešaj povedne, vprašanja z `Ali` + naslonski niz, vprašalnice (`Kdaj`/`Zakaj`/`Kako`), velelnike, želelne, zanikanje, dvojino, odvisnike. **Noben `pravilni_odgovor` se ne sme podvojiti** (niti z obstoječimi 38).
6. `slovnicna_razlaga`: 1–2 kratka stavka v vsakdanji slovenščini + praktični zgled; `tipicna_napaka`: konkretna napaka pri tej sestavljanki; `oznake`: natanko 3 nizi `["MOD-0X", "<tema_v_snake_case>", "stavcni_puzzle"]`.
7. Vsebina B2, zanimiva (služba/študij/potovanje/vsakdanja situacija), 7–12 besed; brez banalnih primerov.

## Vrstni red in preverjanje
- Nove naloge dodajaj **na konec** polja `naloge`, po kategorijah, znotraj kategorije naraščajoče po ID.
- Obstoječih **150 nalog ne spreminjaj** (niti vsebine niti vrstnega reda niti presledkov).
- `node tmp/preveri-puzzle.cjs` → **338 sestavljank, vse OK** (brez `FAIL`).
- Shema: `skupaj 450 | podvojeni 0 | manjkajoca polja 0 | min/kategorijo 64`.
- UTF-8 brez BOM; `npm run build` uspešen.

## 🚫 Prepovedi
- Ne posegaj v `src/`, `brain/`, `napredek.md`, `.ai-tasks/`.
- Ne spreminjaj sheme (13 polj), ne dodajaj polj, ne briši nalog.
- Ne izvajaj `git push`.

## 📤 Obvezni Feedback
```text
[Feedback za Cline]
- Narejeno: 300 novih sestavljank stavcni_puzzle (B2), baza 450 nalog / 338 sestavljank
- Spremenjene datoteke: naloge.json
- Stanje lock: ni aktivnih lock datotek (lock izbrisan)
- Opozorila / Vprašanja: [št. po kategorijah; izid tmp/preveri-puzzle.cjs; potrditev, da obstojecih 150 nalog nisi spreminjal]
```

Zaključi: `git add naloge.json` → `git commit -m "[Codex]: 300 novih sestavljank stavcni_puzzle (baza 450 nalog, 338 sestavljank)"` — brez `git push`.

---

# [OPRAVLJENO] 28. 11. 2026 — 8 novih sestavljank `stavcni_puzzle` (B2) z mešanimi vrstami povedi (commit `f972a7f`, sanity check DeepSeek OK — baza 150 nalog / 38 sestavljank)

Spreminjaj **samo `naloge.json`** (ne `src/`, ne `brain/`, ne `napredek.md`). Pred delom preveri lock datoteke, ustvari `codexprevajam.lock`, po koncu validacija + `npm run build`, izbriši lock in lokalni commit (brez `git push`).

## Cilj
Dodaj 8 novih sestavljank, vse `raven: "B2"`, `tip_naloge: "stavcni_puzzle"`, `kontekst: ""`, natanko 13 polj. Trenutno je 30 sestavljank in nobena ni neposredno vprašanje. Po vnosu: **150 nalog**, **38 sestavljank**, vse kategorije 21–22 nalog.

## Obvezna razporeditev (ID, kategorija, vrsta povedi)
| ID | kategorija | vrsta povedi |
| :--- | :--- | :--- |
| C1-VEZ-022 | vezljivost_in_predlogi | vprašanje z `Ali` + naslonski niz |
| C1-ROD-022 | rodilnik_zanikanja | vprašanje z `Ali` + naslonski niz |
| C1-FRA-021 | frazeologija_in_pregovori | vprašalnica (`Kdaj`/`Zakaj`/`Kako`) |
| C1-VID-021 | glagolski_vid | vprašanje z `Ali` + naslonski niz |
| C1-DVO-021 | dvojina | velelnik (2. oseba dvojine) |
| C1-SKL-021 | skladnja_in_slog | vprašalnica (`Kdaj`/`Zakaj`/`Kako`) |
| C1-SLO-021 | slog_in_sopomenke | želelni / vljudna prošnja |
| C1-SLO-022 | slog_in_sopomenke | velelnik / vljudno-velelni |

ID-je uporabi **natanko tako**, v tem vrstnem redu, brez lukenj. Skupna mešanica: 3× vprašanje z `Ali`, 2× vprašalnica, 2× velelnik, 1× želelni.

## Pravila za vsako sestavljanko (kot za dosedanjih 30, glej `brain/02-SLOVENSCINA.md`)
1. 7–9 sestavin, premešane; vsaka = ena beseda ali eno ločilo, **brez presledkov**; končno ločilo (`. ? !`) **ni** med sestavinami.
2. Vse sestavine med seboj **različne**; natanko **ena** z veliko začetnico.
3. `pravilni_odgovor` = sestavine v pravem vrstnem redu, en presledek med njimi, končno ločilo na koncu (`?` pri vprašanjih; `!` ali `.` pri velelniku/želelnem). Pred vejico ni presledka, za njo je.
4. **Enoličnost:** vprašalnice in velelniki pogosto dopuščajo več vrstnih redov — če je kak vrstni red resnično sprejemljiv, ga navedi v `alternativni_odgovori`; sicer sestavine izberi tako, da je rešitev enolična (naslonski niz, zveza z veznikom). `slovnicna_razlaga` naj pove, kateri del vrstnega reda je vezan in kateri prost.
5. `slovnicna_razlaga`: 1–2 kratka stavka v vsakdanji slovenščini + praktični zgled; `tipicna_napaka`: konkretna napaka pri tej sestavljanki; `oznake`: natanko 3 nizi `["MOD-0X", "<tema_v_snake_case>", "stavcni_puzzle"]`.
6. Vsebina B2, zanimiva (služba/študij/potovanje/vsakdanja situacija), 7–12 besed; brez banalnih primerov.

## Vrstni red in preverjanje
- Nove naloge dodaj **na konec** polja `naloge` po vrstnem redu tabele; obstoječih **142 nalog ne spreminjaj** (niti vsebine niti vrstnega reda niti presledkov).
- `node tmp/preveri-puzzle.cjs` → pričakovano **38 sestavljank, vse OK** (skripta preveri sestavine, eno veliko začetnico, sestavljivost odgovorov in alternativ, brez podvojenih rešitev).
- Shema: `skupaj 150 | podvojeni 0 | manjkajoca polja 0 | min/kategorijo 21`.
- UTF-8 brez BOM; `npm run build` uspešen.

## 🚫 Prepovedi
- Ne posegaj v `src/`, `brain/`, `napredek.md`, `.ai-tasks/`.
- Ne spreminjaj sheme (13 polj), ne dodajaj polj, ne briši nalog.
- Ne izvajaj `git push`.

## 📤 Obvezni Feedback
```text
[Feedback za Cline]
- Narejeno: 8 novih sestavljank stavcni_puzzle (B2) z mesanimi vrstami povedi, baza 150 nalog
- Spremenjene datoteke: naloge.json
- Stanje lock: ni aktivnih lock datotek (lock izbrisan)
- Opozorila / Vprašanja: [št. po kategorijah; izid tmp/preveri-puzzle.cjs; potrditev, da obstojecih 142 nalog nisi spreminjal]
```
Zaključi: `git add naloge.json` → `git commit -m "[Codex]: 8 novih sestavljank z mesanimi vrstami povedi (baza 150 nalog)"` — brez `git push`.

---

# [OPRAVLJENO] 27. 11. 2026 — Vnos 5 nalog tipa stavcni_puzzle

- Na konec polja `naloge` prenesenih 5 potrjenih objektov 1:1: C1-SKL-016, C1-DVO-016, C1-VID-016, C1-FRA-016, C1-SLO-016; obstoječih 112 nalog je nespremenjenih.
- `predlogi-stavcni-puzzle.json` izbrisan; vsebina je zdaj v `naloge.json`.
- Validacija uspešna: 117 nalog (93 B2 / 24 C1), brez podvojenih ID-jev, natanko 13 polj, UTF-8 brez BOM; sestavine se ujemajo z vsemi rešitvami in alternativami.
- Najmanj nalog na kategorijo je po vnosu 16 (navodila so pričakovala 15); `npm run build` uspešen.
- Brez posegov v `src/`, `brain/` in `napredek.md`; zaključek z lokalnim commitom, brez `git push`.

# 📥 [OPRAVLJENO 27. 11. 2026 — `9c4f23c`] 25 novih sestavljank `stavcni_puzzle` (B2)

**Izid (preveril orkestrator DeepSeek):** vnesenih 25 nalog po razporeditvi (VEZ 020–021, ROD 019–021, FRA/VID/DVO/SKL/SLO 017–020); baza **142 nalog** (118 B2 / 24 C1), **30 sestavljank**, kategorije 20–21; prvih 117 nalog JSON-identičnih; `tmp/preveri-puzzle.cjs` 30/30 OK; UTF-8 brez BOM; `npm run build` OK; lokalni commit brez `git push`. Naloga je zaključena — spodnjih navodil **ne izvajaj ponovno**.
**Odprta želja za naslednji paket (še ni naloga):** 6–8 sestavljank z mešanimi vrstami povedi (vprašanja z `Ali` + naslonke, vprašalnice, velelniki) — med 30 obstoječimi ni neposrednega vprašanja.

---

## Stanje
- Baza ima **117 nalog**; tip `stavcni_puzzle` je v njej s **5 nalogami** (B2), vmesnik ga podpira in je objavljen na GitHub Pages.
- Cilj: dodati **25 novih sestavljank istega tipa**, vse raven **B2**; po vnosu **142 nalog** (93 + 25 B2, 24 C1).
- Shema se ne spreminja: natanko **13 polj** na nalogo, brez novih polj in brez posegov v `src/`.

## Razporeditev (obvezna — da ostaneta baza in kategorije uravnoteženi)
| Kategorija | Oznaka modula | Novi ID-ji | Št. | Skupaj po vnosu |
| :--- | :--- | :--- | :--- | :--- |
| `vezljivost_in_predlogi` | MOD-01 | `C1-VEZ-020`, `C1-VEZ-021` | 2 | 21 |
| `rodilnik_zanikanja` | MOD-02 | `C1-ROD-019` … `C1-ROD-021` | 3 | 21 |
| `frazeologija_in_pregovori` | MOD-03 | `C1-FRA-017` … `C1-FRA-020` | 4 | 20 |
| `glagolski_vid` | MOD-04 | `C1-VID-017` … `C1-VID-020` | 4 | 20 |
| `dvojina` | MOD-05 | `C1-DVO-017` … `C1-DVO-020` | 4 | 20 |
| `skladnja_in_slog` | MOD-06 | `C1-SKL-017` … `C1-SKL-020` | 4 | 20 |
| `slog_in_sopomenke` | MOD-07 | `C1-SLO-017` … `C1-SLO-020` | 4 | 20 |

ID-je uporabi **natanko tako** — brez lukenj, brez novih kategorij, brez novih modulov.

## Pravila za vsako sestavljanko
1. **Polja:** 13 polj; `kontekst` = `""`, `raven` = `"B2"`, `tip_naloge` = `"stavcni_puzzle"`, `alternativni_odgovori` = polje (lahko prazno).
2. **Sestavine (`moznosti`):** 7–9 sestavin v **premešanem** vrstnem redu; vsaka sestavina je ena beseda **ali** eno ločilo, **brez presledkov znotraj**; končnega ločila (`. ? !`) med sestavinami **ni**.
3. **Enoličnost:** vse sestavine so med seboj **različni nizi**; natanko **ena** sestavina se začne z veliko začetnico (začetek povedi). Ne uporabljaj lastnih imen, ki bi zahtevala veliko začetnico sredi povedi — razen če je taka sestavina edina taka (tedaj mora biti začetek povedi še vedno nedvoumen).
4. **Rešitev:** `pravilni_odgovor` = sestavine v pravilnem vrstnem redu, združene z **enim presledkom**, na koncu končno ločilo. Pred vejico ni presledka, za njo je en presledek (npr. `Obljubila sem mu, da se bom vrnila.`).
5. **Vsaka sestavina natanko enkrat:** nobene sestavine ne uporabi dvakrat in ne dodajaj besed, ki jih ni med sestavinami.
6. **Alternative:** v `alternativni_odgovori` navedi samo resnično sprejemljive vrstne rede, sestavljive iz istih sestavin. Če je vrstni red vezan (naslonski niz, zveza z veznikom), alternative **ni**.
7. **Enolična rešljivost:** iz samih sestavin mora biti mogoče sestaviti natanko eno smiselno poved (oz. le navedene alternative). Preden nalogo vneseš, sestavine premešaj in poskusi sestaviti »napačno« poved — če je mogoča, besedo zamenjaj ali dodaj (npr. prislov), da bo rešitev enolična.


8. **Vsebina (B2):** zahtevnejša vezljivost, rodilnik zanikanja, frazeologija/pregovor v rabi, glagolski vid v odvisniku, dvojina v večbesedni zvezi, polstavčne strukture, slogovni register — po `brain/02-SLOVENSCINA.md`. Brez banalnih osnovnošolskih primerov; vsaka poved naj ima 7–12 besed in naj bo vsebinsko zanimiva (vsakdanja situacija, služba, študij, potovanje).
9. **Razlaga (`slovnicna_razlaga`):** 1–2 kratka stavka v vsakdanji slovenščini + kratek praktični zgled; brez težkih izrazov (kot pri obstoječih petih sestavljankah, 130–210 znakov).
10. **Tipična napaka (`tipicna_napaka`):** konkretna napaka, ki jo učenka pri **tej** sestavljanki zlahka naredi (napačen vrstni red naslonk, pozabljena vejica, zamenjana predloga, napačna oblika v dvojini).
11. **Oznake (`oznake`):** natanko trije nizi: `["MOD-0X", "<tema_v_snake_case>", "stavcni_puzzle"]`; tema naj opiše pojav (npr. `naslonski_niz`, `frazem_v_povedi`, `ujemanje_v_dvojini`, `vid_v_kontekstu`).
12. **Podkategorija:** kratka oznaka pojava v `snake_case`, skladna z obstoječim besediščem kategorije (izbor): VEZ `vezljivost_glagolov`, `predlozno_dopolnilo`, `dajalnisko_predlozno_dopolnilo`; ROD `delni_rodilnik_in_rodilnik_zanikanja`, `zanikanje_glavnega_stavka`, `predlog_brez`; FRA `frazem_v_povedi`, `pregovor_v_kontekstu`, `popravek_zamesanega_frazema`; VID `vid_v_kontekstu`, `faza_dejanja_ob_glagolih_zacetka`, `sprotnost_ob_prislovih`; DVO `ujemanje_v_dvojini`, `oba_in_obe`, `dajalnik_dveh_oseb`; SKL `naslonski_niz`, `vejica_pred_ker`, `namen_z_da_bi`; SLO `slogovni_register`, `vljudna_prosnja`, `sopomenka_v_kontekstu`. Nove podkategorije so dovoljene, a naj se ne podvajajo po nepotrebnem.

## Vrstni red v datoteki
- Nove naloge dodaj **na konec** polja `naloge`, v vrstnem redu MOD-01 → MOD-07 (`VEZ`, `ROD`, `FRA`, `VID`, `DVO`, `SKL`, `SLO`), znotraj kategorije naraščajoče po ID.
- Obstoječih **117 nalog ne spreminjaj** — niti vsebine niti vrstnega reda niti presledkov.

## Preverjanje (obvezno pred commitom)
1. Shema (isti ukaz kot v `.clinerules`): 142 nalog, 0 podvojenih ID-jev, 0 manjkajočih polj, min **20**/kategorijo.
2. Zaženi **pripravljeno** skripto: `node tmp/preveri-puzzle.cjs` (pripravil orkestrator; ne spreminjaj je). Za vsako sestavljanko preveri: `kontekst === ''`, `raven === 'B2'`, 13 polj, 7–9 sestavin, sestavine brez presledkov in brez končnega `. ? !`, sestavine med seboj različne, natanko ena z veliko začetnico, `pravilni_odgovor` in vsaka alternativa sestavljiva iz sestavin (ločila kot samostojne enote), brez večkratnih presledkov in presledka pred ločilom, ter da se noben pravilni odgovor ne ponovi. Pričakovano: `117 + 25 = 142` nalog, `sestavljank: 30`, vse `OK`, `BOM: false`, `min/kategorijo: 20`.
   Če skripta karkoli označi s `FAIL`, popravi **nalogo** (ne skripte) in jo zaženi znova.
3. Vseh 25 rešitev preberi **naglas**; preveri, da je vsaka poved naravna, slovnično pravilna in nedvoumna.
4. UTF-8 brez BOM: `node -e "const b=require('fs').readFileSync('naloge.json');console.log('BOM:',b[0]===0xEF&&b[1]===0xBB&&b[2]===0xBF)"` → `BOM: false`.
5. `npm run build` uspešen.

## 🚫 Prepovedi
- Ne posegaj v `src/`, `brain/`, `napredek.md` ali `.ai-tasks/`.
- Ne spreminjaj obstoječih 117 nalog in ne dodajaj novih polj.
- Ne izvajaj `git push`.

## 📤 Obvezni Feedback
```text
[Feedback za Cline]
- Narejeno: 25 novih sestavljank stavcni_puzzle (B2), baza 142 nalog
- Spremenjene datoteke: naloge.json
- Stanje lock: ni aktivnih lock datotek (lock izbrisan)
- Opozorila / Vprašanja: [št. po kategorijah; potrditev, da obstoječih 117 nalog nisi spreminjal; izid preverjanja s tmp/preveri-puzzle.cjs]
```
Zaključi z lokalnim commitom: `git add naloge.json` in `git commit -m "[Codex]: 25 novih sestavljank stavcni_puzzle (B2), baza 142 nalog"` — brez `git push`.

# 🗄️ (arhiv) Prejšnja naloga — vnos 5 potrjenih nalog tipa `stavcni_puzzle` v `naloge.json` (opravljeno, `b5f2087`)

## Stanje

* `predlogi-stavcni-puzzle.json` vsebuje 5 potrjenih B2 nalog: `C1-SKL-016`, `C1-DVO-016`, `C1-VID-016`, `C1-FRA-016`, `C1-SLO-016`.
* Podpora tipu v vmesniku je končana (Claude Code, commit `063a834`: `src/types.ts`, `src/main.ts`, `src/style.css`) in v živo preverjena v brskalniku.
* Sanity check DeepSeek (27. 11. 2026): predlog veljaven (13 polj, 7–9 sestavin, brez presledkov v sestavinah, vsaka sestavina enkrat), `naloge.json` še vedno 112 nalog, build uspešen, brez lock datotek.

## 📋 Kaj narediti

1. Preberi `predlogi-stavcni-puzzle.json`.
2. Preveri, da v `naloge.json` ni nobenega od petih ID-jev (27. 11. 2026 so bili prosti).
3. Vstavi vseh 5 objektov na **konec polja `naloge`**, v vrstnem redu: SKL-016, DVO-016, VID-016, FRA-016, SLO-016. Vsak objekt prepiši **1:1** z vsemi 13 polji; ne preimenuj ID-jev, ne dodajaj polj, ne spreminjaj vrstnega reda sestavin v `moznosti`.
4. `kontekst` ostane `""`; končno ločilo ostane samo v `pravilni_odgovor`; `pravilni_odgovor` mora biti natanko združene `moznosti` z enim presledkom med njimi.
5. Dovoljeni so le mikro-popravki jezikovnih besedil v `navodilo`, `slovnicna_razlaga` in `tipicna_napaka` (če najdeš dejansko napako). `moznosti`, `pravilni_odgovor` in `alternativni_odgovori` pusti nespremenjene — ujemati se morajo z različico, ki je bila v vmesniku že preverjena. `C1-VID-016` naj ostane v moški obliki (naloga preverja vid, ne spola).
6. Izbriši `predlogi-stavcni-puzzle.json` (vsebina je zdaj v bazi) in izbris navedi v commitu.
7. `brain/00-INDEX.md` in `napredek.md` ureja orkestrator. Na začetek **te** datoteke dodaj povzetek po ustaljenem vzorcu (`# [OPRAVLJENO] 27. 11. 2026 — Vnos 5 nalog tipa stavcni_puzzle` + 4–5 vrstic); prejšnji povzetek pusti v arhivu.

## 🧪 Preverjanje

1. Shema (koren projekta) — pričakovano `skupaj 117 | podvojeni 0 | manjkajoca polja 0 | min/kategorijo 15`:

   ```powershell
   node -e "const a=JSON.parse(require('fs').readFileSync('naloge.json','utf8')).naloge;const r=['id','kategorija','podkategorija','raven','tip_naloge','navodilo','kontekst','moznosti','pravilni_odgovor','alternativni_odgovori','slovnicna_razlaga','tipicna_napaka','oznake'];const c={};a.forEach(t=>c[t.kategorija]=(c[t.kategorija]||0)+1);const ids=a.map(t=>t.id);console.log('skupaj',a.length,'| podvojeni',ids.filter((x,i)=>ids.indexOf(x)!==i).length,'| manjkajoca polja',a.filter(t=>r.some(k=>!(k in t))).length,'| min/kategorijo',Math.min(...Object.values(c)))"
   ```

2. Za vseh 5 novih nalog: vsaka sestavina brez presledka znotraj sestavine, vsaka uporabljena natanko enkrat, `pravilni_odgovor` se ujema z združenimi sestavinami (velikost črk in končno ločilo ne štejeta).
3. UTF-8 **brez BOM**; `npm run build` (TypeScript + Vite) uspe.
4. Lock: pred delom ustvari `codexprevajam.lock`, ob koncu ga obvezno izbriši.
5. Zaključek: `git add naloge.json .ai-tasks/2-codex.md`, `git rm predlogi-stavcni-puzzle.json`, nato `git commit -m "[Codex]: Vnos 5 nalog tipa stavcni_puzzle (Sestavi poved) v naloge.json"` — **brez `git push`**.

## 🚫 Prepovedi

* Ne urejaj `src/`, `brain/`, `napredek.md`.
* Ne spreminjaj obstoječih 112 nalog, kategorij in sheme.
* Ne izvajaj `git push`.

## 📤 Obvezni Feedback

Na koncu odgovora en sam blok z oznako `text`:

```text
[Feedback za Cline]
- Narejeno: [kaj je vstavljeno + rezultat validacije]
- Spremenjene datoteke: [naloge.json, .ai-tasks/2-codex.md, predlogi-stavcni-puzzle.json (izbrisan)]
- Stanje lock: ni aktivnih lock datotek (lock izbrisan)
- Opozorila / Vprašanja: [brez / opozorilo]
```


# 🗄️ Arhiv prejšnjih predaj


## [OPRAVLJENO] 27. 11. 2026 — Predlog 5 nalog novega tipa stavcni_puzzle (B2)

- Pripravljeni ID-ji: C1-SKL-016, C1-DVO-016, C1-VID-016, C1-FRA-016, C1-SLO-016.
- Predlog: predlogi-stavcni-puzzle.json; natanko 5 objektov s po 13 polji, UTF-8 brez BOM.
- Navodilo omejuje rešitve na začetno besedo z veliko začetnico in nevtralen besedni red; dodane so nevtralne alternative, ne zaznamovane ali pesniške razporeditve.
- Omejitev tipa: VID in SLO utrjujeta rabo že ponujenih oblik; brez odvečnih sestavin ne preverjata samostojne izbire vida oziroma sopomenke.
- naloge.json, src/, brain/ in napredek.md ostajajo nespremenjeni; predlog še ni vključen v aplikacijo.

## [OPRAVLJENO] 25. 11. 2026 — Kratka kontrola petih novih B2 nalog iz commita `045f848`

* **Pregledanih:** natanko 5 nalog (`C1-VEZ-019`, `C1-ROD-018`, `C1-DVO-005`, `C1-VID-012`, `C1-SKL-004`).
* **Spremenjeno:** `C1-ROD-018` — `navodilo` in `slovnicna_razlaga`; `C1-VID-012` — `navodilo`; ostale tri brez popravkov. ID-ji, rešitve in metapodatki nespremenjeni.
* **Commit:** `00311d2` + mikro-popravek `e941ff3` (zveza `sodi za` → `dopolnjuje` v navodilu `C1-ROD-018`), samo `naloge.json`, brez `git push`.
* **Sanity check (DeepSeek):** 3 spremenjena besedilna polja na 2 ID-jih, 112 nalog (88 B2 / 24 C1), 0 podvojenih ID-jev, 0 manjkajočih polj, min 15/kategorijo, UTF-8 brez BOM, brez lock datotek, `npm run build` uspešen.

## [OPRAVLJENO] 25. 11. 2026 — Jezikovni pregled 49 novih B2 nalog in predlogi UI besedil

### Obseg in rezultat

Prejšnja lokalna predaja je vsebovala seznam 44 dodatkov, ne novega seznama 49 nalog. Obseg je zato dopolnjen s petimi nalogami iz zapisa z dne 24. 11. 2026 v brain/00-INDEX.md. Pregledanih je natanko 49 nalog, vsi ID-ji imajo predpono `C1-`:

- VEZ-018, ROD-017, DVO-004, SKL-003, VID-011 (5).
- FRA-011–015 (5), VID-013–015 (3), DVO-006–015 (10), SKL-005–015 (11), SLO-001–015 (15).

Pregledana besedilna polja: `navodilo`, `kontekst`, `moznosti`, `pravilni_odgovor`, `alternativni_odgovori`, `slovnicna_razlaga`, `tipicna_napaka`.
Popravljenih 21 polj pri 18 nalogah: samo navodila, razlage in opozorila. Ostalih 31 pregledanih nalog ne potrebuje popravkov. ID-ji, vrstni red, struktura, metapodatki, konteksti in rešitve so ohranjeni; preostalih 63 nalog je nespremenjenih.

Ključni popravki: »nismo prejeli obeh« ne pomeni nujno, da manjkata oba izvoda; tudi »da« lahko uvaja namen; navodilo o pogoju se zdaj nanaša na število prijavljenih; razlage dvojine in tvorbe pridevnika so jasnejše. Pri več popravkih in parafrazah je izrecno zahtevan vnos celotne povedi. B2 razlage ostajajo dolge 1–2 povedi in vsebujejo praktični zgled.

## Predlogi UI besedil za Claude Code (še niso vneseni v src/)

Pregledana dejanska besedila in vedenje v `src/main.ts`: `BESEDILA_RAVEN`, `gumbPonastaviIzbor`, gumb posamezne naloge in `ponastaviIzbor`.

| Mesto | Predlog |
| --- | --- |
| Izbirnik ravni | »Samo B2« / »Samo C1« / »Vse ravni (B2 in C1)«; ohraniti »Raven nalog«. |
| Nadnaslov za vse ravni | »Ravni B2 in C1«; za posamezno raven ohraniti »Raven B2« oziroma »Raven C1«. |
| Posamezna naloga | Ohraniti »Ponastavi nalogo« in `aria-label` »Ponastavi nalogo {ID}«. |
| Opis posamezne ponastavitve | »Izbriše odgovor in rezultat ter zapre razlago te naloge.« Razlaga se zapre, njeno besedilo se ne izbriše. |
| Gumb izbora | »Ponastavi rezultate (N)«; jasneje pove, da se ne ponastavijo filtri. |
| Opis gumba izbora | »Izbriše shranjene rezultate nalog v izboru: {opisIzbora(false)}. Filter »samo nerešene« pri tem ne velja.« |
| Dostopno ime gumba izbora | »Ponastavi rezultate. Število nalog s shranjenim rezultatom: N. Izbor: {opisIzbora(false)}.« |
| Potrditev v seznamu | »Želite izbrisati shranjene rezultate za izbor »{opisIzbora(false)}«? Število nalog s shranjenim rezultatom: N. Filter »samo nerešene« pri tem ne velja.« |
| Dodatek potrditvi v kvizu | »Trenutni kviz se bo začel znova z istimi nalogami.« |

N pomeni število nalog s shranjenim rezultatom v izboru ravni, kategorije in tipa; ne števila vseh nalog ali vseh osnutkov. Predlagana poved »Število nalog ...: N« se izogne napačnemu sklanjanju pri 1, 2, 3 in 4. Pri posamezni ponastavitvi nova potrditev ni potrebna. Predlogi ne spreminjajo vedenja ponastavljanja.

## Preverjanje

Uspešno: primerjava s HEAD potrjuje omejitev sprememb na navedene naloge in besedilna polja; UTF-8 brez BOM, veljaven JSON, ohranjena shema in enolični ID-ji; 112 nalog (88 B2 / 24 C1), najmanj 15 na kategorijo. Preverjeno ujemanje rešitev z možnostmi in števila vnosov z vrzelmi. `npm run build` (TypeScript + Vite) je uspel. Lock je ob zaključku odstranjen. Samo lokalni commit, brez push.

---

### Arhiv prejšnje predaje

[OPRAVLJENO] 25. 11. 2026 — Pregledanih vseh 44 obstoječih B2 razlag in opozoril; dodatno poenostavljenih 27 razlag ter izbrana opozorila. Dodanih 44 novih B2 nalog: FRA-011–015, VID-013–015, DVO-006–015, SKL-005–015 in SLO-001–015 (vsi ID-ji s predpono C1-). Skupaj 112 nalog: 88 B2 / 24 C1. Vseh sedem projektnih kategorij ima vsaj 15 nalog skupaj: vezljivost 19, rodilnik 18, preostalih pet po 15. Vejice in odvisniki so vključeni v skladnjo, register in besedotvorje v slog. Preverjeni UTF-8 brez BOM, shema, ID-ji, vrzeli, rešitve in build; C1 naloge ohranjene. Brez git push.

_Starejša navodila (poenostavitev B2 razlag in razširitev baze) so izpolnjena in nadomeščena; odstranjena ob pripravi naloge 25. 11. 2026._




