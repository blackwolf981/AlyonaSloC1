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
