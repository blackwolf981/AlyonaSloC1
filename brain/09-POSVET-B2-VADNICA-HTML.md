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
