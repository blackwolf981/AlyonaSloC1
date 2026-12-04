# [OPRAVLJENO] 4. 12. 2026 — Faza H12 (Cikel 3): Preostale B2 teme iz SBŽ 3a (+22 nalog; 675 → 697)

**Način:** `[AVTONOMNO]` (Playbook v3.0, Varianta B — `07-AVTONOMNA-IZVEDBA.md`).
Spreminjaj **samo `naloge.json`** (ne `src/`, ne `scripts/`, ne `brain/`, ne `napredek.md`, ne `package.json`, ne `.mp3`).
**STROGO PRAVILO (varčevanje z žetoni):** **NE odpiraj nobenih PDF-jev v `ucbeniki/` in ne zaganjaj Pythona za slike/PDF!** Vse točne oznake strani so že navedene spodaj v pravilu 4.
**`[AVTONOMNO]` pravila:** NE ustvarjaj lock datoteke, NE izvajaj `git commit`, NE izvajaj `git push`, NE briši tujih datotek — na koncu vrni `[Feedback za vodjo]`.

---

## Cilj (samo B2! Faza H12 Cikla 3 po 4/4 konsenzu v `brain/07-POSVET-CIKEL-3.md`)
Dodaj natanko **22 novih avtorskih nalog ravni `B2`** na konec polja `naloge` v `naloge.json` (675 → **697 nalog**).
**Obstoječih 675 nalog v tej fazi NE spreminjaj!** (Popravek 5 starih H5 razlag bo ločena faza **H12-FIX** z ločenim commitom.)

## Natančna razporeditev ID-jev in podsklopov (22 nalog B2)

| Podsklop | Kategorija (Modul) | Podkategorija | ID-ji (od–do) | Tipi in število | Vsebinski fokus in obvezna pravila (4/4 konsenz) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Besedotvorje (G4 #9)** | `slog_in_sopomenke` (MOD-07) | `besedotvorje_pridevniki_prebivalci` | `C1-SLO-073` … `080` (8) | `izbira` 4, `vnos` 4 | Vrstni pridevniki iz zemljepisnih imen (*kraški, dunajski, koprski*), snovni pridevniki (*lesen, usnjen, papirnat*), prebivalska imena (*Koprčan, Kranjčanka, Rusinja* — ne *Rusinka*). **OBVEZNO:** `normaliziraj()` ne loči velikih/malih črk, zato **veliko/malo začetnico preverjaj izključno z `izbira`**! Pri `vnos` (4×) preverjaj le besedotvorno obliko/pripono/spol in **v navodilu vedno podaj izhodiščno besedo** (npr. `(Koper → prebivalec)` ali `(les → snovni pridevnik)`), da je rešitev enolična. Izogibaj se spornim dvojnicam ali pa vse knjižne dvojnice navedi v `alternativni_odgovori`. |
| **2. Strinjanje po registru (U14) + Stopnjevanje (§7.2)** | `slog_in_sopomenke` (MOD-07) | `register_strinjanje_in_stopnjevanje` | `C1-SLO-081` … `088` (8) | `izbira` 6, `vnos` 2 | **4× U14 strinjanje/nestrinjanje po registru** (`izbira`): navodilo jasno določi naslovnika, odnos in položaj (uradno vs. prijateljsko); vse možnosti naj izražajo **isto stopnjo strinjanja**, napačne možnosti pa naj bodo **jasno neprimerne po registru** (ne le »manj lepe«); razlaga naj imenuje naslovnika/položaj. **4× stopnjevanje** (2× `izbira`, 2× `vnos`): *boljši, večji, slabši, čim prej, vedno več*. Pri `vnos` samo enolične oblike (npr. *dober → boljši* ali *čim prej*; nikoli *bolj/najbolj + pridevnik* z dvojnicami). **Pravilo za *čim prej*:** če naloga meri zapis skupaj/narazen, navodilo **ne** razkrije števila besed; preverjanje mora sprejeti `čim prej` in zavrniti `čimprej`. |
| **3. Ženska sklanjatev na soglasnik (G4 #12)** | `vezljivost_in_predlogi` (MOD-01) | `zenska_sklanjatev_soglasnik` | `C1-VEZ-117` … `119` (3) | `izbira` 2, `vnos` 1 | Samostalniki na *-ost*, *pot*, *kri*, *sol* s pridevnikom (npr. *kljub številnim prepovedim, s pomočjo, na poti, s soljo, s krvjo, s potjo*). Kontekst za *pot* mora biti nedvoumen (ženski spol = cesta/potovanje, ne znoj). Pri `vnos` (1×) uporabi enolično obliko na *-ost* (npr. orodnik ali dajalnik/mestnik) z izhodiščno besedo v navodilu. |
| **4. Deležnik na *-č* (G2 #8)** | `skladnja_in_slog` (MOD-06) | `deleznik_na_c` | `C1-SKL-147` … `149` (3) | `izbira` 3 | **Samo pridevniška raba in pretvorba najpogostejših sodobnih oblik** (*voda, ki teče → tekoča voda*; *stranka, ki vlada → vladajoča stranka*; *zadeva, ki se ponavlja / prihajajoči teden / pričakujoči* ipd., brez prislovnih oblik na *-e/-aje* in brez arhaičnih oblik ter brez dvoumne razlike pri *sodelujoči*). Možnosti naj ohranijo isti samostalnik in slovnično ujemanje, da odgovor odloči pomen ciljne oblike. |

*Opomba o zamenjavi tipa:* če predvideni `vnos` kljub zožitvi navodila dopušča preveč rešitev, ga zamenjaj z drugo nalogo istega sklopa, ki omogoča povsem enoličen `vnos`, da razmerje tipov v sklopu ostane enako.

## Obvezna pravila (enako kot Cikel 2 + konsenz G0)
1. **Avtorske priredbe:** 100 % nove, sodobne slovenske povedi — **nič kopiranja** iz SBŽ 3a.
2. **Ena naloga = ena odločitev.** Pri `vnos` je v `kontekst` natanko ena vrzel `___`, `moznosti: []`, brez `;` v `pravilni_odgovor`. Pri `izbira` je v `kontekst` natanko ena vrzel `___` (da TTS zanesljivo prebere celo poved z vstavljenim pravilnim odgovorom!), 3–4 enolične možnosti, ključ med njimi.
3. **Razlage B2 (`slovnicna_razlaga`):** 1–2 kratka stavka v vsakdanji slovenščini + praktični zgled z narekovaji `»…«`; **prepovedani termini:** *prilastek, namenilnik, glagolnik, tvornik, naklon*.
4. **Oznake (`oznake`):** 3 oznake — uporabi **točno te predpisane oznake vira** (brez odpiranja PDF-jev!):
   - `C1-SLO-073`…`080` (besedotvorje): `["MOD-07", "besedotvorje_pridevniki_prebivalci", "zvezek_sbz3a_s40"]` (ali `s44` / `s50` / `s63`)
   - `C1-SLO-081`…`084` (U14 register): `["MOD-07", "register_strinjanje_in_stopnjevanje", "ucbenik_sbz3a_s120"]`
   - `C1-SLO-085`…`088` (stopnjevanje): `["MOD-07", "register_strinjanje_in_stopnjevanje", "zvezek_sbz3a_s45"]`
   - `C1-VEZ-117`…`119` (ž. sklanjatev na soglasnik): `["MOD-01", "zenska_sklanjatev_soglasnik", "zvezek_sbz3a_s61"]` (ali `s62` / `s63`)
   - `C1-SKL-147`…`149` (deležnik na *-č*): `["MOD-06", "deleznik_na_c", "ucbenik_sbz3a_s124"]` (ali `zvezek_sbz3a_s125`)
5. **Shema in kodiranje:** natanko 13 polj (`id, kategorija, podkategorija, raven, tip_naloge, navodilo, kontekst, moznosti, pravilni_odgovor, alternativni_odgovori, slovnicna_razlaga, tipicna_napaka, oznake`), UTF-8 brez BOM, brezhibni šumniki (`č, š, ž`), brez podvojenih ID-jev ali podvojenih `pravilni_odgovor`.
6. **Validacija in preizkus `vnos`:** po vnosu preveri veljavnost JSON, UTF-8, `npm run preveri:naloge`, `npm run build` ter za vsak nov `vnos` preveri, da `normaliziraj` iz `src/preverjanje.ts` sprejme `pravilni_odgovor` (in vse `alternativni_odgovori`) ter zavrne bližnjo napačno obliko.

## Zaključek
- Brez lock datoteke, brez `git commit` in brez `git push`.
- Vrni obvezni `[Feedback za vodjo]` (Narejeno, Spremenjene datoteke, Stanje lock / commit, Opozorila / Vprašanja).
