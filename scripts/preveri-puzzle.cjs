// Združljivostni ovoj: preverba je preseljena v scripts/preveri-naloge.mjs (vse naloge, BOM, ID-ji,
// šumniki, zvok; ista normaliziraj() kot src/preverjanje.ts). Ukaz `node scripts/preveri-puzzle.cjs`
// iz starejših navodil še vedno deluje in vrne isto izhodno kodo. Priporočeno: npm run preveri:naloge
import('./preveri-naloge.mjs').then(
  (m) => m.zazeni(),
  (e) => {
    console.error(e);
    process.exitCode = 1;
  },
);
