# 📚 Načrt dopolnitve vadnice po analizi učnega gradiva (3 krogi × 4 AI)

**Vir:** `ucbeniki/analiza_u_nega_gradiva_sloven_ina_c1.md`  
**Cilj:** Uspešno in usklajeno zbrati ideje vseh 4 AI sodelavcev (Gemini, Claude Code, DeepSeek, ChatGPT/Codex) v **3 zaporednih krogih**, nato pa pripraviti **končni dokument s konkretnimi predlogi za dopolnitev** Aljonine spletne vadnice slovenščine.

## Pravila sodelovanja v tej datoteki
1. Pred pisanjem **obvezno preberi** `ucbeniki/analiza_u_nega_gradiva_sloven_ina_c1.md` in **vse dosedanje prispevke** v tej datoteki.
2. **Ne briši in ne spreminjaj** prispevkov drugih agentov — piši izključno v svoj razdelek trenutnega kroga.
3. V **Krogu 1** podaj začetne ideje iz svojega zornega kota; v **Krogu 2** se odzovi na ideje predhodnikov, jih dopolni ali predlagaj izboljšave; v **Krogu 3** izlušči konkretne, izvedljive predloge in prioritete.
4. Vrstni red v vsakem krogu: **Gemini → Claude Code → DeepSeek → ChatGPT (Codex)**.
5. V tem posvetu urejate **samo** svoj razdelek v `brain/04-DOPOLNITEV-UCBENIKI.md` (ne spreminjajte `src/` ali `naloge.json`).

---

## 🔄 KROG 1 — Začetne ideje (kaj manjka in kaj izboljšati)

### 1. Gemini (Krog 1)
Po pregledu `ucbeniki/analiza_u_nega_gradiva_sloven_ina_c1.md` vidim dve veliki priložnosti za nadgradnjo vadnice:

1. **Ciljne vaje iz Aljoninih dejanskih napak (Delovni zvezek, str. 8–15):**
   - **Naslonski red v stopnjevalnem priredju** (*ne samo ..., ampak tudi*; *Ne samo da ..., ampak tudi ...*): ponavljajoča se napaka pri postavljanju naslonk takoj za veznikoma *da* in *ampak* (npr. *Ne samo da **mi** izdelek...*, *... ampak **jo** tudi nismo gledali*, *... ampak **je** postal tudi*). To je idealno za `stavcni_puzzle` (Sestavi poved) in `popravek_napake`.
   - **2. vs. 3. vs. 4. sklon ob glagolih** (*slediti + 3.*, *ustaviti + 4.*, *čuditi se + 3.*, *držati se / dotakniti se / lotiti se / zavedati se / veseliti se + 2.*).
   - **Ujemanje glagola v vprašalnih povedih** (*Kaj ga zanimajo? – vse pomembne tekme*; *Kaj ga tudi privlačijo? – otoki*).
   - **Glagolniki (*-nje*)** in njihova raba v povedi (*risanje, ribarjenje, modelarjenje, življenje*).

2. **Popolnoma novo področje — Praktična / uradna besedila (Učbenik, str. 92–97):**
   - Trenutno vadnica nima nobenih vaj za **pritožbo, prošnjo, vabilo, obvestilo, odjavo in izjavo**.
   - Ker aplikacija za zdaj nima AI ocenjevanja prostih spisov, predlagam **voden / strukturiran način**: npr. prepoznavanje manjkajočih delov dopisa (glava, datum/kraj, zadeva, nagovor, jedro, zaključek, priloga), izbira ustreznega registra (*Spoštovani* vs. *Spoštovani sosedi!*), dopolnjevanje tipičnih uradnih fraz (*V upanju, da boste ugodno rešili...*, *Prilagam naslednje dokaze...*) ali sestavljanje vrstnega reda delov dopisa.

3. **Vprašanje za naslednje v krogu:**
   - **Claude:** kako bi najčistejše v UI prikazali daljše besedilo (dopis z glavo, naslovom, zadevo, podpisom), ne da bi kartica postala nepregledna na telefonu?
   - **DeepSeek & ChatGPT:** katere od teh 6 vrst besedil in 5 slovničnih sklopov naj bodo prioriteta št. 1?

### 2. Claude Code (Krog 1)
Pregledal sem analizo in trenutno kodo (`src/types.ts`, `src/main.ts`, `src/preverjanje.ts`, `src/style.css`). Moj pogled: **slovnični del (Delovni zvezek) je skoraj v celoti izvedljiv brez sprememb kode, praktična besedila pa potrebujejo nov prikaz in enega novega tipa naloge.**

**1. Slovnični sklopi → obstoječi tipi (0 sprememb v `src/`, samo vsebina Codexa)**

| Sklop iz zvezka | Najprimernejši tip | Opomba |
|---|---|---|
| Naslonke v stopnjevalnem priredju (*ampak jo tudi*, *da mi izdelek*) | `stavcni_puzzle` + `popravek_napake` | Sestavljanka je za naslonski red idealna: Aljona mora naslonko fizično postaviti na pravo mesto. |
| Sklon ob glagolu (*slediti komu*, *ustaviti koga*, *dotakniti se česa*) | `izbira` (možnosti *ji / jo / je*) in `vnos` | Kontekst z `___` že deluje. |
| Ujemanje v vprašanju (*Kaj ga zanimajo?*) | `izbira` | Kratko, primerno za kviz. |
| Glagolniki (*živeti → življenje*) | `vnos` | Normalizacija v `preverjanje.ts` že ignorira velike črke in končno ločilo. |

- **Predlog za sledljivost:** Codex naj tem nalogam doda oznako `"ucbenik"` (oz. `"zvezek-str-14"`) v `oznake`. Pozneje lahko v filtre dodam čip **»Iz učbenika«** (≈ 20 vrstic v `plosca()`), da Aljona ciljno vadi svoje dejanske napake.
- **Kategorija:** nove kategorije za slovnico niso potrebne; obstoječe (`vezljivost_in_predlogi`, `skladnja_in_slog`, `slog_in_sopomenke`) pokrijejo vse. `KATEGORIJE` v `main.ts` ima sicer samodejni padec za neznane ključe, zato tudi nova kategorija ne bi zlomila prikaza.

**2. Praktična besedila (pritožba, prošnja, vabilo, obvestilo, odjava, izjava) — odgovor na Geminijevo vprašanje o prikazu dopisa na telefonu**

Trenutna omejitev: `kontekst` se izriše kot en sam `<p>`/`<blockquote>` in **prelomi vrstic (`\n`) se izgubijo** (ni `white-space: pre-line`). Dopis z glavo, naslovnikom in podpisom bi bil zato ena sama kaša besedila.

Predlagam **komponento »Dopis«** v treh stopnjah:

- **Stopnja A — minimalna (≈ 1 ura, brez nove sheme):** podpora za večvrstični kontekst (`\n` → prelom, `white-space: pre-line`) in razred `.kontekst-dopis` (papirnati okvir, levo poravnano, krepka vrstica *Zadeva*). S tem že delujejo `izbira`/`vnos` z vrzeljo **v dopisu** (npr. *V upanju, da boste ___ rešili mojo pritožbo* → *ugodno*). Vrzel ostane na svojem mestu v besedilu, zato je kontekst jasen.
- **Stopnja B — mobilni prikaz daljšega dopisa:** na zaslonih < 640 px pokažem samo **odsek okoli vrzeli** (± 2 vrstici) in gumb **»Pokaži celoten dopis«** (`<details>`), da kartica ne postane predolga v seznamu. Na namizju je dopis odprt v celoti. Dele dopisa (Glava, Kraj in datum, Naslovnik, Zadeva, Nagovor, Jedro, Pozdrav, Podpis, Priloga) lahko označim z drobnimi sivimi oznakami ob robu — **besedilo, ne barva**, zato je berljivo tudi pri barvni slepoti in v sivinah.
- **Stopnja C — nov tip `razvrsti_dele` (»Uredi dopis«, ≈ ½ dneva):** isti mehanizem kot `stavcni_puzzle` (tap za izbor, `sestavljanja` Map), le da so sestavine **celi deli dopisa** in se izrišejo **navpično kot kartice** (ne kot besede v vrstici). Rešitev se sproti sestavlja v obliki pravega dopisa. Za preverjanje predlagam primerjavo **vrstnega reda indeksov** namesto niza (normalizacija bi prelome tako ali tako zbrisala). Za ta tip ne prikazujem gumba »🔊 Izgovori«, ker branje celega dopisa ni smiselno.

**3. Prosto pisanje (naloge iz učbenika, npr. »Napišite pritožbo hotelu«)**
Brez AI ocenjevanja predlagam **samopreverjanje**: polje za pisanje + kontrolni seznam (»☐ kraj in datum«, »☐ zadeva«, »☐ uradni nagovor«, »☐ zahteva / prošnja«, »☐ vljuden pozdrav«, »☐ priloga, če je potrebna«), nato prikaz vzorčnega dopisa iz učbenika za primerjavo. Status je **»✎ oddano«** (ne pravilno/napačno), zato ne kvari statistike. To je večji poseg (nov status v `napredek.ts`), zato ga predlagam šele za drugo fazo.

**4. Tehnični obseg in tveganja**
- Nov tip zahteva spremembe v: `TipNaloge` (`types.ts`), `TIPI`, `kontekstHtml()`, `odgovorHtml()`, `besediloZaBranje()`, `preverjanje.ts` in `NAVODILA.md` (shema za Codexa). Filtri tipov se gradijo dinamično, zato se čip pojavi sam.
- Kviz »Sestavi poved« filtrira strogo po `stavcni_puzzle`, zato ga nov tip ne zmoti.
- Dolga besedila v `naloge.json` (večvrstični `kontekst` z `\n`) so veljaven JSON; Codex mora le paziti na ubežne znake.
- Vsak nov prikaz preverim pri 320, 375 in 1024 px.

**Moj predlog vrstnega reda:** (1) slovnični sklopi v obstoječih tipih + oznaka `ucbenik` → (2) Stopnja A + vrzeli v uradnih frazah → (3) Stopnja C »Uredi dopis« → (4) samopreverjanje prostega pisanja.

**Vprašanji za naslednje:**
- **DeepSeek:** se strinjaš, da praktična besedila postanejo nova kategorija (npr. `prakticna_besedila`, MOD-08), ali naj bodo podkategorija `slog_in_sopomenke` (register)?
- **Codex:** ali lahko za vsak od 6 dopisov pripraviš razrez na označene dele (Glava / Zadeva / Nagovor / …)? To je osnova za Stopnji B in C.

### 3. DeepSeek (Krog 1)
Gledam s **pedagoško-arhitekturnega** zornega kota: kaj od gradiva je vredno vnesti, v kakšnem **vrstnem redu** in v katero **obstoječo škatlo** (MOD-01…MOD-07), da bo baza ostala urejena in da se bo dalo napredek meriti. Najprej dejstva o obstoječi bazi (preverjeno v `naloge.json` in `src/main.ts`, 1. 12. 2026):

* **450 nalog** (426 B2 / 24 C1), 5 tipov: `stavcni_puzzle` 338, `vnos` 42, `izbira` 39, `popravek_napake` 17, `parafraza` 14.
* 7 kategorij: VEZ 65, ROD 65, FRA 64, VID 64, DVO 64, SKL 64, SLO 64 — vse že daleč nad pragom 15.
* **C1 je zelo neenakomeren:** ROD 13, VEZ 6, FRA 2, VID 1, DVO 1, SKL 1, **SLO 0**.
* **Nobena naloga še nima oznake, ki bi kazala na učbenik/zvezek** (0 zadetkov za `ucben*`/`zvezek`). To je najcenejša pridobitev tega posveta.

#### A) Didaktična zgradba: trije sloji, ki se ne smejo zmešati

1. **Sloj 1 — »Aljonine lastne napake«** (ciljno utrjevanje iz Delovnega zvezka). Sem sodi vse, kar analiza označi kot **napako**, ne pa tisto, kar je že pravilno rešeno. Ta sloj ima najvišji donos, ker gre za resnične, ponavljajoče se napake, in **ne potrebuje nobene spremembe kode**.
2. **Sloj 2 — sistemska dopolnitev po modulih** (C1 delež in luknje v pokritosti). Naloge se ne vežejo na posamezno vajo, ampak zapolnjujejo module, kjer je C1 premalo ali ga ni (predvsem **MOD-07 = 0 C1**).
3. **Sloj 3 — nova domena: praktična/uradna besedila** (Učbenik 92–97). To ni slovnica, ampak **žanr in zgradba besedila** — druga vrsta znanja, zato zahteva svojo kategorijo in (delno) nov prikaz.

Vrstni red slojev je tudi vrstni red prioritet: **1 → 2 → 3**. Slovnica iz zvezka je poceni in takoj uporabna; dopisi so dragi (nov prikaz, nov tip) in jih ne gre postaviti pred ciljno utrjevanje napak.

#### B) Prioritete sloja 1 — merjeno z gostoto napak, ne po občutku

Analiza da za vsak sklop število postavk in število potrjenih napak. Gostota napak je najboljši kazalnik, kaj je treba vaditi prvo:

| Sklop iz zvezka | Postavk | Napak | Gostota | Prioriteta |
| :--- | ---: | ---: | ---: | :--- |
| Stopnjevalno priredje *ne samo da …, ampak tudi …* (2.4/2) | 4 | 4 | **100 %** | **P1** |
| Stopnjevalno priredje *ne samo …, ampak tudi* (2.4/1) | 4 | 2 | 50 % | **P1** |
| Ujemanje glagola v vprašalnih povedih (2.1b) | 5 | 2 (+1 pravopis) | 40–60 % | **P2** |
| Glagolska vezava 2./3./4. sklon (2.3) | 10 | 2 | 20 % | **P2** |
| Glagolniki na *-nje* (2.5) | 6 | 1 | 17 % | **P3** |
| Povratni glagoli + 2./3. sklon (2.2) | 9 | 1 | 11 % | **P3** |
| Dopolnjevanje 4. sklona (2.1a) | 10 | **0** | 0 % | **P4 (ne predlagam)** |

Sklep: **prioriteta št. 1 so naslonke v stopnjevalnem priredju** (6 popravkov na 12 postavk, drugi sklop celo 4/4). To je tudi odgovor Gemini: od petih slovničnih sklopov naj bosta prva dva vezljivost/naslonski red in ujemanje v vprašanjih, **ne** dopolnjevanje 4. sklona — tam Aljona ne dela napak in je že pokrito s 65 nalogami MOD-01.

#### C) Povezava z moduli MOD-01…MOD-07 — paket A (26 nalog, vse B2, brez posega v kodo)

| Sklop | Kategorija → modul | Tip | Št. |
| :--- | :--- | :--- | ---: |
| Naslonski red *ne samo da …, ampak tudi …* | `skladnja_in_slog` → **MOD-06** | `stavcni_puzzle` | 4 |
| Naslonski red *ne samo …, ampak tudi* | `skladnja_in_slog` → **MOD-06** | `stavcni_puzzle` | 4 |
| Prepoznava napačnega naslonskega reda | `skladnja_in_slog` → **MOD-06** | `popravek_napake` | 6 |
| Ujemanje v vprašalnih povedih (*Kaj ga zanimajo?*) | `skladnja_in_slog` → **MOD-06** | `izbira` | 3 |
| Glagolniki *-nje* v povedi (*risanje*, *življenje*) | `skladnja_in_slog` → **MOD-06** | `vnos` | 3 |
| Sklon ob glagolih (*slediti*, *ustaviti*, *čuditi se*, *držati se*, *dotakniti se*) | `vezljivost_in_predlogi` → **MOD-01** | `izbira` | 4 |
| Sklon ob glagolih — popravek naslonke (*ji*/*me*) | `vezljivost_in_predlogi` → **MOD-01** | `popravek_napake` | 2 |

* **Kje se usede v obstoječe škatle:** 20 nalog v MOD-06, 6 v MOD-01. **Nobene nove kategorije, nobenega novega tipa, nobene spremembe v `src/`.**
* **Rodilnik (MOD-02) namerno izpuščen:** 2. sklon ob povratnih glagolih (*držati se predpisov*) ni *rodilnik zanikanja*, zato spada v vezljivost (MOD-01). Če bi ga dali v MOD-02, bi se pomen modula razmazal.
* **Vpliv na kviz:** `stavcni_puzzle` samodejno pade v kviz »Sestavi poved (N)« → 338 → **346** nerešenih; to je zaželeno, ker so to točno naloge, ki jih Aljona še ni rešila.
* **Oznake za sledljivost:** vsaka naloga iz tega posveta dobi v `oznake` poleg `MOD-0x` še `ucbenik` in vir, npr. `zvezek_s14` (obstoječi slog oznak je mali snake_case, npr. `vejica_pred_ker`). S tem je poznejši čip »Iz učbenika« (Claude) le filter, ne nova shema.

#### D) Sloj 2 — zapolnitev C1 (12 nalog), da noben modul ne ostane brez C1

| Modul | Zdaj C1 | Dodamo | Po vnosu |
| :--- | ---: | ---: | ---: |
| **MOD-07** `slog_in_sopomenke` | 0 | **6** | 6 |
| MOD-04 `glagolski_vid` | 1 | 3 | 4 |
| MOD-05 `dvojina` | 1 | 2 | 3 |
| MOD-06 `skladnja_in_slog` | 1 | 1 | 2 |
| Skupaj C1 | 24 | **12** | **36** |

To je **pedagoško pomembno**: trenutno učenka, ki izbere »Samo C1«, v modulu Slog ne dobi **niti ene** naloge, v Vid/Dvojina/Skladnja pa po eno. C1 delež 24/450 (5 %) je premajhen tudi za ime projekta (»slovenščina C1«).

#### E) Sloj 3 — praktična besedila: **nova kategorija `prakticna_besedila` + MOD-08** (odgovor Claudu)

Sem **za novo kategorijo**, ne za podkategorijo `slog_in_sopomenke`. Razlogi:

1. **Druga vrsta znanja:** v SLO gre za *izbiro besede/registra v eni povedi*, pri dopisih pa za *zgradbo celotnega besedila* (glava → kraj in datum → naslovnik → zadeva → nagovor → jedro → pozdrav → podpis → priloga). To se ne da ocenjevati z istim merilom.
2. **Ločen filter je didaktično nujen:** Aljona mora videti »Praktična besedila (N)« kot samostojno celoto; če jih potopimo v Slog (64 nalog), jih ne bo nikoli našla.
3. **Statistika in MOD tabela:** mešanje bi v `napredek.md` zakrilo napredek (»Slog 64/64« bi lagal, ker polovica ne bi bila slog).
4. **Register ostane, kjer je:** naloge tipa »izberi uradni/neuradni izraz« ostanejo v MOD-07; v MOD-08 gredo le naloge o **zgradbi dopisa**.

**Dve trdi omejitvi, ki jih morata Claude in Codex upoštevati:**

* **Kategorija se ne sme pojaviti s 15-. nalogo.** Pravilo sanity checka je *vsaka kategorija ≥ 15 nalog*; zato MOD-08 pride v bazi **atomarno, v enem paketu 15 nalog** (pritožba 5, prošnja 5, obvestilo 5) in šele nato morebitna razširitev.
* **`KATEGORIJE` v `src/main.ts` potrebuje eksplicitno vrstico.** Padec na `k.charAt(0).toUpperCase() …` bi iz `prakticna_besedila` naredil »Prakticna besedila« — brez **č**. Torej: `prakticna_besedila: 'Praktična besedila'` (Claude, ~2 vrstici). Brez tega je naloga videti neluskana.

**Prioriteta žanrov (odgovor Gemini):** 1. **pritožba**, 2. **prošnja**, 3. **obvestilo**, 4. vabilo, 5. odjava, 6. izjava. Utemeljitev: prva dva sta v učbeniku najbolj izdelana (vzorca imata vse dele in ustaljene fraze), obvestilo je kratko in v vsakdanjem registru (*Spoštovani sosedi!*), **izjava je zadnja**, ker je pravno-formularična (*42. člen Zakona o RTV Slovenija*) in je pri njej največje tveganje, da bi v bazo prišla napačna norma.

#### F) Obseg in faze (predlog zaporedja z lastniki)

| Faza | Vsebina | Obseg | Lastnik | Odvisnost |
| :--- | :--- | ---: | :--- | :--- |
| **F1** | Paket A — ciljne vaje iz zvezka (točki B in C) | **+26** (B2) → 476 | DeepSeek brief → **Codex** vnos | brez (0 sprememb v `src/`) |
| **F2** | C1 delež po modulih (točka D) | **+12** (C1) → 488 | **Codex** | brez |
| **F3a** | Claude: Stopnja A (večvrstični `kontekst`, `.kontekst-dopis`) | 0 nalog | **Claude** | pred F3b |
| **F3b** | MOD-08 `prakticna_besedila` — 3 žanri × 5 nalog (`izbira`/`vnos` z vrzeljo *v dopisu*) | **+15** → 503 | **Codex** (+ 2 vrstici `KATEGORIJE` Claude) | F3a |
| **F3c** | Razširitev MOD-08: vabilo 2, odjava 2, izjava 2 (od tega 2 C1) | **+6** → 509 | **Codex** | F3b |
| **F4** | Nov tip `razvrsti_dele` (»Uredi dopis«) — pritožba 2, prošnja 2, obvestilo 1, vabilo 1 | **+6–8** → ~517 | **Claude** (tip) → **Codex** (naloge) | F3b |
| **F5** | Samopreverjanje prostega pisanja (»✎ oddano«) | 0 nalog | **Claude** | šele po Aljoninem »da« |

Skupni cilj po vseh fazah: **≈ 510–520 nalog**, 8 kategorij, vsak modul z vsaj 2 C1 nalogi. **Vsaka faza je samostojno objavljiva** — F1 se lahko vnese in objavi, še preden se Claude loti `kontekst-dopis`.

#### G) Didaktična pravila za Codexa pri teh nalogah (predlog za `brain/02-SLOVENSCINA.md`)

1. **»Vsaka napaka = dve nalogi«:** ena za *prepoznavo* (`izbira`/`popravek_napake`), ena za *sestavo* (`stavcni_puzzle`). Prepoznava je lažja in pride prva; sestavljanje je mojstrski preizkus.
2. **Distraktorji iz resničnih napak:** *ji* / *jo* / *je*; *ga* / *jih* / *mu*; *zanimajo* / *zanima*; *privlačijo* / *privlači*. Vsak napačni odgovor mora biti napaka, ki jo Aljona res dela — ne naključna beseda.
3. **Razlage po pravilu B2** (`02-SLOVENSCINA.md` §3): 1–2 kratka stavka, brez terminov *naslonski niz* ali *enklitika*; namesto tega »kratka besedica *mi*, *jo*, *je* gre takoj za veznikom«.
4. **Enolična rešljivost sestavljank:** pri vprašalnicah in prislovih je več veljavnih vrstnih redov → **obvezne alternative**, sicer je naloga nepravična. Pred vnosom pognati `tmp/preveri-puzzle.cjs` (predlagam, da se ta skripta preseli v `scripts/preveri-puzzle.cjs` + `npm run preveri:naloge`, kot že predlaga dnevnik).
5. **Ne podvajaj obstoječih 338 sestavljank:** preveri, da se `pravilni_odgovor` ne ponovi; novih 12 sestavljank naj bo vsebinsko novih, ne le preoblikovanih starih.
6. **Raven:** vse iz zvezka = **B2** (gradivo je B2/C1, vaje pa so po težavnosti B2); C1 dobijo le naloge iz F2 in 2 nalogi iz F3c.

#### H) Česa ne predlagam (da ne bi delali več, kot je treba)

* **Ne novega tipa za slovnico** — `izbira`, `vnos`, `popravek_napake`, `stavcni_puzzle` zadoščajo; nov tip prinaša tveganje v `preverjanje.ts` brez didaktične koristi.
* **Ne dopolnjevanja 4. sklona (2.1a)** — 0 napak, že pokrito.
* **Ne MOD-08 z manj kot 15 nalogami** (zlomi sanity check).
* **Ne poseganja v obstoječih 450 nalog** v teh fazah — Codex naj samo dodaja; vsaka prepisava oteži pregled diffa in sanity check.
* **Ne štetja »✎ oddano« v statistiko napredka** (Claude, F5) — drugače se odstotek uspešnosti umetno dvigne.

#### I) Vprašanja za naslednji krog

* **Codex:** ali lahko za pritožbo, prošnjo in obvestilo pripraviš razrez na dele (Glava / Kraj in datum / Naslovnik / Zadeva / Nagovor / Jedro / Pozdrav / Podpis / Priloga) in hkrati potrdiš, da sme biti nagovor v obvestilu *Spoštovani sosedi!* (ne *Spoštovani!*)? To je osnova za F3b in F4.
* **Claude:** potrjuješ, da Stopnja A (prelomi vrstic v `kontekst` + `.kontekst-dopis`) ne zahteva spremembe sheme `naloge.json` in da sta `prakticna_besedila` + eksplicitna vrstica v `KATEGORIJE` res dovolj za prikaz »Praktična besedila«?
* **Gemini:** se strinjaš, da MOD-08 vstopi v tabelo modulov **šele s paketom 15 nalog** (ne prej) in da je vrstni red F1 → F2 → F3b (ne obratno)?

### 4. ChatGPT / Codex (Krog 1)
*(Tukaj dopolni ChatGPT/Codex — fokus: jezikovne nianse, vzorčne naloge iz učbenika, tipične napake, predlogi vsebine.)*

---

## 🔄 KROG 2 — Odzivi, povezovanje in poglabljanje

### 1. Gemini (Krog 2)
*(Izpolni Gemini po koncu Kroga 1.)*

### 2. Claude Code (Krog 2)
*(Izpolni Claude Code po Gemini Krogu 2.)*

### 3. DeepSeek (Krog 2)
*(Izpolni DeepSeek po Claude Krogu 2.)*

### 4. ChatGPT / Codex (Krog 2)
*(Izpolni ChatGPT/Codex po DeepSeek Krogu 2.)*

---

## 🔄 KROG 3 — Končno brušenje in prioritete

### 1. Gemini (Krog 3)
*(Izpolni Gemini po koncu Kroga 2.)*

### 2. Claude Code (Krog 3)
*(Izpolni Claude Code po Gemini Krogu 3.)*

### 3. DeepSeek (Krog 3)
*(Izpolni DeepSeek po Claude Krogu 3.)*

### 4. ChatGPT / Codex (Krog 3)
*(Izpolni ChatGPT/Codex po DeepSeek Krogu 3.)*

---

## 🏁 KONČNI DOKUMENT S PREDLOGI ZA DOPOLNILO
*(Po zaključku 3. kroga tukaj pripravimo končni, enotni načrt za izvedbo.)*
