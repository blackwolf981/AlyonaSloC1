# 🔍 Posvet: Pregled `ucbeniki/Slovenščina B2 – vadnica.html` — kaj dodatnega vključiti v našo vadnico

**Namen posveta:** Neodvisno (slepi Krog 1) pregledati vsebino in funkcionalnosti referenčne datoteke `ucbeniki/Slovenščina B2 – vadnica.html` ter ugotoviti, **katere dodatne B2 naloge (ki jih v naši bazi še nimamo ali so šibko pokrite) in katere lahke funkcionalnosti** je smiselno dodati v našo spletno vadnico `AlyonaSloC1` — ob upoštevanju že objavljenega stanja in načrtovanega Cikla 4 (`brain/08-CIKEL-4-NACRT.md`).

**Nepreklicni pravili:**
1. **Samo raven B2** do opravljenega izpita (C1/F2 ostaja zamrznjena).
2. **100 % avtorske priredbe:** nič kopiranja stavkov, besedil ali razlag iz HTML datoteke — datoteka je izključno tematski in didaktični vir idej.

---

## 1. Trenutno stanje naše vadnice (`AlyonaSloC1`)
* **Baza nalog:** **697 nalog** (**673 B2** / 24 C1), **9 kategorij**:
  - `vezljivost_in_predlogi` (119), `rodilnik_zanikanja` (76), `frazeologija_in_pregovori` (76), `glagolski_vid` (74), `dvojina` (64), `skladnja_in_slog` (149), `slog_in_sopomenke` (88), `prakticna_besedila` (36), `pravopis` (15).
* **Tipi nalog (6):** `izbira` (212), `vnos` (83), `parafraza` (20), `popravek_napake` (35), `stavcni_puzzle` (340), `razvrsti_dele` (7).
* **Zvok:** **661 `.mp3`** (`sl-SI-PetraNeural`, vse razen 36 `prakticna_besedila`).
* **Pogledi v UI:** Seznam nalog (filtri raven/kategorija/tip/nerešene), **Splošni kviz (10)**, **🧩 Sestavi poved (340)**, **🎧 Narek (10)**, **✍️ Pisanje (samopregled)** (3 uradna B2 izhodišča: pritožba, prošnja, uradno obvestilo + dvo-nivojski kontrolni seznam), **Uredi dopis** (`razvrsti_dele`).
* **Že pokrito v SBŽ 3a (Cikli 1–3):** nosilec stanja, *ni zdravnica ↔ ni zdravnice*, *ni treba / ne sme / ne more*, zaimki (navezne oblike, *nihče/nobeden*, *svoj↔njegov*, oziralni, *kdo/marsikdo*, *se↔si*), količina/ujemanje, predlogi kraja in smeri (U3), pravopis (vejica + velika začetnica), *razen* + rodilnik, vezniki (*kajti/saj/namreč*, *in sicer*, *niti…niti*, *ko↔kadar*, *dokler ne*), biografska vezljivost, glagoli premikanja, kolokacije, odvisni govor, števniki od 5 dalje / *en↔eden* / datumi, sklanjanje lastnih imen, trpnik (6 nalog), 12 frazemov, 8 kratkih bralnih nalog, besedotvorje (8), register (4), stopnjevanje (4), ž. sklanjatev na soglasnik (3), deležnik na *-č* (3).
* **Že načrtovano za Cikel 4 (`brain/08-CIKEL-4-NACRT.md`):** 📖 **Bralni članki B2** (6–8 daljših avtorskih člankov 250–350 besed s 5–6 vprašanji pod istim člankom).

---

## 2. Popis datoteke `ucbeniki/Slovenščina B2 – vadnica.html`
Samostojna HTML aplikacija (85 KB, 5 enot po SBŽ 3a, brez TTS, brez sestavljank povedi, brez nareka):

### A. 5 enot, 23 slovničnih kartic (`grammar`) in 27 vaj (`239` postavk: `fill` / `mc`)
1. **Enota 1 — Življenje je lahko tudi takšno** (6 slovničnih kartic, 5 vaj / 47 postavk):
   - `u1a` `[fill]` Kateri sklon? — brezpredložna raba sklonov (15)
   - `u1b` `[mc]` **Preteklik brez osebka** — npr. *bilo je hladno / zdelo se mi je / bolelo me je* (8) ← *v naši bazi skoraj nepokrito*
   - `u1c` `[mc]` Dovršno ali nedovršno? (8)
   - `u1d` `[fill]` **Velelnik po glagolskih skupinah** (10) ← *v naši bazi ni ciljne vaje za tvorbo velelnika*
   - `u1e` `[mc]` Naklonski izrazi in poudarjanje (*ne samo … ampak tudi*, *niti … niti*) (6)
2. **Enota 2 — Vozi me vlak v daljave** (5 slovničnih kartic, 7 vaj / 74 postavk):
   - `u2a` `[fill]` Pravi predlog (14)
   - `u2b` `[fill]` Kam ali kje? Pravi sklon (12)
   - `u2c` `[fill]` Navezne oblike (*zame, zanj, nanj …*) (10)
   - `u2d` `[fill]` **Vrstni pridevniki** (*ljubljanski, gorenjski, poletni, šolski …*) (14) ← *v naši bazi nepokrito*
   - `u2e` `[fill]` **Deležnik na `-n/-t`** (tvorba trpnega deležnika) (12) ← *imamo le 6 nalog trpnika, tvorba `-n/-t` je šibka*
   - `u2f` `[mc]` Tvornik v trpnik (4)
   - `u2g` `[fill]` **Prebivalci mest in držav** (*Ljubljančan, Mariborčanka, Štajerec, Francoz …*) (8) ← *v naši bazi le ~2 nalogi*
3. **Enota 3 — Slovenija – kdo, kaj** (4 slovnične kartice, 4 vaje / 33 postavk):
   - `u3a` `[fill]` Zaimki v pravem sklonu (12)
   - `u3b` `[mc]` Ujemanje z zaimki (*nekdo/nihče/vsi*) (5)
   - `u3c` `[mc]` Vzrok, nasprotje, dopuščanje (*čeprav, kljub, temveč*) (8)
   - `u3d` `[fill]` **Življenjepis: predlogi in časovne zveze** (8) ← *imamo le delno v biografski vezljivosti*
4. **Enota 4 — Slovenci skozi prostor in čas** (4 slovnične kartice, 5 vaj / 42 postavk):
   - `u4a` `[fill]` **Oziralna zaimka `kdor` in `kar`** (10) ← *v naši bazi šibko pokrito*
   - `u4b` `[mc]` **`ki` ali `kar`?** (5) ← *zelo pogosta izpitna past na B2!*
   - `u4c` `[fill]` Nikalni, celostni in *oba* (*nihče, vsakdo, oba*) (11)
   - `u4d` `[fill]` Števniki v stavku (10)
   - `u4e` `[mc]` **Kako preberemo?** (letnice, datumi, stoletja, ulomki, odstotki z besedami) (6) ← *v naši bazi šibko pokrito*
5. **Enota 5 — Ali vas zanima politika?** (4 slovnične kartice, 6 vaj / 43 postavk):
   - `u5a` `[fill]` Vezniki: *kjer, kamor, ko, dokler, odkar …* (9)
   - `u5b` `[mc]` *ko, kadar, dokler, odkar* (5)
   - `u5c` `[mc]` Besedni red v zanikanem stavku (7)
   - `u5d` `[fill]` **Deležnik na `-č`** (10) ← *imamo le 3 naloge*
   - `u5e` `[fill]` **Deležja na `-č, -e, -aje`** (*rekoč, stoje, leže, molče, nehote …*) (4) ← *v naši bazi večinoma le C1*
   - `u5f` `[mc]` **Strinjanje ali nestrinjanje?** (formalni in polformalni izrazi za debato/govor) (8) ← *v naši bazi šibko pokrito*

### B. Besedišče, branje, govor/pisanje in interaktivni moduli v HTML
* **Besedišče (`90` parov) + Frazemi/arhaizmi (`18`):** prikazano kot tabela + interaktivna vaja **Ujemanje parov (`match`)** + globalni pogled **Kartice za obračanje (`Kartice` / flashcards)** s filtrom po enotah in gumboma »Znam / Še enkrat«.
* **Branje (`5` kratkih besedil, 93–136 besed, `36` vprašanj `Res je / Ni res`):** *Kapitan iz Novih Jarš*, *Turizem in popotništvo*, *Martin Krpan*, *Stara Ljubljana*, *Državljanska vzgoja*. *(Opomba: daljše bralne članke že načrtujemo v Ciklu 4.)*
* **Govor in pisanje (`25` tem, po 5 na enoto) + `47` uporabnih fraz (`phr`):** teme za ustni nastop in proste sestavke (opis osebe, potovanje, tradicija, opis slike, debata o politiki) s **časovnikom** za govorjenje in seznamom uporabnih fraz po temah.
* **Slovnični povzetki (`23` kartic):** jedrnati pregledni opomniki/tabele pred vajami.
* **Izpitni test:** naključnih **20 nalog** iz mešanega bazena (`fill` + `mc`) s končnim odstotkom uspešnosti (v naši vadnici imamo zdaj 10-nalogni Splošni kviz brez izpitnega načina 20+ nalog / brez ocene B2 praga).

---

## 3. Vprašanja za slepi Krog 1 (za vse 4 agente)
Vsak agent naj **neodvisno** odgovori po obvezni strukturi (*Predlog*, *Največje tveganje / slepa pega*, *Česa NE bi delali*):
1. **Dodatne B2 naloge (vsebina v `naloge.json`):** Katere konkretne manjkajoče/šibke teme iz gornjega popisa (`u1b`, `u1d`, `u2d`, `u2e`, `u2g`, `u3d`, `u4a/u4b`, `u4e`, `u5d/u5e`, `u5f` …) prinesejo **največjo izpitno vrednost za B2** in v kolikšnem priporočenem obsegu (npr. en strnjen paket 35–50 avtorskih nalog)?
2. **Dodatne funkcionalnosti (UI/UX):** Ali je katera funkcionalnost iz HTML vadnice (npr. **Kartice/besedišče**, **Ujemanje parov**, **Izpitni preizkus 20 nalog z %**, **Govor + uporabne fraze v obstoječem pogledu Pisanje**, **kratki slovnični opomniki**) res vredna uvedbe za Aljono — ali je bolje ostati pri čistem vmesniku in vsebino preliti v obstoječe tipe nalog?
3. **Razmerje do Cikla 4 (`brain/08-CIKEL-4-NACRT.md`):** Ali naj ta paket teče **pred Ciklom 4** (hiter vsebinski paket brez ali z minimalnimi posegi v `src/`), **vzporedno/skupaj s Ciklom 4**, ali **po njem**?

### Gemini — krog 1 (slepi)
<!-- section:gemini:k1:start -->
#### Predlog
- Paket 40-50 novih avtorskih nalog za B2 z najvišjo izpitno vrednostjo: izbira u4b (ki ali kar?), u2e (tvorba deležnika na -n/-t), u4e (branje številk/letnic) in u5f (formalno/polformalno strinjanje in debata).
- Dodatek dveh lahkih UI funkcionalnosti: izpitni način v Splošnem kvizu (20 naključnih nalog z oceno B2 praga) in kratki slovnični opomniki nad vajami.
- Izvedba paketa kot hiter vsebinski sklop neposredno pred Ciklom 4 ali v tesni povezavi z njim, saj ne zahteva večjih arhitekturnih posegov v kodo.

#### Največje tveganje / slepa pega
- Nevarnost preobremenitve vmesnika z novimi modulom flashcardov, kar bi razvodenelo naš osredotočen fokus na bazo nalog in obstoječe tipe.
- Ignoriranje pasivnih slovničnih struktur, ki se na izpitu B2 redno ponavljajo (npr. deležniki in glagolski vid).

#### Česa NE bi delali
- Ne bi prenašali celotnega sistema besedišča in kartic za obračanje, ker naša baza že pokriva 697 nalog in ima urejene preglede.
- Ne bi kopirali kratkih besedil za branje iz HTML vadnice, saj Cikel 4 že načrtuje lastne obsežnejše članke z vprašanji.
<!-- section:gemini:k1:end -->

### Claude Code — krog 1 (slepi)
<!-- section:claude:k1:start -->
#### Predlog
- **En strnjen vsebinski paket ~45 avtorskih B2 nalog**, razvrščen po izpitni vrednosti: `u4b`+`u4a` *ki/kar, kdor/kar* (12), `u2e` tvorba deležnika na *-n/-t* (8), `u1d` velelnik po skupinah (6), `u1b` preteklik brez osebka (6), `u4e` branje letnic/datumov/odstotkov (5), `u2g` prebivalci (4), `u5f` strinjanje/nestrinjanje (4). `u2d` vrstni pridevniki le, če ostane prostor (≤4).
- **Brez novih kategorij in tipov:** vse vstavimo v obstoječih 9 kategorij (npr. `skladnja_in_slog`, `slog_in_sopomenke`, `prakticna_besedila`) in tipe `izbira` / `vnos` / `popravek_napake`. Sestavljank (`stavcni_puzzle`) je že 340, zato v tem paketu največ ~5.
- **Edina UI novost: »Izpitni preizkus (20)«.** Gre za parameter obstoječega Splošnega kviza (n = 20, mešanje kategorij, končni % in oznaka praga »✓ dosežen / ! še ne«, z besedilom, ne le z barvo). Ostalo je majhen poseg v `src/` z unit in E2E testom.
- **Zaporedje:** vsebinski paket naredimo **pred Ciklom 4** (brez posegov v `src/`, z MP3 in Vratnico 2 v dveh serijah po ~22). Izpitni preizkus 20 pripnemo **UI fazi Cikla 4** (`H14`), da sta E2E in vizualni QA en sam prehod.

#### Največje tveganje / slepa pega
- **Pri nalogah `vnos` je pravilnih več oblik:** velelnik (*pojdi/pojdite/pojdita*), deležnik (*prebran/prebrana*), števila z besedo (*tisoč devetsto …*, različni zapisi). Brez seznama sprejemljivih odgovorov bo Aljona dobivala napačne »✗«. Pri `u4e` zato raje `izbira` kot `vnos`.
- **Pri *ki/kar* je normativna past:** *kar* se nanaša na ves stavek (*…, kar me je presenetilo*), *ki* pa na samostalnik. Razlaga mora to pravilo izrecno navesti, sicer naloga uči pomnjenje namesto pravila.
- **Nevarnost prikritega prepisa iz HTML:** pri kratkih stavkih iz vaj (`fill`/`mc`) je ta nevarnost največja. Vratnica 2 naj zato primerja tudi podobnost z izvorom, ne samo pravilnost.

#### Česa NE bi delali
- **Kartice in ujemanje parov (90 besed):** tega ne bi delali. Gre za nov način učenja z lastnim napredkom in UI, izpitna vrednost na B2 pa je nizka, ker je besedišče že v kolokacijah in frazemih.
- **Govor s časovnikom:** tega ne bi delali, ker ni povratne informacije. Prav tako ne bi prenašali bralnih besedil *Res je / Ni res*, ker jih Cikel 4 pokrije bolje.
- **`u5e` deležja (*rekoč, stoje, molče*):** tega ne bi delali, ker je to obrobno in bliže C1, kar je v nasprotju z zamrznitvijo F2.
<!-- section:claude:k1:end -->

### DeepSeek — krog 1 (slepi)
<!-- section:deepseek:k1:start -->
#### Predlog
- Predlagam en strnjen avtorski paket **45 B2 nalog** pred Ciklom 4, samo v `naloge.json`, brez novih tipov: 10× *ki/kar* + *kdor/kar*, 8× tvorba deležnika *-n/-t* + trpnik, 8× velelnik po skupinah, 6× vrstni pridevniki, 5× prebivalci mest/držav, 4× preteklik brez osebka, 4× branje letnic/datumov/odstotkov.
- Prioriteta glede na izpitno vrednost: *ki/kar* in *kdor/kar* → deležnik *-n/-t*/trpnik → velelnik → vrstni pridevniki/prebivalci → branje številk → preteklik brez osebka; *u5e* deležja in *u5f* debate fraze naj bodo minimalne ali po C4.
- UI: uvedi le **Izpitni preizkus 20 nalog z % in B2 pragom** kot nadgradnjo obstoječega kviza; Kartice/Ujemanje parov naj se ne uvajajo kot nov tip, besedišče naj se prelije v `izbira`/`vnos`.
- Govor/uporabne fraze naj se dodajo v obstoječi pogled Pisanje šele po C4, če čas dopušča; prednost ima vsebina.
- Paket naj teče **pred Ciklom 4** kot hiter vsebinski sprint (1–2 iteraciji), C4 pa ostane za daljše bralne članke.

#### Največje tveganje / slepa pega
- Če se hkrati dodaja preveč novih UI modulov, se C4 zamakne; največja vrednost je v nalogah, ne v novem okvirju.
- *ki/kar* in *kdor/kar* so pogosta past, a lahko hitro postanejo preveč abstraktne; nujno konkretni izpitni stavki z jasnim kontekstom in razlago napake.
- Slepa pega: obstoječi tipi morda ne podpirajo dovolj dobro izpitnega načina brez posegov v `src/`; to je treba preveriti pred obljubo.

#### Česa NE bi delali
- Ne bi kopirali ali parafrazirali stavkov iz HTML; vse naloge avtorsko na novo.
- Ne bi uvajali novih kompleksnih tipov (`match`, kartice) ali C1/F2 vsebin pred Ciklom 4.
- Ne bi podvajali C4 bralnih člankov s kratkimi branji; kratka branja samo za številke/datume, če sploh.
<!-- section:deepseek:k1:end -->

### Codex — krog 1 (slepi)
<!-- section:codex:k1:start -->
#### Predlog
- Predlagam **44 avtorskih nalog B2**: `kdor/kar` v različnih sklonih ter `ki/kar` (10), brezosebne zgradbe v pretekliku (8), tvorba velelnika (8), tvorba deležnika na `-n/-t` in njegova raba v trpniku (8), zapis številskih podatkov z besedami (6), utemeljeno strinjanje/nestrinjanje v ustreznem registru (4).
- Uporabimo obstoječe tipe: `vnos` za tvorbo oblik, `izbira` za pomenske razlike, `popravek_napake` za ujemanje in `parafraza` za pretvorbe. Pri velelniku vključimo vikanje in zanikanje; pri brezosebnih zgradbah ločimo doživljalca od slovničnega osebka. Za ta paket ne dodajajmo sestavljank, ki že prevladujejo.
- Vrstne pridevnike, poimenovanja prebivalcev in življenjepisne časovne zveze vključimo v teme člankov Cikla 4; dodatne ciljne vaje določimo po preverjanju obstoječe pokritosti. Deležnik na `-č` ima nižjo prednost od zgornjih vrzeli.
- Najkoristnejši lahek UI dodatek je **»Govorna vaja« znotraj Pisanja**: 6 avtorskih iztočnic, uporabne fraze in samopregled »stališče–razlog–primer–odziv«. Časovnik je neobvezen; izvedba po Ciklu 4. Slovnične opomnike za zdaj vključimo v razlage odgovorov.
- Paket naj teče **vzporedno s Ciklom 4**: Codex pripravi vsebino obstoječih tipov, Claude nadaljuje skupni prikaz članka in vprašanj. Paket se lahko zaključi prej po validaciji in neodvisnem pregledu, vendar ne sme postati pogoj za Cikel 4.

#### Največje tveganje / slepa pega
- Popis kaže domnevne vrzeli, ne dokazanih težav učenke; pred pripravo preverimo konkretne obstoječe naloge. Pri `ki/kar` mora kontekst določiti jasno razliko, pri pretvorbah in številskih zapisih pa moramo upoštevati pravilne različice odgovorov.
- Več slovničnih postavk ne nadomesti povezanega branja, pisanja in govora. Zato ostaja Cikel 4 prednostna razvojna naloga; govorni samopregled pa ni objektivna ocena dosežene ravni.

#### Česa NE bi delali
- Ne uvajajmo novih pogledov za kartice in ujemanje parov: za zdaj ne upravičijo dodatne navigacije in vzdrževanja; besedišče vadimo v kontekstu z obstoječimi tipi.
- Naključnega kviza 20 nalog ne poimenujmo »izpitni preizkus« in ne določajmo praga B2 brez ustrezne zasnove in preverjanja; sam odstotek slovničnih odgovorov tega ne dokazuje.
- Ne pripravljajmo sistematičnega paketa deležij na `-č/-e/-aje`, arhaizmov ali C1 vsebin; prav tako ne prepisujmo primerov in razlag iz HTML vira.
<!-- section:codex:k1:end -->

### Gemini — krog 2 (sinteza Vodje)
<!-- section:gemini:k2:start -->
#### Soglasne točke
- **Vsebinski obseg nalog:** Vsi agenti (Gemini, Claude Code, DeepSeek, Codex) se strinjajo glede priprave enega strnjenega avtorskega paketa s približno 40 do 45 B2 nalogami. Paket naj naslavlja najpomembnejše vrzeli: *ki/kar* in *kdor/kar*, tvorbo deležnika na *-n/-t*, tvorbo velelnika po skupinah, preteklik brez osebka ter zapis številk in letnic z besedami.
- **Uporaba obstoječih tipov:** Vse naloge se vključijo v obstoječo bazo prek obstoječih tipov (`izbira`, `vnos`, `popravek_napake`), brez uvajanja novih zapletenih UI elementov ali novih kategorij.
- **Zavrnitev zunanjih elementov:** Vsi agenti enotno zavračajo prenos kartic za obračanje (flashcards), vaj ujemanj parov in kratkih bralnih besedil iz HTML vira, ker to ne sodi v trenutni fokus baze in ker Cikel 4 že pokriva bralne članke.

#### Ključna tveganja
- **Prevelika ohlapnost vnosnih polj:** Claude Code opozarja na več možnih pravilnih oblik pri vnosih (velelnik, številke, deležniki), kar lahko vodi v napačne ocene za Aljono, če niso vsi veljavni odgovori natančno definirani.
- **Abstraktnost in past normativnih pravil:** *Ki/kar* ter *kdor/kar* hitro postaneta preveč abstraktni, zato zahtevata zelo jasen kontekst in natančne razlage vseh napak.
- **Razlaga »izpitnega načina«:** Codex opozarja, da preprost odstotek slovničnih nalog v 20-nalognem kvizu ne predstavlja pravega izpitnega preizkusa za B2 prag brez širše zasnove.

#### Sklep
- Izdelal se bo en sam vsebinski paket z ~45 avtorskimi nalogami za navedene ključne vrzeli, z obveznimi strogimi preverjanji pravilnih odgovorov pri vnosih. Kar zadeva zaporedje, se paket izvede pred ali vzporedno s Ciklom 4 kot hiter vsebinski sklop, ki ne blokira arhitekturnih nalog.
<!-- section:gemini:k2:end -->
