"""Produkcijski TTS: public/audio/<id>.mp3 za vse zvočne naloge iz naloge.json.

Glas `sl-SI-PetraNeural` (Microsoft Edge TTS prek paketa `edge-tts`, brez API ključa), hitrost -10 %.
Iz te skripte je nastalo vseh 661 posnetkov v public/audio/ (Cikli 1–3).

Pravila (usklajena z aplikacijo in validatorjem):
  * brez zvoka: kategorija `prakticna_besedila` (dopisi, bralna besedila) in tip `razvrsti_dele`
    (»Uredi dopis«) — enako jeZvocna() v scripts/preveri-naloge.mjs ter KAT_DOPIS / jeRazvrsti v src/main.ts;
  * besedilo za branje = besediloZaBranje() iz src/main.ts (sestavljanka → pravilni odgovor,
    vrzeli `___` v kontekstu → zapolnjene s pravilnim odgovorom, sicer → pravilni odgovor);
  * obstoječi posnetki se preskočijo (razen z --samo, ki jih prepiše).

Namestitev (enkrat):  python -m pip install edge-tts
Uporaba (iz katerekoli mape):
  python scripts/tts/generiraj-vse-tts.py               # ustvari manjkajoče posnetke
  python scripts/tts/generiraj-vse-tts.py --suho        # samo izpiše, kaj manjka (brez omrežja)
  python scripts/tts/generiraj-vse-tts.py --samo C1-VEZ-101 C1-SKL-116   # ponovno ustvari izbrane
Nato:  npm run preveri:zvok   (manjkajoči .mp3, sirote, prazne datoteke → exit 1)
"""

import argparse
import asyncio
import json
import re
import sys
from pathlib import Path

KOREN = Path(__file__).resolve().parents[2]
NALOGE = KOREN / "naloge.json"
MAPA_ZVOKA = KOREN / "public" / "audio"

VOICE = "sl-SI-PetraNeural"
RATE = "-10%"
CONCURRENCY = 3
POSKUSOV = 3
KAT_BREZ_ZVOKA = "prakticna_besedila"
TIP_BREZ_ZVOKA = "razvrsti_dele"
VRZEL = re.compile(r"_{3,}")


def besedilo_za_branje(n):
    """Enako kot besediloZaBranje() v src/main.ts."""
    if n.get("tip_naloge") == "stavcni_puzzle":
        return n["pravilni_odgovor"]
    deli = VRZEL.split(n["kontekst"])
    st_vrzeli = len(deli) - 1
    if st_vrzeli <= 0:
        return n["pravilni_odgovor"]
    odg = n["pravilni_odgovor"]
    vstavki = [s.strip() for s in odg.split(";")] if st_vrzeli > 1 else [odg.strip()]
    return "".join(d + (vstavki[i] if i < len(vstavki) else "") for i, d in enumerate(deli))


def je_zvocna(n):
    return n.get("kategorija") != KAT_BREZ_ZVOKA and n.get("tip_naloge") != TIP_BREZ_ZVOKA


async def ustvari(sem, idx, total, n, prepisi):
    import edge_tts  # uvoz šele tukaj, da --suho deluje tudi brez nameščenega paketa

    pot = MAPA_ZVOKA / f"{n['id']}.mp3"
    if pot.exists() and not prepisi:
        return False
    besedilo = besedilo_za_branje(n)
    async with sem:
        for poskus in range(1, POSKUSOV + 1):
            try:
                await edge_tts.Communicate(besedilo, VOICE, rate=RATE).save(str(pot))
                velikost = pot.stat().st_size
                if velikost == 0:
                    raise RuntimeError("prazna datoteka (0 B)")
                print(f"[{idx}/{total}] {n['id']} OK ({velikost / 1024:.1f} KB)", flush=True)
                return True
            except Exception as exc:  # omrežje / storitev: ponovi z zamikom
                if pot.exists():
                    pot.unlink()
                if poskus == POSKUSOV:
                    raise RuntimeError(f"{n['id']} spodletelo po {POSKUSOV} poskusih: {exc}") from exc
                await asyncio.sleep(2 * poskus)


async def main():
    p = argparse.ArgumentParser(description="TTS (sl-SI-PetraNeural) za naloge.json → public/audio/<id>.mp3")
    p.add_argument("--suho", action="store_true", help="samo izpiši manjkajoče posnetke, nič ne ustvari")
    p.add_argument("--samo", nargs="+", metavar="ID", help="ustvari (in prepiši) samo te ID-je")
    a = p.parse_args()

    naloge = json.loads(NALOGE.read_text(encoding="utf-8-sig"))["naloge"]
    zvocne = [n for n in naloge if je_zvocna(n)]

    if a.samo:
        po_id = {n["id"]: n for n in naloge}
        neznani = [i for i in a.samo if i not in po_id]
        brez = [i for i in a.samo if i in po_id and not je_zvocna(po_id[i])]
        if neznani or brez:
            if neznani:
                print("Neznani ID-ji:", ", ".join(neznani), file=sys.stderr)
            if brez:
                print(f"Naloge brez zvoka ({KAT_BREZ_ZVOKA} / {TIP_BREZ_ZVOKA}):", ", ".join(brez), file=sys.stderr)
            return 1
        cilj = [po_id[i] for i in a.samo]
    else:
        cilj = [n for n in zvocne if not (MAPA_ZVOKA / f"{n['id']}.mp3").exists()]

    print(f"Zvočnih nalog: {len(zvocne)} | za ustvarjanje: {len(cilj)} | glas {VOICE} ({RATE})")
    if a.suho or not cilj:
        for n in cilj:
            print(f"  {n['id']}: {besedilo_za_branje(n)}")
        return 0

    MAPA_ZVOKA.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(CONCURRENCY)
    rezultati = await asyncio.gather(
        *(ustvari(sem, i, len(cilj), n, bool(a.samo)) for i, n in enumerate(cilj, 1)),
        return_exceptions=True,
    )
    napake = [r for r in rezultati if isinstance(r, BaseException)]
    for e in napake:
        print("NAPAKA:", e, file=sys.stderr)
    print(f"Končano: ustvarjenih {sum(r is True for r in rezultati)}, napak {len(napake)}.")
    return 1 if napake else 0


if __name__ == "__main__":
    # Windows konzola (cp1252) sicer ne izpiše č/š/ž
    for tok in (sys.stdout, sys.stderr):
        if hasattr(tok, "reconfigure"):
            tok.reconfigure(encoding="utf-8", errors="replace")
    sys.exit(asyncio.run(main()))
