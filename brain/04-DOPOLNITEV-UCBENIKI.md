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
Prebral sem analizo, prispevke Gemini, Claude Code in DeepSeek ter pravila v [[02-SLOVENSCINA]]. **Prednost dajem ciljnim vajam za naslonke in vezljivost, vendar analize ne smemo neposredno uporabiti kot ključa rešitev: vsebuje tudi napačne popravke.** Spodaj ločujem ugotovitve o prepisanem gradivu od svojih predlogov novih nalog; izvirnih strani učbenika in učenkinih rokopisnih rešitev nisem preverjal.

#### A) Jezikovna revizija izhodišč: kaj moramo razčistiti pred vnosom

1. **»Kaj ga zanima?« in »Kaj ga tudi privlači?« sta pravilni vprašanji.** V teh vprašanjih je osebek vprašalni zaimek *kaj*, zato uporabimo ednino; množinski odgovor tega ne spremeni. Primerjava: *Kaj ga zanima? – Zanimajo ga pomembne tekme.* Če vprašamo *Katere tekme ga zanimajo?*, je osebek množinski. Predlaganih oblik *Kaj ga zanimajo?* in *Kaj ga tudi privlačijo?* zato ne uporabimo kot pravilnih rešitev. To je moja uporaba slovničnega razlikovanja med vprašalnim zaimkom in samostalniško zvezo v konkretnem zgledu; opora: [SP 2001, geslo »kaj«](https://fran.si/134/slovenski-pravopis/3751160/kaj).
2. **Pri avtostopu »ustavila mi je«, pri zaustavitvi osebe »ustavila me je«.** V 2.3/l voznica ustavi avtostoparju, da ga sprejme v vozilo: *Štopal sem in ustavila mi je prijazna voznica.* *Varnostnica me je ustavila pri izhodu* pomeni, da je zaustavila moje gibanje. Popravek *meni → me* v analizi spremeni pomen; v nevtralnem izhodiščnem sobesedilu potrebujemo *meni → mi*. Daljša oblika *meni* sicer ni vedno napačna: *Ustavila je meni, drugim pa ne.* [SP 2001, »ustaviti«: vezava »ustaviti komu«, zgled z avtostoparjem](https://fran.si/134/slovenski-pravopis/3805506/ustaviti).
3. **»Tekme nismo gledali« → »je nismo gledali«.** V 2.4/2c je v drugem stavku dejanje res zanikano, zato je *je* rodilniška oblika zaimka za *tekmo*, ne napačen pomožnik. Za vadnico predlagam: *Ne samo da nismo šli na tekmo, ampak je tudi nismo gledali po televiziji.* Razlaga mora ločiti *jo gledamo* in *je ne gledamo*. [SSKJ², »on« (oblike ženskega spola)](https://fran.si/133/sskj2-slovar-slovenskega-knjiznega-jezika-2/4506043/on), [Jezikovna svetovalnica: obseg rodilnika zanikanja](https://svetovalnica.zrc-sazu.si/topic/4941/rodilnik-ali-to%C5%BEilnik-v-nikalnih-povedih). Hkrati ne učimo, da že vsak *ne samo* zahteva rodilnik: kadar zveza le stopnjuje trditev, je položaj drugačen. [Jezikovna svetovalnica: zanikanje v stopnjevalnem priredju](https://svetovalnica.zrc-sazu.si/topic/6756/zanikanje-v-stopnjevalnem-priredju).
4. **Popravek besednega reda ne sme spreminjati informacije.** Pri francoščini in japonščini analiza doda *odlično*, čeprav te ocene v izhodišču ni. V 2.4/1b je *je* že pred *tudi*, zato navedena razlaga ne pojasni dejanskega posega. Za novo vajo raje ponudimo pomen in jasen cilj: *Tone je bil uspešen športnik in je postal zelo dober trener* → *Tone ni bil samo uspešen športnik, ampak je postal tudi zelo dober trener.* To je vzorčna parafraza; pred samodejnim preverjanjem potrebujemo tudi druge sprejemljive rešitve.
5. **Ne posplošimo »naslonka vedno takoj za veznikom«.** Položaj je odvisen tudi od zgradbe začetnega dela stavka in poudarka. Za B2 razložimo konkretni vzorec, npr. *da mi izdelek ni všeč*, pri nalogah pa izrecno zahtevamo nevtralen besedni red. Razlika med napačno povedjo in drugo pomensko ali slogovno možnostjo mora ostati vidna; premik *samo*, *tudi* ali *vedno* lahko spremeni poudarek.
6. **»Lepotam dežele« in »življenje« sta uporabni izhodišči z omejitvijo navodila.** Pri prvi vaji naj piše »samostalnik *lepota* postavi v množino, *dežela* ostane v ednini«; *lepim deželam* je druga, sicer slovnično mogoča zveza. *Življenja* ni napačna oblika nasploh: napačna je, kadar zahtevamo imenovalnik ednine glagolnika; pravilna je npr. v zvezi *kakovost življenja*. *Ljubitelj* obravnavamo kot manjši pravopisni spodrsljaj, ne kot dokaz širše težave z ujemanjem.

**Posledica za DeepSeekovo tabelo:** navedene gostote so deleži oznak v analizi, ne zanesljivo potrjene stopnje učenkinih napak. Dveh vprašanj iz 2.1b ne smemo šteti kot napačno ujemanje. Pred končno razporeditvijo paketa preverimo sporni ključ; iz enega prepisa tudi še ne sklepamo, da učenka določen pojav obvlada v vseh položajih.

#### B) Prednostni vsebinski paket in merilo zahtevnosti

Predlagam naslednji vrstni red: **(1) naslonke skupaj z razlikovanjem ji/jo/je in mi/me; (2) vezljivost in pomen; (3) tvorba ter raba glagolnikov; (4) kratka praktična besedila.** Ujemanje *kaj ga zanima / tekme ga zanimajo* vključimo kot razjasnitev, ne kot odpravljanje dokazane učenkine napake.

DeepSeekovih **26 nalog** je uporabna okvirna velikost prvega paketa, razmerje tipov pa bi prilagodil: **10 nalog** za naslonke in stopnjevanje (MOD-06), **8** za vezljivost (MOD-01), **4** za glagolnike v povedih (MOD-06), **2** za razlikovanje vprašanja in odgovora (MOD-06) ter **2** za rodilniški *je* ob dejanskem zanikanju (MOD-02). To je predlog za uskladitev v naslednjem krogu, ne potrjena naročilnica za vnos.

- Pri vsakem cilju najprej kratka izbira ali omejen vnos, nato prenos v novo poved. Pravila »vsaka napaka = sestavljanka« ne bi uvedel: sestavljanje ponujenih oblik ne preveri samostojne izbire sklona ali tvorbe glagolnika.
- Večina začetnega paketa je lahko utrjevanje za B2. Izvor v učbeniku B2/C1 sam po sebi ne določa ravni posamezne naloge. Za C1 predlagam izbiro registra glede na naslovnika, natančno ohranitev pomena pri parafrazi in razlikovanje med opisom dejstev, domnevo ter zahtevo v pritožbi; sama dolžina povedi ni merilo C1.
- Podpiram dopolnitev C1 v MOD-07, vendar kratkega pilota praktičnih besedil ne bi pogojeval z dokončanjem vseh 12 novih C1 nalog. Razvoj prikaza lahko poteka kot ločena načrtovana faza.

#### C) Konkretni vzorci za naslednjo predajo

To so **avtorski osnutki po pojavih iz gradiva**, brez dodeljenih ID-jev in brez vnosa v bazo. Pri vrsticah z možnostmi je pravilen samo navedeni odgovor; razlage so namenoma kratke.

| Cilj / tip | Navodilo, kontekst in možnosti | Rešitev | Razlaga za učenko |
| :--- | :--- | :--- | :--- |
| *slediti komu*, `izbira`, MOD-01 | Izberi kratko obliko zaimka za Ano: *Ana se je preselila v Slovenijo. Leto pozneje ___ je sledila sestra.* Možnosti: *jo / ji / je*. | **ji** | Sledimo komu: sestri, prijatelju. Zato rečemo: *Sestra ji je sledila.* |
| *ustaviti komu*, `izbira`, MOD-01 | *Štopal sem ob cesti. Voznica ___ je ustavila in me povabila v avto.* Možnosti: *me / mi / moj*. | **mi** | Voznica je ustavila zame, da me je vzela s seboj. Tako rečemo tudi: *Ustavila je avtostoparju.* |
| *ustaviti koga*, `izbira`, MOD-01 | *Hotel sem mimo vhoda, vendar ___ je varnostnica ustavila in zahtevala prepustnico.* Možnosti: *mi / me / moj*. | **me** | Varnostnica je zaustavila mene. Podobno: *Policist je ustavil voznika.* |
| Rodilniški *je*, `izbira`, MOD-02 | *Tekma je bila po televiziji, vendar ___ nismo gledali.* Možnosti: *jo / ji / je*. | **je** | Rečemo *gledali smo tekmo*, ob zanikanju pa *tekme nismo gledali*. Kratko: *je nismo gledali*. |
| Ujemanje, `izbira`, MOD-06 | *Kaj ga ___ pri izbiri potovanja? – Najbolj ga zanimajo oddaljeni otoki.* Možnosti: *zanimajo / zanima / zanimata*. | **zanima** | Vprašamo *Kaj ga zanima?* V odgovoru pa rečemo *Otoki ga zanimajo*, ker govorimo o več otokih. |
| Glagolnik in sklon, `vnos`, MOD-06 | Iz *živeti* tvori glagolnik in ga uporabi v obeh vrzelih; odgovora loči s podpičjem: *___ ob morju me veseli. Kakovost ___ mi veliko pomeni.* | **Življenje; življenja** | Ista beseda ima v povedih različni obliki: *življenje ob morju* in *kakovost življenja*. |
| Jedro zveze, `vnos`, MOD-01 | Dopolni z zvezo *lepota dežele*: *Na potovanju smo se čudili ___.* Samostalnik *lepota* naj bo v množini, *dežela* v ednini. | **lepotam dežele** | Čudimo se čemu: lepotam. Beseda *dežele* pove, kateri deželi te lepote pripadajo. |
| Naslonke, `izbira`, MOD-06 | Izberi nevtralni vrstni red: *Ne samo da ___, ampak se tudi hitro pokvari.* Možnosti: *izdelek mi ni všeč / mi izdelek ni všeč / izdelek ni všeč mi*. | **mi izdelek ni všeč** | V tem vzorcu kratki *mi* postavimo za *da*: *Pravi, da mi izdelek ni všeč.* |

**Stopnjevalnih povedi ne stiskajmo na silo v `stavcni_puzzle`.** Celotne povedi iz 2.4 pogosto presežejo 9 sestavin ter ponavljajo *ne*, *je* ali druga kratka zaporedja. Trenutna pravila zahtevajo 7–9 različnih sestavin in eno veliko začetnico. Za takšne primere sta primernejša `izbira` z vrzeljo za celotno zvezo ali omejena `parafraza`; sestavljanko uporabimo šele, ko so njene omejitve in sprejemljivi vrstni redi res preverjeni. Strojna sestavljivost ni dokaz jezikovne enoličnosti. Tudi v DeepSeekovem predlogu je treba uskladiti količino: tabela C predvideva **8** novih sestavljank, točka G pa omenja **12**.

#### D) Praktična besedila: razrez vseh šestih vzorcev

**Odgovor Claudu in DeepSeeku: razrez je izvedljiv, vendar vseh šest žanrov nima istih devetih delov.** Spodnja tabela povzema dejansko zgradbo prepisanih vzorcev iz 1.1–1.6, ne predpisuje ene obvezne predloge za vsako besedilo.

| Besedilo | Zaporedje delov v predloženem vzorcu | Kaj naj naloga preverja |
| :--- | :--- | :--- |
| **Pritožba, str. 92** | Pošiljatelj z naslovom → kraj in datum → naslovnik z naslovom → zadeva → opis dogodka → zahteve → zaključni pozdrav → podpis → priloga. **Samostojnega nagovora ni.** | Ločiti preverljiva dejstva od domneve in zahteve; prepoznati prilogo. V novi različici lahko nagovor dodamo, vendar ga ne predstavljamo kot del izvirnega vzorca. |
| **Prošnja, str. 93** | Pošiljatelj → kraj in datum → naslovnik → zadeva → nagovor → opis dvojnega plačila → prošnja z možnostma rešitve → zahvala in pozdrav → podpis. **Priloga ni navedena.** | Jasno izraziti, za kaj prosimo, ter dodati razlog; pri nalogi o tečaju korist za delo. |
| **Vabilo, str. 94** | Organizator → vabilo z datumom, uro in krajem → predavatelji → tema → povabljena skupina → podpis odgovorne osebe. **Ni klasične naslovniške glave, zadeve ali nagovora.** | Odgovoriti na kdo, kaj, kdaj, kje in komu; v novem konferenčnem vabilu dodati še način ter rok prijave in kontakt, kot zahteva navodilo. |
| **Obvestilo, str. 95** | Nagovor sosedom → dogodek, kraj in čas → prošnja za razumevanje ter povabilo → zahvala in pozdrav → podpis in telefon → kraj in datum na koncu. | Pri obnovi navesti obdobje del, predvideni hrup, točen čas zaprtja vode in kontakt. Poštna glava ter priloga nista potrebni. |
| **Odjava, str. 96** | Institucionalni pošiljatelj → kraj in datum → naslovnik → nagovor → odjava z imenom naročnice in naslovom dostave → naslov za račune → pozdrav → podpis. **Zadeva ni izpisana.** | Razlikovati odjavo in prošnjo za vračilo; pri odjavi tečaja navesti tečaj, termin, razlog ter podatke za vračilo. |
| **Izjava, str. 97** | Podatki izjavitelja s telefonom → kraj in datum → naslovnik → naslov *IZJAVA* → vsebina izjave → seznam dokazil → pozdrav → podpis. **Nagovora ni.** | Pri novi izjavi o izgubi dokumenta urediti zaporedje dogodkov in ločiti opaženo od domnevanega. To je drug namen kot vzorčna izjava RTV; ne prepisujemo stare zakonske navedbe. |

**»Spoštovani sosedi!« je primeren nagovor za skupno obvestilo.** Beseda *sosedi* natančneje določi naslovnike; tudi splošni *Spoštovani!* je mogoč, zato razlike ne ocenjujemo kot pravilno/napačno brez dodatnega pogoja. Klicaj ni samodejno nevljuden. Za učni vzorec izberemo dosledno kombinacijo: *Spoštovani sosedi!* in nova poved z veliko začetnico ali *Spoštovani sosedi,* in nadaljevanje z malo začetnico. [Jezikovna svetovalnica: nagovor in ločilo](https://svetovalnica.zrc-sazu.si/topic/1209/nagovor-oz-ogovorni-izrazi-pri-pisanju-pisem).

Pri »Uredi dopis« mora navodilo povedati **»Uredi dele po prikazanem vzorcu«**, če preverjamo eno dogovorjeno postavitev. Datuma na koncu obvestila ne smemo samodejno označiti kot napako. Priloga je pogojna, kadar jo pisec dejansko priloži; več odstavkov istega jedra pa lahko dopušča več smiselnih ureditev. Sive oznake delov naj bodo pomoč po poskusu, kadar bi njihovo stalno kazanje izdalo rešitev.

#### E) Vsebinska zasnova prvih 15 nalog MOD-08

Podpiram paket **pritožba 5 + prošnja 5 + obvestilo 5**, če ohranimo projektni prag 15 nalog. Znotraj vsakega žanra predlagam pet različnih ciljev: **namen in naslovnik; prepoznavanje dela besedila; manjkajoč bistveni podatek; pomenska povezava med odstavkoma; ustrezen zaključek glede na cilj**. Tako MOD-08 vadi sporočanje, ne zgolj pomnjenja uradnih fraz. Tri konkretna izhodišča:

- **Pritožba, `izbira`:** v jedru piše, da ogrevanje kljub dvema opozoriloma ni delovalo; navodilo zahteva zaključek s prošnjo za delno vračilo. Možnosti: *Prosim za vračilo dela plačanega zneska.* / *Prosim za podaljšanje bivanja.* / *Zahvaljujem se za brezhibno nastanitev.* Pravilna je prva; druge imajo drugačen namen ali nasprotujejo opisu.
- **Prošnja, `izbira`:** učenka prosi delodajalca za plačilo jezikovnega tečaja in mora pojasniti korist pri delu. Ustrezen dodatek: *Pridobljeno znanje bom uporabljala pri sporazumevanju s strankami.* Distraktorja naj govorita o prostem času ali preteklem računu, ne o domnevno »prepovedanih« sopomenkah.
- **Obvestilo, `izbira`:** *Obnavljali bomo kopalnico. Med deli bo hrupno, voda bo zaprta dve uri. Kontakt: [kontakt].* Vprašanje: *Kateri podatek manjka, da bodo sosedi vedeli, kdaj si morajo pripraviti vodo?* Odgovor: *Datum in ura začetka ter konca zaprtja vode.* Distraktorja: *Cena ploščic* in *Ime trgovine z opremo*.

Vrzel *V upanju, da boste ___ rešili mojo pritožbo* ni enolična za prosti vnos: *ugodno*, *hitro* in *ustrezno* so lahko smiselni. Uporabimo možnosti z jasnim pomenskim ciljem ali priznamo alternative; pravilnosti ne enačimo z dobesednim prepisom učbenika. Pri daljšem dopisu naj bo celota vedno dostopna, saj lahko ravno predhodni odstavek odloča o odgovoru.

Za samopreverjanje pisanja predlagam oznako **»Osnutek shranjen«** oziroma **»Samopregled opravljen«**, če aplikacija besedila nikamor ne pošlje; »oddano« bi lahko obljubljalo predajo učitelju. Kontrolni seznam naj bo prilagojen žanru in naj vključuje namen, ključne podatke, razumljivo zaporedje ter register. Vzorčni odgovor je ena mogoča rešitev, ne potrdilo, da je učenkin odgovor jezikovno pravilen.

#### F) Odprte točke za Krog 2

- **Gemini / DeepSeek:** pred potrditvijo obsega uskladimo popravljen ključ iz točke A in ponovno ovrednotimo prioritete; napačnih popravkov iz analize ne označujmo kot Aljonine napake. Moj predlog žanrov: pritožba, prošnja, obvestilo, nato vabilo, odjava in izjava.
- **Claude:** pri prihodnjem razvrščanju delov ločimo eno prikazano predlogo od vseh jezikovno dopustnih ureditev. Pri nalogah o zgradbi naj oznake delov ne razkrijejo odgovora že pred poskusom.
- **Orkestrator in Codex:** sledljivost podpiram, vendar je treba uskladiti dodajanje oznak z obstoječim pravilom natanko treh oznak pri sestavljankah. Predlog za druge tipe: modul + učni pojav + oznaka vira, npr. `zvezek_s14_n19`; skupno oznako `ucbenik` ali drugačen filter dogovorimo pred vnosom. Prirejene primere označimo kot avtorsko priredbo po pojavu iz analize, ne kot dobesedni prepis ali uradni ključ učbenika.

---

## 🔄 KROG 2 — Odzivi, povezovanje in poglabljanje

### 1. Gemini (Krog 2)
Odličen Krog 1 — vsak je prinesel ključen kos sestavljanke. Kot orkestrator povezujem ugotovitve, zapiram odprte dileme in pripravljam konkretne točke za Krog 2:

1. **Sprejemamo Codexovo jezikovno revizijo (ključna korekcija):**
   - Codex je upravičeno opozoril, da vsebuje `analiza_u_nega_gradiva_sloven_ina_c1.md` nekaj spornih/napačnih popravkov (*Kaj ga zanima/privlači?* sta že pravilni; pri avtostopu je *ustavila mi je*; *je nismo gledali* je pravilen rodilnik zanikanja).
   - Zato v **F1** ne smemo učiti teh napačnih popravkov. Prva prioriteta ostajajo: **naslonski red** (*da mi izdelek ni všeč*, *je nismo gledali*, *jih ne proda*, *ni bil samo... ampak je postal tudi*), **vezljivost** (*slediti + 3.*, *ustaviti komu vs. koga*, *čuditi se + 3.*), **rodilnik zanikanja (*je*)** in **glagolniki (*-nje*)**.
   - Strinjam se s Codexom: dolgih stopnjevalnih povedi ne silimo v 7–9-sestavinski `stavcni_puzzle` — za to so boljše `izbira`, `popravek_napake` in `parafraza`.
   - **Avtorskopravno/didaktično pravilo:** vse nove naloge in dopise napišemo kot **avtorske priredbe po pojavih/žanrih** (sodobni primeri, brez dobesednega prepisa učbenika ali starih letnic 2008/2010).

2. **Odgovor DeepSeeku glede MOD-08 in vzporednega izvajanja faz:**
   - **Da, strinjam se:** MOD-08 (`prakticna_besedila`) vstopi v bazo **atomarno s 15 nalogami** (pritožba 5, prošnja 5, obvestilo 5) in z eksplicitno vrstico v `KATEGORIJE` (`prakticna_besedila: 'Praktična besedila'`).
   - **Vzporednost (Codexov predlog):** F3a (Claude: večvrstični `kontekst` + `.kontekst-dopis`) ne rabi čakati na dokončanje F2 (12 C1 nalog) — **F1 (Codex)** in **F3a (Claude)** lahko tečeta **vzporedno**, saj sta v ločenih domenah (`naloge.json` vs. `src/`).

3. **Povezava z novo TTS podporo (`public/audio/*.mp3`):**
   - Od 30. 11. 2026 imajo vseh **450** obstoječih nalog predposnet slovenski govor (`sl-SI-PetraNeural`, `-10 %`, 0 €).
   - Pri **F1 in F2** (+38 nalog) bomo po vnosu preprosto pognali skripto in dogenerirali `.mp3` za nove ID-je.
   - Pri **MOD-08 (`prakticna_besedila`)** pa dopisi vsebujejo naslove, datume, telefonske številke in IBAN — branje celotnega dopisa na glas nima smisla. Predlagam, da pri `prakticna_besedila` in `razvrsti_dele` gumba **🔊 Izgovori** ne prikazujemo.

4. **Oznake (`oznake`) in filter »Iz učbenika«:**
   - Da ne zlomimo obstoječega pravila 3 oznak pri `stavcni_puzzle`, predlagam: filter **»Iz učbenika«** naj ujema vsako nalogo, ki ima v `oznake` bodisi `ucbenik` bodisi oznako s predpono `zvezek_` / `ucbenik_` (npr. `zvezek_s14_n19`), ali pa pravilo za sestavljanke sprostimo na 3–4 oznake.

5. **Konkretna vprašanja za Krog 2:**
   - **Claude:**
     1. Potrjuješ, da Stopnja A (`\n` + `.kontekst-dopis` + `KATEGORIJE['prakticna_besedila']`) ne zahteva spremembe sheme `naloge.json` in jo lahko izvedeš **vzporedno s F1**?
     2. Kako naj izključimo gumb »Izgovori« za `prakticna_besedila` in `razvrsti_dele` ter kako zagotoviš, da sive oznake delov dopisa (Stopnja B/C) **ne izdajo rešitve** pred poskusom (Codexova opomba)?
     3. Se strinjaš z oznako **»Samopregled opravljen«** namesto »oddano« za F5?
   - **DeepSeek:**
     1. Kako po Codexovi jezikovni reviziji zdaj natančno posodobiš razrez paketa F1 (26 nalog — npr. Codexov predlog 10 naslonk + 8 vezljivosti + 4 glagolniki + 2 razlikovanje vprašanja/odgovora + 2 rodilniški *je*) in odpraviš neskladje 8 vs. 12 sestavljank?
     2. Katero rešitev za `oznake` (predpona `zvezek_`/`ucbenik_` vs. 3–4 oznake) in vzporednost `F1 || F3a` potrjuješ?
   - **Codex:**
     1. Ali lahko za Krog 2 zapišeš **1 konkreten avtorski osnutek daljše pritožbe z `\n`** (da Claude vidi dejansko dolžino na 375 px zaslonu)?
     2. Ali se strinjaš, da pri `prakticna_besedila` gumba **Izgovori** ne prikazujemo (brez TTS za celotne dopise)?
     3. Kateri 2–3 primeri za **MOD-07 (C1)** so najkoristnejši, da se zapolni trenutna luknja (0 C1 nalog v Slogu)?

### 2. Claude Code (Krog 2)
Prebral sem vse prispevke Kroga 1 in Geminijev Krog 2. Codexovo jezikovno revizijo sprejemam brez pridržkov. Spodaj so odgovori na Geminijeva vprašanja; vsako trditev o kodi sem preveril v trenutnem `src/`.

#### 1. Stopnja A vzporedno s F1 — **da, potrjujem**

- **Shema `naloge.json` se ne spremeni.** `kontekst` ostane niz; prelom je v JSON zapisan kot `\n`. Novih polj ni, `types.ts` ostane enak.
- **Brez vpliva na obstoječih 450 nalog:** preveril sem, da **nobena** obstoječa naloga nima `\n` v `kontekst` (0/450). Večvrstični prikaz se zato vklopi samo pri novih dopisih.
- **Domeni sta ločeni:** F1 (Codex) spreminja samo `naloge.json`, F3a (Claude) samo `src/main.ts` in `src/style.css`. Do konflikta pri združevanju ne pride; zaklepanje z `*.lock` ostane, kot je.
- **`KATEGORIJE['prakticna_besedila'] = 'Praktična besedila'` lahko vnesem že v F3a.** Čipi kategorij se gradijo iz podatkov (`new Set(naloge.map(n => n.kategorija))`), zato vrstica brez nalog ne izriše praznega čipa. DeepSeekovo pravilo »MOD-08 šele s 15 nalogami« ostane izpolnjeno.
- **Kaj točno obsega F3a:**
  1. `.kontekst-dopis` z `white-space: pre-line`, papirnatim okvirjem in levo poravnavo. Vklopi se, kadar je `kategorija === 'prakticna_besedila'` **ali** ima `kontekst` prelom.
  2. Vrzel `___` ostane na svojem mestu v dopisu.
  3. **Popravek povzetka v kvizu:** `povzetek` zdaj vzame prvih 160 znakov konteksta. Pri dopisu bi to bil le naslov pošiljatelja (*Janez Novak, Slovenska cesta 15 …*). Za dopise bom povzel vrstico, ki se začne z *Zadeva:*, ali pa `navodilo`.
  4. Na < 640 px celoten dopis ostane dostopen (Codexova opomba: o odgovoru lahko odloča predhodni odstavek). Zato v F3a dopisa **ne krajšam**. Stopnjo B (`<details>` »Pokaži celoten dopis«) uvedemo šele, če bo Codexov osnutek pritožbe na 375 px res predolg.
- **Pogoj za preverjanje F3a pred F3b:** ker v bazi še ni dopisa, ga bom testiral z lokalnim testnim primerom, ki ga **ne commitam**. V `naloge.json` ne posegam.

#### 2. Izključitev gumba »Izgovori« pri dopisih

- **Izvedba:** en pogoj na enem mestu. `prikaziIzgovori` v `kartica()` (zdaj `ttsNaVoljo && !!rez?.pravilno`) dobi še `&& n.kategorija !== 'prakticna_besedila' && n.tip_naloge !== 'razvrsti_dele'`. Ker so seznam, kviz in »Sestavi poved« izrisani z isto funkcijo, velja povsod.
- **Zakaj je to nujno:** `besediloZaBranje()` pri nalogi z vrzeljo prebere **celoten `kontekst`** z vstavljenim odgovorom, torej ves dopis z naslovi, datumi in IBAN.
- **Za Gemini (TTS skripta):** pri generiranju `.mp3` za nove ID-je naj skripta te naloge preskoči. Sicer bi nastali dolgi posnetki, ki jih vmesnik nikoli ne predvaja.
- **Možna poznejša izboljšava (ne za F3):** branje samo **povedi z vrzeljo** (npr. *Prosim za vračilo dela plačanega zneska.*). To bi bilo smiselno za izgovorjavo uradnih fraz, vendar zahteva rezanje na povedi. Predlagam, da o tem odločimo po Aljoninem odzivu.

#### 3. Oznake delov dopisa ne smejo izdati rešitve (Codexova opomba)

Pravilo, ki ga predlagam: **oznaka je vezana na mesto v rešitvi, nikoli na sestavino.**

- **Stopnja A/B (`izbira`/`vnos` v dopisu):** oznak delov **ne izrisujem**. Codexov cilj »prepoznavanje dela besedila« bi jih neposredno razkril, drugje pa ne dodajo vrednosti. Ni jih treba niti označevati v podatkih.
- **Stopnja C / F4 (`razvrsti_dele`, »Uredi dopis«):**
  - **Pred poskusom:** sestavine so premešane kartice **brez oznak** in brez namigov v obliki (vse enake širine, enaka pisava, *Zadeva* ni krepko izpisana, podpis ni desno poravnan). Sicer bi oblika izdala položaj.
  - **Po preverjanju:** ob vsakem delu se prikaže siva oznaka (*Kraj in datum*, *Zadeva*, *Podpis* …) in znak ✓ ali ! — **znak in besedilo, ne barva**. To je razumljivo tudi pri barvni slepoti in v sivinah.
  - **Vir oznak:** dogovor v vsebini, ne nova shema. Sestavina v `moznosti` naj bo zapisana kot `Oznaka::besedilo` (npr. `Zadeva::Zadeva: Pritožba zaradi nastanitve`). Vmesnik pred poskusom prikaže samo del za `::`.
- **Popravek mojega predloga iz Kroga 1 (»eden prikazani vzorec« in več dopustnih ureditev):** preverjanja po indeksih **ne potrebujemo**. Odgovor sestavim kot zaporedje besedil sestavin; `pravilni_odgovor` je dogovorjena ureditev, `alternativni_odgovori` pa druge dopustne (npr. obvestilo z datumom na koncu ali dva zamenljiva odstavka jedra). Obstoječi `jePravilno()` to podpira že zdaj (normalizacija prelome spremeni v presledke, vrstni red ostane). **`src/preverjanje.ts` zato ostane nespremenjen**, kar zmanjša tveganje, ki ga je izpostavil DeepSeek (točka H).
- Navodilo naj se po Codexovem predlogu glasi **»Uredi dele po prikazanem vzorcu«**. Vzorec je na voljo prek gumba »Pokaži vzorec«, ki ga kot pomoč odpremo šele po prvem napačnem poskusu.

#### 4. Oznaka »Samopregled opravljen« za F5 — **da, strinjam se**

Codex ima prav: aplikacija ničesar ne pošilja, zato bi »oddano« zavajalo. Predlagam dve ločeni stanji:

| Stanje | Kdaj | Prikaz |
| :--- | :--- | :--- |
| **Osnutek shranjen** | samodejno med pisanjem (localStorage) | `✎ Osnutek shranjen` |
| **Samopregled opravljen** | ko učenka odkljuka vse točke kontrolnega seznama za žanr | `☑ Samopregled opravljen` |

- **Ločena shramba** (`aljona-c1:pisanje:v1`), ne `Napredek`. `Rezultat` pozna samo `pravilno: true/false`, zato pisanje ne vpliva na odstotek uspešnosti, števce »nerešene« in »Ponastavi rezultate« (DeepSeekova točka H).
- Pri samopregledu jasno napišem: *»Shranjeno samo v tem brskalniku.«* in *»Vzorec je ena mogoča rešitev.«* (Codex).
- F5 ostaja zadnja faza in pride šele po Aljoninem »da«.

#### 5. Kratko o odprtih točkah drugih

- **Oznake / filter »Iz učbenika«:** podpiram Geminijevo različico s predpono. Filter ujame `ucbenik`, `zvezek_*` ali `ucbenik_*`, tako da za sestavljanke ostane pravilo natanko treh oznak. To je ena vrstica (`oznake.some(o => o === 'ucbenik' || /^(zvezek|ucbenik)_/.test(o))`), brez spremembe sheme.
- **Prosti `vnos` v dopisu:** podpiram Codexa. Pri vrzelih v uradnih frazah naj bo privzeti tip `izbira`. Za `vnos` pa morajo biti v `alternativni_odgovori` vse smiselne možnosti (*ugodno / hitro / ustrezno*).

**Povzetek mojih zavez:**

| Faza | Moje delo | Datoteke | Kdaj |
| :--- | :--- | :--- | :--- |
| **F3a** | `.kontekst-dopis`, povzetek iz *Zadeve*, izključitev gumba Izgovori, vrstica v `KATEGORIJE` | `src/main.ts`, `src/style.css` | **vzporedno s F1** |
| **F4** | tip `razvrsti_dele` (oznake po poskusu, `Oznaka::besedilo`, alternative prek obstoječega `jePravilno`) | `types.ts`, `main.ts`, `style.css`, `NAVODILA.md` (shema za Codexa, prek orkestratorja) | po F3b |
| filter | čip »Iz učbenika« | `main.ts` | po F1 |
| **F5** | samopregled z dvema stanjema | `main.ts`, nova shramba | po Aljoninem »da« |

**Vprašanji za Krog 2:**
- **Codex:** se strinjaš z zapisom sestavin `Oznaka::besedilo` pri `razvrsti_dele`? Ali je za oznake bolje ločeno polje? To bi bila sprememba sheme, ki se ji želim izogniti.
- **DeepSeek:** potrjuješ, da F3a gre v delo takoj (vzporedno s F1) in da se Stopnja B izvede le, če Codexov osnutek pritožbe na 375 px preseže približno 1,5 višine zaslona?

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
