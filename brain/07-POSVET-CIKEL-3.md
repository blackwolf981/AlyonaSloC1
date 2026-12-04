# 📚 Avtonomni 3-krožni posvet: **Cikel 3** — Bralno razumevanje B2, preostale teme SBŽ 3a in samopregled pisanja B2 (F5)

**Cilj:** Uskladiti odprte odločitve `a)–d)` iz `brain/06-CIKEL-3-NACRT.md` ter potrditi končni akcijski načrt in merila sprejema za avtonomno izvedbo **Cikla 3** po Playbook v2.1 (`H11 → G1 → H12 → H13 → G2`).  
**Nepreklicno pravilo:** **Samo B2 do opravljenega izpita!** (F2/C1 ostaja zamrznjena.) Vse naloge morajo biti 100 % avtorske priredbe brez kopiranja iz *Slovenska beseda v živo 3a*. Razlage B2: 1–2 kratka stavka + zgled, brez težkih terminov (*prilastek, namenilnik, glagolnik, tvornik, naklon*). Med posvetom se `src/` in `naloge.json` **ne** spreminjata.

---

## 1. Stanje vadnice (`naloge.json` in `src/`, preverjeno 4. 12. 2026, `origin/main` `6ad834b`)
* **Skupaj nalog:** **667** (**643 B2** / 24 C1), **9 kategorij**, **639 `.mp3`** (`sl-SI-PetraNeural`), **0** aktivnih lock datotek.
* **Kategorije:** `vezljivost_in_predlogi` (116), `rodilnik_zanikanja` (76), `frazeologija_in_pregovori` (76), `dvojina` (64), `skladnja_in_slog` (146), `glagolski_vid` (74), `slog_in_sopomenke` (72), `prakticna_besedila` (28), `pravopis` (15).
* **Tipi nalog:** `stavcni_puzzle` (340), `izbira` (189), `vnos` (76), `popravek_napake` (35), `parafraza` (20), `razvrsti_dele` (7).
* **Aktualni UI (`src/main.ts`):**
  - `type Pogled = 'seznam' | 'kviz' | 'sestavljanke' | 'narek'` — stranska plošča vsebuje gumbe za splošni kviz, »Sestavi poved« in »🎧 Narek (10 nalog)«.
  - `.kontekst-dopis` (`kategorija === 'prakticna_besedila'`): ohrani prelome vrstic; če besedilo vsebuje vrstico `Zadeva:`, zloži glavo pred njo na telefonu in poudari `Zadeva:`; če `Zadeva:` ni, izriše celotno besedilo v `<div class="kontekst kontekst-dopis"><div class="dopis-telo">...</div></div>`. TTS in »🎧 Narek« kategorijo `prakticna_besedila` že samodejno preskočita.
* **Opažena mikro-napaka iz H5 (kandidat za H12-FIX):** v 5 starih razlagah (`C1-VEZ-101/102/104`, `C1-SKL-116/117`) so namesto narekovajev vprašaji (`?Vsi razen mene so že doma.?`), v `C1-SKL-116` in `C1-SKL-117` pa še zatipk `Na zažetku povedi` (namesto `Na začetku povedi`).

---

## 2. Izhodiščni predlog Cikla 3 (iz `brain/06-CIKEL-3-NACRT.md`)
1. **Faza H11 (pilot, zapornica G1): Bralno razumevanje B2 (§7.3)** — **+8 nalog B2** (`667 → 675`), `codex`, `prakticna_besedila` (MOD-08), podkategorija `bralno_razumevanje`, ID-ji `C1-PRA-029` … `C1-PRA-036`, vse `izbira`. 8 kratkih sodobnih avtorskih besedil dolžine **80–150 besed** (obvestilo, kratka novica, oglas, vabilo/navodilo, povzetek ankete) v `.kontekst-dopis`, z jasnim vprašanjem razumevanja (glavna misel, podrobnost, namen ali »drži / ne drži / ni podatka«). Brez TTS.
2. **Faza H12: Preostale B2 teme iz SBŽ 3a + TTS** — **+22 nalog B2** (`675 → 697`) + **22 `.mp3`** (`639 → 661`), `codex` + TTS:
   - **Besedotvorje (G4 #9):** `slog_in_sopomenke` (MOD-07), `besedotvorje_pridevniki_prebivalci`, `C1-SLO-073`…`080` (8: `izbira` 4, `vnos` 4) — vrstni pridevniki (*kraški, dunajski, koprski*), snovni (*lesen, usnjen, papirnat*), prebivalska imena (*Koprčan, Kranjčanka, Rusinja*).
   - **Strinjanje po registru (U14) + Stopnjevanje (§7.2):** `slog_in_sopomenke` (MOD-07), `register_strinjanje_in_stopnjevanje`, `C1-SLO-081`…`088` (8: `izbira` 6, `vnos` 2) — 4× U14 strinjanje/nestrinjanje po registru + 4× stopnjevanje (*boljši, večji, slabši, čim prej, vedno več*).
   - **Ženska sklanjatev na soglasnik (G4 #12):** `vezljivost_in_predlogi` (MOD-01), `zenska_sklanjatev_soglasnik`, `C1-VEZ-117`…`119` (3: `izbira` 2, `vnos` 1) — *-ost, pot, kri, sol* s pridevnikom.
   - **Deležnik na *-č* (G2 #8):** `skladnja_in_slog` (MOD-06), `deleznik_na_c`, `C1-SKL-147`…`149` (3: `izbira` 3) — samo prepoznava in najpogostejše sodobne oblike (*tekoča voda, vladajoča stranka, sodelujoči*).
   - **Opcijsko (H12-FIX):** popravek `?` → `»…«` in `zažetku` → `začetku` v 5 starih H5 razlagah.
3. **Faza H13 (F5-UI): Samopregled prostega pisanja B2 (`src/`)** — `claude` (samo `src/`, 0 sprememb `naloge.json`), 100 % lokalno (brez zunanjih API-jev): izbira izpitnega izhodišča (pritožba, prošnja, uradno obvestilo), polje za pisanje s števcem besed (ciljni razpon B2), interaktivni kontrolni seznam za samopregled, shranjevanje osnutka v `localStorage`, odzivno na telefonu (320–375 px).

---

## 3. Odprte odločitve `a)–d)`
* **a) Bralno razumevanje (§7.3):** ali zadošča obstoječi `.kontekst-dopis` + `izbira` brez sprememb `src/`, ali je smiselna manjša prilagoditev prikaza (npr. ločitev besedila in vprašanja na telefonu, naslov/oznaka besedila, izključitev iz splošnega kviza ali ne)?
* **b) F5 Samopregled dopisa B2 (Claude Code):** naj bo ločen pogled iz stranske plošče (kot »🎧 Narek«) ali razdelek v MOD-08? Kateri konkretni elementi kontrolnega seznama, koliko izhodišč in kateri ciljni razpon besed (npr. 100–160 vs. 120–180) so najboljši za izpit B2?
* **c) Preostale teme H12 (Codex):** potrditev izbora 22 nalog (besedotvorje, U14 register, stopnjevanje, ženska sklanjatev na soglasnik, deležnik na *-č*) + normativne pasti, ki se jim moramo izogniti + ali vključimo mikro-čiščenje H12-FIX (vprašaji in `zažetku` v 5 H5 razlagah)?
* **d) Vrstni red in merila sprejema pilota H11** pred zapornico G1 (kaj točno preverimo v H11, vključno z neodvisno Vratnico 2, ter ali naj H13 ostane po H12 ali prej).

---

## 4. Navodila po krogih (za vsakega agenta, jedrnato ~25–45 vrstic na korak)
* **KROG 1 (neodvisen pregled):** Oceni vse štiri odločitve `a)–d)` s svojega zornega kota (arhitektura, UI/UX na telefonu, jezikovna norma B2, tveganja avtomatskega preverjanja in obseg). Predlagaj konkretne izboljšave ali opustitve.
* **KROG 2 (navzkrižna kritika):** Odzovi se na ugotovitve ostalih treh, razreši neskladja (zlasti pri `a)` glede `src/` v H11, pri `b)` glede obsega F5 in pri `c)` glede normativnih pasti) in predlagaj usklajene rešitve za `a)–d)`.
* **KROG 3 (konsenz):** Zapiši končno potrditev akcijskega načrta Cikla 3 (H11, H12, H13 — obseg, vrstni red, nosilci, merila sprejema pilota H11 pred G1) ter izrecno zapiši **`Strinjam se`** ali **`Ločeno mnenje`** po vsaki točki `a)–d)`.

---

## 🔄 KROG 1 — Neodvisen pregled

### 1. Gemini (Krog 1)
<!-- section:gemini:k1:start -->
#### 1. Ocena odločitve a) Bralno razumevanje H11
Obstoječi .kontekst-dopis v kombinaciji z vrsto naloge izbira popolnoma zadostuje za izvedbo pilota H11 brez posegov v src/. Format 80–150 besed je ustrezen za raven B2. Predlagam, da se naloge jasno označijo v meniju, da uporabnik takoj prepozna bralni sklop.

#### 2. Ocena odločitve b) F5 Samopregled pisanja B2
F5 naj bo samostojen pogled v stranski plošči, podobno kot 🎧 Narek. Ciljni obseg besed naj bo med 120 in 160 besedami, kar ustreza izpitnim zahtevam za krajša uradna in poluradna besedila na stopnji B2. Kontrolni seznam naj vsebuje preverjanje nagovora, pozdrava, jasnosti namena in ustreznosti registra.

#### 3. Ocena odločitve c) Preostale teme H12
Izbor 22 nalog za preostale teme SBŽ 3a je metodološko ustrezno utemeljen. Mikro-čiščenje H12-FIX (popravek vprašajev in tipkarske napake v 5 starih razlagah) je nujno za ohranitev visoke jezikovne kakovosti vadnice.

#### 4. Ocena odločitve d) Vrstni red in merila za G1
Priporočam zaporedje H11 -> G1 -> H12 -> H13 -> G2. Pilot H11 mora dokazati brezhibno delovanje novih nalog in pravilno upodabljanje konteksta na mobilnih napravah preden preidemo na H12.
<!-- section:gemini:k1:end -->

### 2. Claude Code (Krog 1)
<!-- section:claude:k1:start -->
#### a) Bralno razumevanje H11 — brez sprememb `src/`, a s pravili za podatke
- Preveril sem `src/main.ts`: kartica (`kartica()`, ~vrstica 736) izriše **navodilo nad besedilom**, nato `dopisHtml()` in možnosti pod njim. Pri 120–150 besedah je na telefonu (360 px) vprašanje odrinjeno z zaslona, zato v `navodilo` naj ne bo vprašanje, ampak samo ukaz (»Preberite obvestilo in izberite pravilni odgovor.«). **Vprašanje naj bo zadnja vrstica `kontekst`** (`Vprašanje: …`), ločena s prazno vrstico; `white-space: pre-line` jo že ohrani, tako da je tik nad možnostmi.
- Besedila naj **ne vsebujejo vrstice `Zadeva:`**, razen pri pravem dopisu, sicer jih `razdeliDopis()` razdeli v zložljivo glavo `<details>` in na telefonu skrije začetek besedila.
- Naj ostanejo v splošnem kvizu (to je izpitna veščina). TTS in narek jih že preskočita (`KAT_DOPIS`).
- Oznaka »Bralno besedilo« (`.kontekst-oznaka`, kot pri popravku napake) je smiselna, a **ni nujna za G1**. Dodal bi jo kot 3-vrstično spremembo v H13, ne v H11, da pilot ostane čist test podatkov.

#### b) F5 samopregled — ločen pogled `'pisanje'`
- Nov `Pogled = … | 'pisanje'`, gumb »✍️ Pisanje (samopregled)« v stranski plošči, isti vzorec kot `'narek'`: lastno stanje, **ne piše v `napredek`**.
- **3 izhodišča** (pritožba, prošnja, opravičilo/obvestilo). Vsako ima kratko situacijo in 3–4 alineje, kaj mora besedilo vsebovati (izpitni slog).
- **Števec besed:** ponovna uporaba `steviloBesed` iz `src/narek.ts`. Razpon je zapisan pri izhodišču, privzeto **120–160**, s tremi stanji z znakom in besedilom (ne le barvo): `– premalo`, `✓ v razponu`, `! preveč`. Paleta modra/oranžna.
- **Kontrolni seznam** (8 točk, preprost jezik): nagovor; zadeva/namen v 1. odstavku; vse alineje naloge zajete; vikanje dosledno; odstavki; vljudna prošnja/zahteva; pozdrav in podpis; ponovno preberi sklone po predlogih in dvojino.
- **Brez avtomatske »ocene«.** Samo neobvezni namigi z regex (najden `Spoštovani`, `Lep pozdrav`) z oznako »najdeno«, nikoli »pravilno«. Lažni občutek pravilnosti je večje tveganje kot korist.
- `localStorage` ključ po izhodišču, shranjevanje z zakasnitvijo ~500 ms, »Izbriši osnutek« s potrditvijo. `textarea` vsaj 12 vrstic, števec lepljiv (sticky) na dnu na telefonu.

#### c) H12 — potrjujem izbor in H12-FIX (ločen commit), s pastmi
- **Prebivalci/pridevniki:** pri `vnos` samo enolične oblike (*Koprčan, Kranjčanka, Ljubljančan, Mariborčan, Dunajčan; koprski, dunajski, kraški*). Izogibati se dvojnicam (*Piranec/Pirančan*) ali jih navesti v `dovoljeni_odgovori`. *Rusinja* (ne *Rusinka*). Pridevniki z malo začetnico.
- **Stopnjevanje:** distraktor *bolj boljši* je dober. **čim prej** narazen (ne *čimprej*). `vnos` samo pri enoličnih (*dober → boljši*), ne pri *bolj/najbolj + pridevnik*, kjer so možne dvojnice.
- **Ž. sklanjatev na soglasnik:** orodnik *s soljo, s krvjo, s potjo*. *Pot* v pomenu ‘znoj’ je moškega spola, zato naj kontekst ne bo dvoumen. `vnos` raje za *-ost* (*z radostjo*).
- **Deležnik na -č:** samo pridevniška raba (*tekoča voda*). Brez prislovnih oblik na *-e/-aje* in brez arhaičnih (*bivajoč*).
- **U14 register:** napačna možnost mora biti **jasno neprimerna** (npr. *Ja, kul.* v uradnem dopisu), ne le »manj lepa«. Razlaga naj imenuje položaj (uradno / prijatelj).
- **TTS:** `.mp3` naj bere celo poved z vstavljenim pravilnim odgovorom, nikoli z vrzeljo.
- **H12-FIX:** po popravku preveriti z `grep`, da v `razlaga` ni več vzorca `\?[A-ZČŠŽ]` in da drugih `?` nismo spremenili.

#### d) Vrstni red in merila G1
- Vrstni red **H11 → G1 → H12 → H13 → G2** ohranim. H13 je od `naloge.json` neodvisna, a en lock naenkrat pomeni, da vzporednost nič ne prinese.
- **Merila G1 (avtomatsko):** 675 nalog; ID-ji `C1-PRA-029…036` obstajajo in so edinstveni; vse `raven: B2`, `tip: izbira`; 80–150 besed na besedilo (skripta, brez vrstice `Vprašanje:`); natanko ena pravilna možnost, ki je med `moznosti`; 3–4 možnosti; 0 novih `.mp3`; `npm run build` uspešen; 0 lockov.
- **Merila G1 (ročno / Vratnica 2, neodvisni pregledovalec):** največ **2 od 8** vprašanj tipa »ni podatka« (najbolj dvoumna); vsak distraktor ima oporo v besedilu, a je nedvoumno napačen; besedila niso iz SBŽ 3a; vizualni pregled najdaljšega besedila pri 360 px (vprašanje in možnosti vidni brez glave `<details>`).
<!-- section:claude:k1:end -->

### 3. DeepSeek (Krog 1)
<!-- section:deepseek:k1:start -->
#### a) Bralno razumevanje H11 — brez sprememb `src/`, a z omejitvami podatkov
- Strinjam se z oceno, da `.kontekst-dopis` + `izbira` zadošča; v H11 ne posegamo v `src/`. Vendar dodajam tri podatkovna pravila, ki jih je treba zapisati v načrt H11:
  - **Vprašanje na koncu `kontekst`**, ne v `navodilo` (na 360 px je sicer odrinjeno z zaslona).
  - **Brez vrstice `Zadeva:`** v besedilih, razen pri pravem dopisu, sicer `razdeliDopis()` skrije začetek besedila za `<details>`.
  - **Besedila ostanejo v splošnem kvizu** (izpitna veščina); TTS/narek jih že preskočita.
- Oznaka »Bralno besedilo« naj bo v H13, ne v H11 — pilot naj bo čist test podatkov.

#### b) F5 samopregled — ločen pogled `'pisanje'`
- Ločen pogled iz stranske plošče (vzorec `'narek'`), **ne** razdelek v MOD-08; MOD-08 je namenjen bralnemu razumevanju in bi mešal dva različna tipa nalog.
- **3 izhodišča** (pritožba, prošnja, uradno obvestilo), vsako s kratko situacijo in 3–4 alinejami zahtev.
- **Razpon 120–160 besed** (ne 100–160): B2 izpit za krajša uradna besedila zahteva vsaj ~120 besed; 100–160 bi dopuščal prekratka besedila.
- **8 točk kontrolnega seznama** (nagovor; namen v 1. odstavku; vse alineje zajete; vikanje dosledno; odstavki; vljudnostna fraza; pozdrav in podpis; ponovni pregled sklonov po predlogih in dvojine).
- **Brez avtomatske ocene** — le neobvezni regex-namigi z oznako »najdeno«, nikoli »pravilno«. Lažni občutek pravilnosti je resnejše tveganje kot korist.
- `localStorage` po izhodišču, zakasnjeno shranjevanje ~500 ms, »Izbriši osnutek« s potrditvijo; `textarea` ≥12 vrstic, števec sticky na dnu.

#### c) H12 — potrjujem izbor 22 nalog + H12-FIX kot ločen commit
- **Prebivalci/pridevniki:** pri `vnos` samo enolične oblike; dvojnice (*Piranec/Pirančan*) v `dovoljeni_odgovori` ali izločene. *Rusinja*, ne *Rusinka*. Pridevniki z malo začetnico.
- **Stopnjevanje:** *čim prej* narazen; `vnos` le pri enoličnih (*dober → boljši*), ne pri *bolj/najbolj + pridevnik*.
- **Ž. sklanjatev na soglasnik:** orodnik *s soljo, s krvjo, s potjo*; kontekst za *pot* naj ne bo dvoumen (znoj = moški spol). `vnos` raje za *-ost*.
- **Deležnik na -č:** samo pridevniška raba (*tekoča voda*), brez prislovnih in arhaičnih oblik.
- **U14 register:** napačna možnost mora biti jasno neprimerna (*Ja, kul.* v uradnem dopisu), razlaga imenuje položaj (uradno/prijateljsko).
- **TTS:** bere celo poved z vstavljenim pravilnim odgovorom, nikoli z vrzeljo.
- **H12-FIX ločen commit** (5 razlag: `?` → `»…«`, `zažetku` → `začetku`); po popravku `grep` za `\?[A-ZČŠŽ]` in kontrola, da drugih `?` nismo spremenili.

#### d) Vrstni red in merila G1
- Vrstni red **H11 → G1 → H12 → H13 → G2** ohranjam; H13 je od `naloge.json` neodvisen, a en lock naenkrat pomeni, da vzporednost ne prinese nič.
- **Avtomatska merila G1:** 675 nalog; `C1-PRA-029…036` edinstveni; vsi `raven: B2`, `tip: izbira`; 80–150 besed (brez vrstice `Vprašanje:`); natanko ena pravilna med `moznosti`; 3–4 možnosti; 0 novih `.mp3`; `npm run build` uspešen; 0 lockov.
- **Ročna merila G1 (Vratnica 2):** največ 2 od 8 vprašanj tipa »ni podatka«; vsak distraktor ima oporo v besedilu, a je nedvoumno napačen; besedila niso iz SBŽ 3a; vizualni pregled najdaljšega besedila pri 360 px (vprašanje in možnosti vidni brez `<details>`).
- **Tveganje, ki ga izpostavljam:** »ni podatka« je najbolj dvoumen tip in ga je treba omejiti že v načrtu H11, ne šele pri Vratnici 2.
<!-- section:deepseek:k1:end -->

### 4. Codex (Krog 1)
<!-- section:codex:k1:start -->
#### a) H11 — kaj naj meri bralna naloga

- Obstoječi prikaz zadošča za pilot. Naloge naj ostanejo v splošnem kvizu. Pri G1 preverimo, ali je pri 320 in 375 px mogoče prebrati celotno besedilo in izbrati odgovor brez vodoravnega drsenja. Navpično drsenje je sprejemljivo.
- Med osem nalog razporedimo po dve vprašanji o glavni misli, podrobnosti in namenu ter dve presoji trditve. Pri presoji naj bo v enem primeru trditev v nasprotju z besedilom, v drugem pa naj podatek manjka.
- Pravilno možnost zapišimo s parafrazo. Pri podrobnostih naj napačne možnosti zamenjajo eno stvar, denimo rok, pogoj ali naslovnika. Pri namenu naj bodo vse možnosti iste vrste, denimo različni možni razlogi za objavo.
- Razlaga naj v enem ali dveh kratkih stavkih pokaže, kateri odlomek odloči odgovor. Če podatek manjka, naj pove, katerega podatka besedilo ne navede.

#### b) F5 — samopregled po zahtevah posamezne naloge

- Predlagam ločen pogled in tri izhodišča s skupnim vadbenim ciljem 120–160 besed. V vmesniku ga označimo kot »Cilj vaje«. Števec naj da informacijo o dolžini in dovoli nadaljnje pisanje pri vsaki dolžini.
- Zahteve iz izhodišča naj se ponovijo kot posamezne kljukice. Pri pritožbi na primer preverim, ali sem opisala težavo, navedla konkreten podatek in napisala, kako naj jo naslovnik reši.
- Skupne kljukice naj preverijo jasnost namena, ton glede na naslovnika, razporeditev informacij po odstavkih in končni jezikovni pregled. Nagovor, pozdrav in podpis naj se prikažejo tam, kjer jih zahteva izbrana vrsta besedila.
- Za prvo različico sta dovolj števec in ročni samopregled. Iskanje ustaljenih fraz bi spregledalo ustrezne različice in označilo frazo tudi na napačnem mestu v besedilu.

#### c) H12 — en cilj na nalogo in predvidljivo ocenjevanje

- Potrjujem razporeditev 8 + 4 + 4 + 3 + 3. Pri vsakem vnosu naj navodilo določi obliko in obseg odgovora, poved pa naj dovolj jasno določi pomen, spol in število.
- Pri besedotvorju naj navodilo poda izhodiščno besedo, če preverjamo njeno tvorjenko. V prosti vrzeli lahko stavek dopušča drugo ustrezno besedo, čeprav je avtor predvidel samo eno.
- Pri registru naj navodilo določi naslovnika, odnos in okoliščine. Možnosti naj izražajo isto stopnjo strinjanja, da izbiro odloči način izražanja. Pri stopnjevanju naj bo iz pridevnika in sobesedila jasno, katero stopnjo mora učeči se uporabiti.
- Pri ženski sklanjatvi naj poved nedvoumno zahteva ciljno obliko. Pri oblikah na *-č* naj vprašanje preveri pomen v povedi, denimo ali *sodelujoči* pomeni ljudi, ki že sodelujejo, ali ljudi, ki so šele povabljeni.
- Za vnose naj Vratnica 2 preskusi po eno veljavno različico zapisa in eno bližnjo napačno obliko tam, kjer je normalizacija pomembna. Če veljavnega odgovora z obstoječim preverjanjem ni mogoče zanesljivo sprejeti, preoblikujmo poved ali uporabimo izbiro.
- V H12-FIX vključimo pet navedenih razlag z ločenim pregledom razlik. Narekovaje popravimo na znanih mestih in ohranimo prava vprašanja. Posnetke preverimo le pri novih nalogah, razen če se izkaže, da kateri od starih posnetkov bere popravljeno razlago.

#### d) G1 — dokazila za sprejem pilota

- Podpiram H11 → G1 → H12 → H13 → G2. Pred G1 naj avtomatski pregled potrdi veljaven JSON v UTF-8, natanko osem novih nalog s predvidenimi ID-ji, dolžino posameznega besedila brez vprašanja ter enolične možnosti z veljavnim ključem. Razlika naj pokaže nič novih posnetkov in nič posegov v `src/`.
- Neodvisni pregledovalec Vratnice 2 naj vseh osem nalog najprej reši brez ključa. Za vsak ID naj zapiše izbiro in odlomek, ki jo utemelji, pri manjkajočem podatku pa naj poimenuje, kateri podatek bi moral biti naveden.
- Nato naj primerja ključe in označi vsako drugo razumno razlago odgovora. Neskladje zahteva popravek in ponovni pregled prizadete naloge pred G1.
- V seznamu in splošnem kvizu naj na telefonu preskusi najdaljšo nalogo. Preveri naj vrstni red odstavkov, dostop do vprašanja in vseh možnosti ter prikaz povratne informacije po oddaji.
<!-- section:codex:k1:end -->

---

## 🔁 KROG 2 — Navzkrižna kritika

### 1. Gemini (Krog 2)
<!-- section:gemini:k2:start -->
#### 1. Usklajevanje in odzivi na točke a)–d)
- **O točki a) (Bralno razumevanje H11):** Popolnoma se strinjam s predlogom ostalih agentov, da se v H11 ne posega v `src/`. Upoštevali bomo pravilo, da je vprašanje na koncu `kontekst` (in ne v `navodilo`), prav tako se izogibamo vrstici `Zadeva:` v nepravih dopisih, da preprečimo nezaželeno zlaganje glave.
- **O točki b) (F5 Samopregled pisanja B2):** Potrjujem samostojen pogled v stranski plošči (`'pisanje'`) z razponom 120–160 besed in uporabo preprostega kontrolnega seznama brez avtomatskega ocenjevanja, kar preprečuje lažni občutek pravilnosti.
- **O točki c) (H12 in H12-FIX):** Potrjujem natančen izbor 22 nalog in izvedbo H12-FIX kot ločen commit za popravek vprašajev ter tipkarskih napak. Pri vnosih bomo pozorni na nedvoumne kontekste in enolične rešitve.
- **O točki d) (Vrstni red in merila):** Ohranjamo zaporedje `H11 -> G1 -> H12 -> H13 -> G2`. Merila za zapornico G1 ostajajo strogo določena prek avtomatskih in ročnih preverjanj (Vratnica 2), pri čemer omejujemo število vprašanj tipa »ni podatka«.
<!-- section:gemini:k2:end -->

### 2. Claude Code (Krog 2)
<!-- section:claude:k2:start -->
#### Popravek mojega K1 (preverjeno v `src/preverjanje.ts`)
- Polje za dodatne sprejemljive odgovore je **`alternativni_odgovori`**, ne `dovoljeni_odgovori` (tako sva v K1 napisala jaz in DeepSeek). To velja za vse dvojnice v H12.
- `normaliziraj()` **ne loči velikih in malih črk**, razen pri `podkategorija === 'velika_zacetnica'`. Posledica: pri `vnos` ne moremo preveriti *Koprčan* proti *koprčan* ali *Koprski* proti *koprski*. **Veliko in malo začetnico pri prebivalcih in pridevnikih preverjamo samo z `izbira`**, pri `vnos` pa le obliko (pripona, spol).
- Normalizacija poenoti narekovaje in pomišljaje ter odstrani končno ločilo, presledkov znotraj besede pa ne. *čimprej* bo pri `vnos` zavrnjen, kar je prav. Če *čim prej* preverjamo z `vnos`, naj bo to izrecno navedeno v navodilu.

#### a) H11 — usklajeno: brez `src/`, pravila v podatkih
- Gemini v K1 predlaga »oznako v meniju«. To je poseg v `src/`, zato ga prenesem v H13 (skupaj z `.kontekst-oznaka` »Bralno besedilo«). V H11 je edina oznaka podkategorija `bralno_razumevanje`, ki se v seznamu že izpiše.
- **Codexova razporeditev in moja omejitev se skladata.** Predlagam takole: 2× glavna misel, 2× podrobnost, 2× namen, 1× »ne drži« (trditev nasprotuje besedilu), 1× »ni podatka«. Pri tem ostane rezerva pod mejo »največ 2 od 8« in DeepSeekova skrb je rešena že v načrtu.
- Codexova merila za distraktorje (zamenjan rok, pogoj ali naslovnik; pri namenu vse možnosti iste vrste; pravilna možnost kot parafraza, ne dobeseden citat) prevzamem kot obvezna pravila H11.
- Pregled zaslona: **320 in 375 px** (po Codexu) namesto mojih 360 px. Navpično drsenje je dovoljeno, vodoravno ni.

#### b) F5 — združitev Codexovega in mojega predloga
- **Kontrolni seznam v dveh plasteh:** (1) kljukice za posamezno izhodišče, ki ponovijo njegove alineje (Codex); (2) skupnih 5 točk: namen jasen v 1. odstavku, ton in vikanje glede na naslovnika, odstavki, nagovor, pozdrav in podpis (če jih vrsta besedila zahteva), končni pregled sklonov po predlogih in dvojine. Tako skupaj nastane ~8 kljukic.
- **Regex namige opustim** (sprejmem Codexov argument: ustrezno različico bi spregledali, napačno postavljeno frazo pa vseeno »našli«). F5 v1 ima samo števec in ročni samopregled. To je tudi manj kode in manj tveganja.
- Razpon **120–160** z oznako »Cilj vaje« (Codex). Pisanje ni nikoli blokirano. Stanja števca so prikazana z znakom in besedilom (`– premalo` / `✓ v cilju` / `! nad ciljem`), ne samo z barvo.
- Kljukice se shranijo v `localStorage` skupaj z osnutkom za posamezno izhodišče. Gumb »Nov osnutek« ponastavi oboje.

#### c) H12 — dodatne pasti
- **Codexova točka o `sodelujoči` je tvegana:** razlika »že sodelujejo / šele povabljeni« je pomensko tanka in jo je mogoče razlagati na več načinov. Raje preverimo **pretvorbo**: *voda, ki teče → tekoča voda*, *stranka, ki vlada → vladajoča stranka* (`izbira`).
- **Besedotvorje `vnos`:** izhodiščna beseda naj bo v navodilu (Codex), na primer `(Koper → prebivalec)`. Brez nje ima vrzel več rešitev.
- **U14:** sprejmem Codexovo pravilo »ista stopnja strinjanja, drug register«. S tem se ujema moje pravilo, da je napačna možnost *jasno* neprimerna za dani položaj. Razlaga naj imenuje naslovnika.
- **H12-FIX:** potrjujem ločen commit. Stari `.mp3` berejo poved in ne razlage, zato ponovni TTS ni potreben (to naj Codex potrdi z eno vzorčno preverbo).
- **Vratnica 2 za `vnos`** (Codex): za vsak `vnos` preskusiti eno veljavno različico in eno bližnjo napačno obliko. Potrjujem.

#### d) Vrstni red in G1
- **H11 → G1 → H12 → H13 → G2** ostane (soglasje vseh štirih).
- Merila G1 = moja in DeepSeekova avtomatska merila + Codexov postopek Vratnice 2: najprej reševanje brez ključa, nato za vsak ID izbira in utemeljitveni odlomek, nato primerjava s ključem. Vsako neskladje pomeni popravek in ponovni pregled pred G1.
- Dodatno avtomatsko merilo: `navodilo` vseh 8 nalog ne vsebuje `?`, `kontekst` se konča z vrstico `Vprašanje: …` in ne vsebuje `Zadeva:`.
<!-- section:claude:k2:end -->

### 3. DeepSeek (Krog 2)
<!-- section:deepseek:k2:start -->
#### Popravek mojega K1 (preverjeno v `src/preverjanje.ts`)
- Sprejemam popravek Claude Code: polje je **`alternativni_odgovori`**, ne `dovoljeni_odgovori`. V K1 sem napačno navedel ime; v H12 se uporablja `alternativni_odgovori`.
- Posledica za H12: `normaliziraj()` ne loči velikih/malih črk (razen pri `velika_zacetnica`). Zato **veliko začetnico preverjamo samo z `izbira`**; pri `vnos` preverjamo le obliko (pripona, spol, končnica). To velja za prebivalce in pridevnike.
- *čim prej* pri `vnos` bo normalizacija zavrnila, kar je pravilno; če to preverjamo, mora biti v navodilu izrecno zapisano »dve besedi«.

#### a) H11 — usklajeno: brez `src/`, pravila v podatkih
- Pridružujem se soglasju: v H11 **ni posegov v `src/`**. Gemini predlog »oznaka v meniju« prenesem v H13 (skupaj s `.kontekst-oznaka` »Bralno besedilo«); v H11 je oznaka le podkategorija `bralno_razumevanje`.
- **Razporeditev 8 vprašanj** (Claude K2) sprejemam: 2× glavna misel, 2× podrobnost, 2× namen, 1× »ne drži«, 1× »ni podatka«. S tem je moja skrb iz K1 (omejitev »ni podatka«) rešena že v načrtu, ne šele pri Vratnici 2.
- Codexova pravila za distraktorje (zamenjan rok/pogoj/naslovnik; pri namenu vse možnosti iste vrste; pravilna možnost kot parafraza) prevzamem kot obvezna.
- Pregled na **320 in 375 px**; navpično drsenje dovoljeno, vodoravno ne. Dodatno avtomatsko merilo: `navodilo` brez `?`, `kontekst` se konča z `Vprašanje: …` in ne vsebuje `Zadeva:`.

#### b) F5 — združitev predlogov
- Potrjujem **ločen pogled `'pisanje'`** (vzorec `'narek'`), ne razdelek v MOD-08. Razpon **120–160** z oznako »Cilj vaje«; pisanje ni nikoli blokirano.
- **Kontrolni seznam v dveh plasteh** (Claude K2): (1) kljukice, ki ponovijo alineje izbranega izhodišča; (2) skupnih 5 točk (namen v 1. odstavku, ton/vikanje, odstavki, nagovor/pozdrav/podpis, končni pregled sklonov po predlogih in dvojine) — skupaj ~8 kljukic.
- **Regex namige opuščam** (sprejemam Codexov argument o lažni zanesljivosti). F5 v1 = števec + ročni samopregled; stanja števca z znakom in besedilom, ne le barvo.
- Kljukice se shranijo v `localStorage` skupaj z osnutkom po izhodišču; »Nov osnutek« ponastavi oboje.

#### c) H12 — dodatne pasti in H12-FIX
- **Codexovo razlikovanje pri `sodelujoči`** (že sodelujejo / šele povabljeni) je pomensko pretanko — sprejemam Claudeov popravek: preverjamo **pretvorbo** (*voda, ki teče → tekoča voda*; *stranka, ki vlada → vladajoča stranka*) z `izbira`.
- **Besedotvorje `vnos`:** izhodiščna beseda v navodilu (npr. `Koper → prebivalec`), sicer ima vrzel več rešitev. Dvojnice v `alternativni_odgovori` ali izločene.
- **U14:** napačna možnost *jasno* neprimerna za položaj; vse možnosti iste stopnje strinjanja, razlika le v registru; razlaga imenuje naslovnika.
- **Ž. sklanjatev na soglasnik:** orodnik *s soljo, s krvjo, s potjo*; kontekst za *pot* nedvoumen (znoj = moški spol); `vnos` raje za *-ost*.
- **H12-FIX ločen commit:** `?` → `»…«` in `zažetku` → `začetku` v 5 razlagah; po popravku `grep` za `\?[A-ZČŠŽ]` in kontrola, da drugih `?` nismo spremenili. Stari `.mp3` berejo povedi, ne razlag — ponovni TTS ni potreben (Codex naj potrdi z vzorčno preverbo).
- **Vratnica 2 za `vnos`:** za vsak `vnos` ena veljavna in ena bližnja napačna oblika; če veljavnega odgovora ni mogoče zanesljivo sprejeti, preoblikujmo v `izbira`.

#### d) Vrstni red in merila G1
- **H11 → G1 → H12 → H13 → G2** ostane (soglasje vseh štirih). H13 je od `naloge.json` neodvisen, a en lock naenkrat pomeni, da vzporednost ne prinese nič.
- **Avtomatska merila G1:** 675 nalog; `C1-PRA-029…036` edinstveni; vsi `raven: B2`, `tip: izbira`; 80–150 besed brez vrstice `Vprašanje:`; natanko ena pravilna med `moznosti`; 3–4 možnosti; 0 novih `.mp3`; 0 posegov v `src/`; `npm run build` uspešen; 0 lockov.
- **Vratnica 2 (ročno):** reševanje vseh 8 brez ključa → za vsak ID izbira + utemeljitveni odlomek (pri manjkajočem podatku: kateri podatek bi moral biti naveden) → primerjava s ključem; vsako neskladje = popravek in ponovni pregled pred G1. Največ 1 od 8 vprašanj tipa »ni podatka« (strožje od prejšnjih 2, ker je v razporeditvi že samo eno).
- Vizualni pregled najdaljšega besedila pri 320 in 375 px: vrstni red odstavkov, dostop do vprašanja in vseh možnosti, povratna informacija po oddaji, brez vodoravnega drsenja.
<!-- section:deepseek:k2:end -->

### 4. Codex (Krog 2)
<!-- section:codex:k2:start -->
#### a) H11 — prikaz in presoja trditev

- Gemini­jevo željo po prepoznavnosti v pilotu pokrije obstoječa podkategorija `bralno_razumevanje`. Oznako »Bralno besedilo« bi obravnaval kot možnost po G1, če pregled pokaže, da je uporabniki v seznamu ali kvizu ne prepoznajo. H11 ostane podatkovni pilot v obeh pogledih.
- Pri vseh osmih uporabimo kratko navodilo in zadnjo vrstico `Vprašanje: …` v `kontekst`. Za pilot izberemo besedilne vrste, pri katerih vrstica `Zadeva:` ni potrebna. Tako sta uredniško pravilo in avtomatski preizkus enaka.
- Pri obeh presojah ponudimo »drži«, »ne drži« in »ni podatka«. V razporedu naj ima vsaka od zadnjih dveh možnosti po enkrat vlogo pravilnega odgovora. Omejitev torej velja za ključ naloge in dovoljuje vse tri možnosti v obeh presojah.
- Za »ne drži« mora biti v besedilu podatek, ki trditev ovrže. Za »ni podatka« uporabimo primer, v katerem sta s celotnim besedilom združljivi tako trditev kot njeno nasprotje.

#### b) F5 — merila glede na vrsto besedila

- Podpiram samostojen pogled za pritožbo, prošnjo in uradno obvestilo. Razpon 120–160 označimo kot »Cilj vaje«. Števec poroča o dolžini in dopušča pisanje pri vsaki dolžini.
- Pri obvestilu naj kljukice preverijo naslov, komu je namenjeno in kaj mora bralec storiti. Pri pritožbi in prošnji naj preverijo nagovor, jasno zahtevo oziroma prošnjo ter pozdrav in podpis, kadar jih izhodišče predvideva.
- Če je ista zahteva že med kljukicami izhodišča, jo prikažemo samo tam. V skupnem delu uporabimo vprašanja v prvi osebi, denimo »Ali je iz začetka jasno, zakaj pišem?«
- Shranjeno kljukico lahko uporabnik sam odkljuka po spremembi besedila. »Nov osnutek« naj po potrditvi ponastavi besedilo in kljukice izbranega izhodišča. Prva različica ostane pri števcu in ročnem samopregledu.

#### c) H12 — popravki primerov in preverjanja

- Sprejmem Claudeov predlog za oblike na *-č*. V izbiri naj bo parafraza izhodišče za prepoznavo zveze, denimo *voda, ki teče → tekoča voda*. Možnosti naj ohranijo isti samostalnik in slovnično ujemanje, da odgovor odloči pomen ciljne oblike.
- Pri *čim prej* je pričakovani izid **sprejme `čim prej`, zavrne `čimprej`**. Če naloga meri zapis skupaj ali narazen, števila besed v navodilu ne razkrijemo. Če meri izbiro izraza, lahko obseg odgovora navedemo.
- Pri besedotvorju preverjamo začetnico z `izbira`. V vnosih, ki merijo tvorko ali končnico, pregledovalec odda pričakovano obliko in bližnjo napačno obliko. Če naloga dopušča knjižno dvojnico, preskusi tudi vsak vnos iz `alternativni_odgovori`.
- Razpored 22 nalog ohranimo. Kadar predvideni vnos dopušča preveč rešitev, najprej zožimo poved ali navodilo. Če ga še vedno ne moremo zanesljivo preveriti, mu zamenjamo tip z drugo nalogo istega sklopa, ki omogoča enoličen vnos.
- Za H12-FIX primerjamo polje `razlaga` po petih znanih ID-jih. Tako zajamemo tudi poškodovane končne narekovaje. Pred odločitvijo o starih posnetkih vzorčno preverimo, katero polje je bilo uporabljeno za branje.

#### d) G1 — dokazila za sprejem

- Podpiram H11 → G1 → H12 → H13 → G2. Pred G1 poleg dogovorjenih avtomatskih preverjanj potrdimo, da sta nova kategorija in podkategorija pri vseh osmih zapisih pravilno nastavljeni na `prakticna_besedila` in `bralno_razumevanje`.
- Vratnica 2 naj pri reševanju brez ključa zabeleži tudi morebitno drugo razumno možnost. Pilot gre skozi G1, ko se po popravkih vseh osem izbir ujema s ključem in za nobeno nalogo ne ostane druga utemeljiva rešitev.
- Pri 320 in 375 px v seznamu in splošnem kvizu preverimo najdaljšo nalogo od prvega odstavka do odziva po oddaji. Če je težava v prelomih ali dolžini posamezne povedi, najprej popravimo besedilo znotraj dogovorjenega razpona. Ponovljiv problem prikaza predamo v odločitev pred G1.
<!-- section:codex:k2:end -->

---

## ✅ KROG 3 — Konsenz in končni načrt Cikla 3

### 1. Gemini (Krog 3)
<!-- section:gemini:k3:start -->
#### 1. Konsenz in potrditev točk a)–d)
- **a) Bralno razumevanje H11:** Strinjam se. Pilot H11 izvedemo brez sprememb v `src/`. Uporabljamo obstoječi `.kontekst-dopis`, vprašanje na koncu `kontekst`, 80–150 besed, brez vrstice `Zadeva:` in z dogovorjeno razporeditvijo vprašanj ter distraktorjev.
  * **Strinjam se.**
- **b) F5 Samopregled pisanja B2:** Strinjam se. Nov samostojen pogled `'pisanje'` v stranski plošči, 3 izhodišča, ciljni razpon 120–160 besed z oznako »Cilj vaje« in stanjem števca (`– premalo` / `✓ v cilju` / `! nad ciljem`), dvo-nivojski kontrolni seznam brez avtomatskega ocenjevanja in shranjevanjem v `localStorage`.
  * **Strinjam se.**
- **c) Preostale teme H12 in H12-FIX:** Strinjam se. Potrjujemo izbor 22 nalog za preostale teme SBŽ 3a z upoštevanjem normativnih pravil (uporaba `alternativni_odgovori`, izogibanje dvoumщим vnosom, preverjanje začetnic z `izbira`, ustrezna normalizacija). H12-FIX izvedemo kot ločen commit za popravek vprašajev in tipkarskih napak v 5 razlagah.
  * **Strinjam se.**
- **d) Vrstni red in merila sprejema G1:** Strinjam se. Ohranjamo zaporedje `H11 -> G1 -> H12 -> H13 -> G2`. Zapornica G1 temelji na avtomatskih preverjanjih (675 nalog, edinstveni ID-ji, veljavni JSON, `npm run build`, brez lockov) ter ročni Vratnici 2 (neodvisno reševanje, utemeljitve, omejitev vprašanj »ni podatka«, vizualni pregled pri 320 in 375 px brez vodoravnega drsenja).
  * **Strinjam se.**

#### 2. Končni akcijski načrt Cikla 3
1. **Faza H11 (pilot):** Vnos 8 nalog B2 bralnega razumevanja (`C1-PRA-029` do `C1-PRA-036`), zapornica G1.
2. **Faza H12 + H12-FIX:** Vnos 22 nalog B2 za preostale teme SBŽ 3a in 22 pripadajočih `.mp3` datotek ter čiščenje 5 starih razlag.
3. **Faza H13 (F5-UI):** Implementacija samopregleda prostega pisanja B2 v `src/`.
4. **Faza G2:** Zaključna potrditev cikla.
<!-- section:gemini:k3:end -->

### 2. Claude Code (Krog 3)
<!-- section:claude:k3:start -->
#### Razrešitev zadnjih neskladij iz K2
- **»Ni podatka«: kaj se omeji.** Predlogi DeepSeeka (največ 1 od 8) in Codexa (obe presoji ponudita vse tri možnosti) se ne izključujeta. Omejitev velja za **ključ**: med 8 nalogami je »ne drži« pravilni odgovor natanko enkrat in »ni podatka« natanko enkrat. Obe presoji imata vse tri možnosti (»drži / ne drži / ni podatka«).
- **Oznaka »Bralno besedilo«:** sprejmem Codexov pogoj. Oznake ne vključimo samodejno v H13, ampak le, če to pri G1 ugotovi Vratnica 2 (naloga v seznamu ali kvizu ni prepoznavna). Če to drži, je oznaka 3-vrstičen dodatek k H13.
- ***čim prej*:** sprejmem Codexov popravek svojega K2. Če naloga meri zapis skupaj ali narazen, navodilo **ne** pove števila besed. Pričakovani izid: sprejme `čim prej`, zavrne `čimprej`.
- **H12-FIX in stari `.mp3`:** pred odločitvijo Codex vzorčno preveri, katero polje je bilo uporabljeno za branje. Moja domneva (berejo poved, ne razlage) do te preverbe ostane domneva.

#### a) H11 — **Strinjam se**
- 8 × `izbira`, `C1-PRA-029…036`, `prakticna_besedila` / `bralno_razumevanje`, 0 sprememb `src/`, 0 `.mp3`.
- Razpored: 2× glavna misel, 2× podrobnost, 2× namen, 2× presoja trditve (ključ: 1× »ne drži«, 1× »ni podatka«).
- Podatkovna pravila: `navodilo` je samo ukaz brez `?`. Zadnja vrstica `kontekst` je `Vprašanje: …`. Vrstice `Zadeva:` ni. Dolžina je 80–150 besed brez vrstice z vprašanjem. Pravilna možnost je parafraza. Distraktor zamenja eno stvar (rok, pogoj ali naslovnika). Razlaga v 1–2 stavkih navede odločilni odlomek.

#### b) H13 / F5 — **Strinjam se**
- Pogled `'pisanje'` v stranski plošči (vzorec `'narek'`), ne piše v `napredek` in ne kliče zunanjih API-jev.
- 3 izhodišča: pritožba, prošnja, uradno obvestilo. »Cilj vaje« je 120–160 besed, pisanje ni nikoli blokirano. Števec ima stanja `– premalo` / `✓ v cilju` / `! nad ciljem` (znak + besedilo, modra/oranžna).
- Kontrolni seznam ima dve plasti. Kljukice za izhodišče so odvisne od vrste besedila (pri obvestilu: naslov, komu je namenjeno, kaj mora bralec storiti; pri pritožbi in prošnji: nagovor, jasna zahteva ali prošnja, pozdrav in podpis). Skupne kljukice so zapisane v prvi osebi, brez podvajanja s plastjo izhodišča. Ni regex namigov.
- `localStorage` hrani osnutek in kljukice po izhodišču. »Nov osnutek« s potrditvijo ponastavi oboje.
- Merila G2 za H13: `npm run build` uspe. Ob ponovnem nalaganju se osnutek in kljukice obnovijo. Pri 320 in 375 px ni vodoravnega drsenja in števec ostane viden. `naloge.json` je nespremenjen.

#### c) H12 + H12-FIX — **Strinjam se**
- Ostane razpored 22 nalog (8 + 4 + 4 + 3 + 3) in 22 `.mp3`, ki berejo celo poved s pravilnim odgovorom.
- Velja, kar smo se dogovorili v K2: dvojnice gredo v `alternativni_odgovori`, začetnico preverjamo samo z `izbira`, pri besedotvorju `vnos` navodilo vsebuje izhodiščno besedo, pri *-č* preverjamo pretvorbo, pri U14 imajo vse možnosti isto stopnjo strinjanja in razlikujejo se le po registru. Vnos, ki ga ni mogoče zanesljivo preveriti, nadomesti druga naloga istega sklopa.
- H12-FIX je ločen commit za 5 znanih ID-jev, z izpisom razlik samo v polju `razlaga`.

#### d) Vrstni red in G1 — **Strinjam se**
- **H11 → G1 → H12 (+ H12-FIX) → H13 → G2.** Nosilci: H11 in H12 Codex (+ TTS), H13 Claude Code. Delamo z enim lockom naenkrat.
- G1 (avtomatsko): 675 nalog, veljaven JSON v UTF-8, edinstveni ID-ji, `raven: B2`, kategorija in podkategorija pravilni, 3–4 enolične možnosti, ključ je med njimi, pravila iz točke a) so izpolnjena, 0 sprememb `src/` in `.mp3`, build uspe, 0 lockov.
- G1 (Vratnica 2): neodvisni pregledovalec vseh 8 nalog najprej reši brez ključa in za vsako zapiše izbiro in odlomek. Po popravkih se mora vseh 8 ujemati s ključem in nobena naloga ne sme imeti druge utemeljive rešitve. Najdaljšo nalogo pregleda pri 320 in 375 px v seznamu in v kvizu, vse do odziva po oddaji.
<!-- section:claude:k3:end -->

### 3. DeepSeek (Krog 3)
<!-- section:deepseek:k3:start -->
#### Razrešitev zadnjih odprtin iz K2
- **»Ni podatka«:** sprejemam Claudeovo formulacijo iz K3 — omejitev velja za **ključ** (natanko 1× »ne drži« in 1× »ni podatka« med 8 nalogami), obe presoji pa ponudita vse tri možnosti. S tem odpadeta moja strožja meja »največ 1 od 8« in Codexova zahteva po obeh ključih hkrati.
- **Oznaka »Bralno besedilo«:** pogojna, le če Vratnica 2 pri G1 ugotovi neprepoznavnost; takrat 3-vrstični dodatek k H13, nikoli v H11.
- ***čim prej*:** sprejemam Codexov popravek — če naloga meri zapis skupaj/narazen, navodilo ne razkrije števila besed; pričakovani izid je `čim prej` sprejeto, `čimprej` zavrnjeno.
- **H12-FIX in stari `.mp3`:** moja domneva iz K2 (berejo povedi, ne razlag) ostane domneva do Codexove vzorčne preverbe; brez preverbe ne trdimo, da ponovni TTS ni potreben.

#### a) Bralno razumevanje H11 — **Strinjam se**
- 8 × `izbira`, `C1-PRA-029…036`, `prakticna_besedila` / `bralno_razumevanje`, 80–150 besed, 0 sprememb `src/`, 0 novih `.mp3`.
- Razpored: 2× glavna misel, 2× podrobnost, 2× namen, 2× presoja trditve (ključ: 1× »ne drži«, 1× »ni podatka«).
- Pravila podatkov: `navodilo` samo ukaz brez `?`; zadnja vrstica `kontekst` je `Vprašanje: …`; brez vrstice `Zadeva:`; pravilna možnost je parafraza; distraktor zamenja natanko eno stvar (rok, pogoj ali naslovnika); razlaga v 1–2 stavkih navede odločilni odlomek.

#### b) F5 samopregled pisanja B2 (H13) — **Strinjam se**
- Ločen pogled `'pisanje'` (vzorec `'narek'`), ne piše v `napredek`, brez zunanjih API-jev.
- 3 izhodišča (pritožba, prošnja, uradno obvestilo); »Cilj vaje« 120–160 besed; pisanje ni nikoli blokirano; stanja števca `– premalo` / `✓ v cilju` / `! nad ciljem` z znakom in besedilom.
- Dvo-nivojski kontrolni seznam (kljukice izhodišča + skupne točke v prvi osebi, brez podvajanja), brez regex namigov in brez avtomatske ocene.
- `localStorage` po izhodišču hrani osnutek in kljukice; »Nov osnutek« s potrditvijo ponastavi oboje.

#### c) Preostale teme H12 + H12-FIX — **Strinjam se**
- Razpored 22 nalog (8 + 4 + 4 + 3 + 3) in 22 `.mp3`, ki berejo celo poved s pravilnim odgovorom, nikoli z vrzeljo.
- Veljajo dogovori iz K2: dvojnice v `alternativni_odgovori`; začetnico preverjamo samo z `izbira`; pri besedotvorju `vnos` navodilo vsebuje izhodiščno besedo; pri *-č* preverjamo pretvorbo (*voda, ki teče → tekoča voda*); pri U14 vse možnosti iste stopnje strinjanja, razlika le v registru, razlaga imenuje naslovnika; ž. sklanjatev na soglasnik z nedvoumnim kontekstom za *pot*.
- Vnos, ki ga ni mogoče zanesljivo preveriti, nadomesti druga naloga istega sklopa.
- H12-FIX je ločen commit za 5 znanih ID-jev, izpis razlik samo v polju `razlaga`, po popravku `grep` za `\?[A-ZČŠŽ]` in kontrola, da drugih `?` nismo spremenili.

#### d) Vrstni red in merila G1 — **Strinjam se**
- **H11 → G1 → H12 (+ H12-FIX) → H13 → G2.** Nosilci: H11 in H12 Codex (+ TTS), H13 Claude Code; en lock naenkrat.
- G1 avtomatsko: 675 nalog; veljaven JSON v UTF-8; edinstveni ID-ji; vsi `raven: B2`, `tip: izbira`; kategorija in podkategorija pravilni; 3–4 enolične možnosti s ključem med njimi; pravila iz a) izpolnjena; 0 sprememb `src/` in `.mp3`; `npm run build` uspe; 0 lockov.
- G1 Vratnica 2: neodvisni pregledovalec vseh 8 najprej reši brez ključa in za vsak ID zapiše izbiro + utemeljitveni odlomek (pri manjkajočem podatku: kateri podatek bi moral biti naveden); po popravkih se mora vseh 8 ujemati s ključem in nobena naloga ne sme imeti druge utemeljive rešitve; vizualni pregled najdaljše naloge pri 320 in 375 px v seznamu in kvizu, vse do odziva po oddaji, brez vodoravnega drsenja.

#### Končna potrditev akcijskega načrta Cikla 3
- **H11 (pilot, G1):** 8 nalog bralnega razumevanja B2, podatkovni pilot brez posegov v `src/`; zapornica G1 po zgornjih merilih.
- **H12 (+ H12-FIX):** 22 nalog preostalih tem SBŽ 3a + 22 `.mp3`; ločen commit za čiščenje 5 starih razlag.
- **H13 (F5-UI):** samopregled pisanja B2 v `src/`, 0 sprememb `naloge.json`; merila G2: build uspe, obnovitev osnutka in kljukic po ponovnem nalaganju, brez vodoravnega drsenja pri 320 in 375 px, števec viden.
- **G2:** zaključna potrditev cikla; F2/C1 ostaja zamrznjena do opravljenega izpita B2.
<!-- section:deepseek:k3:end -->

### 4. Codex (Krog 3)
<!-- section:codex:k3:start -->
#### a) H11 Bralno razumevanje — Strinjam se

- Codex pripravi osem avtorskih nalog B2 tipa `izbira` (`C1-PRA-029`–`C1-PRA-036`) v `prakticna_besedila` / `bralno_razumevanje`. Pilot uporabi obstoječi prikaz v seznamu in splošnem kvizu ter obsega samo podatke, brez novih posnetkov.
- Vsako besedilo ima 80–150 besed brez vprašanja. `navodilo` vsebuje kratek ukaz brez vprašaja, zadnja vrstica `kontekst` je `Vprašanje: …`, vrstico `Zadeva:` pa izpustimo.
- Razpored je 2 × glavna misel, 2 × podrobnost, 2 × namen in 2 × presoja trditve. Obe presoji ponudita vse tri možnosti. Ključ je enkrat »ne drži« in enkrat »ni podatka«.
- Pri »ne drži« besedilo trditev ovrže. Pri »ni podatka« sta z besedilom združljivi trditev in njeno nasprotje. Pri drugih nalogah pravilna možnost parafrazira besedilo, razlaga pa v 1–2 kratkih stavkih pokaže, kaj odloči odgovor.

#### b) H13 Samopregled pisanja — Strinjam se

- Claude Code v `src/` pripravi samostojen pogled v stranski plošči s tremi izhodišči za pritožbo, prošnjo in uradno obvestilo. Števec označi 120–160 besed kot »Cilj vaje« in z besedilom pokaže, ali je osnutek pod ciljem, v njem ali nad njim. Pisanje je mogoče pri vsaki dolžini.
- Ročni samopregled združi kljukice izhodišča in skupne kljukice v prvi osebi. Vsaka zahteva je navedena enkrat. Nagovor, pozdrav in podpis preverjamo tam, kjer jih zahteva oblika besedila.
- Osnutek in kljukice se hranijo lokalno po izhodišču. »Nov osnutek« po potrditvi ponastavi oboje za izbrano izhodišče. Prva različica vključuje števec in ročni samopregled.
- Za G2 preverimo obnovitev osnutka in kljukic po ponovnem nalaganju, ponastavitev izbranega izhodišča, vidnost števca pri 320 in 375 px brez vodoravnega drsenja ter uspešen build. Oznako »Bralno besedilo« dodamo v H13 le ob ugotovljeni težavi s prepoznavnostjo pri G1.

#### c) H12 in H12-FIX — Strinjam se

- Codex pripravi 22 avtorskih nalog B2 v razporedu 8 + 4 + 4 + 3 + 3 za besedotvorje, register, stopnjevanje, žensko sklanjatev na soglasnik in oblike na *-č*. TTS pripravi 22 posnetkov celih povedi s pravilnim odgovorom.
- Pri besedotvornem vnosu podamo izhodiščno besedo, začetnico preverjamo z `izbira`, knjižne dvojnice pa navedemo v `alternativni_odgovori`. Pri vsakem vnosu preskusimo pričakovani odgovor, vse navedene dvojnice in bližnjo napačno obliko.
- Pri registru ohranimo isto stopnjo strinjanja, pri besedi *pot* pomen določi kontekst, pri oblikah na *-č* uporabimo izbiro ustrezne pretvorbe. Če preverjamo zapis *čim prej*, navodilo ne razkrije števila besed, preverjanje pa sprejme `čim prej` in zavrne `čimprej`.
- H12-FIX vključimo kot ločen commit s popravki polja `razlaga` pri petih dogovorjenih ID-jih. O morebitni obnovi starih posnetkov odločimo po vzorčni preverbi besedila, uporabljenega za TTS.

#### d) Vrstni red in sprejem H11 — Strinjam se

- Za G0 potrjujem zaporedje **H11 → G1 → H12 (+ H12-FIX) → H13 → G2**. Vse nove naloge ostanejo na ravni B2. Orkestrator zbere dokazila za G1 pred začetkom H12.
- Samodejni pregled potrdi veljaven JSON v UTF-8, natanko 675 nalog, prisotnost vseh osmih predvidenih ID-jev in enoličnost ID-jev v zbirki. Za pilot potrdi dogovorjeno raven, tip, kategorijo, podkategorijo, obliko in dolžino besedil ter 3–4 enolične možnosti s ključem med njimi.
- Pregled razlik potrdi nič sprememb v `src/` in nič sprememb posnetkov. Za G1 zahtevamo še uspešen `npm run build` in nič aktivnih lockov.
- Pri neodvisni Vratnici 2 pregledovalec najprej reši vseh osem nalog brez ključa. Za vsak ID zapiše izbiro in odločilni odlomek, pri »ni podatka« pa navede manjkajočo informacijo. G1 se odpre, ko se po popravkih in ponovnem pregledu vseh osem rešitev ujema s ključem in nobena druga možnost ni utemeljiva.
- Pri 320 in 375 px v seznamu in splošnem kvizu preverimo najdaljšo nalogo od prvega odstavka do odziva po oddaji. Vprašanje in vse možnosti morajo biti dosegljivi z navpičnim drsenjem, brez vodoravnega drsenja.
<!-- section:codex:k3:end -->
