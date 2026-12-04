# [V DELU] 4. 12. 2026 — Faza H11 (Cikel 3, pilot, zapornica G1): Bralno razumevanje B2 (+8 nalog; 667 → 675)

**Način:** avtonomni (Playbook v2.1, `07-AVTONOMNA-IZVEDBA.md`).
Spreminjaj **samo `naloge.json`** (ne `src/`, ne `brain/`, ne `napredek.md`, ne `package.json`, ne `.mp3`).
Pred delom preveri lock (`*.lock` in `.locks/`), ustvari `codexprevajam.lock`, po koncu izbriši `codexprevajam.lock`.
**NE commitaj, NE izvajaj `git push`, NE briši tujih datotek — na koncu vrni kratek povzetek (`[Feedback za Cline]`).**

---

## Cilj (samo B2! Pilot H11 Cikla 3 po 4/4 konsenzu v `brain/07-POSVET-CIKEL-3.md`)
Dodaj natanko **8 novih avtorskih nalog bralnega razumevanja ravni `B2`** na konec polja `naloge` v `naloge.json` (667 → **675 nalog**). Obstoječih 667 nalog **ne spreminjaj**.

## Natančna razporeditev ID-jev in tipov vprašanj (8 nalog B2)
* **Kategorija (Modul):** `prakticna_besedila` (MOD-08)
* **Podkategorija:** `bralno_razumevanje`
* **ID-ji:** `C1-PRA-029` … `C1-PRA-036` (natanko 8 nalog)
* **Raven:** `"B2"` · **Tip naloge:** `"izbira"` za vseh 8 nalog · **Brez TTS** (ne ustvarjaj `.mp3`).
* **Razporeditev vprašanj (obvezno):**
  1. `C1-PRA-029` — **Glavna misel** (kratko obvestilo / sprememba storitve)
  2. `C1-PRA-030` — **Glavna misel** (kratka lokalna/kulturna novica)
  3. `C1-PRA-031` — **Podrobnost** (oglas za tečaj / delavnico / dogodek — napačne možnosti zamenjajo 1 konkreten podatek: rok, pogoj ali naslovnika)
  4. `C1-PRA-032` — **Podrobnost** (vabilo / praktično navodilo — napačne možnosti zamenjajo 1 konkreten podatek)
  5. `C1-PRA-033` — **Namen besedila** (obvestilo / poziv — vse 3–4 možnosti naj bodo iste vrste, npr. različni možni razlogi za objavo)
  6. `C1-PRA-034` — **Namen besedila** (povzetek ankete / pobude — vse 3–4 možnosti iste vrste)
  7. `C1-PRA-035` — **Presoja trditve — ključ: `"Ne drži."`** (ponudi vse 3 možnosti: `["Drži.", "Ne drži.", "V besedilu ni podatka."]` ali naravne kratke oblike; v besedilu je podatek, ki trditev nedvoumno ovrže)
  8. `C1-PRA-036` — **Presoja trditve — ključ: `"V besedilu ni podatka."`** (ponudi iste 3 možnosti; s celotnim besedilom sta združljivi tako trditev kot njeno nasprotje, ker ključni podatek ni naveden)

## Obvezna pravila za podatke (4/4 konsenz G0)
1. **Avtorske priredbe:** 100 % nova, sodobna slovenska besedila — **nič kopiranja** iz *Slovenska beseda v živo 3a*.
2. **Dolžina besedila:** natanko **80–150 besed** (šteto **brez** zadnje vrstice `Vprašanje: …`).
3. **`navodilo`:** samo kratek ukaz **brez vprašaja `?`** (npr. `"Preberite obvestilo in izberite pravilni odgovor."` ali `"Preberite kratko novico in presodite trditev."`).
4. **`kontekst`:**
   - **NE sme vsebovati vrstice `Zadeva:`** (da `razdeliDopis()` na telefonu ne zloži začetka besedila v `<details>`).
   - Uporabi 2–3 kratke, berljive odstavke (ločene z `\n\n`), da se besedilo lepo bere na telefonu (320–375 px).
   - **Zadnja vrstica `kontekst`** naj bo ločena s prazno vrstico (`\n\n`) in naj se začne z **`Vprašanje: `** (pri `C1-PRA-035` in `C1-PRA-036` naj vključuje trditev v narekovajih `»…«`, npr. `Vprašanje: Ali drži trditev »…«?`).
5. **`moznosti` in `pravilni_odgovor`:**
   - **3–4 enolične možnosti**, `pravilni_odgovor` je natanko ena izmed njih, `alternativni_odgovori: []`.
   - Pri nalogah `029`–`034` naj bo pravilna možnost zapisana kot **parafraza** (ne dobeseden citat iz besedila), vsak distraktor pa naj ima oporo v besedilu, vendar naj bo **nedvoumno napačen** (brez druge utemeljive rešitve!).
6. **`slovnicna_razlaga`:** 1–2 kratka stavka v vsakdanji slovenščini, ki povesta, **kateri odlomek v besedilu odloči odgovor** (pri `C1-PRA-036` povej, katerega podatka besedilo ne navede). **Prepovedani termini:** *prilastek, namenilnik, glagolnik, tvornik, naklon*.
7. **`tipicna_napaka`:** kratko praktično opozorilo (1 stavek), na katero bralno past naj bo učenka pozorna.
8. **`oznake`:** 3 oznake z virom s tiskano stranjo: `["MOD-08", "bralno_razumevanje", "ucbenik_sbz3a_s58"]` (oz. `s116` / `s135`).
9. **Shema in kodiranje:** natanko 13 polj (`id, kategorija, podkategorija, raven, tip_naloge, navodilo, kontekst, moznosti, pravilni_odgovor, alternativni_odgovori, slovnicna_razlaga, tipicna_napaka, oznake`), UTF-8 brez BOM, brezhibni šumniki (`č, š, ž`), pravilni slovenski narekovaji `»…«` (nikoli `?` namesto narekovajev), brez podvojenih ID-jev.
10. **Samopreverjanje:** po vnosu preveri veljavnost JSON, število besed (80–150 brez `Vprašanje:`), odsotnost `Zadeva:`, odsotnost `?` v `navodilo`, `npm run preveri:naloge`.

## Zaključek
- Izbriši `codexprevajam.lock` (brez `git commit` in brez `git push`).
- Vrni obvezni `[Feedback za Cline]` (3–4 vrstice).
