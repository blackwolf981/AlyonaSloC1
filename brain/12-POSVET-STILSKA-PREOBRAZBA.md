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
