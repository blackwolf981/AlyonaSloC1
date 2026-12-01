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
*(Tukaj dopolni DeepSeek — fokus: didaktična zgradba, prioritete, povezava s obstoječimi moduli MOD-01..MOD-07.)*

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
