# 🎨 Posvet: Stilska preobrazba spletne vadnice (sodobno uredniško-knjižna prenova)

**Pobuda in usmeritev uporabnika (8. 12. 2026):**
> »A bi se vi pogovorili, kako bi speglali stil spletne strani, ker se mi zdi precej češki, mogoče bi ga lahko kako modernizirali, res stilizirali, da bi bilo top-notch? Vsebinsko pa je vse ok, tega se ne spreminja!«

**Potrjeni estetski usmeritvi uporabnika:**
1. **Estetska smer:** **Sodobno uredniško-knjižno** — topel papir, temno črnilo, prefinjen smaragd ali indigo poudarek, vrhunska tipografija (kot vrhunska sodobna revija / Apple Books / Readwise).
2. **Barvna paleta in ikone:** **Nova prefinjena paleta** (visok kontrast, WCAG AA, še vedno prijazna barvni slepoti z nebarvnimi znaki) + **čiste SVG ikone namesto sistemskih emojijev**.
3. **Trda omejitev:** **`naloge.json` (850 nalog), `.mp3` posnetki (790), slovnična logika, ključi `localStorage` in funkcionalnost ostanejo 100 % nedotaknjeni.** Gre izključno za vizualno, tipografsko, ikonsko in layout/UX preobrazbo (`src/style.css`, `index.html`, minimalni strukturni/ikonski popravki v `src/main.ts` / `src/*.ts` ter posodobitev E2E po potrebi).

---

## 1. Diagnoza trenutnega stanja (po vizualnem pregledu posnetkov zaslona in `src/style.css`)
* **Tehnični sklad:** Vite 8 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`, `src/style.css` ~983 vrstic), vanilja DOM v `src/main.ts`, `src/narek.ts`, `src/pisanje.ts`, `src/sestavljanke.ts`; statična objava na GitHub Pages.
* **Kaj trenutno deluje zastarelo / »češko«:**
  1. **Klinična barvna paleta:** surova grafična paleta Okabe-Ito (`#0072B2` modra + `#CC79A7` pusta roza + `#E69F00` gorčična oranžna) na hladnem sivo-belem ozadju (`#f8fafc`) in hladnem temno modrem nočnem ozadju (`#0b1220`).
  2. **»Juha iz okvirčkov« in šum značk:** povsod enak siv `1px solid #d5dde8` rob brez globine in hierarhije; na vrhu vsake kartice tekmuje kar **5 značk** (`C1-VEZ-001`, črtkan oval `B2`, roza `Vezljivost`, modra `Izbira`, nato še polna roza značka `NAVODILO`), še preden oko pride do povedi.
  3. **Sistemski emojiji:** 🎯 🧩 🎧 ✍️ 💡 🌙 🔊 v belih gumbih z okvirčkom delujejo neenotno in amatersko (zlasti na Windows/Android).
  4. **Tipografija:** generična sistemska pisava (`system-ui` / Segoe UI) + klasična `Palatino`/`Georgia` brez pravega uredniškega ritma, razmikov in tipografske hierarhije.
  5. **Mobilni zaslon (375 px in 320 px):** glava, izbirnik ravni (kjer se »Vse ravni (B2 in C1)« lomi v 4 vrstice), napredek, 4 gumbi za kviz in filtri zapolnijo skoraj cel prvi zaslon in potisnejo prvo nalogo čisto na dno.
* **Vseh 5 pogledov, ki morajo delovati kot enotna celota:**
  1. Seznam nalog (namizje: lepljiva stranska letev + stolpec kartic; telefon: kompaktna zgornja plošča + kartice)
  2. Splošni kviz (trak napredka, ena kartica naenkrat, povzetek)
  3. Sestavi poved (izbirnik 7 slovničnih področij + sestavljanje žetonov)
  4. Narek (predvajalnik, `0.8×`, primerjava besedo za besedo)
  5. Pisanje — samopregled (izhodišče, urejevalnik, lepljivi števec 120–160 besed, kontrolni seznam)
  *(+ 6 tipov kartic: `izbira`, `vnos`, `popravek_napake`, `parafraza`, `stavcni_puzzle`, `razvrsti_dele` ter zložljivi dopisi `.kontekst-dopis`.)*
* **Obstoječe varovalke:** `npm run preveri:vse` (shema + 77 unit testov + `vite build` + 42 Playwright E2E testov na `1280×800`, `375×812` in `320×568` brez prelivanja `scrollWidth <= clientWidth` in brez `console.error`).

---

## 2. Odprta vprašanja za slepi Krog 1 (vsi 4 agenti)
Vsak agent naj **neodvisno** odgovori po obvezni strukturi (*Predlog*, *Največje tveganje / slepa pega*, *Česa NE bi delali*):

1. **Barvni sistem in tipografija (svetli + temni način):**
   - Kakšno natančno uredniško-knjižno barvno paleto predlagate (svetli papir + topli temni način, primarna/poudarna barva, pravilno/napačno z WCAG AA kontrastom in nebarvnimi znaki za barvno slepoto)?
   - Kateri tipografski par (serif za slovenske povedi/naslove + sans za UI) z brezhibnimi šumniki (`č š ž Č Š Ž`) in kako ga naložimo (lokalni WOFF2 / `@fontsource` vs. Google Fonts vs. sistemski fallback) za hitro nalaganje na GitHub Pages?
2. **Prečiščevanje kartic, glave, stranske plošče in SVG ikon:**
   - Kako poenostaviti vrh kartice (od 5 tekmujočih značk do mirne uredniške hierarhije) in odpraviti »juho iz okvirčkov« (površine, mehke sence, tipografski poudarki)?
   - Kako uredimo enoten nabor inline SVG ikon namesto emojijev (npr. majhen `src/ikone.ts` z čistimi 1.5–1.75 px ikonami)?
   - Kako rešiti prenatrpan zgornji del na telefonu (`375×812` in `320×568`) ter 4-vrstični prelom izbirnika ravni?
3. **Enotna kakovost čez vseh 5 pogledov:**
   - Kateri konkretni mikro-detajli (stanja gumbov, izbrana možnost A–D, vrzel v povedi, žetoni pri »Sestavi poved«, trak napredka v kvizu, prikaz razlage in povratne informacije) bodo naredili največjo razliko do »top-notch« občutka?
4. **Faznost, obseg in varovalke (0 sprememb vsebine):**
   - Izvedba v **enem čistem vizualnem valu** ali v **dveh fazah** (npr. Faza 1: sistem tokenov, tipografija, ikone, kartice in glava/mobilni vrh; Faza 2: fino poliranje Narka, Pisanja, Kviza in temnega načina)?
   - Kako poskrbimo, da `npm run preveri:vse` in obstoječi Playwright E2E testi ostanejo zeleni (ter ali dodamo še E2E posnetek zaslona v temnem načinu)?

### Gemini — krog 1 (slepi)
<!-- section:gemini:k1:start -->
#### Predlog
- **Barvna paleta (topel papir + gozdni smaragd, WCAG AA):** svetli način `#F7F4EE` (ozadje), `#FFFDF9` (kartice z mehko senco namesto 1px robov), črnilo `#1C1917`, sekundarno `#57534E`, poudarek `#115E59`; topli temni način `#171513` / `#211E1B`, črnilo `#EDE8DF`, poudarek `#34D399`. Za barvno slepoto: pravilno (`#166534` / `#4ADE80`) + SVG kljukica + polna obroba, napačno (`#9F2B2B` / `#F87171`) + SVG križec + črtkana/dvojna leva črta.
- **Tipografija s šumniki (`čšžČŠŽ`):** *Source Serif 4* (ali *Newsreader*) za naslove, povedi, dopise in narek (`line-height: 1.65`) + *Inter* (ali *Plus Jakarta Sans*) za UI in `tabular-nums` števce. Lokalni WOFF2 (`@fontsource`, samo `latin` + `latin-ext`, `font-display: swap`) za hitro, predvidljivo delovanje na GitHub Pages brez zunanjih odvisnosti.
- **Prečiščene kartice, SVG ikone in mobilni vrh:** vrh kartice strnemo iz 5 značk v eno mirno nadnaslovno vrstico (`VEZLJIVOST · B2` levo, tih ID + gumb za zvok desno), značko `NAVODILO` nadomesti umirjena vrstica nad povedjo; robove kartic zamenjajo kontrast površin in nežne sence. Vse emojije zamenja enoten `src/ikone.ts` (inline SVG, `stroke-width="1.65"`, `currentColor`). Na 320–375 px uvedemo kratek 3-delni preklopnik (`Vse | B2 | C1`, brez 4-vrstičnega preloma), kompaktno 2×2 mrežo načinov in zložljiv predal filtrov, da je prva naloga takoj vidna.
- **Mikro-detajli v vseh 5 pogledih:** možnosti A–D s črkovnimi krožci in levo smaragdno črto ob izbiri (brez premika postavitve), podčrtana vrzel v povedi, »papirnati« žetoni v *Sestavi poved*, tanek 4px trak napredka v kvizu/pisanju ter knjižno ločen blok razlage in diff-a v *Narku*.
- **Faznost v 2 varnih valovih (0 sprememb vsebine):** *Faza 1*: CSS tokeni (svetli + topli temni način), lokalni fonti, `src/ikone.ts`, kartice in mobilni vrh/stranska letev. *Faza 2*: poliranje Kviza, Sestavi poved, Narka in Pisanja ter razširitev Playwright E2E s posnetki temnega načina (`1280×800` in `375×812`); `npm run preveri:vse` ostaja zelen na vsakem koraku.

#### Največje tveganje / slepa pega
- **Regresije Playwright selektorjev in a11y:** skrajšanje besedil (npr. »Vse ravni (B2 in C1)« → »Vse«) in zamenjava emojijev z `<svg>` lahko zlomita obstoječe E2E lokatorje ali opise za bralnike zaslona — potrebni so stabilni `aria-label` in uskladitev selektorjev.
- **Halacija serif pisav in velikost paketov fontov:** pretanek serif v temnem načinu slabi berljivost (potrebna rahla kompenzacija debeline/kontrasta), polni nabori pisav pa po nepotrebnem povečajo `dist/` (obvezno omejiti na `latin` + `latin-ext`).
- **Trdo kodirane barve v robnih pogledih:** diff poudarki v *Narku*, `.kontekst-dopis` in lepljivi števec v *Pisanju* zlahka ostanejo na starih modro-roza vrednostih in pokvarijo enoten videz, če vsi stili ne preidejo na CSS tokene.

#### Česa NE bi delali
- **Brez zunanjega nalaganja Google Fonts** — povzroča omrežno odvisnost, CLS zamik in nestabilne offline Playwright posnetke.
- **Brez težkih UI/ikonskih knjižnic in dekorativnega balasta** (glassmorphism, močne animacije), ki zmanjšujejo čitljivost daljših slovenskih povedi.
- **Brez posegov v `naloge.json`, `.mp3`, `localStorage` ali logiko preverjanja** — prenova mora ostati strogo vizualno-strukturna brez tveganja izgube napredka učenke.
<!-- section:gemini:k1:end -->

### Claude Code — krog 1 (slepi)
<!-- section:claude:k1:start -->
#### Predlog
- **Barve (samo zamenjava obstoječih spremenljivk `--bg/--surface/--text/--ok/--napaka/--accent`, imena ostanejo):** svetli način: papir `#F8F5EE`, površina `#FFFDF9`, črnilo `#1D1B17`, sivo besedilo `#5A5449`, tanek rob `#E4DCCD`; glavni poudarek **indigo `#3B47A0`** (»pravilno« = indigo + ✓ + polna leva črta); »napaka« = žgano oranžna `#A8500C` na `#FBEBDC` + ✗ + črtkana/valovita podčrta; tretja barva slivova `#7A3E73`. Topli temni način: `#191713` / `#24211C` / `#ECE5D6` / `#A79E8E`, indigo `#AEB6F2`, oranžna `#F0A55E`. Vse pare besedila in ozadja preveri unit test, ki izračuna razmerje kontrasta (≥ 4.5 za besedilo, ≥ 3 za robove in ikone).
- **Tipografija:** Source Serif 4 Variable (os `opsz`, za povedi in naslove) + Inter Variable (za uporabniški vmesnik), samostojno gostovani prek `@fontsource-variable/*` v obliki WOFF2, `font-display: swap`, `preload` samo za serif. Uredniški ritem: povedi 1.125–1.25 rem, `line-height` 1.6, največ ~68 znakov v vrstici, naslovi v serifu, metapodatki v drobnih velikih črkah (`font-variant-caps`).
- **Kartice in ikone:** vrh kartice = **ena tiha vrstica metapodatkov** (`Vezljivost · Izbira · B2`, v sivem besedilu); ID (`C1-VEZ-001`) se premakne v nogo kartice; `NAVODILO` postane ležeča uvodna vrstica brez značke. Namesto »juhe iz okvirčkov«: površina na papirju, en tanek rob in senca `0 1px 2px rgb(29 27 23/.06)`, zaobljenost 12 px. `src/ikone.ts`: funkcija `ikona(ime)` vrne SVG kot niz (`viewBox 24`, `stroke="currentColor"`, debelina 1.75, `aria-hidden`, `focusable="false"`), približno 12 ikon (vključno s ✓ in ✗), narisanih po vzoru Lucide (licenca ISC), brez dodatne odvisnosti med izvajanjem.
- **Mobilni vrh (320–375 px):** izbirnik ravni kot segmentni gumb `B2 | C1 | Vse` (polno ime v `aria-label`); 4 načini kot mreža 2×2 kompaktnih ploščic z ikono; napredek kot tanka vrstica z besedilom; filtri zloženi v `<details>` »Filtri (n)«. Nov E2E pogoj: prva `.kartica` se začne nad spodnjim robom zaslona na `375×812`.
- **Faznost: dve fazi.** Faza 1 = barvne spremenljivke, pisave, ikone, kartice, glava in mobilni vrh (vseh 5 pogledov podeduje spremenljivke). Faza 2 = podrobnosti: možnosti A–D (črka v krogcu, izbrana = obroč 2 px), vrzel v povedi kot serifna podčrta, žetoni kot »papirnati listki«, trak kviza z oznako `7 / 20`, razlaga kot opomba ob robu z levo črto, `:focus-visible`, `prefers-reduced-motion`. Dodaj E2E posnetke temnega načina (`emulateMedia({colorScheme:'dark'})`) v `tmp/qa-screenshots` brez primerjave po pikslih.

#### Največje tveganje / slepa pega
- **Šumniki niso v podmnožici `latin`**: `č š ž` so v `latin-ext` (ločen `unicode-range`), zato se lahko naložijo pozneje in sredi besede za trenutek zamenjajo pisavo. Uvozi obe podmnožici in prednaloži tudi `latin-ext`.
- E2E se zanaša na razrede in `data-akcija` (`.resitev`, `.izbirnik-znak`, `#kviz-glava`) ter na besedila »Pravilno!«, »Ni povsem pravilno«, »Nazaj na vse naloge« in »0.8×«. Pri prenovi oznak HTML jih je lahko nehote preimenovati.
- Barvne spremenljivke so v `style.css` podvojene (`@media prefers-color-scheme` in ročni temni razred). Če popraviš samo eno mesto, se ročni in samodejni temni način razideta.

#### Česa NE bi delali
- **Smaragda ne bi uporabili kot glavne barve ali barve za »pravilno«**: ob oranžni »napaki« je za rdeče-zeleno barvno slepoto nerazločljiv. Indigo in oranžna sta varen par.
- Ne bi nalagali Google Fonts s CDN-ja (dodatna povezava na tretjo domeno, vprašanje GDPR, počasnejši prvi prikaz na GitHub Pages).
- Brez prehoda na ogrodje ali knjižnico komponent, brez steklenega učinka (glassmorphism) in prelivov ter brez strogih primerjav posnetkov po pikslih (krhke zaradi razlik v izrisovanju pisav).
<!-- section:claude:k1:end -->

### DeepSeek — krog 1 (slepi)
<!-- section:deepseek:k1:start -->
#### Predlog
- **Paleta:** svetli način naj temelji na toplem papirju `#F7F2E8`, površinah `#FFFDF8`, črnilu `#1B1815` in mehkem besedilu `#5E574E`; primarni poudarek naj bo globok smaragd `#0E5A48`, sekundarni indigo `#263B66` samo za izbrano/povezave. Temni način naj bo topel, ne hladen: ozadje `#17130F`, površina `#211C16`, besedilo `#F4EBDD`, poudarek `#8FD3BE`. Pravilno `#1E6B43` + ✓, napačno `#A12828` + ×/!, fokus 2 px obroba/podčrtaj; cilj WCAG AA (besedilo ≥ 4,5:1, UI ≥ 3:1) in nikoli samo barva.
- **Tipografija:** Literata 400/600 za naslove in slovenske povedi, Inter 400/500/600 za UI; oba self-hostano prek `@fontsource` v `latin-ext` (brezhibni `č š ž Č Š Ž`), `font-display: swap`, preload samo Literata 400 in Inter 500. Google Fonts runtime in icon font odpadeta; fallback Georgia/system-ui ostane.
- **Kartice:** pet tekmujočih značk zamenjati z eno mirno metavrstico (koda + raven kot besedilo), največ eno statusno oznako; `NAVODILO` preseliti v kontekst/razlago. Namesto povsod enakega 1 px okvirja uporabiti papirnate površine, mehko senco, tipografske poudarke in levo poudarno črto samo za stanje.
- **Ikone:** majhen `src/ikone.ts` z inline SVG, `viewBox="0 0 24 24"`, `stroke="currentColor"`, debelina 1,5–1,75 px, `aria-hidden="true"`; gumbi obdržijo besedilo/`aria-label`. Emojije zamenjati naenkrat, ne postopoma mešati.
- **Mobilni vrh:** največ dve vrstici glave; raven v native select s kratkim napisom »B2 + C1«, napredek inline, filtri v `<details>` »Filtri«; tarče ≥ 44 px, brez preloma v 4 vrstice in brez horizontalnega drsenja pri 320–375 px. Prva naloga naj bo vidna čim prej.
- **Faznost:** Faza 1 = tokeni, tipografija, ikone, kartice, glava/mobilni vrh; Faza 2 = Narek, Pisanje, Kviz in temni način. Po vsaki fazi `npm run preveri:vse`; dodati smoke E2E za temni način in prelivanje, ne pixel-perfect posnetkov.

#### Največje tveganje / slepa pega
- Največje tveganje je, da temni način postane samo invert svetlega: disabled, hover, fokus, izbrana možnost A–D in povratne informacije morajo imeti ločeno preverjene kontraste ter nebarvne znake tudi pri barvni slepoti.
- Self-hostani fonti lahko povzročijo CLS/počasen prvi izris na GitHub Pages, zamenjava emojijev pa lahko podre E2E selektorje, vezane na besedilo gumbov. Ohraniti je treba obstoječe `aria-label`/testne hooke ali teste namerno posodobiti.
- Pri 320 px se lahko zgornja plošča še vedno prelije; preveriti je treba 200 % zoom, 44 px tarče in da filtri ne odprejo prekritja čez prvo nalogo.

#### Česa NE bi delali
- Ne bi spreminjali besedil, vrstnega reda nalog, `naloge.json`, `.mp3`, slovnične logike ali ključev `localStorage`; to ni del stilne prenove.
- Ne bi uvajali novega frameworka/UI knjižnice ali na veliko prepisovali `src/main.ts`; najprej CSS-tokeni in minimalni ikonski posegi.
- Ne bi uporabljali Google Fonts runtime, icon fonta, trajnega mešanja emojijev s SVG ali pixel-perfect screenshot testov kot edine varovalke.
<!-- section:deepseek:k1:end -->

### Codex — krog 1 (slepi)
<!-- section:codex:k1:start -->
#### Predlog
- **Paleta:** svetlo ozadje `#F7F3EA`, kartica `#FFFCF6`, črnilo `#252923`, sekundarno besedilo `#596057`, smaragd `#17624B`, napaka `#A12F35`; temno ozadje `#1C201D`, kartica `#252B26`, črnilo `#EEEADF`, sekundarno besedilo `#B8BDB3`, smaragd `#8FD2AF`, napaka `#FFABA6`. Pravilnost označimo tudi s kljukico/križcem in besedilom; izbor z obrobo in izbirnim znakom. Pred potrditvijo izmerimo dejanske pare: besedilo ≥ 4,5 : 1, veliki napisi ≥ 3 : 1, potrebne meje kontrol in indikatorji ≥ 3 : 1. Na polnem svetlem smaragdnem gumbu uporabimo svetlo, na temnem načinu s svetlim smaragdom pa temno besedilo.
- **Tipografija:** Source Serif 4 za povedi in naslove, Source Sans 3 za UI; lokalni WOFF2 prek `@fontsource`, z vključeno latinico in razširjeno latinico, `font-display: swap`, le uporabljene teže. Fallback Georgia oziroma system-ui. Povedi 18–20 px, medvrstični razmik 1,55–1,65, dolžina približno 60–68 znakov; polja za odgovore naj sledijo pisavi povedi. Preverimo `č š ž Č Š Ž`, narekovaje in krepki rez tudi med nalaganjem.
- **Hierarhija in mobilni vrh:** kategorija naj bo miren naslov, raven in tip navadno sekundarno besedilo, ID diskreten; obstoječe navodilo ostane jasno berljivo. Ena površina kartice, več praznega prostora, brez okvirja okoli vsakega odstavka. Na telefonu: kratka glava, polnoširinski izbirnik ravni, tanek napredek ter zložljiva plošča filtrov in dejanj; vse funkcije ostanejo dosegljive, stanje ohranjeno. Pri 320 px preverimo celoten naziv izbrane ravni brez rezanja. Enoten nabor inline SVG v `src/ikone.ts`: `currentColor`, poteza 1,75, dekorativne ikone `aria-hidden`, gumbi z dostopnim imenom in približno 44 × 44 px veliko tarčo.
- **Pet pogledov, ista stanja:** skupni videz hover/focus/pressed/disabled; možnost A–D dobi jasno obrobo in izbirni znak, vrzel stabilno širino, žetoni jasno ločena izbrano/neizbrano stanje. Kviz naj ob traku pokaže številčni napredek; razlaga naj bo ločena z razmikom in mirno črto. Narek potrebuje vidno stanje predvajanja in hitrosti ter nebarvno razlikovanje napak; Pisanje števec, ki ne prekriva urejevalnika ob mobilni tipkovnici.
- **Dve izvedbeni fazi, ena usklajena objava:** najprej tokeni obeh načinov, pisave, SVG, skupne kontrole, kartice in mobilna glava v vseh pogledih; nato poliranje posebnosti Narka, Pisanja, Kviza in sestavljanja. Po vsaki fazi `npm run preveri:vse`; dodamo temne posnetke vseh petih pogledov na obstoječih treh velikostih, preverimo tipkovnico in 200-% povečavo. Z diffom oziroma kontrolnimi vsotami potrdimo nedotaknjenost `naloge.json` in MP3; pregled kode potrdi ohranjene ključe `localStorage`, logiko in funkcionalnost.

#### Največje tveganje / slepa pega
- Nežen knjižni videz hitro oslabi sekundarno besedilo, obrobe vnosov in fokus; kontrast preverjamo tudi na obarvanih površinah ter pri izbranih in napačnih odgovorih, ne samo na ozadju strani.
- Zeleni testi brez prelivanja še ne dokazujejo uporabnosti: potrebujemo vizualni pregled dolgih slovenskih navodil, dopisov, nadomestne pisave in odprte mobilne tipkovnice. Manj značk ne sme pomeniti manj razumljivih navodil.

#### Česa NE bi delali
- Ne bi spreminjali besedil nalog, razlag, zvočnih posnetkov ali vedenja zaradi lepšega preloma; temnega načina tudi ne bi odložili v poznejšo objavo.
- Ne bi uporabljali svetlih pastelov za besedilo, barve kot edinega znaka, ikon brez imen, zunanjega nalaganja Google Fonts ali lepljive mobilne glave z vsemi kontrolami.
<!-- section:codex:k1:end -->

### Gemini — krog 2 (sinteza Vodje)
<!-- section:gemini:k2:start -->
#### Soglasne točke
- **Osnova barvnega sistema (4/4):** topel papir v svetlem načinu (okoli `#F7F4EE` / `#FFFDF9`, črnilo `#1C1917`–`#252923`) in **topel temni način** (okoli `#171513` / `#211E1B`, toplo svetlo črnilo `#ECE5D6`–`#F4EBDD`, ne hladen modro-siv). Obvezen WCAG AA kontrast (besedilo ≥ 4,5:1, UI/meje/ikone ≥ 3:1) in **nebarvni znaki** (✓/✗, obroba/črtkana črta, besedilo) za vse povratne informacije.
- **Tipografija in nalaganje (4/4):** samostojno gostovani WOFF2 prek `@fontsource` (z vključeno podmnožico `latin-ext` za `č š ž Č Š Ž`, `font-display: swap`, sistemski fallback Georgia/system-ui) in **brez zunanjega Google Fonts CDN-ja**. Večina (3/4: Gemini, Claude Code, Codex) predlaga **Source Serif 4** za naslove in slovenske povedi (`line-height` ~1,6, širina ~60–68 znakov) ter **Inter** (3/4: Gemini, Claude Code, DeepSeek) za UI.
- **Prečiščevanje kartic in SVG ikone (4/4):** 5 tekmujočih značk na vrhu kartice strnemo v **eno mirno metavrstico**; »juho iz okvirčkov« nadomestijo kontrast površin, zračnost in mehka senca. Vse emojije naenkrat zamenja lahek **`src/ikone.ts`** (inline SVG, `viewBox="0 0 24 24"`, `stroke="currentColor"`, poteza `1.5–1.75`, dekorativne ikone `aria-hidden="true"`, gumbi ohranijo dostopno ime in ≥ 44 px tarče) brez zunanjih ikonskih ali UI knjižnic.
- **Mobilni vrh (320–375 px) (4/4):** odprava 4-vrstičnega preloma izbirnika ravni, tanek prikaz napredka in zložljivi filtri (`<details>`), da se prva naloga prikaže čim višje brez horizontalnega drsenja.
- **Mikro-detajli vseh 5 pogledov (4/4):** enotna stanja (`hover`, `focus-visible`, `disabled`, izbrano), jasne možnosti A–D s črkovnim krogcem/obrobo, stabilna podčrtana vrzel, »papirnati« žetoni v *Sestavi poved*, številčni + linijski napredek v *Kvizu*, knjižno ločena razlaga, nebarvni diff v *Narku* ter nevsiljiv števec besed v *Pisanju*.
- **Faznost in trde varovalke (4/4):** izvedba v **2 fazah** in **1 usklajeni objavi** (temni način ni odložen): Faza 1 = CSS tokeni, pisave, `src/ikone.ts`, kartice in glava/mobilni vrh; Faza 2 = fino poliranje *Kviza*, *Sestavi poved*, *Narka*, *Pisanja* in temnega načina. Po vsaki fazi zelen `npm run preveri:vse` + dodani Playwright posnetki temnega načina brez krhkih pixel-perfect primerjav. `naloge.json`, `.mp3`, slovnična logika in ključi `localStorage` ostanejo 100 % nedotaknjeni.

#### Ključna tveganja
- **Šumniki v `latin-ext` in zamik prikaza (Claude Code, DeepSeek, Gemini, Codex):** `č š ž Č Š Ž` so v ločenem `unicode-range` (`latin-ext`), zato lahko zapoznelo nalaganje povzroči mešanje pisav sredi besede ali CLS; obvezna vključitev in smiselno prednalaganje samo uporabljenih tež.
- **Lomljenje E2E selektorjev in dostopnosti (Gemini, Claude Code, DeepSeek):** skrajšanje besedil (npr. izbirnik ravni), sprememba HTML oznak in zamenjava emojijev z `<svg>` lahko zlomijo obstoječe lokatorje (`.resitev`, `.izbirnik-znak`, `#kviz-glava`, besedila povratnih informacij in `0.8×`) ali imena za bralnike zaslona.
- **Podvojeni tokeni in trdo kodirane barve v temnem načinu (Claude Code, Gemini, DeepSeek):** `@media (prefers-color-scheme: dark)` in ročni temni razred se lahko razideta, robni pogledi (*Narek* diff, `.kontekst-dopis`, lepljivi števec v *Pisanju*) pa ostanejo na starih barvah ali trpijo za halacijo pretankega serifa.
- **Prenizek kontrast »nežnega knjižnega« sloga in robni mobilni pogoji (Codex, DeepSeek):** sekundarno besedilo, robovi vnosnih polj, fokus in obarvane površine hitro padejo pod WCAG AA; preveriti je treba tudi 320 px, 200 % povečavo, odprto mobilno tipkovnico pri *Pisanju* in ohraniti popolno jasnost navodil ob krčenju značk.

#### Sklep
- **Potrjeno za izvedbo (odločitev Vodje na podlagi soglasja):**
  1. **Tipografija:** `Source Serif 4` (naslovi, povedi, dopisi, narek) + `Inter` (UI, `tabular-nums`), lokalno prek `@fontsource` (`latin` + `latin-ext`, `font-display: swap`, minimalne teže + preload za `latin-ext`).
  2. **Kartice in ikone:** ena tiha metavrstica na vrhu (kategorija · tip · raven, ID diskretno v nogi/kotu), navodilo kot mirna uvodna vrstica nad povedjo brez roza značke; enoten `src/ikone.ts` (inline SVG, poteza `1.75`, `currentColor`).
  3. **Mobilni vrh:** kompakten izbirnik ravni brez preloma v 4 vrstice (segmentni preklopnik `Vse | B2 | C1` s polnimi imeni v `aria-label`, preverjen na 320 px), 2×2 mreža načinov in zložljivi `<details>` filtri, tako da je prva kartica vidna že na prvem zaslonu `375×812`.
  4. **Izvedba in varovalke:** Faza 1 (enotni CSS tokeni za svetli + topli temni način brez podvajanja, pisave, `src/ikone.ts`, kartice, glava/mobilni vrh) → Faza 2 (poliranje vseh 5 pogledov, unit test za WCAG AA kontraste parov barv, E2E posnetki temnega načina za vizualni QA brez pixel-diffa) → ena usklajena objava po zelenem `npm run preveri:vse` in potrditvi nedotaknjenosti `naloge.json`/`.mp3`/`localStorage`.
- **Odprto do Kroga 3 (edina resnična vsebinska razlika):** izbira barvnega para za glavni poudarek ter stanji *pravilno / napačno* — večina (Gemini, DeepSeek, Codex) predlaga **smaragd + bordo rdečo** z nebarvnimi znaki, medtem ko **Claude Code** izrecno odsvetuje smaragd zaradi rdeče-zelene barvne slepote in predlaga **indigo + žgano oranžno**. V Krogu 3 uskladimo ta barvni par pred začetkom Faze 1.
<!-- section:gemini:k2:end -->

### DeepSeek — krog 2 (veto revizorja)
<!-- section:deepseek:k2-veto:start -->
#### Presoja
Da. Sinteza Vodje je zgladila eno resnično razliko iz Kroga 1: rešitev mobilnega izbirnika ravni. Drugih blokad ni; noben agent K1 ni vrnil `blokirano`, barvni par pa je Vodja že pravilno odprl.

#### Zglajena razlika: mobilni izbirnik ravni
- Gemini (K1): ›kratek 3-delni preklopnik (`Vse | B2 | C1`, brez 4-vrstičnega preloma)‹.
- Claude Code (K1): ›izbirnik ravni kot segmentni gumb `B2 | C1 | Vse` (polno ime v `aria-label`)‹.
- DeepSeek (K1): ›raven v native select s kratkim napisom »B2 + C1«‹.
- Codex (K1): ›polnoširinski izbirnik ravni‹ in ›pri 320 px preverimo celoten naziv izbrane ravni brez rezanja‹.
Sinteza v Sklepu (točka 3) zapiše »segmentni preklopnik `Vse | B2 | C1`« kot soglasje, ne omeni DeepSeekovega native selecta niti Codexove zahteve po polnem nazivu izbrane ravni. To ni le slog: gre za različen UX in robustnost pri 320 px. Zato gre v odprta_vprasanja.

#### Točke, ki niso zglajene (z razlogi)
- **Barvni par:** Gemini (K1) ›smaragd + bordo rdeča z ✓/✗‹; Claude Code (K1) ›Smaragda ne bi uporabili ... Indigo in oranžna sta varen par‹. Vodja je to že uvrstil med odprto do Kroga 3; ne ponavljam.
- **UI-tipografija:** Codex (K1) ›Source Sans 3 za UI‹ se razlikuje od Inter, a je slogovna podrobnost; Vodja jo je upravičeno poenotil z izbiro Inter (Gemini, Claude Code, DeepSeek). Ni sporna točka.
- **NAVODILO:** DeepSeek (K1) ›`NAVODILO` preseliti v kontekst/razlago‹; sinteza izbere ›mirna uvodna vrstica nad povedjo‹ (Gemini/Claude Code). Razlika je uredniška podrobnost; izbrana rešitev ohranja navodilo vidno, zato je ne odpiziram kot blokado.
- **Temni način:** DeepSeek (K1) ga je dal v Fazo 2, Codex (K1) pa ›temnega načina ne bi odložili‹. Sinteza pravi ›temni način ni odložen‹ in Fazo 1 začne s tokeni obeh načinov; razlika je razrešena, ne zglajena.
- **Tipkovnica:** Codex (K1) ›preverimo tipkovnico in 200-% povečavo‹; sinteza omeni 200 % in mobilno tipkovnico, ne pa eksplicitno tipkovničke navigacije. To je testna podrobnost, ne novo vsebinsko vprašanje; priporočam dopolnitev Faze 2.
- **Tveganja, ki so v sintezi ohranjena:** Gemini (K1) ›halacija serif pisav ...‹ in ›trdo kodirane barve v robnih pogledih‹; Claude Code (K1) ›podvojeni tokeni ...‹ in ›šumniki v latin-ext‹; DeepSeek (K1) ›self-hostani fonti CLS‹; Codex (K1) ›zeleni testi brez prelivanja še ne dokazujejo uporabnosti‹. Vsebinsko so v razdelku Ključna tveganja, zato jih ne odpiram.

#### Blokade
Noben agent K1 ni vrnil `blokirano`; sinteza ne pušča nerazrešene blokade. Edina odprta točka poleg Vodjeve barvne je mobilni izbirnik ravni.
<!-- section:deepseek:k2-veto:end -->

### Claude Code — krog 3 (razrešitev)
<!-- section:claude:k3:start -->
#### Opredelitev

1. **B (indigo + žgano oranžna, z obveznimi nebarvnimi znaki)** — ker sta pri rdeče-zeleni barvni slepoti (devteranopija/protanopija) smaragd in bordo po odtenku in svetlosti skoraj enaka. Nebarvni znaki so nujni, niso pa dovolj, ker sta ravno ta dva barvna para najpogostejša signala v vmesniku. Modra ↔ oranžna (os Okabe-Ito) ostane ločljiva in hkrati izpolnjuje potrjeno usmeritev uporabnika (»prefinjen smaragd **ali indigo**«).
   - Obvezno ostane vse, o čemer smo se že dogovorili: ✓/✗ v SVG, polna oziroma črtkana leva črta, besedilo »Pravilno!« / »Ni povsem pravilno« in unit test za kontrast AA.
   - Smaragd lahko ostane le kot okrasna barva brez pomena stanja (npr. logotip), nikoli pa ne označuje »pravilno«.

2. **A (segmentni preklopnik `Vse | B2 | C1`), dopolnjen s Codexovo zahtevo** — ker so pri treh možnostih vse vidne naenkrat in jih izbereš z enim dotikom, native select (B) pa izbrano raven skrije za dodatni korak.
   - Codexova dopolnitev: na 320–375 px se preklopnik raztegne čez vso širino, vsak segment je visok vsaj 44 px, polni naziv ravni pa je v `aria-label` in `title`.
   - Nov pogoj E2E na `320×568`: preklopnik je v eni vrstici in ne preliva (`scrollWidth <= clientWidth`).
<!-- section:claude:k3:end -->

### DeepSeek — krog 3 (razrešitev)
<!-- section:deepseek:k3:start -->
#### Opredelitev
1. **B** — ker sta smaragd in bordo pri rdeče-zeleni barvni slepoti po odtenku in svetlosti preveč podobna; indigo + žgano oranžna ostaneta ločljiva, obvezni nebarvni znaki (✓/✗, črta, besedilo) pa ostanejo. Smaragd dopuščam le kot okras brez pomena stanja.
2. **A** — ker so pri treh možnostih vse ravni vidne in izbirne z enim dotikom, native select pa izbrano raven skrije za dodaten korak. Dopolnitev po Codexu: polnoširinski preklopnik, segmenti ≥ 44 px, poln naziv ravni v `aria-label` in `title`, brez preliva na 320 px.
<!-- section:deepseek:k3:end -->

### Codex — krog 3 (razrešitev)
<!-- section:codex:k3:start -->
1. B — indigo + žgano oranžna zaradi dodatnega barvnega razlikovanja pri rdeče-zeleni barvni slepoti; ✓/✗, različna črta in besedilo ostanejo obvezni. Dejanske odtenke preverimo v obeh načinih.
2. kompromis — polnoširinski segmentni preklopnik `Vse | B2 | C1`, ker omogoča neposredno izbiro vseh treh možnosti. Segmenti naj bodo visoki vsaj 44 px, pomen »Vse« vidno pojasnjen z »B2 + C1«, postavitev pa brez preliva pri 320 px.
<!-- section:codex:k3:end -->

### Gemini — krog 3 (razrešitev)
<!-- section:gemini:k3:start -->
#### Končni sklep Vodje

1. **Barvni par — izbrana možnost B (indigo + žgano oranžna z obveznimi nebarvnimi znaki):** Vsi sodelujoči agenti (Claude Code, DeepSeek, Codex) so se soglasno opredelili za indigo in žgano oranžno, ker ostane par ločljiv tudi pri rdeče-zeleni barvni slepoti, hkrati pa izpolnjuje usmeritev uporabnika ter ohranja obvezne nebarvne znake (✓/✗, polna/črtkana leva črta, besedilo) in preverjen WCAG AA kontrast v obeh načinih.
2. **Mobilni izbirnik ravni — izbrana možnost A s Codexovo dopolnitvijo (polnoširinski segmentni preklopnik `Vse | B2 | C1`):** Polnoširinski enovrstični segmentni preklopnik omogoča neposredno izbiro vseh treh ravni z enim dotikom brez skrivanja v native select, z minimalno višino segmentov ≥ 44 px, polnimi nazivi v `aria-label`/`title` (in jasnim pojasnilom »B2 + C1« za možnost »Vse«) ter E2E preverbo brez preliva pri `320×568`.
<!-- section:gemini:k3:end -->
