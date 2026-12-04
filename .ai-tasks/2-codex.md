# [OPRAVLJENO] 4. 12. 2026 — Faza H13-VZORCI (Cikel 3): 3 vzorčna izhodišča za samopregled prostega pisanja B2

**Način:** `[AVTONOMNO]` (Playbook v3.0, Varianta B — vzorec pred kodo).
**Ustvari SAMO eno datoteko:** `.ai-tasks/h13-vzorci-pisanje.json` (UTF-8 brez BOM).
**NE spreminjaj `naloge.json`, `src/`, `scripts/`, `brain/` ali `package.json`!**
**`[AVTONOMNO]` pravila:** NE odpiraj PDF-jev, NE ustvarjaj lock datoteke, NE commitaj, NE briši tujih datotek — na koncu vrni `[Feedback za vodjo]`.

---

## Cilj (po 4/4 konsenzu v `brain/07-POSVET-CIKEL-3.md`, točka b)
Pripravi **3 avtorska izpitna izhodišča za prosto pisanje na ravni B2** in **skupne kontrolne točke** za nov pogled »✍️ Pisanje (samopregled)«, ki ga bo na tej podlagi zgradil Claude Code:
1. **`pritozba`** — Uradna pritožba (npr. zamuda/napaka pri dostavi, obračunu ali storitvi).
2. **`prosnja`** — Uradna prošnja (npr. prestavitev termina izpita/tečaja, odobritev izrednega dopusta ali potrdila).
3. **`obvestilo`** — Uradno obvestilo (npr. obvestilo stanovalcem, članom društva ali strankam o spremembi urnika/vzdrževanju).

## Zahtevana JSON struktura (`.ai-tasks/h13-vzorci-pisanje.json`)
```json
{
  "skupne_kljukice": [
    { "id": "skupna-1", "besedilo": "..." }
  ],
  "izhodisca": [
    {
      "id": "pritozba",
      "naslov": "Uradna pritožba",
      "vrsta": "pritožba",
      "situacija": "2–3 jasne povedi o položaju, naslovniku in cilju pisanja (raven B2, vsakdanji uradni položaj).",
      "alineje": [
        "3–4 konkretne vsebinske zahteve, kaj mora besedilo vsebovati."
      ],
      "cilj_min": 120,
      "cilj_max": 160,
      "kljukice": [
        { "id": "pritozba-1", "besedilo": "Kljukica v 1. osebi (npr. »Ali sem jasno opisal/a težavo in navedel/a konkreten podatek?«)" }
      ]
    }
  ]
}
```

## Jezikovna in vsebinska pravila (4/4 konsenz)
1. **100 % avtorsko, sodobna B2 slovenščina**, brezhibni šumniki (`č, š, ž`), preprost in jasen slog brez težkih jezikoslovnih terminov.
2. **Dvo-nivojski kontrolni seznam BREZ podvajanja:**
   - **Kljukice posameznega izhodišča (`kljukice`, 4–5 točk na izhodišče):**
     - pri `pritozba` in `prosnja`: nagovor, vsebinske alineje izhodišča (jasna zahteva/prošnja in konkretni podatki), pozdrav in podpis;
     - pri `obvestilo`: jasen naslov, komu je obvestilo namenjeno, kaj mora bralec storiti (in do kdaj / kje), kontaktni podatek ali podpis organizatorja (brez siljenja v nagovor »Spoštovani«, če ne sodi v obvestilo).
   - **Skupne kljukice (`skupne_kljukice`, 4 točke v 1. osebi):**
     - ne ponavljajo točk iz posameznega izhodišča;
     - pokrijejo: (1) jasnost namena na začetku, (2) ustrezen ton in dosledno vikanje glede na naslovnika, (3) pregledna delitev na odstavke, (4) končni jezikovni pregled (skloni po predlogih, dvojina, vejice pred *da/ki/ko/če/ali*, velike začetnice in šumniki `č/š/ž`).
3. **Spolno nevtralno ali naravno za učenko:** v 1. osebi lahko uporabiš glagolske oblike v sedanjiku ali prijazno obliko za učenko (npr. »Ali je iz začetka jasno, zakaj pišem?«, »Ali uporabljam dosledno vikanje?«, »Ali sem preverila sklone po predlogih ...?« — ali še bolje, enotno žensko obliko, ker je vadnica namenjena Aljoni, ali nevtralni sedanjik »Ali besedilo ... / Ali pišem ...«). Naj bo slog popolnoma dosleden po vseh kljukicah!
4. **Veljaven JSON, UTF-8 brez BOM.**

## Zaključek
- Brez lock datoteke, brez `git commit` in brez `git push`.
- Vrni `[Feedback za vodjo]`.
