# 🧩 Posvet: Sestavljanka (`stavcni_puzzle`) kot globalni tip s podtipi in izbirnim kvizom

**Vprašanje uporabnika:**
> »Misliš, da bi lahko sestavljanka bila poseben tip — tak globalen tip naloge — in ko bi jo izbral, bi ti prikazalo različne podtipe te naloge, ki se navezujejo na različne vrste nalog v slovnici? Ker pomoje niso vse sestavljanke kar enak tip? Mogoče bi potem imeli možnost, da bi pri generiranju kviza izbral ali vse ali pa samo izbrane vrste teh nalog?«

---

## 1. Dejansko stanje naših 340 sestavljank v `naloge.json` (743 nalog skupaj)
* **Skupaj `stavcni_puzzle`:** **340 nalog** (vse raven **B2**, vse imajo TTS `.mp3`, brez novih sprememb sheme).
* **Porazdelitev po obstoječih 7 slovničnih kategorijah (`kategorija`):**
  - `skladnja_in_slog`: **51**
  - `dvojina`: **49**
  - `glagolski_vid`: **49**
  - `frazeologija_in_pregovori`: **49**
  - `slog_in_sopomenke`: **49**
  - `rodilnik_zanikanja`: **47**
  - `vezljivost_in_predlogi`: **46**
  *(V `prakticna_besedila` in `pravopis` sestavljank ni.)*
* **Porazdelitev po obstoječem polju `podkategorija` (30 različnih vrednosti):**
  - Največje: `frazem_v_povedi` (48), `vezljivost_glagolov` (27), `vid_v_kontekstu` (25), `ujemanje_v_dvojini` (22), `zanikanje_glavnega_stavka` (21), `slogovni_register` (20), `naslonski_niz` (17), `vljudna_prosnja` (16), `predlozno_dopolnilo` (13), `oba_in_obe` (13), `sprotnost_ob_prislovih` (12), `delni_rodilnik_in_rodilnik_zanikanja` (7), `predlog_brez` (7), `dajalnik_dveh_oseb` (7), `vejica_pred_ker` (7) …
* **Porazdelitev po vrsti povedi (končno ločilo):**
  - Trdilne / velelniške (`.`): **269**
  - Vprašalne (`?`): **71**
* **Trenutno obnašanje UI (`src/main.ts`):**
  - V pogledu **Seznam** lahko učenka sicer kombinira filter `Kategorija` + `Tip: Sestavi poved`.
  - V stranski plošči gumb **»🧩 Sestavi poved (340)«** pa takoj zažene kviz 10 naključnih nerešenih sestavljank iz **vseh 340 skupaj** — brez izbire slovničnih podtipov/kategorij.
  - Enako **»🎯 Splošni kviz (10 nalog)«** nima izbire podtipov sestavljank ali večizbirnega filtra slovničnih področij pred zagonom kviza.

---

## 2. Odprta vprašanja za slepi Krog 1 (vsi 4 agenti)
Vsak agent naj **neodvisno** odgovori po obvezni strukturi (*Predlog*, *Največje tveganje / slepa pega*, *Česa NE bi delali*):
1. **Didaktična in podatkovna zasnova podtipov sestavljank:**
   - Ali naj podtipi sestavljank temeljijo na **obstoječih 7 slovničnih kategorijah** (brez spreminjanja `naloge.json` — takoj deluje na vseh 340 nalogah!), na **5–6 didaktičnih skupinah** (npr. *besedni red in naslonke*, *skloni in predlogi*, *dvojina in ujemanje*, *glagolski vid*, *frazemi in slog*, *vprašalne povedi*), ali na novem polju v `naloge.json`?
   - Ali obstajajo celo **mehansko različni podtipi sestavljank** (npr. *sestavi celo poved* vs. *uredi vrstni red naslonk* vs. *sestavi vprašanje* vs. *uredi dopis `razvrsti_dele`*), ali naj ostane enotna mehanika sestavljanja z jasnimi slovničnimi podtipi?
2. **UI/UX za izbiro pri kvizu (namizje + telefon 320–375 px):**
   - Ko učenka izbere **»🧩 Sestavi poved«**, naj se najprej odpre pregleden **izbirnik (čipi / kljukice)** z možnostjo **»Vse sestavljanke (N)«** ali **večizbirnim izborom podtipov** + gumb »Začni kviz (10)«, pri čemer števec nerešenih prikazuje stanje za vsak podtip?
   - Ali naj podoben izbirnik velja samo za sestavljanke ali tudi za Splošni kviz?
3. **Vrednost glede na trud in zaporedje (Cikel 4 — Bralni članki B2):**
   - Kako majhen in čist je ta poseg v `src/` (brez tveganja za obstoječi napredek v `localStorage`) in ali ga je smiselno izvesti kot **majhen samostojen UX korak** (pred Ciklom 4 ali skupaj z UI fazo Cikla 4)?

### Gemini — krog 1 (slepi)
<!-- section:gemini:k1:start -->
#### Predlog
- **Podatkovna zasnova (0 sprememb v `naloge.json`):** Podtipi sestavljank naj se dinamično izpeljejo iz obstoječih **7 slovničnih kategorij (`kategorija`)**, ki imajo ≥1 `stavcni_puzzle` (46–51 nalog na kategorijo — uravnoteženo, 100 % skladno s Seznamom in brez tveganja za `localStorage`). Mehanika ostane enotna (`stavcni_puzzle`).
- **Mobilni in namizni UX (320–375 px):** Klik na »🧩 Sestavi poved« odpre kompakten inline izbirnik (ne modal) s privzeto možnostjo **»Vse sestavljanke«**, večizbirnimi čipi (`min-height: 44px`, `flex-wrap`) za 7 kategorij s števcem nerešenih/vseh (npr. `Dvojina · 14/49`) in bližnjico »Vse / Počisti«.
- **Jasna logika zagona:** Gumb **»Začni kviz (N)«** naj bo na 320–375 px viden brez drsenja (zgoraj ali lepljivo dno) in sproti prilagaja `N = min(10, nerešene_v_izboru)`; pri `N = 0` naj ponudi zagon ponavljanja že rešenih izbranih podtipov.
- **Splošni kviz:** Ostane enoklikovni zagon brez vmesnega izbirnika, da vsakodnevna vadba nima dodatnega trenja.
- **Zaporedje glede na Cikel 4:** Izvedimo kot **majhen samostojen UX korak pred Ciklom 4** (le `src/` + Playwright E2E namizje/375 px) — takojšnja vrednost na 340 nalogah brez mešanja z novo shemo bralnih člankov.

#### Največje tveganje / slepa pega
- **Robni primer `<10` ali `0` nerešenih nalog:** Pri ozki izbiri (1–2 podtipa) lahko zmanjka nerešenih nalog; brez jasnega prikaza dejanskega `N` in preklopa na ponavljanje deluje kviz pokvarjeno ali nepričakovano vključi neizbrane kategorije.
- **Mešanje ortogonalnih dimenzij:** Če v isti seznam čipov damo 7 kategorij in še »Vprašalne povedi (71)«, se števci ne seštejejo v 340, logika (IN vs. ALI) pa postane nejasna za učenko.
- **Prevelika višina na 320–375 px:** Seznam 7+ čipov z daljšimi opisi hitro potisne CTA »Začni kviz« pod prepogib; kratke oznake in viden zgornji/lepljiv CTA so nujni.

#### Česa NE bi delali
- **Ne spreminjajmo `naloge.json` in ne prikazujmo 30 `podkategorija` čipov:** Prinaša ročno vzdrževanje in nepregleden zaslon na telefonu, ko že imamo 7 čistih, enako velikih kategorij.
- **Ne vključujmo `razvrsti_dele` ali novih mehanik (npr. ločene naslonske sestavljanke) v ta poseg:** To so drugačni tipi nalog z lastno shemo in UI, ki sodijo v ločen razvojni cikel.
- **Ne dodajajmo obveznega izbirnika pred »Splošni kviz«:** Dnevni hitri zagon mora ostati na en klik.
<!-- section:gemini:k1:end -->

### Claude Code — krog 1 (slepi)
<!-- section:claude:k1:start -->
#### Predlog
- **Podtipi = obstoječih 7 `kategorija`**, brez sprememb `naloge.json`. Glede na zdajšnjo kodo je to najmanjši poseg: `nereseneSestavljanke()` (`src/main.ts:115`) dobi parameter `izbrane: Set<Kategorija>`, `zacniKvizSestavljanke()` pa ga posreduje naprej. Napredek je shranjen po `id`, zato filter `localStorage` sploh ne spreminja. Po želji v `src/` dodamo še čip **»Vprašanja (71)«** kot dodatni filter (končni `?`), ne kot osmo kategorijo.
- **Mehanika ostane ena.** Sestavljanje celih povedi pokriva vseh 340 nalog. »Uredi dopis« (`razvrsti_dele`) je že ločen tip in naj ostane ločen gumb. Podtipi so samo slovnični, ne mehanski.
- **Izbirnik (desktop + 320–375 px):** po kliku »🧩 Sestavi poved« se odpre plošča s čipi v eni stolpčni mreži (na ≥600 px v dveh stolpcih). Na vrhu je čip »Vse (N nerešenih)«, pod njim po en čip za vsako kategorijo s kratko oznako in števcem, npr. `Dvojina · 12/49`. Izbran čip ima **✓ in polno obrobo, ne samo barve**, ter `aria-pressed`. Spodaj je lepljiv gumb »Začni (do 10)«, ki je onemogočen, kadar je bazen prazen. Zadnji izbor shranimo pod **nov, ločen ključ** (npr. `sestavljanke-izbor`), ne v napredek.
- **Zaporedje:** to naj bo **majhen samostojen korak pred Ciklom 4** (ocena: ~1 komponenta, 1 funkcija in 2–3 E2E scenariji, vključno z viewportom 320 px). Splošni kviz naj večizbirni filter dobi šele v ločenem koraku, če se izbirnik obnese.

#### Največje tveganje / slepa pega
- **Prekrivajoči se filtri:** če je čip »Vprašanja« navaden enakovreden čip, se števci ne seštejejo v »Vse«, kar zmede. Zato naj bo ločeno stikalo (AND), ne osmi čip.
- **Izčrpan podbazen:** besedilo `KONEC_SESTAVLJANK` (»naredila si vse«) bo zavajajoče, ko bodo rešene le izbrane kategorije. Potrebujemo sporočilo »V izbranih skupinah si rešila vse — dodaj skupino ali izberi Vse«.
- Didaktične skupine iz 30 `podkategorija` so mamljive, a zahtevajo ročno preslikavo v kodi, ki se pri vsakem novem paketu (npr. H14) tiho pokvari. Nova podkategorija se v tem primeru ne pojavi nikjer.

#### Česa NE bi delali
- **Ne bi dodajali novega polja v `naloge.json`** zgolj zaradi UI-ja. To je vsebinski poseg čez 340 nalog in povzroči usklajevanje med agenti. Kategorije že zdaj zadoščajo.
- **Ne bi uvajali mehansko novih podtipov** (npr. »samo naslonke«, »sestavi vprašanje« z drugačnim UI-jem) v istem koraku. To je nov tip naloge z novo vsebino in testi, ne filter.
- **Ne bi združevali s Ciklom 4:** bralni članki prinašajo nov pogled in vsebino. Mešanje obeh bi otežilo pregled in morebitno vrnitev sprememb.
<!-- section:claude:k1:end -->

### DeepSeek — krog 1 (slepi)
<!-- section:deepseek:k1:start -->
#### Predlog
- **Podtipi = obstoječih 7 `kategorija`**, brez pisanja v `naloge.json`. V kodi le lookup tabela `id → naslov` (npr. `skladnja_in_slog` → »Besedni red in slog«). Takoj deluje na vseh 340 nalogah, ni migracije, ni novega polja.
- **Mehanika ostane ena** (`stavcni_puzzle` = sestavi poved); podtipi so vsebinski, ne mehanski. `razvrsti_dele` naj ostane ločen tip naloge, ne podtip sestavljanke.
- **Izbirnik**: modal/bottom-sheet z vertikalnim seznamom kljukic (ne čipi — pri 320 px se lomijo), vsaka vrstica »naslov + (n nerešenih)«; prva vrstica »Vse sestavljanke (340)« kot toggle-all; sticky footer z gumbom »Začni kviz (10)« čez celo širino, tap target ≥ 44 px.
- **Izbira se shrani** v `localStorage` pod novo ključico (`puzzleFilter.v1`), branje z `try/catch` in fallback na »vse«. Obstoječih ključev napredka se ne dotaknemo.
- **Zaporedje**: samostojen UX korak *pred* Ciklom 4 (en commit, ~120–180 vrstic v eni datoteki + test), da je regresijo mogoče bisektirati ločeno od Bralnih člankov B2.

#### Največje tveganje / slepa pega
- **Majhne skupine (46–51 nalog)** se pri kvizu po 10 hitro izpraznejo; brez eksplicitnega pravila »kaj, ko zmanjka nerešenih« bo uporabnica to doživela kot napako, ne kot lastnost.
- `kategorija` je **pedagoška, ne mehanska taksonomija** — uporabnica ne loči `slog_in_sopomenke` od `frazeologija_in_pregovori`; brez kratkih opisov v izbirniku bo izbirala naključno.
- **Dva vira resnice**: filter v pogledu Seznam in izbira v kvizu se lahko razhajata; potrebno je pravilo, kateri zmaga (predlagam: izbirnik kviza je avtoritativen, seznamski filter je le pogled).

#### Česa NE bi delali
- **Ne dodajajmo novega polja `podtip`** v `naloge.json` in ne migrirajmo 340 zapisov v tem koraku — dodana vrednost je nič, tveganje pa realno.
- **Ne delajmo večdimenzionalnega izbirnika** (kategorija × podkategorija × vrsta povedi) v v1 — kombinatorika, neobvladljiva na 320–375 px in netestljiva.
- **Ne posegajmo v Splošni kviz** v tem koraku; izbirnik najprej dokažimo na sestavljanki, šele nato ga razširimo.
<!-- section:deepseek:k1:end -->

### Codex — krog 1 (slepi)
<!-- section:codex:k1:start -->
#### Predlog
- Ohranimo globalni tip `stavcni_puzzle`; prvi izbirnik naj uporablja obstoječih 7 vrednosti `kategorija`, prikazanih kot »Slovnična področja«. `podkategorija` ostane podrobnejša oznaka; novega polja v `naloge.json` ne potrebujemo.
- Ohranimo enotno mehaniko sestavljanja povedi. Naslonke in vprašanja so učni poudarki, ne samodejno nove mehanike; `razvrsti_dele` naj ostane ločen tip zaradi urejanja večjih besedilnih enot.
- Gumb »Sestavi poved« odpre izbirnik: na telefonu 320–375 px en stolpec kljukic s celotno klikljivo vrstico, prelomom dolgih imen in številom nerešenih. »Vsa področja« označi vseh sedem; delni izbor ima jasno vmesno stanje. Brez vodoravnega drsenja.
- Izbor področij pomeni unijo; nato filtriramo nerešene po obstoječem pravilu napredka in izberemo največ 10 različnih nalog. Gumb kaže dejansko število; pri nič je onemogočen. Že rešene ponudimo le z izrecno možnostjo »Vključi že rešene«. Splošni kviz dobi podoben izbirnik pozneje, z ločenima filtroma področja in tipa.
- Pred Ciklom 4 izvedimo omejen UX korak samo za sestavljanke, če ne zahteva prenove kviza; sicer ga vključimo v UI fazo Cikla 4. Ohranimo ID-je nalog in zapis napredka; izbor naj bo sprva le stanje v pomnilniku. Claude preveri ohranitev napredka, prazne/majhne izbore in prikaz pri 320 ter 375 px. Obsega posega brez pregleda kode ni mogoče zanesljivo oceniti.

#### Največje tveganje / slepa pega
- Slovnično področje ni isto kot preverjana spretnost: sestavljanje že pregibanih besed pogosto preverja predvsem besedni red, ne samostojne tvorbe dvojine ali izbire sklona. Poimenovanja naj ne obljubljajo več, kot naloga preverja.
- Slovenščina dopušča več ustreznih besednih redov. Pred širjenjem preverimo sprejemanje veljavnih rešitev; končni vprašaj sam ne določa didaktičnega podtipa.
- Pri več področjih lahko naključni izbor iz skupnega nabora izpusti posamezno izbrano področje. Če želimo zagotovljeno zastopanost, mora biti uravnoteženo vzorčenje izrecno pravilo, ne skrita predpostavka.

#### Česa NE bi delali
- Ne bi takoj uvajali 5–6 prekrivajočih se skupin ali novega polja: »vprašalne povedi« prečijo slovnična področja, zato bi takšna delitev zahtevala dodatno označevanje in jasna pravila prekrivanja.
- Ne bi hkrati prenavljali Splošnega kviza, migrirali napredka ali razglasili novih mehanskih podtipov. Če jih pozneje potrebujemo, Codex najprej pripravi 2–3 vzorce; šele nato sledi UI.
<!-- section:codex:k1:end -->

### Gemini — krog 2 (sinteza Vodje)
<!-- section:gemini:k2:start -->
#### Soglasne točke
- **Podatkovna zasnova (0 sprememb v `naloge.json`):** Vsi štirje agenti (Gemini, Claude Code, DeepSeek, Codex) podpirajo izpeljavo podtipov iz obstoječih **7 vrednosti `kategorija`** (46–51 nalog na področje), brez novega polja v `naloge.json`, brez migracije in brez prikazovanja 30 `podkategorija` ali ročno vzdrževanih prekrivajočih se skupin.
- **Enotna mehanika (`stavcni_puzzle`):** Podtipi so vsebinski (slovnična področja), ne mehanski. `razvrsti_dele` ostane ločen tip; mehansko novih podtipov v tem koraku ne uvajamo (če jih kdaj potrebujemo, najprej 2–3 vzorci Codexa).
- **Vmesni izbirnik samo za sestavljanke:** Klik na »🧩 Sestavi poved« odpre izbirnik z možnostjo **»Vsa področja«** (toggle-all), večizbirnim izborom področij (unija) in števcem nerešenih pri vsakem področju. **»Splošni kviz«** v v1 ostane enoklikoven brez izbirnika.
- **Mobilna uporabnost (320–375 px) in varnost napredka:** Brez vodoravnega drsenja, klikljive vrstice višine ≥ 44 px, viden/lepljiv gumb »Začni kviz (N)« z dejanskim `N = min(10, razpoložljive)`, obstoječi napredek v `localStorage` ostane nedotaknjen.
- **Zaporedje glede na Cikel 4:** Vsi podpirajo **majhen samostojen UX korak pred Ciklom 4** (Claude Code je potrdil minimalen poseg v `src/main.ts` brez prenove kviza, kar izpolnjuje tudi Codexov pogoj).

#### Ključna tveganja
- **Izčrpan podbazen (`< 10` ali `0` nerešenih):** Ob izbiri 1–2 področij zmanjka nerešenih nalog; globalno sporočilo `KONEC_SESTAVLJANK` bi bilo zavajajoče (Gemini, Claude Code, DeepSeek).
- **Jasnost poimenovanj vs. preverjana spretnost:** Učenka morda ne loči `slog_in_sopomenke` od `frazeologija_in_pregovori` brez kratkega podnaslova (DeepSeek); hkrati sestavljanka preverja predvsem besedni red, ne tvorbe oblik, zato oznake ne smejo obljubljati preveč (Codex).
- **Prekrivanje dimenzij in dva vira resnice:** Dodajanje ortogonalnih filtrov (npr. »Vprašanja«) lomi seštevek števcev in zapleta UI na 320 px (Gemini, DeepSeek, Codex); prav tako mora biti jasno razmerje med filtrom v pogledu Seznam in izbirnikom kviza (DeepSeek).
- **Zastopanost pri več izbranih področjih in besedni red:** Čisto naključno vzorčenje iz unije lahko izpusti posamezno izbrano področje (Codex); pri širjenju vsebine ostaja znano tveganje več veljavnih slovenskih besednih redov (Codex).

#### Sklep
Poseg izvedemo kot **samostojen, omejen UX korak pred Ciklom 4** (le `src/` + unit in Playwright E2E testi za namizje, 375 px in 320 px; brez sprememb `naloge.json` in brez posega v »Splošni kviz«):

1. **Podatki in vzorčenje:** Dinamično prikažemo 7 obstoječih `kategorija` pod naslovom *»Slovnična področja«* s kratkimi, jasnimi oznakami (in kratkim podnaslovom/primerom, kjer se področji navidezno stikata). V v1 **ne** dodajamo filtra »Vprašanja« (ostanemo 1-dimenzionalni). Pri izbiri več področij uporabimo **uravnoteženo (krožno) vzorčenje**, da je v kvizu do 10 nalog zastopano vsako izbrano področje, ki ima naloge na voljo.
2. **UI izbirnika (320–375 px in namizje):** Inline izbirnik v delovnem prostoru kot **enostolpčni seznam celotno klikljivih vrstic s kljukico (✓), `aria-pressed` in števcem nerešenih** (≥ 44 px, prelom dolgih imen brez vodoravnega drsenja; na ≥ 600 px dva stolpca), z zgornjo vrstico »Vsa področja« (jasno delno stanje) in lepljivim gumbom **»Začni kviz (N)«**.
3. **Robni primer `N = 0` in ponavljanje:** Privzeto kviz jemlje le nerešene naloge. Ko je v izboru `N = 0`, je gumb onemogočen s kontekstnim sporočilom (*»V izbranih področjih si rešila vse — dodaj področje ali vključi že rešene«*), izrecno stikalo **»Vključi že rešene«** pa omogoči ponavljanje.
4. **Stanje in ločitev od Seznama:** Izbirnik kviza je neodvisen od filtra v pogledu Seznam (en vir resnice za kviz). Zadnji izbor shranimo v ločen `localStorage` ključ (npr. `sestavljanke-izbor.v1`) z `try/catch` in fallbackom na »vsa področja«; obstoječega zapisa napredka ne spreminjamo.

*Spornih točk za Krog 3 ni — naslednji korak po potrditvi veto revizorja je priprava kratkega briefa + E2E scenarijev za Claude Code.*
<!-- section:gemini:k2:end -->

### DeepSeek — krog 2 (veto revizorja)
<!-- section:deepseek:k2-veto:start -->
#### Presoja
Vodja je večino razlik pravilno razrešil: 7 kategorij (Gemini K1, Claude K1, DeepSeek K1, Codex K1), enotna mehanika in ločen `razvrsti_dele` (vsi K1), izbirnik samo za sestavljanke (Gemini K1, DeepSeek K1), robni primer N=0 (Gemini K1, Claude K1, DeepSeek K1), dva vira resnice (DeepSeek K1) in uravnoteženo vzorčenje (Codex K1). Noben K1 ni vrnil `blokirano`, zato blokade ni.

#### Zglajena razlika: trajnost izbire področij
- Codex (K1): »Ohranimo ID-je nalog in zapis napredka; izbor naj bo sprva le stanje v pomnilniku.«
- DeepSeek (K1): »Izbira se shrani v `localStorage` pod novo ključico (`puzzleFilter.v1`)«; Claude (K1): »Zadnji izbor shranimo pod nov, ločen ključ (npr. `sestavljanke-izbor`)«.
- Sinteza (K2, Sklep 4) brez omembe Codexovega predloga določi shranjevanje v `localStorage` (`sestavljanke-izbor.v1`). To ni soglasje, ampak zglajena razlika med Codexovim »samo v pomnilniku« in DeepSeek/Claudeovim trajnim izborom. Zato gre v odprta vprašanja.

#### K1 točke, ki jih sinteza ne vsebuje
- Claude (K1): opcijski čip »Vprašanja (71)« kot dodatni filter, ne osma kategorija. Sinteza ga ne vključi; razlog (a) — Sklep 1 ga izrecno zavrne (»V v1 ne dodajamo filtra 'Vprašanja'«), ker je ortogonalen (Gemini K1, DeepSeek K1, Codex K1).
- DeepSeek (K1): modal/bottom-sheet z vertikalnim seznamom kljukic namesto čipov; Gemini (K1) in Claude (K1): čipi. Sinteza izbere inline enostolpčni seznam s kljukicami; razlog (b) — UI podrobnost, ki jo sinteza razreši z dostopnostjo, 44 px in brez vodoravnega drsenja; ni vsebinska blokada.
- Codex (K1): izbor naj bo sprva le stanje v pomnilniku — ni slogovna podrobnost, ker spreminja obnašanje med sejami; zato je uvrščeno zgoraj kot odprto vprašanje.
- Codex (K1): Splošni kviz naj pozneje dobi podoben izbirnik z ločenima filtroma področja in tipa. Sinteza ga v v1 pušča enoklikovnega; razlog (b) — kasnejši obseg, ne nasprotuje K1.
- Codex (K1): »Obsega posega brez pregleda kode ni mogoče zanesljivo oceniti.« Sinteza pogoj reši s Claudeovo (K1) potrditvijo minimalnega posega v `src/main.ts`; razlog (a) — upravičeno sklicevanje, ne zglajeno.
- Codex (K1): več veljavnih slovenskih besednih redov. Sinteza to omeni v Ključnih tveganjih; razlog (a) — ni izpuščeno, ostaja znano tveganje in ni blokada.

#### Zaključek
Veto ni popoln le glede trajnosti izbire področij; predlog sicer ni blokiran, a zahteva odgovor v Krogu 3.
<!-- section:deepseek:k2-veto:end -->

### Claude Code — krog 3 (razrešitev)
<!-- section:claude:k3:start -->
#### Opredelitev
1. **B (localStorage)** — Učenka običajno vadi isti izbor več dni zapored. Če se izbor ob vsakem osvežitvi ali novi seji ponastavi, bo morala področja ponovno izbirati, kar ji po nepotrebnem oteži delo. Shranjevanje izbora ne tvega izgube napredka, ker gre v ločen ključ `sestavljanke-izbor.v1`. Branje je zaščiteno s `try/catch`, ob napaki pa se izbor vrne na »Vsa področja«. Ob nalaganju izločimo neznane kategorije. Če ne ostane nobena, izbirnik pokaže »Vsa področja«. Stikala »Vključi že rešene« ne shranjujemo, da ponavljanje ne ostane vklopljeno po pomoti.
<!-- section:claude:k3:end -->

### DeepSeek — krog 3 (razrešitev)
<!-- section:deepseek:k3:start -->
#### Opredelitev
1. **B (localStorage)** — ker učenka isti izbor področij običajno uporablja več sej in bi ponovno izbiranje vsakič ustvarilo nepotrebno trenje. Shranjevanje v ločen ključ `sestavljanke-izbor.v1` z `try/catch`, filtriranjem neznanih kategorij in fallbackom na »Vsa področja« ne ogrozi obstoječega napredka.
<!-- section:deepseek:k3:end -->

### Codex — krog 3 (razrešitev)
<!-- section:codex:k3:start -->
1. B — `localStorage` ohrani zadnji izbor področij med sejami in zmanjša ponavljajoče izbiranje. Podpiram ločen ključ `sestavljanke-izbor.v1`, preverjanje shranjenih kategorij ter zaščiteno branje in pisanje s povratkom na »Vsa področja« ob neveljavnem zapisu; obstoječi napredek ostane nedotaknjen.
<!-- section:codex:k3:end -->

### Gemini — krog 3 (razrešitev)
<!-- section:gemini:k3:start -->
#### Končni sklep
1. **B (`localStorage`):** Soglasna podpora vseh štirih agentov za shranjevanje zadnjega izbora področij v ločen ključ `sestavljanke-izbor.v1` z zaščitenim branjem/pisanjem (`try/catch`), izločitvijo neznanih kategorij in povratkom na »Vsa področja« (brez shranjevanja stikala »Vključi že rešene« ter brez posega v obstoječi napredek), saj učenka isti izbor pogosto vadi več sej zapored.
<!-- section:gemini:k3:end -->
