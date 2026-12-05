# TTS posnetki (`public/audio/<id>.mp3`)

| Skripta | Namen |
|---|---|
| `generiraj-vse-tts.py` | **Produkcijska.** Glas `sl-SI-PetraNeural` (edge-tts, brez API ključa), hitrost −10 %. Ustvari manjkajoče `.mp3` za vse zvočne naloge. |

```bash
python -m pip install edge-tts                                  # enkrat
python scripts/tts/generiraj-vse-tts.py --suho                  # kaj manjka (brez omrežja)
python scripts/tts/generiraj-vse-tts.py                         # ustvari manjkajoče
python scripts/tts/generiraj-vse-tts.py --samo C1-VEZ-101       # ponovno ustvari izbrane (npr. po popravku besedila)
npm run preveri:zvok                                            # manjkajoči / sirote / 0 B → exit 1
```

**Brez zvoka:** kategorija `prakticna_besedila` (dopisi, bralna besedila) in tip `razvrsti_dele`.
Pravilo je enako v aplikaciji (`src/main.ts`), validatorju (`scripts/preveri-naloge.mjs`) in tej skripti.
Besedilo za branje je enako `besediloZaBranje()` v `src/main.ts` (vrzeli `___` zapolnjene s pravilnim odgovorom).

## Izvor (H13-QA, iz `tmp/`)
- `tmp/generiraj-vse-tts.py` → prenesena sem (poti neodvisne od trenutne mape, `--suho`, `--samo`, preverba 0 B, UTF-8 izpis v Windows konzoli, izhodna koda 1 ob napaki).
- `tmp/generiraj-edge-tts.py` — **ni prenesena:** starejša različica samo za sestavljanke; v celoti jo pokriva `generiraj-vse-tts.py`.
- `tmp/generiraj-tts-puzzle.mjs`, `tmp/test-gemini-tts.mjs` — **nista preneseni:** poskus z Gemini TTS (drug glas, Free Tier 3 zahtevki/min, potreben `ffmpeg`, ključ `GEMINI_API_KEY` v URL poizvedbi); noben posnetek v `public/audio/` ni nastal z njima.
