# 📚 Avtonomni 3-krožni posvet: *Slovenska beseda v živo 3a* → dopolnitev vadnice B2

**Cilj:** Skupaj ugotoviti, katere vaje Aljonina vadnica (`naloge.json`, 504 naloge) že ima in katere glede na delovni zvezek in učbenik *Slovenska beseda v živo 3a* še manjkajo, razrešiti odprte odločitve `a)–h)` ter določiti prednostni seznam paketov za **akcijski načrt**.  
**Nepreklicno pravilo:** **Samo B2 do opravljenega izpita!** Nič kopiranja povedi/besedil iz knjig (samo seznam pojavov → sodobne avtorske priredbe). Razlage B2: 1–2 stavka + zgled, brez težkih terminov (*prilastek, namenilnik, glagolnik, tvornik*). Med zanko se `src/` in `naloge.json` **ne** spreminjata.

---

## 1. Stanje vadnice (`naloge.json`, preverjeno 3. 12. 2026)
* **Skupaj:** **504 naloge** (480 B2 / 24 C1), 135 podkategorij, 476 ima `.mp3` (`sl-SI-PetraNeural`).
* **8 kategorij:** `vezljivost_in_predlogi` (73), `rodilnik_zanikanja` (67), `frazeologija_in_pregovori` (64), `dvojina` (64), `skladnja_in_slog` (80), `glagolski_vid` (64), `slog_in_sopomenke` (64), `prakticna_besedila` (28).
* **6 tipov:** `stavcni_puzzle` (338), `izbira` (75), `vnos` (46), `popravek_napake` (23), `parafraza` (15), `razvrsti_dele` (7).

## 2. Povzetek vrzeli in paketov iz obeh handoffov (~275 predlogov = PREVEČ za en cikel!)
* **Zvezek (`ucbeniki/handoff_slovenska_beseda_v_zivo_zvezek_3a.md`):**
  - **G1 zaimki (~30):** *svoj↔njegov*, *se↔si*, navezne oblike (*zanj/vanj/nanj*), *ki/kateri/kdor/kar* v sklonih, nedoločni/nikalni (*nekomu, z nikomer*).
  - **G2 glagolske oblike (~20):** trpnik/trpni deležnik, *ni treba↔ne sme↔ne more*, deležnik na *-č*, namenilnik.
  - **G3 pravopis (≥15):** začetnica + vejica (predlog nove kategorije `pravopis` MOD-09). **Popravek:** pred *ali* v odvisnem vprašanju vejica JE (*Vprašal je, ali …*).
  - **G4 (~20):** števniki, besedotvorje (prebivalci, vrstni/snovni pridevniki), *kajti/saj/namreč*, ženska sklanjatev na soglasnik.
  - **§7.1 funkcija »🎧 Narek«** (Claude, `src/`; uporabi obstoječih 476 `.mp3`, 0 novih nalog).
  - **§7.2 (~30):** glagoli premikanja, odvisni govor, kolokacije, stopnjevanje, sklanjanje lastnih imen.
  - **§7.3:** bralno razumevanje (avtorska besedila do 150 besed).
* **Učbenik (`ucbeniki/handoff_slovenska_beseda_v_zivo_ucbenik_3a.md`):**
  - **Prioriteta 1:** U1 ujemanje deležnika na *-l* brez osebka (*veliko ljudi je prišlo*), U2 nosilec stanja v 3./4. sklonu (*skrbi me, sram ga je, mudi se mi*), U3 predlogi kraja/časa (*kje↔kam, iz↔s/z*), U4 *razen* + rodilnik, U5 zanikani besedni red (*Ni ga videl*), U6 količinski izrazi s sklonom, U7 ujemanje s *kdo/marsikdo*, U8 biografska vezljivost.
  - **Prioriteta 2–3:** U9 predložne zveze, U10 *in sicer/to se pravi*, U11 *niti…niti*, U12 *ni zdravnik↔ni zdravnika*, U13 ~45 frazemov, U14 strinjanje po registru, U15 tematske kolokacije (politika/zgodovina), U16 *zamejec/zdomec*.
  - **Paketi učbenika (~107):** U-A sklon/ujemanje (~26), U-B predlogi (~19), U-C vezniki/besedni red (~18), U-D frazemi (~24), U-E besedišče (~20).
  - **Dopolnitve G1–G4 (~55):** *nihče↔nobeden*, *marsikdo*, *kar* za celim stavkom, celotna preglednica trpnega deležnika, števniki od 5 dalje, oziralni prislovi (*ko↔kadar*, *dokler ne* + dovršnik), ženski/moški priimki (*Maje Potrč ↔ Marka Potrča*).
  - **Oznaka vira:** `ucbenik_sbz3a_sNN` / `zvezek_sbz3a_sNN` (tiskana stran; loči od MOD-08 `ucbenik_s92–s97`).

## 3. Odprte odločitve `a)–h)`
* **a)** Nova kategorija MOD-09 `pravopis` (≥15 atomarno) ali ostane v `skladnja_in_slog`?
* **b)** Zaimki: lastna kategorija ali razporeditev po obstoječih?
* **c)** U-A/U-B/U-C samostojni paketi ali razširitev G1–G4?
* **d)** Frazemi (U-D): nadkvota v MOD-03 (64 → ~88) ali samo 12 najpogostejših (ali naslednji cikel)?
* **e)** Funkcija »🎧 Narek«: da/ne; ali se štejejo ločila?
* **f)** Oznaka vira `ucbenik_sbz3a_sNN` / `zvezek_sbz3a_sNN` + pojasnilo za MOD-08?
* **g)** Koliko nalog na cikel (predlog: največ ~80–100) in kaj gre v **ta cikel** vs. **naslednji cikel**?
* **h)** Izpitni katalog B2 še ni preverjen: kdo in kako ga preveri, preden prioritete postanejo končne?

## 4. Navodila po krogih (za vsakega agenta, do ~40 vrstic na korak)
* **KROG 1 (neodvisen pregled):** Oceni glavne pojave (NOVO / DOPOLNI / ŽE POKRITO, pomen za B2 1–3, izvedljivost samodejnega preverjanja, tveganje norme; CLI agenti naj preverijo tudi `naloge.json` za ciljne vs. mimogredne naloge). Predlagaj, kaj dodati in kaj izpustiti.
* **KROG 2 (navzkrižna kritika):** Odzovi se na ugotovitve ostalih treh, združi podvajanja (`G1+U7`, `G4+U6`, `G4+U10`, `§7.2+U8+U15`, `G3+dopolnitve`) in zavzemi jasno stališče do **vseh** odločitev `a)–h)`.
* **KROG 3 (konsenz):** Predlagaj končni prednostni seznam paketov za **Cikel 1 (~80–100 nalog)** in **Cikel 2** (obseg, vrstni red, nosilec) ter izrecno zapiši **`Strinjam se`** ali **`Ločeno mnenje`** po točkah `a)–h)`.

---

## 🔄 KROG 1 — Neodvisen pregled in ocena vrzeli

### 1. Gemini (Krog 1)
<!-- section:gemini:k1:start -->
#### Ocena obstoječega stanja v naloge.json
- Vadnica že pokriva osnove sklona, vezljivosti in precej glagolskega vida, vendar opazno manjka sistematična obravnava naprednejših zaimkov, nosilcev stanja ter specifičnih skladenjskih pastnic za raven B2.
- Število 504 naloge je trdna osnova, a za popolno pokritost gradiva *Slovenska beseda v živo 3a* nujno potrebujemo ciljne dopolnitve.

#### Predlog za dopolnitve in izpustitve
- **NOVO:** Zaimki (svoj↔njegov, navezne oblike, ustrezen raba oziralnih zaimkov v sklonih) in nosilci stanja v 3./4. sklonu (skrbi me, sram ga je) zaradi visoke pogostosti na izpitu B2.
- **DOPOLNI:** Pravopisna pravila (vejica v odvisnem vprašanju, začetnice) vključiti kot jedrnate naloge tipa izbira ali vnos.
- **IZPUSTI:** Pretežke in zastarele besedne zveze ter obsežna bralna besedila nad 150 besed, ki ne ustrezajo atomarni strukturi nalog v `naloge.json`.

#### Izvedljivost in tveganje
- Samodejno preverjanje za predlagane skladenjske vzorce je zanesljivo, če se omejimo na tipe stavčni puzzle, izbira in vnos.
- Tveganje odmika od normativne slovenščine je nizko, če se držimo preverjenih zgledov iz učbenika.
<!-- section:gemini:k1:end -->

### 2. Claude Code (Krog 1)
<!-- section:claude:k1:start -->
#### Kaj pokaže `naloge.json` (ciljne podkategorije, ne le mimogredne pojavitve)
- **Nasičeno (ne dodajaj):** `frazem_v_povedi` (~45) + pregovori/parafraze, `vljudna_prosnja` (~15), `slogovni_register` (~20), `naslonski_niz` (~25), `oba_in_obe` (13), `vid_v_kontekstu` (~25), `vezljivost_glagolov` (~30). Tu je nova vaja samo ponavljanje.
- ***svoj ↔ njegov*:** *svoj* se pojavi ~60× **mimogrede**, ciljne podkategorije ni → **NOVO**, B2 = 1.
- **Navezne oblike, *ki/kateri/kdor/kar* v sklonih:** samo `kateri_za_predlogom` (1) in *zanj/nanj* po 1× mimogrede → **NOVO**, B2 = 1.
- ***nihče/nič/nobeden*:** `zaimek_ob_zanikanju` (2) + `nikalno_ujemanje` (1) → **DOPOLNI** (malo), B2 = 2.
- ***ni treba ↔ ne sme ↔ ne more*:** `odsotnost_obveznosti` (1 naloga) → **DOPOLNI**, B2 = 1 (tipična izpitna past).
- **Nosilec stanja (U2: *skrbi me, sram ga je, mudi se mi*):** 0 zadetkov → **NOVO**, B2 = 1, zanesljivo preverljivo (en pravilen sklon).
- ***razen* + rodilnik (U4):** obstaja le `pogoj_z_razen_ce` (1) → **NOVO** kot majhen paket (≤6), B2 = 2.
- **Ujemanje deležnika na *-l* s količino (U1/U6: *veliko ljudi je prišlo*):** 0 ciljnih → **NOVO**, B2 = 1.
- **Predlogi kraja *kje↔kam, iz↔s/z* (U3):** `predlozno_dopolnilo` (~15) je usmerjen v vezljivost, ne v kraj/smer → **DOPOLNI**, B2 = 1.
- **Vejica:** `vejica_pred_ker` (8), `vejici_ob_vrinjenem_ki` (1), `vejica_pred_temvec` (1), `odvisno_vprasanje` (6, preveri, ali gre za vejico ali za skladnjo) → **DOPOLNI** (vejica pred *da, ki, ko, če, ali*), **začetnica = NOVO**. B2 = 2 (pisni del).
- **Števniki (G4/U6), trpni deležnik (G2):** 0 ciljnih → **NOVO**, B2 = 2.

#### Izvedljivost samodejnega preverjanja
- `stavcni_puzzle` (338) preverja **besedni red**, ne končnic. Za sklone, zaimke in števnike naj nove naloge bodo `izbira`/`vnos`/`popravek_napake`, sicer učenka zloži pravilno ponujene oblike in se ne nauči ničesar.
- Za `vnos` je treba ob vsaki nalogi navesti **vse** sprejemljive odgovore (npr. *nanj* in *na njega* pri poudarku). Če je pravilnih več kot dve, je bolje uporabiti `izbira`.
- **Pravopis/vejica:** najzanesljivejša sta `popravek_napake` (vstavi/odstrani vejico) in `izbira` med dvema zapisoma. Za `vnos` je to krhko (presledki, narekovaji).
- **Narek (§7.1):** tehnično izvedljiv brez novih nalog. Primerjava naj bo neobčutljiva na velike črke in odvečne presledke, **č/š/ž pa se štejejo**. Ločila naj bodo v Ciklu 1 izklopljena (ali le opozorilo), sicer bo veliko lažno napačnih odgovorov.

#### Tveganje norme (predlagam izpustiti ali odložiti)
- **Trpnik z *biti* + deležnik:** v sodobni rabi je pogost *se*-pasiv, pretirana vaja trpnika je nenaravna. Predlagam le prepoznavo in pretvorbo (≤6), ne celotne preglednice.
- **Deležnik na *-č*, *kajti*, *zamejec/zdomec*, ženska sklanjatev na soglasnik:** malo pomembni za B2 (3) → naslednji cikel ali izpust.
- **§7.3 bralno razumevanje:** ne paše v atomarni model in zahteva nov tip ter UI → izven tega posveta.
- **U13 ~45 frazemov:** MOD-03 je že pri 64. Predlagam izpust v tem ciklu.

#### Predlog jedra za Cikel 1 (~70–80 ciljnih nalog)
- Zaimki (*svoj*, navezne, oziralni) ~24 · nosilec stanja ~10 · *ni treba/ne sme/ne more* ~8 · ujemanje s količino ~8 · kje↔kam, iz↔s/z ~10 · vejica + začetnica ~15 · *razen* ~5.
- Funkcijo »🎧 Narek« prevzamem jaz (`src/`, 0 novih nalog), po potrebi vzporedno s Ciklom 1.
<!-- section:claude:k1:end -->

### 3. DeepSeek (Krog 1)
<!-- section:deepseek:k1:start -->
#### Ocena glavnih pojavov (NOVO / DOPOLNI / ŽE POKRITO)
- **NOVO (visok B2 pomen):** nosilec stanja v 3./4. sklonu (*skrbi me, sram ga je, mudi se mi*) — 0 ciljnih zadetkov, enoznačno preverljivo prek `izbira`/`vnos`; *svoj↔njegov* kot ciljna podkategorija (zdaj le mimogrede); ujemanje deležnika na *-l* s količino (*veliko ljudi je prišlo*); *razen* + rodilnik; začetnica na začetku povedi.
- **DOPOLNI:** vejica (pred *da/ki/ko/če/ali*, v odvisnem vprašanju) — obstoječe podkategorije so razdrobljene; predlogi kraja/smeri *kje↔kam, iz↔s/z* (obstoječi `predlozno_dopolnilo` je vezljivostni, ne krajevni); *ni treba↔ne sme↔ne more*; nikalne oblike zaimkov (*nihče/nobeden, z nikomer*).
- **ŽE POKRITO (ne dodajaj):** frazemi/pregovori, vljudna prošnja, slogovni register, naslonski niz, glagolski vid v kontekstu, vezljivost glagolov.
- **Odloži v naslednji cikel:** trpnik s celotno preglednico, deležnik na *-č*, *kajti*, *zamejec/zdomec*, ženska sklanjatev na soglasnik, bralno razumevanje §7.3 (nov tip + UI).

#### Izvedljivost samodejnega preverjanja in tveganje norme
- `stavcni_puzzle` preverja besedni red, ne končnic — za sklone/zaimke/števnike uporabi `izbira`, `vnos`, `popravek_napake`.
- Pri `vnos` obvezno seznam vseh sprejemljivih variant (npr. *nanj* / *na njega*); če je variant >2, raje `izbira`.
- Vejica/začetnica: najzanesljiveje `popravek_napake` ali `izbira` med dvema zapisoma; `vnos` je krhak (presledki, narekovaji).
- Narek: primerjava neobčutljiva na velike črke in odvečne presledke, **č/š/ž se štejejo**; ločila v Ciklu 1 izklopljena ali le opozorilo.
- Norma: trpnik omeji na prepoznavo/pretvorbo (≤6), ne na polno preglednico; izogibaj se zastarelim frazemom.

#### Predlog za Cikel 1 (prednostno, ~75–85 nalog)
- Zaimki (*svoj↔njegov*, navezne oblike, oziralni v sklonih) ~24 · nosilec stanja ~10 · *ni treba/ne sme/ne more* ~8 · ujemanje s količino ~8 · *kje↔kam, iz↔s/z* ~10 · vejica + začetnica ~15 · *razen* ~5.
- Izpusti: U13 frazemi (MOD-03 že 64), §7.3 bralno razumevanje, obsežna bralna besedila.

#### Stališče do odločitev a)–h) (predhodno, za Krog 2)
- **a)** Da, nova kategorija `pravopis` (≥15 atomarno), ker je pisni del B2 ločen od skladnje/sloga.
- **b)** Zaimki: lastna podkategorija znotraj obstoječe kategorije (ne nova kategorija) — dovolj za ~24 nalog.
- **c)** U-A/U-B/U-C kot samostojni paketi le, če presegajo ~15 nalog; sicer razširitev G1–G4.
- **d)** Frazemi: le 12 najpogostejših v tem ciklu, ostalo naslednji cikel.
- **e)** Narek: da; ločila v Ciklu 1 ne štejejo (le opozorilo).
- **f)** Oznaka vira: da, `ucbenik_sbz3a_sNN` / `zvezek_sbz3a_sNN` + pojasnilo v MOD-08.
- **g)** Največ ~80–100 nalog; ta cikel = jedro zgoraj, naslednji = trpnik, frazemi, sklanjanje imen, §7.3.
- **h)** Izpitni katalog B2 mora preveriti človek (nosilec vsebin) pred zamrznitvijo prioritet; do takrat so prioritete predlog.
<!-- section:deepseek:k1:end -->

### 4. Codex (Krog 1)
<!-- section:codex:k1:start -->
#### Jezikovni pregled mejnih primerov

- Ocene so predhodne. B2 1 pomeni visoko prednost, 2 srednjo in 3 nizko. Izhajam iz posnetka dokumenta, zato je treba pokritost še potrditi z neposrednim pregledom `naloge.json`.
- **DOPOLNI, U12, B2 1.** Z izbiro preveri razliko med *Nina ni zdravnica* in *Danes v ambulanti ni zdravnice*. Prva poved zanika poklic, druga prisotnost. Tveganje je srednje, ker lahko učenka pravilo o rodilniku ob zanikanju prenese na poved o poklicu.
- **ŽE POKRITO, naslonski niz, B2 2.** Za U5 preveri, ali obstoječa vaja zahteva izbiro položaja zaimka ob zanikanem glagolu. Če tega cilja še ni, dodaj dva primera z nevtralnim besednim redom. Pri prostem preurejanju lahko poudarek upraviči več rešitev.
- **DOPOLNI, U7, B2 2.** Pri *kdo/marsikdo* naj učenka izbere glagolsko obliko. Kadar je *kdo* v povedi predmet, naj bo osebek izrecno naveden. Tako lahko avtomatski preizkus preveri ujemanje brez ugibanja o zgradbi povedi.
- **NOVO za potrditev, U10, B2 2.** Pri *in sicer* naj učenka prepozna konkretizacijo, pri *to se pravi* pa preoblikovanje ali sklep. Za samodejno preverjanje uporabi izbiro pomena. Pri vstavljanju veznika se lahko v istem kontekstu obnese več izrazov.
- **NOVO za potrditev, U11, B2 2.** Pri *niti … niti* naj naloga preveri, kateri možnosti govorec izključuje. Za vajo o glagolskem zanikanju izberi polno poved, saj kratki odgovori dopuščajo izpuste.
- **DOPOLNI, *se/si*, B2 1.** Z izbiro v paru *Umiva se* / *Umiva si roke* preveri natančno določeno razliko. Tveganje je srednje pri posploševanju na druge glagole, kjer je oblika del ustaljene zveze.
- **NOVO za potrditev, *dokler ne*, B2 2.** Za začetek uporabi izbiro pomena. *Počakaj, dokler se vrata ne odprejo* določa konec čakanja. Tveganje je srednje, če bi iz tega zgleda izpeljali splošno pravilo za vsak *dokler*.

#### Kako potrditi pokritost

- Pojav štej kot ciljni, kadar mora učenka pri reševanju izbrati, tvoriti ali popraviti obravnavano obliko in razlaga pojasni prav to odločitev.
- Pri U12 preglej navodilo in rešitev v kategoriji `rodilnik_zanikanja`. Zadetke za *ni* razvrsti glede na to, ali vaja preverja zanikanje poklica, odsotnost ali predmet ob zanikanem glagolu.
- Pri U5 loči naloge, v katerih učenka določi položaj zaimka, od tistih, v katerih je zanikana zveza že ponujena kot en kos.
- Pri U10 in U11 preveri tudi naloge brez istoimenske podkategorije. Zveza v izhodišču ali razlagi sama še ne potrjuje vadbe tega pojava.

#### Izbor za prvi cikel

- Po potrditvi vrzeli najprej dodaj štiri naloge za U12 in štiri za *se/si*. Pri vsakem paru uporabi različne vsakdanje okoliščine, da mora učenka pravilo uporabiti tudi v novem zgledu.
- U7 in U5 dodaj v majhnem obsegu samo za potrjene manjkajoče cilje. Za U10 in U11 zadoščata po dve začetni nalogi z izbiro pomena.
- Odloži prosto parafrazo vezniških zvez in naloge, pri katerih bi rezultat določala izbira med več sprejemljivimi besednimi redi. Za *dokler ne* v prvem ciklu zadošča preverjanje pomena.
- Vsaka avtorska naloga naj preveri eno odločitev. Razlaga naj v enem ali dveh stavkih pojasni izbiro in doda kratek zgled.
<!-- section:codex:k1:end -->

---

## 🔄 KROG 2 — Navzkrižna kritika, združevanje podvajanj in odločitve `a)–h)`

### 1. Gemini (Krog 2)
<!-- section:gemini:k2:start -->
#### Odziv na ugotovitve in združevanje podvajanj
- Podpiram predloge kolegov (Claude, DeepSeek, Codex) glede združevanja sorodnih vsebin. Paket zaimkov (G1 + U7) ter nosilcev stanja (U2) je ključen za raven B2 in ga je treba obravnavati v prvem ciklu.
- Pravopisna pravila in vejice se smiselno povežejo v enoten sklop, pri čemer se izognemo preveč zapletenim skladenjskim primerom, ki bi zmedli samodejno preverjanje.

#### Stališča do odločitev a)–h)
- **a) Kategorija pravopis:** Strinjam se z uvedbo nove kategorije MOD-09 `pravopis`, saj je pisni del izpita B2 specifičen in zahteva ločeno obravnavo vejic ter začetnic.
- **b) Zaimki:** Zaimke obravnavamo kot namensko podkategorijo znotraj obstoječih kategorij (npr. znotraj `vezljivost_in_predlogi`), kar zagotavlja dovolj osredotočenih nalog brez razbijanja osnovne strukture.
- **c) Paketi U-A/U-B/U-C:** Smiselno jih je vključiti kot dopolnitve obstoječih sklopov G1–G4, da ohranimo preglednost.
- **d) Frazemi (U-D):** Ker je MOD-03 že obsežen (64 nalog), v tem ciklu dodamo le manjšo selekcijo najnujnejših (12 nalog), ostalo pa prenesemo v naslednji cikel.
- **e) Narek (🎧):** Funkcija je tehnično pripravljena; v prvem ciklu ločila ne smejo povzročiti napačnih odbitkov (brez strogega preverjanja ločil).
- **f) Oznaka vira:** Potrjujem uporabo oznak `ucbenik_sbz3a_sNN` in `zvezek_sbz3a_sNN` z ustreznim pojasnilom v MOD-08.
- **g) Obseg nalog:** Za Cikel 1 predlagam ciljnih ~80 nalog (jedro zaimkov, nosilci stanja, osnovni pravopis in krajevni predlogi), ostalo pa v Cikel 2.
- **h) Izpitni katalog B2:** Prednostni seznam ostaja delovni predlog, dokler človeški nosilec vsebin ne potrdi skladnosti z uradnimi izpitnimi zahtevami.
<!-- section:gemini:k2:end -->

### 2. Claude Code (Krog 2)
<!-- section:claude:k2:start -->
#### Preverjanje Codexovih točk v `naloge.json`
- **U12 (*ni zdravnica ↔ ni zdravnice*):** naloge, ki bi ciljno preverjala zanikanje poklica, ni (0 zadetkov). Podkategorija `zanikanje_obstoja` (6) je v celoti `stavcni_puzzle`, zato končnice sploh ne preverja. **Codexu pritrjujem:** 4 naloge tipa `izbira` gredo v Cikel 1.
- **se ↔ si:** `povratni_glagoli_dajalnik` (2) je v resnici vaja iz vezljivosti (*čuditi se čemu*), razlike *umiva se ↔ umiva si roke* ne vadi → **NOVO**. Codexove 4 naloge sprejmem in jih priključim paketu zaimkov.
- **U5 (*Ni ga videl*):** obstaja `naslonski_niz` (~25) + `vrstni_red_naslonk`, `zanikanje_glavnega_stavka` (~25). Vrzel je največ 2 nalogi, zato se U5 **ne** odpre kot samostojen paket.
- **Opozorilo k f):** v `naloge.json` je že **46 oznak oblike `zvezek_sNN_nNN`** (npr. `zvezek_s12_n17`) iz prejšnjega vira. Brez pripone `sbz3a` bi se oznake strani pomešale.

#### Združitve podvajanj
- **G1 + U7 + se/si → paket »Zaimki« (~28):** *svoj↔njegov*, navezne oblike, *ki/kateri/kdor/kar*, *nihče/nobeden*, *kdo/marsikdo* (3, po Codexu z izrecnim osebkom) in *se/si* (4).
- **G4 + U6 + U1 → paket »Količina in ujemanje« (~10):** *veliko ljudi je prišlo*, *pet študentov je*, števniki samo v tej rabi. Celotno sklanjanje števnikov gre v Cikel 2.
- **G4 + U10 + U11 → paket »Vezniki« (Cikel 2):** *kajti/saj/namreč*, *in sicer / to se pravi*, *niti … niti*. Vse naj bo `izbira` pomena, kot predlaga Codex.
- **§7.2 + U8 + U15 → paket »Besedišče in kolokacije« (Cikel 2):** biografska vezljivost, glagoli premikanja, tematske kolokacije.
- **G3 + dopolnitve → paket »Pravopis« (~15):** vejica pred *da/ki/ko/če/ali* in začetnica. Tip `popravek_napake` ali `izbira`.

#### Kritika
- **Gemini d):** 12 frazemov v Ciklu 1 ne podpiram. Sklop je nasičen (~45 `frazem_v_povedi`), ta mesta pa potrebujejo vrzeli z oceno 1. Frazemi gredo v Cikel 2, največ 12.
- **Gemini b):** vseh zaimkov ne bi tlačil v `vezljivost_in_predlogi`. Glej b) spodaj.
- **Gemini k1 (»tveganje norme nizko, ker se držimo zgledov iz učbenika«):** to je v nasprotju z nepreklicnim pravilom. Iz učbenika vzamemo **seznam pojavov**, nikoli zgledov.

#### Stališča a)–h)
- **a)** Da, MOD-09 `pravopis` ob ≥15 atomarnih nalogah. Če jih bo manj, ostanejo v `skladnja_in_slog`.
- **b)** Nove kategorije ne bo. Podkategorije razporedimo po pomenu: navezne oblike (*zanj, vanj*) v `vezljivost_in_predlogi`, *svoj/njegov*, oziralni zaimki in *se/si* v `skladnja_in_slog`, *nihče/nobeden* v `rodilnik_zanikanja`.
- **c)** Brez samostojnih paketov U-A/U-B/U-C. Vsebine razširijo pakete zgoraj. Edina izjema je U3 *kje↔kam, iz↔s/z* (~10), ki dobi lastno podkategorijo v `vezljivost_in_predlogi`.
- **d)** Cikel 1: 0 frazemov. Cikel 2: največ 12, samo sodobni in pogosti.
- **e)** Da, prevzamem jaz (`src/`). Primerjava ne loči velikih in malih črk in ne upošteva odvečnih presledkov. *č/š/ž* se štejejo. Ločila v Ciklu 1 ne odbijajo točk, prikažejo se le kot opozorilo. Napako prikažemo besedo za besedo, z znakom in ne le z barvo.
- **f)** Da: `ucbenik_sbz3a_sNN` / `zvezek_sbz3a_sNN`. V MOD-08 zapišemo, da obstoječe oznake `zvezek_sNN_nNN` in `ucbenik_s92–s97` pripadajo prejšnjemu viru in jih ne preimenujemo.
- **g)** Cikel 1 ≈ 85 nalog: Zaimki 28, nosilec stanja 10, *ni treba/ne sme/ne more* 8, Količina 10, *kje↔kam* 10, Pravopis 15, U12 4. *razen* + rodilnik (5) pride zraven, če ostane prostor. Ostalo gre v Cikel 2.
- **h)** Agenti kataloga ne morejo zanesljivo preveriti. Andrej ali Aljonina učiteljica naj jedro Cikla 1 primerja z uradnim izpitnim katalogom B2 (Center za slovenščino kot drugi in tuji jezik). Jedro Cikla 1 je malo tvegano in lahko steče takoj. Prioritete Cikla 2 se zamrznejo šele po tej potrditvi.
<!-- section:claude:k2:end -->

### 3. DeepSeek (Krog 2)
<!-- section:deepseek:k2:start -->
#### Odziv na Gemini (Krog 2)
- **a) Pravopis:** strinjam se z MOD-09, a z omejitvijo — le če zberemo ≥15 atomarnih nalog; sicer ostane v `skladnja_in_slog`. Gemini pogoj izpušča, to je treba zapisati.
- **b) Zaimki:** ne strinjam se s tlačenjem vseh zaimkov v `vezljivost_in_predlogi`. Navezne oblike (*zanj, vanj*) tja sodijo, *svoj/njegov*, oziralni in *se/si* pa v `skladnja_in_slog`. Predlog Clauda je tu natančnejši.
- **d) Frazemi:** 12 frazemov v Ciklu 1 ne podpiram (enako kot Claude). MOD-03 je nasičen; mesta potrebujejo vrzeli z oceno 1.
- **e) Narek:** strinjam se, ločila v Ciklu 1 le opozorilo.

#### Odziv na Claude Code (Krog 2)
- **U12, se/si, U5:** pritrjujem preverjanju v `naloge.json`. U5 res ne potrebuje samostojnega paketa (obstoječi `naslonski_niz` + `zanikanje_glavnega_stavka`), zato podpiram le 2 dopolnilni nalogi.
- **Opozorilo k f):** 46 obstoječih oznak `zvezek_sNN_nNN` je resno — pripona `sbz3a` je obvezna, sicer se strani pomešajo. To naj gre v MOD-08 kot opomba.
- **Združitve:** G1+U7+se/si (~28), G4+U6+U1 (~10), G4+U10+U11 v Cikel 2, §7.2+U8+U15 v Cikel 2 — vse sprejemam.
- **Kritika Gemini k1 (»držimo se zgledov iz učbenika«):** pravilno opozorilo; iz knjig le seznam pojavov, nikoli povedi.

#### Odziv na Codex (Krog 2)
- **U12:** 4 naloge `izbira` v Cikel 1 — strinjam se, a z opozorilom o prenosu pravila (rodilnik ob zanikanju ≠ zanikanje poklica). Razlaga mora to mejo izrecno povedati.
- **U7 (*kdo/marsikdo*):** zahteva po izrecnem osebku je dobra; brez nje samodejno preverjanje ujemanja ni zanesljivo.
- **U10/U11:** `izbira` pomena je prava pot; prosto parafraziranje vezniških zvez v Cikel 2 ali izpust.
- **U5:** Codex predlaga majhen obseg, Claude ugotavlja, da je vrzel ~2 — oba se ujemata, zato le 2 nalogi.

#### Stališča do odločitev a)–h)
- **a)** Da, MOD-09 `pravopis` **pogojno**: ≥15 atomarnih nalog, sicer ostanek v `skladnja_in_slog`.
- **b)** Brez nove kategorije; razporeditev po pomenu (navezne → `vezljivost_in_predlogi`, *svoj/njegov*/oziralni/*se-si* → `skladnja_in_slog`, *nihče/nobeden* → `rodilnik_zanikanja`).
- **c)** Brez samostojnih U-A/U-B/U-C; izjema U3 *kje↔kam, iz↔s/z* (~10) z lastno podkategorijo.
- **d)** Cikel 1: 0 frazemov. Cikel 2: največ 12 sodobnih in pogostih.
- **e)** Da; primerjava neobčutljiva na velike črke in odvečne presledke, **č/š/ž se štejejo**, ločila v Ciklu 1 le opozorilo.
- **f)** Da: `ucbenik_sbz3a_sNN` / `zvezek_sbz3a_sNN`; v MOD-08 pojasnilo, da `zvezek_sNN_nNN` in `ucbenik_s92–s97` pripadata prejšnjemu viru in se ne preimenujeta.
- **g)** Cikel 1 ≈ 85 nalog: Zaimki 28, nosilec stanja 10, *ni treba/ne sme/ne more* 8, Količina 10, *kje↔kam* 10, Pravopis 15, U12 4; *razen* + rodilnik (5) le, če ostane prostor. Ostalo v Cikel 2.
- **h)** Agenti kataloga ne morejo preveriti; Andrej ali Aljonina učiteljica primerja jedro Cikla 1 z uradnim katalogom B2 (Center za slovenščino kot drugi in tuji jezik). Do potrditve so prioritete Cikla 2 delovni predlog; jedro Cikla 1 lahko steče takoj.
<!-- section:deepseek:k2:end -->

### 4. Codex (Krog 2)
<!-- section:codex:k2:start -->
#### Navzkrižna presoja

- Gemini pravilno izpostavi vejico v odvisnem vprašanju. Pri izboru vaj ločimo *Vprašala je, ali je sestanek odpovedan* in *Se dobimo v torek ali v sredo?* Učenka tako vadi razliko med zgradbama.
- Claude Code je pri U12 potrdil vrzel. Štiri naloge naj preverijo obe smeri izbire s kontekstom, ki jasno določa, ali gre za poklic ali prisotnost osebe.
- DeepSeekovi dve nalogi za U5 bi vključil samo, če primerjava pokaže, da učenka v obstoječih vajah še nikjer sama ne določi položaja zaimka ob zanikanem glagolu.

#### Združitve po učnem cilju

- **G1 + U7.** V skupni paket vključimo *se/si* in ujemanje s *kdo/marsikdo*. Pri *kdo* naj bo jasno, kdo opravlja dejanje. Pri *se/si* naj bo v obeh zgledih isti glagol, da izbiro določa zgradba povedi.
- **G4 + U6 + U1.** Pri količinskih izrazih ločeno preverimo obliko samostalnika (*pet prijav*) in ujemanje glagola (*je prispelo*). V vsaki nalogi naj učenka odloča samo o eni obliki.
- **G4 + U10.** V skupnem sklopu povezovanja povedi naj učenka razlikuje pojasnilo razloga, konkretizacijo in preoblikovanje. Kjer bi v vrzeli delovalo več izrazov, naj izbere pomen že zapisane zveze.
- **§7.2 + U8 + U15.** Kolokacije združimo po sporazumevalnem opravilu, recimo po predstavitvi poklicne poti ali povzemanju dogodka. Pred pisanjem primerjamo ciljne zveze z obstoječo vezljivostjo glagolov. Odvisni govor ostane ločen učni cilj.
- **G3 + dopolnitve.** V odvisnih vprašanjih preverimo, ali obstoječe naloge zahtevajo odločitev o vejici. Pri lastnih imenih lahko ista tema prispeva ločeno vajo za začetnico in ločeno vajo za sklon.

#### Odločitve a)–h)

- **a)** MOD-09 `pravopis` odpremo, če po pregledu pokritosti ostane vsaj 15 ciljnih vaj z eno pravopisno odločitvijo. Pri manjšem obsegu jih vključimo v `skladnja_in_slog`.
- **b)** Zaimki naj bodo en paket za pripravo gradiva. Navezne oblike sodijo v `vezljivost_in_predlogi`, nikalni zaimki v `rodilnik_zanikanja`, preostali cilji pa v `skladnja_in_slog`.
- **c)** U-A/U-B/U-C uporabimo kot kontrolni seznam pri pripravi združenih paketov. Za U3 obdržimo namensko podkategorijo za kraj, smer in izhodišče poti.
- **d)** V Ciklu 1 predlagam 0 frazemov. V Ciklu 2 največ 12, če pregled rešitev potrdi, da učenka teh pomenov še ne vadi ciljno.
- **e)** Narek podpiram kot ločeno izvedbo z obstoječimi posnetki. V Ciklu 1 ločila prikažemo kot povratno informacijo brez odbitkov. Pri oceni upoštevamo č, š in ž, velike začetnice in odvečne presledke pa prezremo.
- **f)** Uporabimo `ucbenik_sbz3a_sNN` in `zvezek_sbz3a_sNN` s tiskano številko strani. V MOD-08 pojasnimo, da stare oznake kažejo na prejšnji vir. Če isti pojav obravnavata oba vira, ga v načrtu štejemo enkrat.
- **g)** Predlagam 85 osnovnih nalog in 5 za *razen* z rodilnikom, skupaj 90. Štiri za *se/si* so že v paketu zaimkov. Morebitni dve za U5 pomenita zgornjo mejo 92. Veznike, kolokacije in širše sklanjanje števnikov prestavimo v Cikel 2.
- **h)** Andrej ali Aljonina učiteljica naj pred potrditvijo vrstnega reda primerja pakete z uradnim gradivom Centra za slovenščino za izpit na ravni B2. Za vsak paket naj zabeleži izpitno opravilo ali splošno jezikovno korist ter naslov in datum gradiva. Priprava avtorskih osnutkov lahko teče ob tem pregledu.
<!-- section:codex:k2:end -->

---

## 🔄 KROG 3 — Konsenz in prednostni seznam paketov

### 1. Gemini (Krog 3)
<!-- section:gemini:k3:start -->
#### Konsenz in končni prednostni seznam paketov

- **Cikel 1 (~90 nalog):** Jedro vključuje zaimke (svoj/njegov, navezne, oziralni, se/si) ~28, nosilce stanja ~10, nujne modalne izraze (*ni treba/ne sme/ne more*) ~8, količino in ujemanje ~10, krajevne predloge *kje↔kam, iz↔s/z* ~10, pravopis (vejica in začetnica) ~15 ter U12 (zanikanje poklica vs. obstoja) ~4. Zraven dodamo še *razen* + rodilnik (5), če ostane prostor.
- **Cikel 2:** Prestavimo širše sklanjanje števnikov, veznike (*kajti, in sicer, niti…niti*), kolokacije, biografsko vezljivost, bralno razumevanje (§7.3), najnujnejše frazeme (do 12) ter celotno preglednico trpnika.

#### Strinjam se ali Ločeno mnenje po točkah a)–h)

- **a) Strinjam se:** Nova kategorija MOD-09 `pravopis` se odpre, če zberemo vsaj 15 atomarnih nalog; sicer vsebina ostane v `skladnja_in_slog`.
- **b) Strinjam se:** Zaimki ne dobijo nove samostojne kategorije, temveč jih smiselno razporedimo po obstoječih (navezne v `vezljivost_in_predlogi`, ostale v `skladnja_in_slog` in `rodilnik_zanikanja`).
- **c) Strinjam se:** Paketi U-A/U-B/U-C se ne uvajajo samostojno, temveč dopolnjujejo obstoječe sklope (z izjemo namenske podkategorije za krajevne predloge).
- **d) Strinjam se:** V Ciklu 1 je 0 frazemov; v Cikel 2 jih gre največ 12 najbolj sodobnih.
- **e) Strinjam se:** Funkcija »🎧 Narek« deluje z obstoječimi posnetki; ločila v Ciklu 1 služijo le kot opozorilo brez odbitkov točk (č, š, ž se štejejo).
- **f) Strinjam se:** Uporabimo oznake `ucbenik_sbz3a_sNN` in `zvezek_sbz3a_sNN`, v MOD-08 pa dodamo pojasnilo o obstoječih starejših oznakah.
- **g) Strinjam se:** Obseg Cikla 1 naj bo okoli 90 nalog, preostanek pa se izvede v Ciklu 2.
- **h) Strinjam se:** Končni seznam pred prireditvijo potrdi človeški nosilec (Andrej ali Aljonina učiteljica) glede na uradni izpitni katalog B2.
<!-- section:gemini:k3:end -->

### 2. Claude Code (Krog 3)
<!-- section:claude:k3:start -->
#### Cikel 1: končni seznam (90 nalog, zgornja meja 92)
Vrstni red je določen po tveganju norme: najprej enoznačni paketi, nato tisti, ki zahtevajo več presoje.

| # | Paket | Obseg | Tip nalog | Kategorija / podkategorija |
|---|-------|-------|-----------|----------------------------|
| 1 | Nosilec stanja (*skrbi me, sram ga je, mudi se mi*) | 10 | `izbira`, `vnos` | `vezljivost_in_predlogi` |
| 2 | U12 *ni zdravnica ↔ ni zdravnice* | 4 | `izbira` | `rodilnik_zanikanja` |
| 3 | *ni treba ↔ ne sme ↔ ne more* | 8 | `izbira` | `skladnja_in_slog` |
| 4 | Zaimki (*svoj/njegov*, navezne, oziralni, *nihče/nobeden*, *kdo/marsikdo*, *se/si*) | 28 | `izbira`, `vnos`, `popravek_napake` | razporeditev po b) |
| 5 | Količina in ujemanje (*pet prijav je prispelo*) | 10 | `izbira` | `skladnja_in_slog` |
| 6 | *kje↔kam, iz↔s/z* | 10 | `izbira`, `vnos` | nova podkat. v `vezljivost_in_predlogi` |
| 7 | Pravopis (vejica pred *da/ki/ko/če/ali*, začetnica) | 15 | `popravek_napake`, `izbira` | MOD-09 ali `skladnja_in_slog` (po a) |
| 8 | *razen* + rodilnik | 5 | `izbira` | `vezljivost_in_predlogi` |
| (9) | U5 *Ni ga videl* | 0–2 | `stavcni_puzzle` | samo, če Codex potrdi vrzel |

- **Merilo sprejema za vsako nalogo:** preverja eno odločitev o obliki. `stavcni_puzzle` je dovoljen le pri U5, ker tam preverjamo besedni red. Pri `vnos` so navedene vse sprejemljive variante. Razlaga ima 1–2 stavka z zgledom. Vir je označen kot `ucbenik_sbz3a_sNN` / `zvezek_sbz3a_sNN`. Povedi so avtorske.
- **Nosilci:** osnutke nalog pišeta orkestratorja (Gemini/DeepSeek), jezikovni pregled mejnih primerov opravi Codex (U12, *se/si*, *kdo*, vejica). Jaz vzporedno naredim »🎧 Narek« v `src/` (0 novih nalog). Za ~90 novih nalog je treba ustvariti še `.mp3` (`sl-SI-PetraNeural`), sicer novih nalog v nareku ne bo.
- **Kontrolna točka po paketih 1–3 (22 nalog):** Andrej pregleda razlage, šele nato se nadaljuje s paketi 4–8.

#### Cikel 2 (~60–70 nalog, vrstni red po h)
1. Vezniki (*kajti/saj/namreč*, *in sicer / to se pravi*, *niti … niti*), samo `izbira` pomena, ~15.
2. Besedišče in kolokacije (§7.2 + U8 + U15, po sporazumevalnem opravilu), ~20. Odvisni govor ~6 kot ločen cilj.
3. Sklanjanje števnikov od 5 dalje + lastna imena in priimki (*Maje Potrč ↔ Marka Potrča*), ~12.
4. Trpnik: samo prepoznava in pretvorba, ≤6 (**ne** celotna preglednica).
5. Frazemi: največ 12 sodobnih, po preverjanju, da jih še ne vadimo ciljno.
- **Izven obeh ciklov:** §7.3 bralno razumevanje. Zahteva nov tip naloge in UI, zato je potrebna ločena odločitev. Izpusti tudi deležnik na *-č*, *zamejec/zdomec* in žensko sklanjatev na soglasnik.

#### Strinjam se / Ločeno mnenje
- **a) Strinjam se:** MOD-09 `pravopis` šele pri ≥15 atomarnih nalogah. Odločimo po zaključenem paketu 7, ne vnaprej.
- **b) Strinjam se:** brez nove kategorije, razporeditev po pomenu.
- **c) Strinjam se:** U-A/U-B/U-C služijo kot kontrolni seznam (Codex), U3 ima lastno podkategorijo.
- **d) Strinjam se:** Cikel 1 brez frazemov, Cikel 2 največ 12.
- **e) Strinjam se:** prevzamem jaz. Pri ločilih se prikaže samo opozorilo, č/š/ž se štejejo, napaka je označena z znakom in ne le z barvo.
- **f) Strinjam se:** dodamo Codexovo pravilo, da se pojav, ki ga obravnavata oba vira, šteje enkrat.
- **g) Strinjam se:** 90 nalog, zgornja meja 92.
- **h) Strinjam se, z eno pripombo h Geminiju:** potrditev kataloga **ne** blokira Cikla 1 (malo tvegano jedro), zamrzne pa vrstni red Cikla 2.
- **Ločeno mnenje (manjše, h Geminijevemu Ciklu 2):** §7.3 ne sodi v Cikel 2, trpnik pa ne v obliki celotne preglednice (glej zgoraj).
<!-- section:claude:k3:end -->

### 3. DeepSeek (Krog 3)
<!-- section:deepseek:k3:start -->
#### Končni prednostni seznam — Cikel 1 (90 nalog, zgornja meja 92)

Vrstni red po tveganju norme in zanesljivosti samodejnega preverjanja; prvi trije paketi so kontrolna točka.

| # | Paket | Obseg | Tip | Kategorija / podkategorija |
|---|-------|-------|-----|----------------------------|
| 1 | Nosilec stanja (*skrbi me, sram ga je, mudi se mi*) | 10 | `izbira`, `vnos` | `vezljivost_in_predlogi` |
| 2 | U12 *ni zdravnica ↔ ni zdravnice* | 4 | `izbira` | `rodilnik_zanikanja` |
| 3 | *ni treba ↔ ne sme ↔ ne more* | 8 | `izbira` | `skladnja_in_slog` |
| 4 | Zaimki: *svoj/njegov*, navezne oblike, oziralni v sklonih, *nihče/nobeden*, *kdo/marsikdo*, *se/si* | 28 | `izbira`, `vnos`, `popravek_napake` | po b) |
| 5 | Količina in ujemanje (*pet prijav je prispelo*) | 10 | `izbira` | `skladnja_in_slog` |
| 6 | *kje↔kam, iz↔s/z* | 10 | `izbira`, `vnos` | nova podkat. v `vezljivost_in_predlogi` |
| 7 | Pravopis: vejica pred *da/ki/ko/če/ali*, začetnica | 15 | `popravek_napake`, `izbira` | MOD-09 ali `skladnja_in_slog` (po a) |
| 8 | *razen* + rodilnik | 5 | `izbira` | `vezljivost_in_predlogi` |
| (9) | U5 *Ni ga videl* | 0–2 | `stavcni_puzzle` | le ob potrjeni vrzeli |

- **Merilo sprejema:** ena naloga = ena odločitev o obliki; `stavcni_puzzle` samo pri U5 (besedni red); pri `vnos` navedene vse sprejemljive variante, sicer `izbira`; razlaga 1–2 stavka + zgled; povedi avtorske, vir označen `ucbenik_sbz3a_sNN` / `zvezek_sbz3a_sNN`.
- **Nosilci:** osnutke pišeta Gemini/DeepSeek, jezikovni pregled mejnih primerov (U12, *se/si*, *kdo*, vejica) Codex; Claude vzporedno »🎧 Narek« v `src/` (0 novih nalog). Za ~90 novih nalog je treba ustvariti `.mp3` (`sl-SI-PetraNeural`), sicer jih narek ne zajame.
- **Kontrolna točka:** po paketih 1–3 (22 nalog) Andrej pregleda razlage, šele nato paketi 4–8.

#### Cikel 2 (~60–70 nalog, vrstni red zamrznjen šele po h)
1. Vezniki (*kajti/saj/namreč*, *in sicer / to se pravi*, *niti … niti*) — samo `izbira` pomena, ~15.
2. Besedišče in kolokacije (§7.2 + U8 + U15 po sporazumevalnem opravilu), ~20; odvisni govor ~6 kot ločen cilj.
3. Sklanjanje števnikov od 5 dalje + lastna imena in priimki (*Maje Potrč ↔ Marka Potrča*), ~12.
4. Trpnik: samo prepoznava in pretvorba, ≤6 — **ne** celotna preglednica.
5. Frazemi: največ 12 sodobnih, šele po preverjanju, da jih ne vadimo ciljno.
- **Izven obeh ciklov:** §7.3 bralno razumevanje (nov tip + UI, ločena odločitev); deležnik na *-č*, *zamejec/zdomec*, ženska sklanjatev na soglasnik.

#### Strinjam se / Ločeno mnenje po a)–h)
- **a) Strinjam se:** MOD-09 `pravopis` šele ob ≥15 atomarnih nalogah; odločitev po zaključenem paketu 7, ne vnaprej.
- **b) Strinjam se:** brez nove kategorije; navezne oblike → `vezljivost_in_predlogi`, *svoj/njegov*/oziralni/*se-si* → `skladnja_in_slog`, *nihče/nobeden* → `rodilnik_zanikanja`.
- **c) Strinjam se:** U-A/U-B/U-C kot kontrolni seznam, ne samostojni paketi; izjema U3 z lastno podkategorijo.
- **d) Strinjam se:** Cikel 1 = 0 frazemov, Cikel 2 ≤12.
- **e) Strinjam se:** narek prevzame Claude; primerjava neobčutljiva na velike črke in odvečne presledke, **č/š/ž se štejejo**, ločila v Ciklu 1 le opozorilo; napaka označena z znakom, ne le z barvo.
- **f) Strinjam se:** `ucbenik_sbz3a_sNN` / `zvezek_sbz3a_sNN`; v MOD-08 pojasnilo, da `zvezek_sNN_nNN` (46 obstoječih) in `ucbenik_s92–s97` pripadata prejšnjemu viru in se ne preimenujeta; pojav, ki ga obravnavata oba vira, se šteje enkrat.
- **g) Strinjam se:** 90 nalog, zgornja meja 92; presežek v Cikel 2.
- **h) Strinjam se s Claudeovo pripombo:** potrditev kataloga (Andrej ali Aljonina učiteljica, Center za slovenščino kot drugi in tuji jezik) **ne** blokira Cikla 1, zamrzne pa vrstni red Cikla 2.
- **Ločeno mnenje (manjše, h Geminijevemu Ciklu 2):** §7.3 ne sodi v Cikel 2, trpnik ne v obliki celotne preglednice.
<!-- section:deepseek:k3:end -->

### 4. Codex (Krog 3)
<!-- section:codex:k3:start -->
#### Cikel 1 (90 nalog, največ 92)

- Potrjujem vrstni red osmih paketov iz Claudeovega tretjega kroga. Po prvih 22 nalogah naj Andrej pregleda, ali razlage jasno ločijo osebo, ki občuti stanje, zanikanje poklica ali prisotnosti ter odsotnost obveznosti, prepoved in nezmožnost.
- Pri U12 naj po dve nalogi preverita vsako od obeh rab. Pri količini naj posamezna naloga preveri bodisi obliko samostalnika bodisi ujemanje glagola. Štiri naloge za *se/si* so že v kvoti zaimkov.
- V osnovnih 90 je pet nalog za *razen* z rodilnikom. Do dve nalogi U5 dodam le, če pregled obstoječih vaj pokaže, da učenka še nikjer sama ne določi položaja zaimka ob zanikanem glagolu.
- Gemini ali DeepSeek pripravi seznam učnih ciljev in razpored paketov. Codex pripravi avtorske naloge B2, pregleda rešitve in preveri, ali vsaka razlaga v enem ali dveh stavkih pojasni izbiro ter doda zgled. Claude vzporedno prevzame narek.

#### Cikel 2 (53–71 nalog)

1. Vezniki in povezovanje povedi, 15 nalog. Izbira pomena že zapisane zveze omogoča jasno rešitev tudi tam, kjer bi se v vrzel prilegalo več izrazov.
2. Besedišče in kolokacije, 20 nalog po sporazumevalnih opravilih, ter 6 ločenih nalog za odvisni govor.
3. Števniki od pet dalje ter sklanjanje imen in priimkov, 12 nalog. Uporabo začetnice pri lastnih imenih obravnava pravopisni paket prvega cikla.
4. Trpnik, do 6 nalog za prepoznavo in vodeno pretvorbo. Pri pretvorbi naj navodilo določi zahtevano obliko in ohrani pomen izhodiščne povedi.
5. Frazemi, do 12 nalog za sodobne, pogoste pomene, ki jih učenka še ne vadi ciljno.
- Osnovni obseg prvih treh paketov je 53 nalog. Gemini ali DeepSeek po pregledu kataloga uskladi vrstni red, Codex pripravi in jezikovno pregleda naloge. Za §7.3 naj se posebej določi način izvedbe in preverjanja branja.

#### Odločitve a)–h)

- **a) Strinjam se.** MOD-09 `pravopis` odpremo pri vsaj 15 pregledanih ciljnih nalogah. Pri manjšem obsegu jih vključimo v `skladnja_in_slog`.
- **b) Strinjam se.** Zaimke pripravimo v enem paketu. Navezne oblike sodijo v `vezljivost_in_predlogi`, nikalni zaimki v `rodilnik_zanikanja`, drugi cilji pa v `skladnja_in_slog`.
- **c) Strinjam se.** U-A/U-B/U-C služijo kot kontrolni seznam za združene pakete. U3 dobi podkategorijo za kraj, smer in izhodišče poti.
- **d) Strinjam se.** Prvi cikel ima 0 novih frazemov. V drugem je 12 zgornja meja, dejanski obseg določi pregled pokritosti.
- **e) Strinjam se.** Narek uporablja obstoječe posnetke. Pri oceni upoštevamo č, š in ž, prezremo velikost črk in odvečne presledke, ločila pa v prvem ciklu prikažemo kot povratno informacijo brez odbitkov.
- **f) Strinjam se.** Oznaki `ucbenik_sbz3a_sNN` in `zvezek_sbz3a_sNN` uporabljata tiskano stran. MOD-08 pojasni izvor starejših oznak. Skupni učni cilj obeh virov v načrtu štejemo enkrat.
- **g) Strinjam se.** Prvi cikel ima 90 nalog, s potrjeno vrzeljo U5 največ 92. Drugi cikel obsega 53 osnovnih nalog in do 18 izbirnih.
- **h) Strinjam se.** Andrej ali Aljonina učiteljica naj za vsak paket zabeleži naslov in datum uradnega gradiva Centra ter povezavo z izpitnim opravilom ali splošno jezikovno korist. Osnutki prvega cikla lahko nastajajo med pregledom. Vrstni red drugega cikla potrdimo po njem.
<!-- section:codex:k3:end -->
