/**
 * Enoten nabor inline SVG ikon (slog Lucide) namesto sistemskih emojijev.
 *
 * Vse ikone: viewBox 0 0 24 24, brez polnila, poteza v barvi besedila (currentColor),
 * debelina 1.75, zaobljeni konci. So zgolj okrasne (aria-hidden="true", focusable="false"):
 * dostopno ime vedno nosi besedilo gumba ali aria-label, nikoli ikona.
 */

const POTI = {
  /** ✓ pravilno / izbrano */
  kljukica: '<path d="M20 6 9 17l-5-5"/>',
  /** ! napaka (brez kroga: znak stoji v obarvanem krogcu ali ob besedilu) */
  klicaj: '<path d="M12 4.5v10"/><path d="M12 19.5h.01"/>',
  /** ✕ zapri / prekini / počisti */
  krizec: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  /** – delno izbrano */
  minus: '<path d="M5 12h14"/>',
  /** ○ neizbrano stikalo */
  krog: '<circle cx="12" cy="12" r="8"/>',
  /** ← nazaj */
  puscicaLevo: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  /** ➔ naprej */
  puscicaDesno: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  /** ▾ razpri */
  puscicaDol: '<path d="m6 9 6 6 6-6"/>',
  /** ↻ znova (nov kviz, poskusi znova) */
  znova: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
  /** ↺ ponastavi */
  ponastavi: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  /** 🎯 splošni kviz */
  tarca: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.25"/>',
  /** 🧩 sestavi poved: besedne ploščice, ki se sestavijo v vrstico */
  sestavi:
    '<rect x="3" y="4" width="7.5" height="6" rx="1.5"/><rect x="13.5" y="4" width="7.5" height="6" rx="1.5"/>' +
    '<rect x="3" y="14" width="18" height="6" rx="1.5"/>',
  /** 🎧 narek */
  slusalke:
    '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  /** ✍️ pisanje */
  pero:
    '<path d="M12 20h9"/><path d="M16.38 3.62a1 1 0 0 1 3 3L7.37 18.64a2 2 0 0 1-.86.5l-2.87.84a.5.5 0 0 1-.62-.62l.84-2.87a2 2 0 0 1 .5-.86z"/>',
  /** 💡 razlaga */
  zarnica:
    '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>' +
    '<path d="M9 18h6"/><path d="M10 22h4"/>',
  /** ⚠️ pozor: tipična napaka */
  opozorilo:
    '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  /** 🌙 temni način */
  luna: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  /** ☀️ svetli način */
  sonce:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/>' +
    '<path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/>' +
    '<path d="m19.07 4.93-1.41 1.41"/>',
  /** 🔊 izgovori / predvajaj zvok */
  zvocnik:
    '<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.41 7.59A1.4 1.4 0 0 1 5.42 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.42a1.4 1.4 0 0 1 1 .41l3.38 3.39a.7.7 0 0 0 1.2-.5z"/>' +
    '<path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.36 18.36a9 9 0 0 0 0-12.72"/>',
  /** ▶ začni */
  predvajaj: '<path d="M7 4.5v15a.6.6 0 0 0 .9.5l11.6-7.5a.6.6 0 0 0 0-1L7.9 4a.6.6 0 0 0-.9.5z"/>',
  /** 🐢 počasneje */
  merilnik: '<path d="m12 14-3.5-3.5"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  /** 🏁 zaključi */
  zastavica: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  /** 📄 primer ureditve */
  dokument:
    '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>' +
    '<path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  /** ⎘ vstavi izhodiščno poved */
  kopiraj:
    '<rect width="13" height="13" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  /** 🏆 popoln rezultat */
  pokal:
    '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/>' +
    '<path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>' +
    '<path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  /** 🎉 pohvala */
  iskrice:
    '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.13a.5.5 0 0 1 .96 0l1.58 6.13a2 2 0 0 0 1.44 1.44l6.13 1.58a.5.5 0 0 1 0 .96l-6.13 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.13a.5.5 0 0 1-.96 0z"/>',
} as const;

export type ImeIkone = keyof typeof POTI;

/** Imena vseh ikon (za teste). */
export const IMENA_IKON = Object.keys(POTI) as ImeIkone[];

/**
 * Inline SVG ikona kot HTML niz. Velikost nadzira CSS (`.ikona` = 1.125em), barvo pa `color` starša.
 * `razred` doda dodatne razrede (npr. `ikona-znak` za debelejšo potezo v znakih stanja).
 */
export function ikona(ime: ImeIkone, razred = ''): string {
  return (
    `<svg class="ikona${razred ? ` ${razred}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
    `stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">` +
    `${POTI[ime]}</svg>`
  );
}
