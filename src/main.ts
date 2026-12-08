import './pisave.css';
import './style.css';
import { naloziNaloge } from './data';
import { ikona } from './ikone';
import type { Naloga, Raven, TipNaloge } from './types';
import { jePravilno, normaliziraj, sprejemljiviOdgovori } from './preverjanje';
import { preberiNapredek, shraniNapredek, pobrisiNapredek, type Napredek, type Rezultat } from './napredek';
import { primerjajNarek, steviloBesed, type DelPrimerjave, type IzidNareka } from './narek';
import {
  IZHODISCA,
  SKUPNE_KLJUKICE,
  OZNAKE_CILJA,
  poIdIzhodisca,
  vseKljukice,
  prestejBesede,
  oblikaBesed,
  ocenaCilja,
  preberiStanje,
  shraniStanje,
  pobrisiStanje,
  preberiIzbrano,
  shraniIzbrano,
  preklopiKljukico,
  type Izhodisce,
  type Kljukica,
  type Shramba,
  type StanjePisanja,
} from './pisanje';
import {
  imePodrocja,
  namigPodrocja,
  jeSestavljanka,
  podrocjaSestavljank,
  bazenSestavljank,
  premesaj,
  uravnotezenIzbor,
  steviloZaKviz,
  stanjeVsehPodrocij,
  preklopiPodrocje,
  preklopiVsa,
  preberiIzbor,
  shraniIzbor,
  opisIzboraPodrocij,
  oblikaPoStevilu,
  type ShrambaIzbora,
} from './sestavljanke';

const app = document.querySelector<HTMLDivElement>('#app')!;

/* ---------- pomožno ---------- */

const ZNAKI: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ZNAKI[c]);

const KATEGORIJE: Record<string, string> = {
  vezljivost_in_predlogi: 'Vezljivost',
  rodilnik_zanikanja: 'Rodilnik zanikanja',
  frazeologija_in_pregovori: 'Frazeologija',
  glagolski_vid: 'Glagolski vid',
  dvojina: 'Dvojina',
  skladnja_in_slog: 'Skladnja',
  slog_in_sopomenke: 'Slog',
  prakticna_besedila: 'Praktična besedila',
  pravopis: 'Pravopis',
};
const oznakaKategorije = (k: string) =>
  KATEGORIJE[k] ?? (k.charAt(0).toUpperCase() + k.slice(1)).replaceAll('_', ' ');

const TIPI: Record<TipNaloge, string> = {
  izbira: 'Izbira',
  vnos: 'Vnos',
  popravek_napake: 'Popravek napake',
  parafraza: 'Parafraza',
  stavcni_puzzle: 'Sestavi poved',
  razvrsti_dele: 'Uredi dopis',
};

const VRZEL = /_{3,}/;
const steviloVrzeli = (n: Naloga) => n.kontekst.split(VRZEL).length - 1;

/* ---------- stanje ---------- */

let naloge: Naloga[] = [];
let napredek: Napredek = preberiNapredek();
const osnutki = new Map<string, string>(); // trenutni (še nepreverjeni) odgovori
const sestavljanja = new Map<string, number[]>(); // stavcni_puzzle: indeksi v n.moznosti, v vrstnem redu izbire
const odprteRazlage = new Set<string>();
let filter = 'vse';
let tipFilter: 'vse' | TipNaloge = 'vse';
let samoOdprte = false; // »Samo nerešene / napačne«; vsi trije filtri se kombinirajo
let filtriOdprti = false; // zloženi filtri pod 1024 px; na namizju so v stranski letvi vedno vidni

/* Raven (B2 / vse): krovni filter nad kategorijo, tipom in stanjem; velja za seznam in kviz.
   Izbira se zapomni v brskalniku. */
const KLJUC_RAVEN = 'aljona-c1:raven';
type RavenFilter = 'vse' | Raven;
let ravenFilter: RavenFilter = (() => {
  try {
    const v = localStorage.getItem(KLJUC_RAVEN);
    return v === 'B2' || v === 'C1' ? v : 'vse';
  } catch {
    return 'vse';
  }
})();
const vRavni = (n: Naloga) => ravenFilter === 'vse' || n.raven === ravenFilter;
/** Vse naloge izbrane ravni: osnova za statistiko, števce in filtre. */
const naRavni = () => naloge.filter(vRavni);

/* UI besedila za izbiro ravni: nadomestna, za jezikovni pregled (Codex). */
/* Izbirnik je enovrstični segmentni preklopnik »Vse | B2 | C1« (posvet 12, K3); polni nazivi so v
   aria-label in title, pomen »Vse« (= B2 + C1) pa pove vidna oznaka izbirnika. */
const BESEDILA_RAVEN = {
  skupina: 'Raven nalog',
  skupinaPojasnilo: 'Vse = B2 + C1',
  kratko: { vse: 'Vse', B2: 'B2', C1: 'C1' } as Record<RavenFilter, string>,
  polno: { vse: 'Vse ravni: B2 + C1', B2: 'Samo B2', C1: 'Samo C1' } as Record<RavenFilter, string>,
  nadnaslov: { vse: 'Ravni B2 in C1', B2: 'Raven B2', C1: 'Raven C1' } as Record<RavenFilter, string>,
};
const NALOGE_OBLIKE = ['naloga', 'nalogi', 'naloge', 'nalog'] as const;

/** Način »Osredotočena vaja«: ena naloga naenkrat, lastni rezultati (ločeni od seznama). */
interface Kviz {
  ids: string[];
  indeks: number;
  rezultati: Map<string, Rezultat>;
  izbor: string; // opis filtra, iz katerega so naloge
  koncan: boolean;
}
/** 'sestavljanke': kviz »Sestavi poved«. Brez zagnanega kviza (`kviz === null`) prikaže izbirnik
    slovničnih področij; kviz vzame nerešene sestavljanke iz izbranih področij (neodvisno od filtrov seznama).
    'narek': »🎧 Narek« z lastnim stanjem (ne piše v napredek).
    'pisanje': »✍️ Pisanje (samopregled)« — osnutki v lastnem localStorage, ne piše v napredek. */
type Pogled = 'seznam' | 'kviz' | 'sestavljanke' | 'narek' | 'pisanje';
let pogled: Pogled = 'seznam';
let kviz: Kviz | null = null;
const VELIKOST_KVIZA = 10;
const vKvizu = () => (pogled === 'kviz' || pogled === 'sestavljanke') && !!kviz && !kviz.koncan;
/** Bazen kviza »Sestavi poved«: vse sestavljanke, ki še niso rešene pravilno (ne glede na filtre in raven). */
const nereseneSestavljanke = () => naloge.filter((n) => n.tip_naloge === 'stavcni_puzzle' && !napredek[n.id]?.pravilno);
const KONEC_SESTAVLJANK = 'To je to, naredila si vse.';

/* Izbirnik področij za »Sestavi poved« (H15): področja = kategorije sestavljank (napolni zagon()).
   Izbor se hrani v `sestavljanke-izbor.v1`; »Vključi že rešene« velja le v tej seji. */
let sestPodrocja: string[] = [];
let sestIzbor: string[] = [];
let sestVkljuciResene = false;
const IZCRPAN_IZBOR = 'V izbranih področjih si rešila vse — dodaj področje ali vključi že rešene.';
const shrambaIzbora = (): ShrambaIzbora | null => {
  try {
    return localStorage;
  } catch {
    return null;
  }
};
const jeResenaPravilno = (n: Naloga) => !!napredek[n.id]?.pravilno;
/** Bazen kviza za trenutni izbor področij (in stikalo »Vključi že rešene«). */
const bazenIzbora = () => bazenSestavljank(naloge, sestIzbor, jeResenaPravilno, sestVkljuciResene);
/** Nerešene sestavljanke v izbranih področjih (ne glede na stikalo). */
const nereseneVIzboru = () => bazenSestavljank(naloge, sestIzbor, jeResenaPravilno, false);
/** Rezultat, ki velja v trenutnem pogledu: v kvizu šteje le odgovor iz tega kviza. */
const rezultatZa = (n: Naloga): Rezultat | undefined => (vKvizu() ? kviz!.rezultati.get(n.id) : napredek[n.id]);

const poId = (id: string | undefined) => naloge.find((n) => n.id === id);
const trenutniOdgovor = (n: Naloga) => rezultatZa(n)?.odgovor ?? osnutki.get(n.id) ?? '';
/** Ali je pri nalogi kaj za ponastaviti (rezultat v trenutnem pogledu, osnutek ali odprta razlaga)? */
const imaStanje = (n: Naloga) => !!rezultatZa(n) || !!osnutki.get(n.id)?.trim() || odprteRazlage.has(n.id);
const jeOdprta = (n: Naloga) => !napredek[n.id]?.pravilno; // nerešena ali napačna
const vKategoriji = (n: Naloga) => filter === 'vse' || n.kategorija === filter;
const vTipu = (n: Naloga) => tipFilter === 'vse' || n.tip_naloge === tipFilter;

/* ---------- sestavljanje povedi (stavcni_puzzle) ---------- */

/* razvrsti_dele (»Uredi dopis«): vsaka sestavina je »Oznaka::besedilo« (delitev pri PRVEM »::«).
   Oznaka je vezana na vsebino sestavine in se pokaže šele po preverjanju; v odgovor gre samo besedilo. */
const jeRazvrsti = (n: Naloga) => n.tip_naloge === 'razvrsti_dele';
const LOCILO_DELOV = '\n\n';
function razcleniDel(m: string): { oznaka: string; besedilo: string } {
  const i = m.indexOf('::');
  return i < 0 ? { oznaka: '', besedilo: m } : { oznaka: m.slice(0, i).trim(), besedilo: m.slice(i + 2) };
}
const besediloDela = (n: Naloga, i: number) => razcleniDel(n.moznosti[i] ?? '').besedilo.trim();

/** Rekonstrukcija zaporedja delov iz zapisanega odgovora (zaporedje besedil, ločenih s prazno vrstico).
    Najdaljše ujemanje najprej, ker je lahko besedilo enega dela začetek drugega. */
function deliIzOdgovora(n: Naloga, odgovor: string): number[] {
  const izbor: number[] = [];
  let ostanek = odgovor.replace(/\r\n?/g, '\n').trim();
  while (ostanek) {
    let najboljsi = -1;
    n.moznosti.forEach((_, j) => {
      const b = besediloDela(n, j);
      if (b && !izbor.includes(j) && ostanek.startsWith(b) && (najboljsi < 0 || b.length > besediloDela(n, najboljsi).length))
        najboljsi = j;
    });
    if (najboljsi < 0) break; // neujemajoči ostanek tiho izpustimo
    izbor.push(najboljsi);
    ostanek = ostanek.slice(besediloDela(n, najboljsi).length).trimStart();
  }
  return izbor;
}

/** Vrednost osnutka: sestavine, ločene s presledki (normalizacija v preverjanje.ts poenoti presledke pred ločili).
    Pri »Uredi dopis« besedila delov, ločena s prazno vrstico (normalizacija jo spremeni v presledek). */
const zdruziSestavine = (n: Naloga, izbor: number[]) =>
  jeRazvrsti(n)
    ? izbor.map((i) => besediloDela(n, i)).join(LOCILO_DELOV)
    : izbor.map((i) => n.moznosti[i]).join(' ');
/** Za prikaz: brez presledka pred vejico in dvopičjem. */
const brezPresledkaPredLocilom = (s: string) => s.replace(/\s+([,:])/g, '$1');
const koncnoLocilo = (n: Naloga) => n.pravilni_odgovor.match(/[.!?…]+$/)?.[0] ?? '';
const prikazSestave = (n: Naloga, izbor: number[]) =>
  brezPresledkaPredLocilom(zdruziSestavine(n, izbor)) + koncnoLocilo(n);
/** Zapisan odgovor za prikaz (»Vaš odgovor«, povzetek kviza); pri drugih tipih nespremenjen. */
const prikazOdgovora = (n: Naloga, odgovor: string) =>
  n.tip_naloge === 'stavcni_puzzle' ? brezPresledkaPredLocilom(odgovor) + koncnoLocilo(n) : odgovor;

/** Trenutni izbor sestavin; če ga ni (npr. po osvežitvi strani), ga rekonstruira iz zapisanega odgovora. */
function sestava(n: Naloga, odgovor: string): number[] {
  const obstojeci = sestavljanja.get(n.id);
  if (obstojeci) return obstojeci;
  if (jeRazvrsti(n)) {
    const deli = deliIzOdgovora(n, odgovor);
    sestavljanja.set(n.id, deli);
    return deli;
  }
  const izbor: number[] = [];
  for (const del of odgovor.split(/\s+/)) {
    if (!del) continue;
    const i = n.moznosti.findIndex((m, j) => m === del && !izbor.includes(j));
    if (i >= 0) izbor.push(i); // neujemajoče dele tiho izpustimo
  }
  sestavljanja.set(n.id, izbor);
  return izbor;
}

/* ---------- tema (svetla / temna) ---------- */

const KLJUC_TEMA = 'aljona-c1:tema';
type Tema = 'light' | 'dark';

function trenutnaTema(): Tema {
  const t = document.documentElement.dataset.theme;
  if (t === 'light' || t === 'dark') return t;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function gumbTema(): string {
  const temna = trenutnaTema() === 'dark';
  const opis = temna ? 'Preklopi na svetli način' : 'Preklopi na temni način';
  return `
    <button type="button" id="gumb-tema" class="gumb gumb-tih gumb-mali" data-akcija="tema"
            aria-label="${opis}" title="${opis}">
      ${ikona(temna ? 'sonce' : 'luna')}
      <span class="hidden sm:inline">${temna ? 'Svetlo' : 'Temno'}</span>
    </button>`;
}

/** Barva papirja za brskalnikovo vrstico (enako kot --bg v style.css in v index.html). */
const BARVA_PAPIRJA: Record<Tema, string> = { light: '#F7F4EE', dark: '#161412' };

/** Ročno izbrana tema velja tudi za meta color-scheme in theme-color (sicer bi sledila sistemu). */
function uveljaviMetaTeme(tema: Tema) {
  document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', tema);
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', BARVA_PAPIRJA[tema]));
}

function preklopiTemo() {
  const nova: Tema = trenutnaTema() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nova;
  uveljaviMetaTeme(nova);
  try {
    localStorage.setItem(KLJUC_TEMA, nova);
  } catch {
    /* tema velja do osvežitve */
  }
  const gumb = document.getElementById('gumb-tema');
  if (gumb) {
    gumb.outerHTML = gumbTema();
    document.getElementById('gumb-tema')?.focus();
  }
}

// Če uporabnik teme ni izbral ročno, gumb sledi sistemski nastavitvi.
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  const gumb = document.getElementById('gumb-tema');
  if (gumb && !document.documentElement.dataset.theme) gumb.outerHTML = gumbTema();
});

/* ---------- izbor nalog po filtrih ---------- */

/** Naloge, ki ustrezajo vsem trem filtrom (seznam jih prikaže, kviz izbira med njimi). */
const izbraneNaloge = () => naRavni().filter((n) => vKategoriji(n) && vTipu(n) && (!samoOdprte || jeOdprta(n)));
/** Izbor raven + kategorija + tip, NE glede na stikalo »samo nerešene« (za »Ponastavi rezultate«). */
const izborBrezStanja = () => naRavni().filter((n) => vKategoriji(n) && vTipu(n));

function opisIzbora(zStanjem = true): string {
  const aktivni = [
    ravenFilter !== 'vse' ? ravenFilter : '',
    filter !== 'vse' ? oznakaKategorije(filter) : '',
    tipFilter !== 'vse' ? TIPI[tipFilter] : '',
    samoOdprte && zStanjem ? 'samo nerešene' : '',
  ].filter(Boolean);
  return aktivni.length ? aktivni.join(' · ') : 'vse naloge';
}

/** »Ponastavi rezultate (N)«: N = število nalog z rezultatom v izboru raven + kategorija + tip.
 *  Isti gumb je v plošči (seznam) in pod nalogo v kvizu. */
function gumbPonastaviIzbor(): string {
  const st = izborBrezStanja().filter((n) => napredek[n.id]).length;
  const izbor = opisIzbora(false);
  const opis = `Izbriše shranjene rezultate nalog v izboru: ${izbor}. Filter »samo nerešene« pri tem ne velja.`;
  const dostopno = `Ponastavi rezultate. Število nalog s shranjenim rezultatom: ${st}. Izbor: ${izbor}.`;
  return `
    <button type="button" class="gumb gumb-tih gumb-mali" data-akcija="ponastavi-izbor"
            title="${esc(opis)}" aria-label="${esc(dostopno)}" ${st ? '' : 'disabled'}>
      ${ikona('znova')} Ponastavi rezultate (${st})
    </button>`;
}

/* ---------- izris: plošča na vrhu ---------- */

function plosca(): string {
  // Statistika, števci in seznam kategorij veljajo za izbrano raven (zato zakrije modulski `naloge`).
  const naloge = naRavni();
  const resene = naloge.filter((n) => napredek[n.id]);
  const pravilne = resene.filter((n) => napredek[n.id].pravilno).length;
  const uspesnost = resene.length ? `${Math.round((pravilne / resene.length) * 100)} %` : '– %';
  const delez = naloge.length ? (resene.length / naloge.length) * 100 : 0;

  const kategorije = [...new Set(naloge.map((n) => n.kategorija))];
  const cip = (akcija: string, vrednost: string, oznaka: string, st: number, aktiven: boolean) => `
    <button type="button" class="cip" data-akcija="${akcija}" data-vrednost="${esc(vrednost)}" aria-pressed="${aktiven}">
      ${aktiven ? ikona('kljukica') : ''}${esc(oznaka)} <span class="cip-st">${st}</span>
    </button>`;
  // Števci: kategorije so osnovni nivo (vse naloge), tipi štejejo znotraj izbrane kategorije,
  // stikalo za odprte pa znotraj kategorije in tipa, torej toliko, kolikor se bo prikazalo.
  const vKat = naloge.filter(vKategoriji);
  const tipi = Object.keys(TIPI) as TipNaloge[];


  return `
    <h2 class="plosca-naslov">Napredek</h2>
    <div class="statistika">
      <p class="stat-besedilo" aria-live="polite">
        <span class="stat-del"><strong>Rešeno:</strong> ${resene.length} / ${naloge.length}</span>
        <span class="stat-del"><strong>Uspešnost:</strong> ${uspesnost}</span>
        <span class="stat-del">
          <span class="stat-st stat-ok">${ikona('kljukica', 'ikona-znak')}<span class="sr-only">pravilno:</span> ${pravilne}</span>
          <span class="stat-st stat-napaka">${ikona('klicaj', 'ikona-znak')}<span class="sr-only">napačno:</span> ${resene.length - pravilne}</span>
        </span>
      </p>
      <div class="napredek-trak" role="progressbar" aria-label="Delež rešenih nalog"
           aria-valuemin="0" aria-valuemax="${naloge.length}" aria-valuenow="${resene.length}">
        <span style="width:${delez}%"></span>
      </div>
      ${gumbPonastaviIzbor()}
    </div>
    ${kvizGumbi()}
    <button type="button" class="filtri-preklop" data-akcija="filtri" aria-expanded="${filtriOdprti}" aria-controls="filtri">
      <span class="font-semibold">Filtri seznama</span>
      <span class="filtri-povzetek">${esc(opisIzbora())} (${izbraneNaloge().length})</span>
      ${ikona('puscicaDol', 'filtri-puscica')}
    </button>
    <div id="filtri" class="filtri" data-odprto="${filtriOdprti}">
        <h2 class="plosca-naslov plosca-naslov-filtri">Filtri seznama</h2>
        <nav class="vrsta-filtrov" aria-label="Filter po kategoriji">
          <span class="vrsta-oznaka">Kategorija</span>
          <div class="vrsta-cipi">
            ${cip('filter', 'vse', 'Vse', naloge.length, filter === 'vse')}
            ${kategorije
              .map((k) => cip('filter', k, oznakaKategorije(k), naloge.filter((n) => n.kategorija === k).length, filter === k))
              .join('')}
          </div>
        </nav>
        <nav class="vrsta-filtrov" aria-label="Filter po tipu naloge">
          <span class="vrsta-oznaka">Tip</span>
          <div class="vrsta-cipi">
            ${cip('tip', 'vse', 'Vse', vKat.length, tipFilter === 'vse')}
            ${tipi.map((t) => cip('tip', t, TIPI[t], vKat.filter((n) => n.tip_naloge === t).length, tipFilter === t)).join('')}
          </div>
        </nav>
        <nav class="vrsta-filtrov" aria-label="Filter po stanju">
          <span class="vrsta-oznaka">Stanje</span>
          <div class="vrsta-cipi">
            <button type="button" class="cip cip-stanje" data-akcija="samo-odprte" aria-pressed="${samoOdprte}">
              ${ikona(samoOdprte ? 'kljukica' : 'krog')}Samo nerešene / napačne
              <span class="cip-st">${vKat.filter((n) => vTipu(n) && jeOdprta(n)).length}</span>
            </button>
          </div>
        </nav>
    </div>`;
}

/* ---------- izris: kartica naloge ---------- */

/** Znaka stanja v obarvanem krogcu (poleg barve vedno tudi oblika: ✓ oziroma !). */
const ZNAK_OK = ikona('kljukica', 'ikona-znak');
const ZNAK_NAPAKA = ikona('klicaj', 'ikona-znak');

function vrzel(i: number, besedilo: string, napacno = false): string {
  return besedilo
    ? `<span class="vrzel vrzel-polna${napacno ? ' vrzel-napacna' : ''}" data-vrzel="${i}">${esc(besedilo)}</span>`
    : `<span class="vrzel" data-vrzel="${i}" aria-label="vrzel">&nbsp;</span>`;
}

function vstavkiZaVrzeli(n: Naloga, odgovor: string): string[] {
  return steviloVrzeli(n) > 1 ? odgovor.split(';').map((s) => s.trim()) : [odgovor.trim()];
}

/* ---------- branje povedi (speechSynthesis, sl-SI) ---------- */
const ttsNaVoljo = typeof window !== 'undefined' && 'speechSynthesis' in window;
const besediloZaBranje = (n: Naloga): string => {
  if (n.tip_naloge === 'stavcni_puzzle') return n.pravilni_odgovor;
  const stVrzeli = steviloVrzeli(n);
  if (!stVrzeli) return n.pravilni_odgovor; // parafraza / popravek napake: beri pravilno poved (gumb je viden šele po pravilni rešitvi)
  const vstavki = vstavkiZaVrzeli(n, n.pravilni_odgovor);
  return n.kontekst.split(VRZEL).map((d, i) => d + (i < vstavki.length ? vstavki[i] : '')).join('');
};
let trenutniZvok: HTMLAudioElement | null = null;
let stevecBranja = 0; // prepreči, da bi zapoznel padec nazaj prekril novejši klik

function ustaviBranje() {
  if (trenutniZvok) {
    trenutniZvok.pause();
    trenutniZvok = null;
  }
  if (ttsNaVoljo) window.speechSynthesis.cancel();
}

/** Najprej predposneti `public/audio/<id>.mp3`; če ga ni, tiho pade nazaj na speechSynthesis.
    `hitrost` < 1 upočasni predvajanje (narek: 0.8×). */
function izgovori(n: Naloga, hitrost = 1) {
  ustaviBranje();
  const moj = ++stevecBranja;
  const zvok = new Audio(`${import.meta.env.BASE_URL}audio/${encodeURIComponent(n.id)}.mp3`);
  // nalaganje ponastavi playbackRate na defaultPlaybackRate, zato nastavimo oboje
  zvok.defaultPlaybackRate = hitrost;
  zvok.playbackRate = hitrost;
  trenutniZvok = zvok;
  let padel = false;
  const padecNazaj = () => {
    if (padel || moj !== stevecBranja) return;
    padel = true;
    zvok.pause();
    if (trenutniZvok === zvok) trenutniZvok = null;
    izgovoriSinteza(n, hitrost);
  };
  zvok.addEventListener('error', padecNazaj, { once: true });
  zvok.play().catch(padecNazaj);
}

function izgovoriSinteza(n: Naloga, hitrost = 1) {
  if (!ttsNaVoljo) return;
  const s = window.speechSynthesis;
  s.cancel();
  const u = new SpeechSynthesisUtterance(besediloZaBranje(n));
  u.lang = 'sl-SI';
  u.rate = 0.95 * hitrost;
  const glas = s.getVoices().find((v) => v.lang?.toLowerCase().startsWith('sl'));
  if (glas) u.voice = glas;
  s.speak(u);
}

/* ---------- praktična besedila (dopisi) ---------- */
const KAT_DOPIS = 'prakticna_besedila';
/** Dopis: kategorija praktičnih besedil ali večvrstični kontekst (prelomi se ohranijo). */
const jeDopis = (n: Naloga) => n.kategorija === KAT_DOPIS || n.kontekst.includes('\n');
/** Vrstica »Zadeva: …« iz dopisa (brez oznake), če obstaja. */
const zadevaDopisa = (n: Naloga): string | undefined =>
  n.kontekst.match(/^[ \t]*zadeva:[ \t]*(.+)$/im)?.[1]?.trim() || undefined;

/** Dopis z ohranjenimi prelomi; vrzeli ostanejo na svojem mestu, vrstica »Zadeva:« je poudarjena.
    Oznak delov (glava, naslovnik …) namenoma ne izrisujemo (Stopnja A). */
/* Blaga Stopnja B: glava pošiljatelja in naslovnika (vse pred vrstico »Zadeva:«) je na telefonu
   zložena v <details>, na namizju odprta. Stanje odprtosti se zapomni po nalogi, ker se kartica ob
   vsaki izbiri ali preverjanju izriše na novo. */
const odprteGlave = new Map<string, boolean>();
const sirokZaslon = () => matchMedia('(min-width: 640px)').matches;

/** Razdeli dopis na glavo (pred »Zadeva:«) in preostanek. Glave ne zložimo, če je ni, če vsebuje
    vrzel ali če gre za popravek napake (napaka je lahko tudi v glavi). */
function razdeliDopis(n: Naloga, besedilo: string): { glava: string; ostalo: string } {
  const m = /^[ \t]*zadeva:/im.exec(besedilo);
  const glava = m ? besedilo.slice(0, m.index).trim() : '';
  if (!glava || VRZEL.test(glava) || n.tip_naloge === 'popravek_napake') return { glava: '', ostalo: besedilo };
  return { glava, ostalo: besedilo.slice(m!.index) };
}

function dopisHtml(n: Naloga, odgovor: string, napacno: boolean): string {
  const { glava, ostalo } = razdeliDopis(n, n.kontekst.replace(/\r\n?/g, '\n').trim());
  // glava nima vrzeli, zato se indeksi vrzeli v preostanku ujemajo z indeksi celotnega konteksta
  const deli = ostalo.split(VRZEL);
  const vstavki = deli.length > 1 ? vstavkiZaVrzeli(n, odgovor) : [];
  const telo = deli
    .map((del, i) => esc(del) + (i < deli.length - 1 ? vrzel(i, vstavki[i] ?? '', napacno) : ''))
    .join('')
    .replace(/(^|\n)([ \t]*zadeva:[^\n]*)/gi, '$1<strong class="dopis-zadeva">$2</strong>');
  const oznaka =
    deli.length === 1 && n.tip_naloge === 'popravek_napake' ? '<span class="kontekst-oznaka">Besedilo z napako</span>' : '';
  const odprto = odprteGlave.get(n.id) ?? sirokZaslon();
  const glavaHtml = glava
    ? `<details class="dopis-glava-detajl" data-glava="${esc(n.id)}"${odprto ? ' open' : ''}><summary>Podatki pošiljatelja in naslovnika</summary><div class="dopis-telo dopis-glava">${esc(glava)}</div></details>`
    : '';
  // brez presledkov ali prelomov okrog telesa, ker white-space: pre-line ohrani vsak prelom
  return `<div class="kontekst kontekst-dopis">${oznaka}${glavaHtml}<div class="dopis-telo">${telo}</div></div>`;
}

/** Ali ima besedilo več kot eno poved (več kot eno končno ločilo . ! ? …, ki mu sledi presledek ali konec). */
function jeVecPovedi(s: string): boolean {
  return (s.trim().match(/[.!?…]+[»"”')]*(?=\s|$)/g) ?? []).length > 1;
}

function kontekstHtml(n: Naloga, odgovor: string, napacno = false): string {
  // kontekst je prazen; sestavine so v odgovorHtml
  if (n.tip_naloge === 'stavcni_puzzle' || jeRazvrsti(n)) return '';
  if (jeDopis(n)) return dopisHtml(n, odgovor, napacno);
  const deli = n.kontekst.split(VRZEL);
  if (deli.length === 1) {
    const oznaka =
      n.tip_naloge === 'popravek_napake'
        ? 'Poved z napako'
        : jeVecPovedi(n.kontekst)
          ? 'Besedilo'
          : 'Izhodiščna poved';
    return `
      <blockquote class="kontekst kontekst-izhodisce">
        <span class="kontekst-oznaka">${oznaka}</span>${esc(n.kontekst)}
      </blockquote>`;
  }
  const vstavki = vstavkiZaVrzeli(n, odgovor);
  return `<p class="kontekst">${deli
    .map((del, i) => esc(del) + (i < deli.length - 1 ? vrzel(i, vstavki[i] ?? '', napacno) : ''))
    .join('')}</p>`;
}

/* ---------- »Uredi dopis« (razvrsti_dele) ---------- */

/** Pričakovana ureditev (indeksi v n.moznosti) iz pravilni_odgovor; prazno, če se ne da rekonstruirati v celoti. */
function pricakovaniDeli(n: Naloga): number[] {
  const deli = deliIzOdgovora(n, n.pravilni_odgovor);
  const sestavljeno = deli.map((i) => besediloDela(n, i)).join(LOCILO_DELOV);
  return normaliziraj(sestavljeno) === normaliziraj(n.pravilni_odgovor) ? deli : [];
}

function oznakaDelaHtml(n: Naloga, i: number): string {
  const { oznaka } = razcleniDel(n.moznosti[i] ?? '');
  return oznaka ? `<span class="del-oznaka">${esc(oznaka)}</span>` : '';
}

function urediDopisHtml(n: Naloga, odgovor: string, rez: Rezultat | undefined): string {
  if (!Array.isArray(n.moznosti) || !n.moznosti.length) {
    return '<p class="text-[var(--muted)]">Ta naloga nima delov dopisa.</p>';
  }
  const zaklenjeno = !!rez;
  const izbor = sestava(n, odgovor);
  // po preverjanju: ✓ / ! po položaju glede na pričakovano ureditev (pri pravilnem odgovoru — tudi
  // alternativnem — so vsi deli ✓); oznaka je vezana na vsebino sestavine, ne na položaj
  const pricakovano = zaklenjeno && !rez!.pravilno ? pricakovaniDeli(n) : [];
  const sestavljeno = izbor.length
    ? `<ol class="dopis-sestava">${izbor
        .map((idx, poz) => {
          const b = esc(besediloDela(n, idx));
          if (!zaklenjeno) {
            return `<li><button type="button" class="del-dopisa" data-akcija="sestavina-odstrani" data-pozicija="${poz}"
                       aria-label="Odstrani ${poz + 1}. del iz dopisa"><span class="del-besedilo">${b}</span></button></li>`;
          }
          const ok = rez!.pravilno || (pricakovano.length > 0 && besediloDela(n, pricakovano[poz] ?? -1) === besediloDela(n, idx));
          return `<li class="del-dopisa del-zaklenjen ${ok ? 'del-ok' : 'del-napaka'}">
                    <span class="del-glava"><span class="del-znak">${ikona(ok ? 'kljukica' : 'klicaj', 'ikona-znak')}</span>${oznakaDelaHtml(n, idx)}<span class="sr-only">${ok ? ' (na pravem mestu)' : ' (ni na pravem mestu)'}</span></span>
                    <span class="del-besedilo">${b}</span>
                  </li>`;
        })
        .join('')}</ol>`
    : '<p class="sestavljeno-prazno">Dotaknite se delov spodaj v vrstnem redu, v katerem si sledijo v dopisu …</p>';
  // ponujeni deli: enaka oblika za vse, brez oznak; po preverjanju jih ne prikazujemo več
  const ponujene = zaklenjeno
    ? ''
    : `<p class="sestavljanje-oznaka mt-4">Deli dopisa</p>
       <div class="dopis-deli" role="group" aria-label="Deli dopisa">${n.moznosti
         .map((_, idx) => {
           const off = izbor.includes(idx);
           return `<button type="button" class="del-dopisa" data-akcija="sestavina" data-vrednost="${idx}"
                           aria-label="Dodaj del v dopis${off ? ' (že dodan)' : ''}" ${off ? 'disabled' : ''}><span class="del-besedilo">${esc(besediloDela(n, idx))}</span></button>`;
         })
         .join('')}</div>`;
  return `
    <div class="sestavljanje">
      <p class="sestavljanje-oznaka">Vaš dopis (${izbor.length}/${n.moznosti.length})</p>
      ${sestavljeno}
      <p class="sr-only" role="status" aria-live="polite">Dodanih delov: ${izbor.length} od ${n.moznosti.length}.</p>
      ${ponujene}
      ${
        zaklenjeno
          ? ''
          : `<div class="mt-2 flex flex-wrap items-center justify-between gap-2">
               <p class="namig !mt-0">Dotaknite se dela, da ga dodate v dopis; dotaknite se dela v dopisu, da ga vrnete.</p>
               ${
                 izbor.length
                   ? `<button type="button" class="gumb gumb-tih gumb-mali" data-akcija="pocisti-sestavo">
                        ${ikona('krizec')} Počisti
                      </button>`
                   : ''
               }
             </div>`
      }
    </div>`;
}

/** Odziv ob napačni ureditvi: namesto dolgega niza zložljiv »Pokaži primer ureditve« po delih z oznakami. */
function odzivUrediDopis(n: Naloga): string {
  const deli = pricakovaniDeli(n);
  const primer = deli.length
    ? `<ol class="dopis-sestava">${deli
        .map(
          (i) => `<li class="del-dopisa del-zaklenjen"><span class="del-glava">${oznakaDelaHtml(n, i)}</span><span class="del-besedilo">${esc(besediloDela(n, i))}</span></li>`,
        )
        .join('')}</ol>`
    : `<p class="resitev del-besedilo">${esc(n.pravilni_odgovor)}</p>`;
  const drugih = (n.alternativni_odgovori ?? []).length;
  return `
    <div class="odziv odziv-napaka" role="status">
      <span class="odziv-znak">${ZNAK_NAPAKA}</span>
      <div class="min-w-0 flex-1 space-y-2">
        <p><strong>Ni povsem pravilno.</strong> Deli z znakom ! niso na pričakovanem mestu.</p>
        <details class="primer-ureditve">
          <summary>${ikona('dokument')} Pokaži primer ureditve</summary>
          ${primer}
          ${drugih ? `<p class="text-sm text-[var(--muted)]">Sprejemljivih je še ${drugih} drugih ureditev.</p>` : ''}
        </details>
      </div>
    </div>`;
}

function odgovorHtml(n: Naloga, odgovor: string, rez: Rezultat | undefined): string {
  const zaklenjeno = !!rez;

  if (jeRazvrsti(n)) return urediDopisHtml(n, odgovor, rez);

  if (n.tip_naloge === 'stavcni_puzzle') {
    if (!Array.isArray(n.moznosti) || !n.moznosti.length) {
      return '<p class="text-[var(--muted)]">Ta naloga nima sestavin.</p>';
    }
    const izbor = sestava(n, odgovor);
    const sestavljeno = izbor.length
      ? izbor
          .map((idx, poz) => {
            const b = esc(n.moznosti[idx]);
            return zaklenjeno
              ? `<span class="sestavina sestavina-zaklenjena">${b}</span>`
              : `<button type="button" class="sestavina" data-akcija="sestavina-odstrani" data-pozicija="${poz}"
                         aria-label="Odstrani »${b}« iz povedi">${b}</button>`;
          })
          .join('') + `<span class="sestavljeno-locilo" aria-hidden="true">${esc(koncnoLocilo(n))}</span>`
      : '<span class="sestavljeno-prazno">Dotaknite se besed spodaj …</span>';
    const ponujene = n.moznosti
      .map((m, idx) => {
        const b = esc(m);
        const off = zaklenjeno || izbor.includes(idx);
        return `<button type="button" class="sestavina" data-akcija="sestavina" data-vrednost="${idx}"
                        aria-label="Dodaj »${b}« v poved" ${off ? 'disabled' : ''}>${b}</button>`;
      })
      .join('');
    return `
      <div class="sestavljanje">
        <p class="sestavljanje-oznaka">Vaša poved</p>
        <div class="sestavljeno">${sestavljeno}</div>
        <p class="sr-only" role="status" aria-live="polite">${
          izbor.length ? `Trenutna poved: ${esc(prikazSestave(n, izbor))}` : 'Trenutna poved je prazna.'
        }</p>
        <div class="sestavine" role="group" aria-label="Sestavine">${ponujene}</div>
        ${
          zaklenjeno
            ? ''
            : `<div class="mt-2 flex flex-wrap items-center justify-between gap-2">
                 <p class="namig !mt-0">Dotaknite se besede, da jo dodate v poved; dotaknite se besede v povedi, da jo odstranite.</p>
                 ${
                   izbor.length
                     ? `<button type="button" class="gumb gumb-tih gumb-mali" data-akcija="pocisti-sestavo">
                          ${ikona('krizec')} Počisti
                        </button>`
                     : ''
                 }
               </div>`
        }
      </div>`;
  }

  if (n.tip_naloge === 'izbira') {
    const moznosti = n.moznosti
      .map((m, i) => {
        const izbrana = odgovor === m;
        let razred = '';
        let znak = String.fromCharCode(65 + i);
        let opis = '';
        if (rez) {
          if (jePravilno(n, m)) {
            razred = 'moznost-pravilna';
            znak = ZNAK_OK;
            opis = '<span class="sr-only"> (pravilna možnost)</span>';
          } else if (izbrana) {
            razred = 'moznost-napacna';
            znak = ZNAK_NAPAKA;
            opis = '<span class="sr-only"> (vaša izbira, napačna)</span>';
          } else {
            razred = 'moznost-zatemnjena';
          }
        }
        return `
          <button type="button" class="moznost ${razred}" data-akcija="izberi" data-vrednost="${esc(m)}"
                  aria-pressed="${izbrana}" ${zaklenjeno ? 'disabled' : ''}>
            <span class="moznost-crka" aria-hidden="true">${znak}</span>
            <span class="moznost-besedilo">${esc(m)}${opis}</span>
          </button>`;
      })
      .join('');
    return `<div class="grid gap-2 sm:grid-cols-2" role="group" aria-label="Možnosti">${moznosti}</div>`;
  }

  if (n.tip_naloge === 'vnos') {
    const vrzeli = steviloVrzeli(n);
    const ph = vrzeli > 1 ? Array(vrzeli).fill('oblika').join('; ') : 'Vpišite manjkajočo besedo ali zvezo …';
    return `
      <label class="sr-only" for="vnos-${esc(n.id)}">Vaš odgovor</label>
      <input type="text" id="vnos-${esc(n.id)}" class="vnos" data-vnos value="${esc(odgovor)}" placeholder="${esc(ph)}"
             autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" ${zaklenjeno ? 'readonly' : ''} />
      ${zaklenjeno ? '' : '<p class="namig">Tipka Enter preveri odgovor.</p>'}`;
  }

  const kaj = n.tip_naloge === 'parafraza' ? 'preoblikovano' : 'popravljeno';
  return `
    <label class="sr-only" for="vnos-${esc(n.id)}">Vaš odgovor</label>
    <textarea id="vnos-${esc(n.id)}" class="vnos vnos-dolg" data-vnos rows="3" placeholder="Vpišite celotno ${kaj} poved …"
              spellcheck="false" ${zaklenjeno ? 'readonly' : ''}>${esc(odgovor)}</textarea>
    ${
      zaklenjeno
        ? ''
        : `<div class="mt-2 flex flex-wrap items-center justify-between gap-2">
             <p class="namig !mt-0">Ctrl + Enter preveri odgovor.</p>
             <button type="button" class="gumb gumb-tih gumb-mali" data-akcija="vstavi">
               ${ikona('kopiraj')} Vstavi izhodiščno poved
             </button>
           </div>`
    }`;
}

function odzivHtml(n: Naloga, rez: Rezultat | undefined): string {
  if (!rez) return '';
  if (rez.pravilno) {
    return `
      <div class="odziv odziv-ok" role="status">
        <span class="odziv-znak">${ZNAK_OK}</span>
        <div><strong>Pravilno!</strong></div>
      </div>`;
  }
  if (jeRazvrsti(n)) return odzivUrediDopis(n);
  const [glavni, ...drugi] = sprejemljiviOdgovori(n);
  return `
    <div class="odziv odziv-napaka" role="status">
      <span class="odziv-znak">${ZNAK_NAPAKA}</span>
      <div class="min-w-0 space-y-2">
        <p><strong>Ni povsem pravilno.</strong></p>
        <p class="text-sm text-[var(--muted)]">Vaš odgovor: <s class="vas-odgovor">${esc(prikazOdgovora(n, rez.odgovor))}</s></p>
        <div>
          <p class="text-sm font-semibold">Pričakovana rešitev:</p>
          <p class="resitev">${esc(glavni)}</p>
        </div>
        ${
          drugi.length
            ? `<div>
                 <p class="text-sm font-semibold">Sprejemljive so tudi:</p>
                 <ul class="resitev-seznam">${drugi.map((d) => `<li class="resitev">${esc(d)}</li>`).join('')}</ul>
               </div>`
            : ''
        }
      </div>
    </div>`;
}

function razlagaHtml(n: Naloga): string {
  return odprteRazlage.has(n.id) ? razlagaSekcija(n) : '';
}

function razlagaSekcija(n: Naloga): string {
  return `
    <section class="razlaga" aria-label="Razlaga naloge ${esc(n.id)}">
      <div class="razlaga-blok">
        <h3>${ikona('zarnica')} Slovnična razlaga</h3>
        <p>${esc(n.slovnicna_razlaga)}</p>
      </div>
      <div class="razlaga-blok razlaga-pozor">
        <h3>${ikona('opozorilo')} Pozor: tipična napaka</h3>
        <p>${esc(n.tipicna_napaka)}</p>
      </div>
    </section>`;
}

function kartica(n: Naloga): string {
  const rez = rezultatZa(n);
  const odgovor = trenutniOdgovor(n);
  const razred = rez ? (rez.pravilno ? 'kartica-ok' : 'kartica-napaka') : '';
  const stanje = rez
    ? rez.pravilno
      ? `<span class="znacka znacka-ok">${ikona('kljukica', 'ikona-znak')} Pravilno</span>`
      : `<span class="znacka znacka-napaka">${ikona('klicaj', 'ikona-znak')} Napačno</span>`
    : '';
  const razlagaOdprta = odprteRazlage.has(n.id);
  // branje bi izdalo rešitev, zato je gumb pri vseh tipih viden šele po pravilnem odgovoru
  // pri dopisih bi bral celoten dopis (naslove, datume, IBAN), zato tam gumba ni
  const prikaziIzgovori = ttsNaVoljo && !!rez?.pravilno && n.kategorija !== KAT_DOPIS && !jeRazvrsti(n);

  const zadnjaVKvizu = vKvizu() && kviz!.indeks === kviz!.ids.length - 1;
  const gumbi = rez && vKvizu()
    ? `<button type="button" class="gumb gumb-glavni" data-akcija="naprej">
         ${zadnjaVKvizu ? `Zaključi kviz ${ikona('zastavica')}` : `Naslednja naloga ${ikona('puscicaDesno')}`}
       </button>`
    : rez
    ? `<button type="button" class="gumb ${rez.pravilno ? 'gumb-tih' : 'gumb-glavni'}" data-akcija="znova">
         ${ikona('znova')} ${rez.pravilno ? 'Reši znova' : 'Poskusi znova'}
       </button>`
    : `<button type="button" class="gumb gumb-glavni" data-akcija="preveri" ${odgovor.trim() ? '' : 'disabled'}>
         ${ikona('kljukica')} Preveri
       </button>`;

  return `
    <article class="kartica ${razred}" id="naloga-${esc(n.id)}" data-id="${esc(n.id)}">
      <header class="kartica-meta">
        <p class="meta-vrstica">
          <span class="meta-kat">${esc(oznakaKategorije(n.kategorija))}</span><span class="meta-locilo" aria-hidden="true">·</span><span class="meta-tip">${esc(TIPI[n.tip_naloge] ?? n.tip_naloge)}</span><span class="meta-locilo" aria-hidden="true">·</span><span class="meta-raven"><span class="sr-only">Raven </span>${esc(n.raven)}</span>
        </p>
        <span class="meta-desno">${stanje}<span class="meta-id" title="Oznaka naloge">${esc(n.id)}</span></span>
      </header>
      <p class="navodilo"><span class="sr-only">Navodilo: </span>${esc(n.navodilo)}</p>
      ${kontekstHtml(n, odgovor, rez ? !rez.pravilno : false)}
      <div class="mt-4">${odgovorHtml(n, odgovor, rez)}</div>
      ${odzivHtml(n, rez)}
      <div class="mt-4 flex flex-wrap gap-2">
        ${gumbi}
        ${prikaziIzgovori ? `<button type="button" class="gumb gumb-tih gumb-mali" data-akcija="izgovori" aria-label="Izgovori poved">${ikona('zvocnik')} Izgovori</button>` : ''}
        <button type="button" class="gumb gumb-tih" data-akcija="razlaga" aria-expanded="${razlagaOdprta}">
          ${ikona('zarnica')} ${razlagaOdprta ? 'Skrij razlago' : 'Prikaži razlago'}
        </button>
        <button type="button" class="gumb gumb-tih gumb-mali ml-auto self-center" data-akcija="ponastavi-nalogo"
                title="Izbriše odgovor in rezultat ter zapre razlago te naloge." aria-label="Ponastavi nalogo ${esc(n.id)}"
                ${imaStanje(n) ? '' : 'hidden'}>
          ${ikona('ponastavi')} Ponastavi nalogo
        </button>
      </div>
      ${razlagaHtml(n)}
    </article>`;
}

function seznam(): string {
  const izbor = naRavni().filter((n) => vKategoriji(n) && vTipu(n));
  const vidne = samoOdprte ? izbor.filter(jeOdprta) : izbor;
  if (vidne.length) return vidne.map(kartica).join('');
  return samoOdprte && izbor.length
    ? `<p class="prazen-seznam">${ikona('kljukica')} Vse naloge v tem izboru so rešene pravilno.</p>`
    : '<p class="prazen-seznam">Za izbrano kombinacijo kategorije in tipa še ni nalog.</p>';
}

/* ---------- izris: kviz (osredotočena vaja) ---------- */

/** Do 10 naključnih nalog iz trenutnega filtra; naloge iz prejšnjega kviza pridejo na vrsto zadnje. */
function zacniKviz() {
  const nabor = izbraneNaloge();
  const prej = new Set(kviz?.ids ?? []);
  const vrstni = [...premesaj(nabor.filter((n) => !prej.has(n.id))), ...premesaj(nabor.filter((n) => prej.has(n.id)))];
  const ids = vrstni.slice(0, VELIKOST_KVIZA).map((n) => n.id);
  for (const id of ids) {
    osnutki.delete(id);
    sestavljanja.delete(id);
    odprteRazlage.delete(id);
  }
  kviz = { ids, indeks: 0, rezultati: new Map(), izbor: opisIzbora(), koncan: false };
}

/** Do 10 sestavljank iz izbranih področij, uravnoteženo po področjih (krožno vzorčenje);
    privzeto le nerešene — pravilno rešene (napredek) bazen zmanjšajo. */
function zacniKvizSestavljanke() {
  const ids = uravnotezenIzbor(bazenIzbora(), VELIKOST_KVIZA).map((n) => n.id);
  for (const id of ids) {
    osnutki.delete(id);
    sestavljanja.delete(id);
    odprteRazlage.delete(id);
  }
  kviz = {
    ids,
    indeks: 0,
    rezultati: new Map(),
    izbor: opisIzboraPodrocij(sestIzbor, sestPodrocja, sestVkljuciResene),
    koncan: false,
  };
}

/** Po kvizu: osnutki in odprte razlage iz kviza ne smejo ostati v seznamu. */
function pospraviKviz() {
  for (const id of kviz?.ids ?? []) {
    osnutki.delete(id);
    sestavljanja.delete(id);
    odprteRazlage.delete(id);
  }
}

/** Skupno za kviz in narek: potek z rezultati po nalogah (za trak in glavo). */
interface PotekVaje {
  ids: string[];
  indeks: number;
  koncan: boolean;
  izbor: string;
  rezultati: Map<string, { pravilno: boolean }>;
}

function trakKviza(k: PotekVaje): string {
  const segmenti = k.ids
    .map((id, i) => {
      const r = k.rezultati.get(id);
      const trenutni = !k.koncan && i === k.indeks && !r;
      const razred = r ? (r.pravilno ? 'segment-ok' : 'segment-napaka') : trenutni ? 'segment-trenutni' : '';
      const opis = `Naloga ${i + 1}: ${r ? (r.pravilno ? 'pravilno' : 'napačno') : trenutni ? 'trenutna' : 'še ni rešena'}`;
      return `<li class="segment ${razred}" title="${opis}"><span class="sr-only">${opis}</span>${r ? ikona(r.pravilno ? 'kljukica' : 'klicaj', 'ikona-znak') : ''}</li>`;
    })
    .join('');
  return `<ol class="kviz-trak" aria-label="Potek kviza">${segmenti}</ol>`;
}

function kvizGlavaVsebina(k: PotekVaje): string {
  return `
    <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <p class="kviz-korak">Naloga <strong>${k.indeks + 1}</strong> / ${k.ids.length}</p>
      <p class="text-sm text-[var(--muted)]">Izbor: ${esc(k.izbor)}</p>
    </div>
    ${trakKviza(k)}`;
}

const besediloBazena = () => `Še nerešenih v izbranih področjih: ${nereseneVIzboru().length}`;

/** Po kvizu ni več nalog v izboru, drugod pa še so: kontekstno sporočilo namesto »naredila si vse«. */
function izcrpanIzborHtml(zNaslovom = true): string {
  return `
    <div class="povzetek-glava povzetek-izcrpan" role="status">
      <h2 ${zNaslovom ? 'id="povzetek-naslov" tabindex="-1" ' : ''}class="povzetek-rezultat">
        ${ikona('kljukica')} ${esc(IZCRPAN_IZBOR)}
      </h2>
      <p class="povzetek-sporocilo">Nerešenih sestavljank drugod: ${nereseneSestavljanke().length}.</p>
    </div>`;
}

/** Sporočilo, ko je izbor izčrpan: »vse rešeno« samo, če res ni nobene nerešene sestavljanke. */
const izcrpanoHtml = (zNaslovom = true) =>
  nereseneSestavljanke().length ? izcrpanIzborHtml(zNaslovom) : konecSestavljankHtml(zNaslovom);

const gumbSpremeniPodrocja = (glavni = false) => `
  <button type="button" class="gumb ${glavni ? 'gumb-glavni' : 'gumb-tih'}${glavni ? '' : ' gumb-mali'}" data-akcija="sest-izbirnik">
    ${ikona('sestavi')} Spremeni področja
  </button>`;

/** Zaključno sporočilo, ko v bazenu ni več nobene nerešene sestavljanke. */
function konecSestavljankHtml(zNaslovom = true): string {
  const vseh = naloge.filter((n) => n.tip_naloge === 'stavcni_puzzle').length;
  return `
    <div class="povzetek-glava" role="status">
      <h2 ${zNaslovom ? 'id="povzetek-naslov" tabindex="-1" ' : ''}class="povzetek-rezultat">
        ${ikona('pokal')} ${esc(KONEC_SESTAVLJANK)}
      </h2>
      <p class="povzetek-sporocilo">Vse sestavljanke (${vseh}) so rešene pravilno.</p>
    </div>`;
}

function sporociloZaUspeh(odstotek: number): string {
  if (odstotek === 100) return 'Popolno! Mojstrsko obvladaš raven C1.';
  if (odstotek >= 80) return 'Odlično znanje C1!';
  if (odstotek >= 60) return 'Dobro! Še malo vaje pri napakah spodaj.';
  if (odstotek >= 40) return 'Na pravi poti si. Preberi razlage in poskusi znova.';
  return 'Ne obupaj, vsaka napaka je korak naprej. Razlage so spodaj.';
}

function vrsticaPovzetka(n: Naloga, r: Rezultat | undefined, i: number): string {
  const ok = !!r?.pravilno;
  // pri dopisu bi prvih 160 znakov bila le glava pošiljatelja, zato povzamemo zadevo ali navodilo
  const izhodisce = jeDopis(n)
    ? (zadevaDopisa(n) ? `Zadeva: ${zadevaDopisa(n)}` : n.navodilo)
    : n.kontekst || n.pravilni_odgovor;
  const kratko = izhodisce.length > 160 ? `${izhodisce.slice(0, 160).trimEnd()} …` : izhodisce;
  return `
    <li class="povzetek-vrstica ${ok ? 'povzetek-ok' : 'povzetek-napaka'}">
      <span class="odziv-znak">${ok ? ZNAK_OK : ZNAK_NAPAKA}</span>
      <div class="min-w-0 flex-1">
        <p class="flex flex-wrap items-center gap-2 text-xs">
          <span class="font-semibold">${i + 1}.</span>
          <span class="font-mono text-[var(--muted)]">${esc(n.id)}</span>
          <span class="znacka znacka-tip">${esc(TIPI[n.tip_naloge] ?? n.tip_naloge)}</span>
          <span class="sr-only">${ok ? 'pravilno' : 'napačno'}</span>
        </p>
        <p class="povzetek-kontekst">${esc(kratko)}</p>
        ${
          ok
            ? `<p class="text-sm">Vaš odgovor: <span class="resitev">${esc(prikazOdgovora(n, r!.odgovor))}</span></p>`
            : `<p class="text-sm text-[var(--muted)]">Vaš odgovor: <s class="vas-odgovor">${esc(r ? prikazOdgovora(n, r.odgovor) : '–')}</s></p>
               <p class="text-sm">Pravilno: <span class="resitev">${esc(n.pravilni_odgovor)}</span></p>
               <details class="povzetek-razlaga">
                 <summary>${ikona('zarnica')} Prikaži razlago</summary>
                 ${razlagaSekcija(n)}
               </details>`
        }
      </div>
    </li>`;
}

function povzetekHtml(k: Kviz): string {
  const skupaj = k.ids.length;
  const pravilne = k.ids.filter((id) => k.rezultati.get(id)?.pravilno).length;
  const odstotek = Math.round((pravilne / skupaj) * 100);
  const sestavljanke = pogled === 'sestavljanke';
  const naslednji = sestavljanke ? steviloZaKviz(bazenIzbora().length, VELIKOST_KVIZA) : Math.min(VELIKOST_KVIZA, izbraneNaloge().length);
  return `
    <section class="povzetek" aria-labelledby="povzetek-naslov">
      ${sestavljanke && !naslednji ? izcrpanoHtml(false) : ''}
      <div class="povzetek-glava">
        <p class="kviz-oznaka">Kviz zaključen · ${esc(k.izbor)}</p>
        <h2 id="povzetek-naslov" class="povzetek-rezultat" tabindex="-1">
          <span class="povzetek-st">${pravilne} / ${skupaj}</span> pravilno
        </h2>
        <p class="povzetek-odstotek">${odstotek} % uspešnost</p>
        <p class="povzetek-sporocilo">${odstotek >= 80 ? ikona(odstotek === 100 ? 'pokal' : 'iskrice') : ''}${sporociloZaUspeh(odstotek)}</p>
        ${sestavljanke && naslednji ? `<p class="text-sm text-[var(--muted)]">${esc(besediloBazena())}</p>` : ''}
        ${trakKviza(k)}
      </div>
      <ol class="povzetek-seznam" aria-label="Pregled odgovorov">
        ${k.ids.map((id, i) => vrsticaPovzetka(poId(id)!, k.rezultati.get(id), i)).join('')}
      </ol>
      <div class="povzetek-gumbi">
        ${
          naslednji
            ? `<button type="button" class="gumb gumb-glavni" data-akcija="kviz-nov">
                 ${ikona('znova')} Nov kviz (${naslednji} ${naslednji === 1 ? 'naloga' : naslednji === 2 ? 'nalogi' : naslednji < 5 ? 'naloge' : 'novih nalog'})
               </button>`
            : ''
        }
        ${sestavljanke ? gumbSpremeniPodrocja(!naslednji) : ''}
        <button type="button" class="gumb gumb-tih" data-akcija="kviz-izhod">
          ${ikona('krizec')} Nazaj na celotno vadnico
        </button>
      </div>
    </section>`;
}

const gumbNazajNaVse = () => `
  <button type="button" class="gumb gumb-tih gumb-mali" data-akcija="kviz-izhod">
    ${ikona('puscicaLevo')} Nazaj na vse naloge
  </button>`;

function kvizHtml(): string {
  if (!kviz) return pogled === 'sestavljanke' ? izbirnikHtml() : '';
  return `
    <div class="kviz-vrh">
      ${gumbNazajNaVse()}
      ${pogled === 'sestavljanke' ? gumbSpremeniPodrocja() : ''}
    </div>
    ${kvizVsebina(kviz)}`;
}

/* ---------- izbirnik slovničnih področij (»🧩 Sestavi poved«) ---------- */

function izbirnikHtml(): string {
  return `
    <div class="kviz-vrh">${gumbNazajNaVse()}</div>
    <section id="izbirnik" class="izbirnik" aria-labelledby="izbirnik-naslov">${izbirnikVsebina()}</section>
    <p id="izbirnik-oznani" class="sr-only" role="status" aria-live="polite"></p>`;
}

const SESTAVLJANKE_OBLIKE = ['sestavljanka', 'sestavljanki', 'sestavljanke', 'sestavljank'] as const;

function izbirnikVsebina(): string {
  if (!sestPodrocja.length) {
    return `
      <h2 id="izbirnik-naslov" class="izbirnik-naslov" tabindex="-1">Sestavi poved</h2>
      <p>V bazi še ni sestavljank.</p>`;
  }
  const izbrana = new Set(sestIzbor);
  const sestavljanke = naloge.filter(jeSestavljanka);
  const stej = (k?: string) => {
    const v = k ? sestavljanke.filter((n) => n.kategorija === k) : sestavljanke;
    return { nereseno: v.filter((n) => !jeResenaPravilno(n)).length, vseh: v.length };
  };
  const stevec = ({ nereseno, vseh }: { nereseno: number; vseh: number }) =>
    `<span class="izbirnik-st"><span class="sr-only">nerešenih </span>${nereseno}<span aria-hidden="true"> / </span><span class="sr-only"> od </span>${vseh}</span>`;

  const stanje = stanjeVsehPodrocij(sestIzbor, sestPodrocja);
  const stIzbranih = sestPodrocja.filter((p) => izbrana.has(p)).length;
  const vsaZnak = stanje === 'vsa' ? '✓' : stanje === 'delno' ? '–' : '';
  const vsaOpis =
    stanje === 'vsa' ? 'vsa izbrana' : stanje === 'delno' ? `izbrana ${stIzbranih} / ${sestPodrocja.length}` : 'nobeno izbrano';

  const vrstice = sestPodrocja
    .map((k) => {
      const izbrano = izbrana.has(k);
      const namig = namigPodrocja(k);
      return `
        <li>
          <button type="button" class="izbirnik-vrstica" data-akcija="sest-podrocje" data-vrednost="${esc(k)}" aria-pressed="${izbrano}">
            <span class="izbirnik-znak" aria-hidden="true">${izbrano ? '✓' : ''}</span>
            <span class="izbirnik-besedilo">
              <span class="izbirnik-ime">${esc(imePodrocja(k))}</span>
              ${namig ? `<span class="izbirnik-namig">${esc(namig)}</span>` : ''}
            </span>
            ${stevec(stej(k))}
          </button>
        </li>`;
    })
    .join('');

  const razpolozljive = bazenIzbora().length;
  const n = steviloZaKviz(razpolozljive, VELIKOST_KVIZA);
  const status = !stIzbranih
    ? 'Izberi vsaj eno področje.'
    : !n
      ? IZCRPAN_IZBOR
      : `Na voljo: ${razpolozljive} ${oblikaPoStevilu(razpolozljive, SESTAVLJANKE_OBLIKE)}. ` +
        `Kviz jih vzame ${n}${stIzbranih > 1 ? ', enakomerno iz izbranih področij' : ''}.`;

  return `
    <h2 id="izbirnik-naslov" class="izbirnik-naslov" tabindex="-1">Sestavi poved — izberi slovnična področja</h2>
    <p class="izbirnik-uvod">Sestavljanka vadi besedni red v povedi. Izberi eno ali več področij;
      števec pri vsakem področju pove <strong>nerešene / vse</strong> sestavljanke.</p>
    <button type="button" class="izbirnik-vrstica izbirnik-vsa" data-akcija="sest-vsa"
            aria-pressed="${stanje === 'vsa' ? 'true' : stanje === 'delno' ? 'mixed' : 'false'}" data-stanje="${stanje}">
      <span class="izbirnik-znak" aria-hidden="true">${vsaZnak}</span>
      <span class="izbirnik-besedilo">
        <span class="izbirnik-ime">Vsa področja</span>
        <span class="izbirnik-namig">${esc(vsaOpis)}</span>
      </span>
      ${stevec(stej())}
    </button>
    <ul class="izbirnik-seznam" aria-label="Slovnična področja">${vrstice}</ul>
    <label class="izbirnik-stikalo">
      <input type="checkbox" data-sest-resene ${sestVkljuciResene ? 'checked' : ''}>
      <span>Vključi že rešene <span class="izbirnik-namig">(za ponavljanje)</span></span>
    </label>
    <div class="izbirnik-noga">
      <p id="izbirnik-status" class="izbirnik-status${n ? '' : ' izbirnik-status-prazno'}">${
        n ? '' : '<span aria-hidden="true">! </span>'
      }${esc(status)}</p>
      <button type="button" id="izbirnik-zacni" class="gumb gumb-glavni izbirnik-zacni" data-akcija="sest-zacni" ${n ? '' : 'disabled'}>
        ${ikona('predvajaj')} Začni kviz (${n})
      </button>
    </div>`;
}

/** Po spremembi izbora: ponovno izriše izbirnik, shrani izbor in vrne fokus na isti kontrolnik. */
function osveziIzbirnik(fokus: string) {
  const el = document.getElementById('izbirnik');
  if (!el) return;
  el.innerHTML = izbirnikVsebina();
  el.querySelector<HTMLElement>(fokus)?.focus({ preventScroll: true });
  // stalno živo območje (zunaj prerisanega dela), da bralnik zaslona prebere novo stanje
  const oznani = document.getElementById('izbirnik-oznani');
  const gumb = document.getElementById('izbirnik-zacni');
  const status = document.getElementById('izbirnik-status');
  const brezZnaka = (s: string | null | undefined) => (s ?? '').replace(/^[^\p{L}]+/u, '').trim();
  if (oznani) oznani.textContent = `${brezZnaka(gumb?.textContent)}. ${brezZnaka(status?.textContent)}`;
}

function spremeniIzbor(nov: string[], fokus: string) {
  sestIzbor = nov;
  shraniIzbor(shrambaIzbora(), sestIzbor);
  osveziIzbirnik(fokus);
}

function kvizVsebina(k: Kviz): string {
  if (!k.ids.length && pogled === 'sestavljanke') {
    return `
      ${izcrpanoHtml()}
      <div class="povzetek-gumbi mt-4">
        ${gumbSpremeniPodrocja(true)}
        <button type="button" class="gumb gumb-tih" data-akcija="kviz-izhod">${ikona('krizec')} Nazaj na celotno vadnico</button>
      </div>`;
  }
  if (!k.ids.length) {
    return `
      <div class="povzetek-glava">
        <p>V izboru »${esc(k.izbor)}« ni nalog za kviz. Spremenite filtre v pogledu »Vse naloge«.</p>
        <div class="povzetek-gumbi">
          <button type="button" class="gumb gumb-glavni" data-akcija="kviz-izhod">${ikona('krizec')} Nazaj na vadnico</button>
        </div>
      </div>`;
  }
  if (k.koncan) return povzetekHtml(k);
  return `
    <div id="kviz-glava" class="kviz-glava" tabindex="-1">${kvizGlavaVsebina(k)}</div>
    ${pogled === 'sestavljanke' ? `<p id="kviz-bazen" class="text-sm text-[var(--muted)]" role="status" aria-live="polite">${esc(besediloBazena())}</p>` : ''}
    ${kartica(poId(k.ids[k.indeks])!)}
    <div id="kviz-orodja" class="flex flex-wrap justify-center gap-2">${kvizOrodja()}</div>`;
}

function kvizOrodja(): string {
  return `
    ${pogled === 'sestavljanke' ? '' : gumbPonastaviIzbor()}
    <button type="button" class="gumb gumb-tih gumb-mali" data-akcija="kviz-izhod">
      ${ikona('krizec')} Prekini kviz
    </button>`;
}

/** Razdelek »Kviz« v stranski plošči: zagon splošnega kviza (po filtrih) ali kviza nerešenih sestavljank. */
function kvizGumbi(): string {
  const st = nereseneSestavljanke().length;
  return `
    <section class="plosca-kviz" aria-labelledby="plosca-kviz-naslov">
      <h2 id="plosca-kviz-naslov" class="plosca-naslov">Načini vadbe</h2>
      <div class="plosca-kviz-gumbi">
        <button type="button" class="gumb gumb-tih plosca-kviz-gumb" data-akcija="pogled" data-vrednost="kviz"
                title="Do ${VELIKOST_KVIZA} naključnih nalog iz trenutnega izbora filtrov">
          ${ikona('tarca')} <span>Splošni kviz (${VELIKOST_KVIZA} nalog)</span>
        </button>
        <button type="button" class="gumb gumb-tih plosca-kviz-gumb" data-akcija="pogled" data-vrednost="sestavljanke"
                title="Izberi slovnična področja in začni kviz iz sestavljank, ki še niso rešene pravilno">
          ${ikona('sestavi')} <span>Sestavi poved (<span data-st-sestavljank>${st}</span>)</span>
        </button>
        <button type="button" class="gumb gumb-tih plosca-kviz-gumb" data-akcija="pogled" data-vrednost="narek"
                title="Poslušajte kratko poved in jo zapišite; rezultati nareka se štejejo ločeno">
          ${ikona('slusalke')} <span>Narek (${VELIKOST_KVIZA} nalog)</span>
        </button>
        <button type="button" class="gumb gumb-tih plosca-kviz-gumb" data-akcija="pogled" data-vrednost="pisanje"
                title="Napišite uradno besedilo (120–160 besed) in ga sami preverite s kontrolnim seznamom">
          ${ikona('pero')} <span>Pisanje (samopregled)</span>
        </button>
      </div>
    </section>`;
}

/* ---------- »🎧 Narek« (predposneti .mp3, ločena statistika) ---------- */

/** Rezultat ene povedi v nareku; ne gre v `napredek`, ostane le v seji nareka. */
type NarekRezultat = IzidNareka & { odgovor: string };
interface Narek extends PotekVaje {
  rezultati: Map<string, NarekRezultat>;
}
let narek: Narek | null = null;
let narekOsnutek = '';
let narekPocasi = false; // 0.8× velja za vse povedi v seji
const NAREK_HITROST = 0.8;
const NAREK_NAJVEC_BESED = 15;

/** Kandidati za narek: krajše povedi s predposnetim zvokom (brez dopisov in »Uredi dopis«). */
const zaNarek = (n: Naloga) =>
  n.kategorija !== KAT_DOPIS && !jeRazvrsti(n) && !jeDopis(n) && steviloBesed(besediloZaBranje(n)) <= NAREK_NAJVEC_BESED;

/** Do 10 naključnih povedi izbrane ravni; povedi iz prejšnjega nareka pridejo na vrsto zadnje. */
function zacniNarek() {
  ustaviBranje();
  const nabor = naRavni().filter(zaNarek);
  const prej = new Set(narek?.ids ?? []);
  const vrstni = [...premesaj(nabor.filter((n) => !prej.has(n.id))), ...premesaj(nabor.filter((n) => prej.has(n.id)))];
  narek = {
    ids: vrstni.slice(0, VELIKOST_KVIZA).map((n) => n.id),
    indeks: 0,
    koncan: false,
    izbor: `Narek · ${ravenFilter === 'vse' ? 'vse ravni' : `raven ${ravenFilter}`}`,
    rezultati: new Map(),
  };
  narekOsnutek = '';
}

const narekTrenutna = () => (narek && !narek.koncan ? poId(narek.ids[narek.indeks]) : undefined);

function gumbHitrost(): string {
  return `
    <button type="button" id="narek-hitrost" class="gumb gumb-tih narek-hitrost" data-akcija="narek-hitrost"
            aria-pressed="${narekPocasi}" title="Predvajanje s hitrostjo ${NAREK_HITROST}× (počasneje)">
      ${ikona(narekPocasi ? 'kljukica' : 'merilnik')} Počasneje (${NAREK_HITROST}×)
    </button>`;
}

/** Primerjava besedo za besedo: vsaka napaka ima znak »!« in prečrtan zapis + krepko pravilno besedo (ne le barvo). */
function primerjavaHtml(deli: DelPrimerjave[]): string {
  const znak = (z: 'kljukica' | 'klicaj') => `<span class="nb-znak">${ikona(z, 'ikona-znak')}</span>`;
  return deli
    .map((d) => {
      switch (d.vrsta) {
        case 'ok':
          return `<span class="nb nb-ok">${znak('kljukica')}${esc(d.beseda)}</span>`;
        case 'zamenjava':
          return `<span class="nb nb-napaka">${znak('klicaj')}<s class="nb-vpis"><span class="sr-only">napisano </span>${esc(d.vpisano)}</s><span aria-hidden="true">→</span><strong class="nb-prav"><span class="sr-only">, pravilno </span>${esc(d.beseda)}</strong>${d.sumnik ? '<span class="nb-opis">(č, š, ž)</span>' : ''}</span>`;
        case 'manjka':
          return `<span class="nb nb-napaka">${znak('klicaj')}<span class="nb-opis">manjka</span><strong class="nb-prav nb-manjka">${esc(d.beseda)}</strong></span>`;
        case 'odvec':
          return `<span class="nb nb-napaka">${znak('klicaj')}<s class="nb-vpis">${esc(d.vpisano)}</s><span class="nb-opis">(odveč)</span></span>`;
      }
    })
    .join(' ');
}

function opombeLocilHtml(opombe: string[]): string {
  if (!opombe.length) return '';
  return `
    <div class="narek-opomba">
      <span class="narek-opomba-znak">${ikona('klicaj', 'ikona-znak')}</span>
      <div class="min-w-0">
        <p><strong>Besede so pravilne — preveri še ločila:</strong></p>
        <ul class="narek-opombe-seznam">${opombe.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
        <p class="text-xs text-[var(--muted)]">V tem ciklu ločila ne odbijajo točk.</p>
      </div>
    </div>`;
}

function narekOdzivHtml(n: Naloga, rez: NarekRezultat): string {
  const poved = besediloZaBranje(n);
  if (rez.pravilno) {
    return `
      <div class="odziv odziv-ok narek-odziv" role="status">
        <span class="odziv-znak">${ZNAK_OK}</span>
        <div class="min-w-0 flex-1 space-y-2">
          <p><strong>Pravilno!</strong>${rez.opombeLocil.length ? '' : ' Tudi ločila so pravilna.'}</p>
          <p class="text-sm">Poved: <span class="resitev">${esc(poved)}</span></p>
          ${opombeLocilHtml(rez.opombeLocil)}
        </div>
      </div>`;
  }
  return `
    <div class="odziv odziv-napaka narek-odziv" role="status">
      <span class="odziv-znak">${ZNAK_NAPAKA}</span>
      <div class="min-w-0 flex-1 space-y-2">
        <p><strong>Ni povsem pravilno.</strong> Primerjava po besedah:</p>
        <p class="narek-primerjava">${primerjavaHtml(rez.deli)}</p>
        <p class="narek-legenda">${ikona('kljukica', 'ikona-znak')} pravilna beseda · ${ikona('klicaj', 'ikona-znak')} napaka: <s>prečrtano</s> je vaš zapis, <strong>krepko</strong> pravilna beseda</p>
        <div>
          <p class="text-sm font-semibold">Pravilna poved:</p>
          <p class="resitev">${esc(poved)}</p>
        </div>
      </div>
    </div>`;
}

function narekKartica(n: Naloga, k: Narek): string {
  const rez = k.rezultati.get(n.id);
  const odgovor = rez?.odgovor ?? narekOsnutek;
  const razred = rez ? (rez.pravilno ? 'kartica-ok' : 'kartica-napaka') : '';
  const stanje = rez
    ? rez.pravilno
      ? `<span class="znacka znacka-ok">${ikona('kljukica', 'ikona-znak')} Pravilno</span>`
      : `<span class="znacka znacka-napaka">${ikona('klicaj', 'ikona-znak')} Napačno</span>`
    : '';
  const zadnja = k.indeks === k.ids.length - 1;
  const gumb = rez
    ? `<button type="button" class="gumb gumb-glavni" data-akcija="narek-naprej">
         ${zadnja ? `Zaključi narek ${ikona('zastavica')}` : `Naslednja poved ${ikona('puscicaDesno')}`}
       </button>`
    : `<button type="button" class="gumb gumb-glavni" data-akcija="narek-preveri" ${odgovor.trim() ? '' : 'disabled'}>
         ${ikona('kljukica')} Preveri
       </button>`;
  return `
    <article class="kartica narek-kartica ${razred}" id="narek-kartica">
      <header class="kartica-meta">
        <p class="meta-vrstica">
          <span class="meta-kat meta-z-ikono">${ikona('slusalke')} Narek</span><span class="meta-locilo" aria-hidden="true">·</span><span class="meta-raven"><span class="sr-only">Raven </span>${esc(n.raven)}</span>
        </p>
        ${stanje ? `<span class="meta-desno">${stanje}</span>` : ''}
      </header>
      <p class="navodilo"><span class="sr-only">Navodilo: </span>Poslušajte poved in jo zapišite. Posnetek lahko predvajate, kolikokrat želite.</p>
      <div class="narek-predvajanje" role="group" aria-label="Predvajanje posnetka">
        <button type="button" class="gumb gumb-glavni" data-akcija="narek-predvajaj">
          ${ikona('zvocnik')} Predvajaj
        </button>
        ${gumbHitrost()}
      </div>
      <label class="sestavljanje-oznaka narek-oznaka" for="narek-vnos">Vaš zapis</label>
      <textarea id="narek-vnos" class="vnos vnos-dolg" data-narek-vnos rows="2" placeholder="Zapišite slišano poved …"
                autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" ${rez ? 'readonly' : ''}>${esc(odgovor)}</textarea>
      ${rez ? '' : '<p class="namig">Tipka Enter preveri zapis (Shift + Enter = nova vrstica). Velike začetnice ne štejejo, č, š in ž pa.</p>'}
      ${rez ? narekOdzivHtml(n, rez) : ''}
      <div class="mt-4 flex flex-wrap gap-2">${gumb}</div>
    </article>`;
}

function vrsticaNareka(n: Naloga, r: NarekRezultat | undefined, i: number): string {
  const ok = !!r?.pravilno;
  return `
    <li class="povzetek-vrstica ${ok ? 'povzetek-ok' : 'povzetek-napaka'}">
      <span class="odziv-znak">${ok ? ZNAK_OK : ZNAK_NAPAKA}</span>
      <div class="min-w-0 flex-1 space-y-1">
        <p class="flex flex-wrap items-center gap-2 text-xs">
          <span class="font-semibold">${i + 1}.</span>
          <span class="font-mono text-[var(--muted)]">${esc(n.id)}</span>
          <span class="sr-only">${ok ? 'pravilno' : 'napačno'}</span>
          ${ok && r!.opombeLocil.length ? `<span class="znacka narek-znacka-locila">${ikona('klicaj', 'ikona-znak')} ločila</span>` : ''}
        </p>
        <p class="text-sm">Poved: <span class="resitev">${esc(besediloZaBranje(n))}</span></p>
        ${
          !r
            ? '<p class="text-sm text-[var(--muted)]">Vaš zapis: –</p>'
            : ok
            ? `<p class="text-sm text-[var(--muted)]">Vaš zapis: ${esc(r.odgovor)}</p>${
                r.opombeLocil.length ? `<p class="text-sm">Ločila: ${esc(r.opombeLocil.join('; '))}</p>` : ''
              }`
            : `<p class="text-sm">Vaš zapis po besedah:</p><p class="narek-primerjava">${primerjavaHtml(r.deli)}</p>`
        }
      </div>
    </li>`;
}

function povzetekNarekaHtml(k: Narek): string {
  const skupaj = k.ids.length;
  const pravilne = k.ids.filter((id) => k.rezultati.get(id)?.pravilno).length;
  const zLocili = k.ids.filter((id) => {
    const r = k.rezultati.get(id);
    return r?.pravilno && r.opombeLocil.length > 0;
  }).length;
  const odstotek = Math.round((pravilne / skupaj) * 100);
  return `
    <section class="povzetek" aria-labelledby="povzetek-naslov">
      <div class="povzetek-glava">
        <p class="kviz-oznaka">Narek zaključen · ${esc(k.izbor)}</p>
        <h2 id="povzetek-naslov" class="povzetek-rezultat" tabindex="-1">
          <span class="povzetek-st">${pravilne} / ${skupaj}</span> pravilno
        </h2>
        <p class="povzetek-odstotek">${odstotek} % uspešnost</p>
        ${zLocili ? `<p class="text-sm">${ikona('klicaj', 'ikona-znak')} Od tega z opombo o ločilih: ${zLocili}</p>` : ''}
        <p class="text-sm text-[var(--muted)]">Rezultati nareka se štejejo ločeno in ne vplivajo na napredek nalog.</p>
        ${trakKviza(k)}
      </div>
      <ol class="povzetek-seznam" aria-label="Pregled zapisov">
        ${k.ids.map((id, i) => vrsticaNareka(poId(id)!, k.rezultati.get(id), i)).join('')}
      </ol>
      <div class="povzetek-gumbi">
        <button type="button" class="gumb gumb-glavni" data-akcija="narek-nov">
          ${ikona('znova')} Nov narek
        </button>
        <button type="button" class="gumb gumb-tih" data-akcija="kviz-izhod">
          ${ikona('krizec')} Nazaj na celotno vadnico
        </button>
      </div>
    </section>`;
}

function narekHtml(): string {
  const k = narek;
  if (!k) return '';
  const vrh = `
    <div class="kviz-vrh">
      <button type="button" class="gumb gumb-tih gumb-mali" data-akcija="kviz-izhod">
        ${ikona('puscicaLevo')} Nazaj na vse naloge
      </button>
    </div>`;
  if (!k.ids.length) {
    return `${vrh}
      <div class="povzetek-glava">
        <p>Na izbrani ravni ni povedi za narek. Izberite drugo raven nalog.</p>
      </div>`;
  }
  if (k.koncan) return vrh + povzetekNarekaHtml(k);
  return `${vrh}
    <div id="kviz-glava" class="kviz-glava" tabindex="-1">${kvizGlavaVsebina(k)}</div>
    ${narekKartica(poId(k.ids[k.indeks])!, k)}
    <div class="flex flex-wrap justify-center gap-2">
      <button type="button" class="gumb gumb-tih gumb-mali" data-akcija="kviz-izhod">
        ${ikona('krizec')} Prekini narek
      </button>
    </div>`;
}

function narekPreveri() {
  const k = narek;
  const n = narekTrenutna();
  if (!k || !n || k.rezultati.has(n.id)) return;
  const odgovor = narekOsnutek.trim();
  if (!odgovor) {
    document.getElementById('narek-vnos')?.focus();
    return;
  }
  k.rezultati.set(n.id, { odgovor, ...primerjajNarek(besediloZaBranje(n), odgovor) });
  izrisiPogled();
  document.querySelector<HTMLElement>('[data-akcija="narek-naprej"]')?.focus({ preventScroll: true });
}

/* ---------- »✍️ Pisanje (samopregled)« (100 % lokalno, brez ocenjevanja) ---------- */

/** localStorage ali — če ni dostopen (zasebni način, blokiran) — tiha shramba, ki ne hrani ničesar. */
const nicnaShramba: Shramba = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
function shrambaPisanja(): Shramba {
  try {
    return localStorage;
  } catch {
    return nicnaShramba;
  }
}

let pisanjeIz: Izhodisce = preberiIzbrano(shrambaPisanja());
let pisanjeStanje: StanjePisanja = preberiStanje(shrambaPisanja(), pisanjeIz);
let pisanjeTimer: ReturnType<typeof setTimeout> | undefined;
let pisanjeShranjeno = true; // zadnje shranjevanje uspelo?
const PISANJE_ZAKASNITEV = 500; // ms

/** Takojšnje shranjevanje (ob blur, menjavi izhodišča, kljukici, odhodu s pogleda). */
function shraniPisanje() {
  clearTimeout(pisanjeTimer);
  pisanjeTimer = undefined;
  pisanjeShranjeno = shraniStanje(shrambaPisanja(), pisanjeIz.id, pisanjeStanje);
  osveziPisanjeShranjeno();
}

/** Shranjevanje med tipkanjem z zakasnitvijo (debounce). */
function shraniPisanjeKasneje() {
  clearTimeout(pisanjeTimer);
  pisanjeTimer = setTimeout(shraniPisanje, PISANJE_ZAKASNITEV);
}

const besediloShranjeno = () =>
  pisanjeShranjeno
    ? 'Osnutek in kljukice se samodejno shranjujejo v tem brskalniku.'
    : '! Osnutka ni bilo mogoče shraniti v brskalnik — besedilo si skopirajte.';

function osveziPisanjeShranjeno() {
  const el = document.getElementById('pisanje-shranjeno');
  if (el) el.textContent = besediloShranjeno();
}

function stevecBesedHtml(st: number, iz: Izhodisce): string {
  const ocena = ocenaCilja(st, iz.cilj_min, iz.cilj_max);
  const o = OZNAKE_CILJA[ocena];
  return `
    <span class="pisanje-stevec-st">${st} ${oblikaBesed(st)}</span>
    <span class="pisanje-cilj pisanje-cilj-${ocena}"><span aria-hidden="true">${o.znak}</span> ${esc(o.besedilo)}</span>`;
}

const steviloOznacenih = () => `Označenih: ${pisanjeStanje.kljukice.length} / ${vseKljukice(pisanjeIz).length}`;

function kljukicaHtml(k: Kljukica): string {
  const oznaceno = pisanjeStanje.kljukice.includes(k.id);
  return `
    <li>
      <label class="pisanje-kljukica">
        <input type="checkbox" data-pisanje-kljukica="${esc(k.id)}" ${oznaceno ? 'checked' : ''} />
        <span>${esc(k.besedilo)}</span>
      </label>
    </li>`;
}

function pisanjeHtml(): string {
  const iz = pisanjeIz;
  const st = prestejBesede(pisanjeStanje.besedilo);
  const zavihki = IZHODISCA.map(
    (i) => `
      <button type="button" class="preklop-gumb" data-akcija="pisanje-izhodisce" data-vrednost="${esc(i.id)}" aria-pressed="${i.id === iz.id}">
        ${i.id === iz.id ? ikona('kljukica') : ''}${esc(i.naslov)}
      </button>`,
  ).join('');
  return `
    <div class="kviz-vrh">
      <button type="button" class="gumb gumb-tih gumb-mali" data-akcija="kviz-izhod">
        ${ikona('puscicaLevo')} Nazaj na vse naloge
      </button>
    </div>
    <div id="pisanje-glava" class="kviz-glava" tabindex="-1">
      <p class="kviz-oznaka">${ikona('pero')} Pisanje (samopregled) · raven B2</p>
      <p class="text-sm text-[var(--muted)]">Izberite izhodišče, napišite besedilo in ga nato sami preverite s kontrolnim seznamom. Besedila se ne ocenjuje samodejno.</p>
      <div class="preklopnik preklopnik-3" role="group" aria-label="Izhodišče za pisanje">${zavihki}</div>
    </div>
    <article class="kartica pisanje-kartica" aria-labelledby="pisanje-naslov">
      <h2 id="pisanje-naslov" class="pisanje-naslov">${esc(iz.naslov)}</h2>
      <p class="pisanje-situacija">${esc(iz.situacija)}</p>
      <ul class="pisanje-alineje">${iz.alineje.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
      <p class="pisanje-cilj-vaje"><strong>Cilj vaje: ${iz.cilj_min}–${iz.cilj_max} besed</strong></p>

      <div class="pisanje-polje">
        <label class="sestavljanje-oznaka pisanje-oznaka" for="pisanje-vnos">Vaše besedilo (${esc(iz.vrsta)})</label>
        <textarea id="pisanje-vnos" class="vnos pisanje-vnos" data-pisanje-vnos rows="12"
                  aria-describedby="pisanje-stevec pisanje-shranjeno" spellcheck="true" lang="sl"
                  placeholder="Spoštovani, …">${esc(pisanjeStanje.besedilo)}</textarea>
        <div id="pisanje-stevec" class="pisanje-stevec">${stevecBesedHtml(st, iz)}</div>
      </div>
      <p id="pisanje-stanje-cilja" class="sr-only" role="status" aria-live="polite"></p>
      <p id="pisanje-shranjeno" class="namig">${esc(besediloShranjeno())}</p>
    </article>

    <section class="kartica pisanje-samopregled" aria-labelledby="pisanje-samopregled-naslov">
      <div class="pisanje-samopregled-glava">
        <h2 id="pisanje-samopregled-naslov" class="pisanje-naslov">Kontrolni seznam</h2>
        <p id="pisanje-oznacenih" class="pisanje-oznacenih" role="status" aria-live="polite">${steviloOznacenih()}</p>
      </div>
      <fieldset class="pisanje-skupina">
        <legend>1. Zahteve izhodišča</legend>
        <ul class="pisanje-kljukice">${iz.kljukice.map(kljukicaHtml).join('')}</ul>
      </fieldset>
      <fieldset class="pisanje-skupina">
        <legend>2. Splošni samopregled</legend>
        <ul class="pisanje-kljukice">${SKUPNE_KLJUKICE.map(kljukicaHtml).join('')}</ul>
      </fieldset>
    </section>

    <div class="flex flex-wrap justify-center gap-2">
      <button type="button" class="gumb gumb-tih gumb-mali" data-akcija="pisanje-nov">
        ${ikona('znova')} Nov osnutek
      </button>
    </div>`;
}

/** Med tipkanjem posodobi le števec (brez ponovnega izrisa, da fokus in kazalec ostaneta). */
let pisanjeZadnjaOcena: string | undefined;
function osveziPisanjeStevec() {
  const st = prestejBesede(pisanjeStanje.besedilo);
  const el = document.getElementById('pisanje-stevec');
  if (el) el.innerHTML = stevecBesedHtml(st, pisanjeIz);
  // bralnikom zaslona sporočimo le spremembo stanja, ne vsake besede
  const ocena = ocenaCilja(st, pisanjeIz.cilj_min, pisanjeIz.cilj_max);
  if (ocena !== pisanjeZadnjaOcena) {
    const zivo = document.getElementById('pisanje-stanje-cilja');
    if (zivo && pisanjeZadnjaOcena !== undefined) zivo.textContent = `${st} ${oblikaBesed(st)}: ${OZNAKE_CILJA[ocena].besedilo}`;
    pisanjeZadnjaOcena = ocena;
  }
}

function izberiIzhodisce(id: string | undefined) {
  const novo = poIdIzhodisca(id);
  if (!novo || novo.id === pisanjeIz.id) return;
  shraniPisanje(); // osnutek prejšnjega izhodišča takoj v shrambo
  pisanjeIz = novo;
  pisanjeStanje = preberiStanje(shrambaPisanja(), novo);
  pisanjeZadnjaOcena = undefined;
  shraniIzbrano(shrambaPisanja(), novo.id);
  izrisiPogled();
  document.querySelector<HTMLElement>(`[data-akcija="pisanje-izhodisce"][aria-pressed="true"]`)?.focus({ preventScroll: true });
}

function novOsnutek() {
  const imaKaj = pisanjeStanje.besedilo.trim() || pisanjeStanje.kljukice.length;
  if (imaKaj && !window.confirm(`Ali res želite začeti nov osnutek? Besedilo in kljukice za »${pisanjeIz.naslov}« bodo izbrisani.`)) return;
  clearTimeout(pisanjeTimer);
  pisanjeTimer = undefined;
  pobrisiStanje(shrambaPisanja(), pisanjeIz.id);
  pisanjeStanje = { besedilo: '', kljukice: [] };
  pisanjeZadnjaOcena = undefined;
  izrisiPogled();
  document.getElementById('pisanje-vnos')?.focus({ preventScroll: true });
}

// ob zapiranju/skrivanju strani ne izgubimo zadnjih ~500 ms tipkanja
window.addEventListener('pagehide', () => {
  if (pisanjeTimer !== undefined) shraniPisanje();
});

/** Po vsakem rezultatu posodobi števce nerešenih sestavljank (samo besedilo, fokus ostane). */
function osveziStevecSestavljank() {
  const st = String(nereseneSestavljanke().length);
  document.querySelectorAll<HTMLElement>('[data-st-sestavljank]').forEach((el) => (el.textContent = st));
  const bazen = document.getElementById('kviz-bazen');
  if (bazen) bazen.textContent = besediloBazena();
}

/** Izpostavljen izbirnik ravni v glavi (velja za seznam in kviz): enovrstični »Vse | B2 | C1«. */
function ravenPreklop(): string {
  const st = (r: RavenFilter) => (r === 'vse' ? naloge.length : naloge.filter((n) => n.raven === r).length);
  const gumb = (v: RavenFilter) => {
    const n = st(v);
    const polno = `${BESEDILA_RAVEN.polno[v]} (${n} ${oblikaPoStevilu(n, NALOGE_OBLIKE)})`;
    return `
    <button type="button" class="preklop-gumb raven-gumb" data-akcija="raven" data-vrednost="${v}" aria-pressed="${ravenFilter === v}"
            aria-label="${esc(polno)}" title="${esc(polno)}">
      ${ravenFilter === v ? ikona('kljukica') : ''}<span class="raven-ime">${esc(BESEDILA_RAVEN.kratko[v])}</span><span class="cip-st">${n}</span>
    </button>`;
  };
  return `
    <div id="raven-preklop" class="preklopnik raven-preklopnik" role="group" aria-labelledby="raven-oznaka">
      ${gumb('vse')}${gumb('B2')}${gumb('C1')}
    </div>`;
}

/** Viden naziv + izbirnik ravni. Naziv je zunaj #raven-preklop, ker izrisiPogled() zamenja samo izbirnik. */
function ravenIzbira(): string {
  return `
    <div class="raven-izbira">
      <span id="raven-oznaka" class="raven-oznaka">${esc(BESEDILA_RAVEN.skupina)} <span class="raven-pojasnilo">(${esc(BESEDILA_RAVEN.skupinaPojasnilo)})</span></span>
      ${ravenPreklop()}
    </div>`;
}

/* ---------- osveževanje DOM ---------- */

function izrisiPogled() {
  const el = document.getElementById('vsebina');
  if (!el) return;
  const rp = document.getElementById('raven-preklop');
  if (rp) rp.outerHTML = ravenPreklop();
  const nn = document.getElementById('nadnaslov');
  if (nn) nn.textContent = BESEDILA_RAVEN.nadnaslov[ravenFilter];
  el.classList.toggle('postavitev-kviz', pogled !== 'seznam');
  if (pogled === 'seznam') {
    el.innerHTML = `
      <aside id="plosca" class="plosca" aria-label="Napredek in filtri"></aside>
      <main id="seznam" class="seznam"></main>`;
    osveziPlosco();
    osveziSeznam();
  } else {
    el.innerHTML = `<main id="kviz" class="kviz">${pogled === 'narek' ? narekHtml() : pogled === 'pisanje' ? pisanjeHtml() : kvizHtml()}</main>`;
    el.querySelectorAll<HTMLTextAreaElement>('textarea[data-vnos], textarea[data-narek-vnos]').forEach(prilagodiVisino);
  }
}

function osveziKvizGlavo() {
  osveziStevecSestavljank();
  const el = document.getElementById('kviz-glava');
  if (el && kviz) el.innerHTML = kvizGlavaVsebina(kviz);
  const orodja = document.getElementById('kviz-orodja');
  if (orodja) orodja.innerHTML = kvizOrodja(); // posodobi N v »Ponastavi rezultate (N)«
}

/** Po menjavi naloge: vrh vsebine v pogled, fokus na smiseln element.
 *  Na zaslonih na dotik ne fokusiramo vnosnega polja, da se tipkovnica ne odpre sama. */
function fokusNaVsebino() {
  const v = document.getElementById('vsebina');
  if (!v) return;
  if (v.getBoundingClientRect().top < 0) v.scrollIntoView({ block: 'start', behavior: 'smooth' });
  const dotik = matchMedia('(pointer: coarse)').matches;
  const cilj =
    v.querySelector<HTMLElement>('#povzetek-naslov') ??
    (dotik ? null : v.querySelector<HTMLElement>('[data-akcija="narek-predvajaj"], [data-vnos]:not([readonly]), [data-akcija="izberi"]:not(:disabled), [data-akcija="sestavina"]:not(:disabled)')) ??
    v.querySelector<HTMLElement>('#kviz-glava, #pisanje-glava, #izbirnik-naslov');
  cilj?.focus({ preventScroll: true });
}

const elPlosca = () => document.getElementById('plosca');
const elSeznam = () => document.getElementById('seznam');
const elKartica = (id: string) => document.getElementById(`naloga-${id}`);

function osveziPlosco() {
  osveziStevecSestavljank();
  const el = elPlosca();
  if (el) el.innerHTML = plosca();
}

function osveziSeznam() {
  const el = elSeznam();
  if (!el) return;
  el.innerHTML = seznam();
  el.querySelectorAll<HTMLTextAreaElement>('textarea[data-vnos]').forEach(prilagodiVisino);
}

/** Ponovno izriše eno kartico in fokus postavi na smiseln element (dostopnost s tipkovnico). */
function osveziKartico(id: string, fokus?: string) {
  const staro = elKartica(id);
  if (!staro) return;
  const aktiven = document.activeElement as HTMLElement | null;
  const prejsnji = aktiven && staro.contains(aktiven)
    ? { akcija: aktiven.dataset.akcija, vrednost: aktiven.dataset.vrednost }
    : null;

  staro.outerHTML = kartica(poId(id)!);
  const novo = elKartica(id)!;
  novo.querySelectorAll<HTMLTextAreaElement>('textarea[data-vnos]').forEach(prilagodiVisino);

  let cilj: HTMLElement | null = fokus ? novo.querySelector<HTMLElement>(fokus) : null;
  if (!cilj && prejsnji?.akcija) {
    cilj =
      [...novo.querySelectorAll<HTMLElement>(`[data-akcija="${prejsnji.akcija}"]`)].find(
        (el) => el.dataset.vrednost === prejsnji.vrednost,
      ) ?? null;
  }
  cilj?.focus({ preventScroll: true });
}

function osveziVrzeli(kartica: HTMLElement, n: Naloga, odgovor: string) {
  const vstavki = vstavkiZaVrzeli(n, odgovor);
  kartica.querySelectorAll<HTMLElement>('[data-vrzel]').forEach((el) => {
    const t = vstavki[Number(el.dataset.vrzel)] ?? '';
    el.classList.toggle('vrzel-polna', !!t);
    el.textContent = t || ' ';
  });
}

function prilagodiVisino(t: HTMLTextAreaElement) {
  t.style.height = 'auto';
  t.style.height = `${t.scrollHeight + 4}px`;
}

/* ---------- dejanja ---------- */

function preveri(n: Naloga) {
  const odgovor = (osnutki.get(n.id) ?? '').trim();
  if (!odgovor) {
    elKartica(n.id)?.querySelector<HTMLElement>('[data-vnos], [data-akcija="izberi"], [data-akcija="sestavina"]:not(:disabled)')?.focus();
    return;
  }
  const rez: Rezultat = { odgovor, pravilno: jePravilno(n, odgovor) };
  napredek[n.id] = rez; // tudi odgovor v kvizu šteje v skupni napredek
  shraniNapredek(napredek);
  if (vKvizu()) {
    kviz!.rezultati.set(n.id, rez);
    osveziKvizGlavo();
  }
  odprteRazlage.add(n.id);
  osveziKartico(n.id, '[data-akcija="znova"], [data-akcija="naprej"]');
  osveziPlosco();
}

function znova(n: Naloga) {
  const rez = napredek[n.id];
  if (rez) osnutki.set(n.id, rez.odgovor);
  delete napredek[n.id];
  shraniNapredek(napredek);
  odprteRazlage.delete(n.id);
  osveziKartico(n.id, '[data-vnos], [data-akcija="izberi"][aria-pressed="true"], [data-akcija="izberi"], [data-akcija="sestavina"]:not(:disabled), [data-akcija="preveri"]');
  osveziPlosco();
}

function shraniAliPobrisi() {
  if (Object.keys(napredek).length) shraniNapredek(napredek);
  else pobrisiNapredek();
}

/** »↺ Ponastavi nalogo«: rezultat, osnutek in razlaga ene naloge; v kvizu tudi rezultat kviza. */
function ponastaviNalogo(n: Naloga) {
  delete napredek[n.id];
  shraniAliPobrisi();
  osnutki.delete(n.id);
  sestavljanja.delete(n.id);
  odprteRazlage.delete(n.id);
  if (vKvizu()) {
    kviz!.rezultati.delete(n.id);
    osveziKvizGlavo();
  }
  osveziKartico(n.id, '[data-vnos], [data-akcija="izberi"], [data-akcija="sestavina"]:not(:disabled)');
  osveziPlosco();
}

/** »Ponastavi rezultate (N)«: rezultati za raven + kategorijo + tip (ne glede na »samo nerešene«).
 *  V kvizu se kviz z istimi nalogami začne od začetka. */
function ponastaviIzbor() {
  const izbor = izborBrezStanja().filter((n) => napredek[n.id]);
  if (!izbor.length) return;
  const sporocilo =
    `Želite izbrisati shranjene rezultate za izbor »${opisIzbora(false)}«? ` +
    `Število nalog s shranjenim rezultatom: ${izbor.length}. Filter »samo nerešene« pri tem ne velja.` +
    (pogled === 'kviz' && kviz ? ' Trenutni kviz se bo začel znova z istimi nalogami.' : '');
  if (!confirm(sporocilo)) return;
  for (const n of izbor) {
    delete napredek[n.id];
    osnutki.delete(n.id);
    sestavljanja.delete(n.id);
    odprteRazlage.delete(n.id);
  }
  shraniAliPobrisi();
  if (pogled === 'kviz' && kviz) {
    pospraviKviz();
    kviz.rezultati.clear();
    kviz.indeks = 0;
    kviz.koncan = false;
    izrisiPogled();
    fokusNaVsebino();
  } else {
    osveziPlosco();
    osveziSeznam();
    document.querySelector<HTMLElement>('[data-akcija="filter"][aria-pressed="true"]')?.focus();
  }
}

/* ---------- dogodki (delegirani) ---------- */

app.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-akcija]');
  if (!el) return;
  const n = poId(el.closest<HTMLElement>('[data-id]')?.dataset.id);

  switch (el.dataset.akcija) {
    case 'izberi':
      if (n && !rezultatZa(n)) {
        osnutki.set(n.id, el.dataset.vrednost ?? '');
        osveziKartico(n.id);
      }
      break;
    case 'sestavina':
      if (n && !rezultatZa(n)) {
        const izbor = [...sestava(n, trenutniOdgovor(n))];
        const idx = Number(el.dataset.vrednost);
        if (Number.isInteger(idx) && idx >= 0 && idx < n.moznosti.length && !izbor.includes(idx)) izbor.push(idx);
        sestavljanja.set(n.id, izbor);
        osnutki.set(n.id, zdruziSestavine(n, izbor));
        osveziKartico(n.id, '[data-akcija="sestavina"]:not(:disabled), [data-akcija="pocisti-sestavo"], [data-akcija="preveri"]');
      }
      break;
    case 'sestavina-odstrani':
      if (n && !rezultatZa(n)) {
        const izbor = [...sestava(n, trenutniOdgovor(n))];
        izbor.splice(Number(el.dataset.pozicija), 1); // položaj v izboru je edinstven, niz v moznosti morda ne
        if (izbor.length) osnutki.set(n.id, zdruziSestavine(n, izbor));
        else osnutki.delete(n.id);
        sestavljanja.set(n.id, izbor);
        osveziKartico(n.id, '[data-akcija="sestavina"]:not(:disabled), [data-akcija="preveri"], [data-akcija="znova"]');
      }
      break;
    case 'pocisti-sestavo':
      if (n && !rezultatZa(n)) {
        sestavljanja.delete(n.id);
        osnutki.delete(n.id);
        osveziKartico(n.id, '[data-akcija="sestavina"]:not(:disabled)');
      }
      break;
    case 'preveri':
      if (n) preveri(n);
      break;
    case 'znova':
      if (n) znova(n);
      break;
    case 'izgovori':
      if (n) izgovori(n);
      break;
    case 'razlaga':
      if (n) {
        if (odprteRazlage.has(n.id)) odprteRazlage.delete(n.id);
        else odprteRazlage.add(n.id);
        osveziKartico(n.id);
      }
      break;
    case 'vstavi':
      if (n) {
        osnutki.set(n.id, n.kontekst);
        osveziKartico(n.id, '[data-vnos]');
        const t = elKartica(n.id)?.querySelector<HTMLTextAreaElement>('textarea[data-vnos]');
        t?.setSelectionRange(t.value.length, t.value.length);
      }
      break;
    case 'filter':
      filter = el.dataset.vrednost ?? 'vse';
      osveziPlosco();
      osveziSeznam();
      document.querySelector<HTMLElement>(`[data-akcija="filter"][aria-pressed="true"]`)?.focus();
      break;
    case 'tip':
      tipFilter = (el.dataset.vrednost ?? 'vse') as 'vse' | TipNaloge;
      osveziPlosco();
      osveziSeznam();
      document.querySelector<HTMLElement>(`[data-akcija="tip"][aria-pressed="true"]`)?.focus();
      break;
    case 'samo-odprte':
      // Seznam se filtrira le ob kliku na filter, ne ob vsakem preverjanju,
      // da pravkar rešena kartica ne izgine sredi povratne informacije.
      samoOdprte = !samoOdprte;
      osveziPlosco();
      osveziSeznam();
      document.querySelector<HTMLElement>('[data-akcija="samo-odprte"]')?.focus();
      break;
    case 'raven': {
      const v = el.dataset.vrednost;
      const nova: RavenFilter = v === 'B2' || v === 'C1' ? v : 'vse';
      if (nova === ravenFilter) break;
      ravenFilter = nova;
      try {
        localStorage.setItem(KLJUC_RAVEN, nova);
      } catch {
        /* izbira velja do osvežitve */
      }
      // izbrana kategorija morda na tej ravni nima nalog
      if (filter !== 'vse' && !naRavni().some((n) => n.kategorija === filter)) filter = 'vse';
      if (pogled === 'kviz') {
        pospraviKviz();
        zacniKviz(); // kviz se začne znova z nalogami nove ravni
      } else if (pogled === 'narek') {
        zacniNarek(); // narek se začne znova s povedmi nove ravni
      }
      izrisiPogled();
      document.querySelector<HTMLElement>(`[data-akcija="raven"][aria-pressed="true"]`)?.focus();
      break;
    }
    case 'pogled': {
      const v = el.dataset.vrednost;
      const nov: Pogled = v === 'kviz' || v === 'sestavljanke' || v === 'narek' || v === 'pisanje' ? v : 'seznam';
      if (nov === pogled) break;
      if (pogled === 'narek') ustaviBranje();
      else if (pogled === 'pisanje') shraniPisanje();
      else if (pogled !== 'seznam') pospraviKviz(); // zapuščamo enega od kvizov
      pogled = nov;
      if (nov === 'kviz') zacniKviz();
      else if (nov === 'sestavljanke') {
        kviz = null; // najprej izbirnik področij; kviz se zažene z »Začni kviz (N)«
        sestVkljuciResene = false; // stikalo se ne shranjuje in je ob vsakem odprtju izklopljeno
      }
      else if (nov === 'narek') zacniNarek();
      else if (nov === 'pisanje') pisanjeZadnjaOcena = undefined;
      izrisiPogled();
      fokusNaVsebino();
      break;
    }
    case 'naprej':
      if (kviz) {
        if (kviz.indeks >= kviz.ids.length - 1) kviz.koncan = true;
        else kviz.indeks++;
        izrisiPogled();
        fokusNaVsebino();
      }
      break;
    case 'sest-podrocje': {
      const k = el.dataset.vrednost ?? '';
      if (!sestPodrocja.includes(k)) break;
      spremeniIzbor(preklopiPodrocje(sestIzbor, k, sestPodrocja), `[data-akcija="sest-podrocje"][data-vrednost="${CSS.escape(k)}"]`);
      break;
    }
    case 'sest-vsa':
      spremeniIzbor(preklopiVsa(sestIzbor, sestPodrocja), '[data-akcija="sest-vsa"]');
      break;
    case 'sest-zacni':
      if (pogled !== 'sestavljanke' || !steviloZaKviz(bazenIzbora().length)) break;
      zacniKvizSestavljanke();
      izrisiPogled();
      fokusNaVsebino();
      break;
    case 'sest-izbirnik':
      if (pogled !== 'sestavljanke') break;
      pospraviKviz();
      kviz = null;
      izrisiPogled();
      fokusNaVsebino();
      break;
    case 'kviz-nov':
      pospraviKviz();
      if (pogled === 'sestavljanke') zacniKvizSestavljanke();
      else zacniKviz();
      izrisiPogled();
      fokusNaVsebino();
      break;
    case 'narek-predvajaj': {
      const t = narekTrenutna();
      if (t) izgovori(t, narekPocasi ? NAREK_HITROST : 1);
      break;
    }
    case 'narek-hitrost': {
      narekPocasi = !narekPocasi;
      if (trenutniZvok) trenutniZvok.playbackRate = narekPocasi ? NAREK_HITROST : 1; // velja tudi med predvajanjem
      const g = document.getElementById('narek-hitrost');
      if (g) {
        g.outerHTML = gumbHitrost();
        document.getElementById('narek-hitrost')?.focus({ preventScroll: true });
      }
      break;
    }
    case 'narek-preveri':
      narekPreveri();
      break;
    case 'narek-naprej':
      if (narek) {
        ustaviBranje();
        if (narek.indeks >= narek.ids.length - 1) narek.koncan = true;
        else narek.indeks++;
        narekOsnutek = '';
        izrisiPogled();
        fokusNaVsebino();
      }
      break;
    case 'pisanje-izhodisce':
      izberiIzhodisce(el.dataset.vrednost);
      break;
    case 'pisanje-nov':
      novOsnutek();
      break;
    case 'narek-nov':
      zacniNarek();
      izrisiPogled();
      fokusNaVsebino();
      break;
    case 'kviz-izhod': {
      const prej = pogled;
      ustaviBranje();
      if (prej === 'pisanje') shraniPisanje();
      else if (prej !== 'narek') pospraviKviz();
      pogled = 'seznam';
      izrisiPogled();
      // fokus nazaj na gumb, s katerim je bil kviz zagnan (v stranski plošči)
      const gumb = document.querySelector<HTMLElement>(`[data-akcija="pogled"][data-vrednost="${prej}"]`);
      gumb?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
      break;
    }
    case 'filtri':
      filtriOdprti = !filtriOdprti;
      osveziPlosco();
      document.querySelector<HTMLElement>('[data-akcija="filtri"]')?.focus();
      break;
    case 'tema':
      preklopiTemo();
      break;
    case 'ponastavi-nalogo':
      if (n) ponastaviNalogo(n);
      break;
    case 'ponastavi-izbor':
      ponastaviIzbor();
      break;
  }
});

// zapomni si, ali je učenka glavo dopisa odprla/zaprla (dogodek toggle ne mehurči, zato capture)
app.addEventListener(
  'toggle',
  (e) => {
    const t = e.target;
    if (t instanceof HTMLDetailsElement && t.dataset.glava) odprteGlave.set(t.dataset.glava, t.open);
  },
  true,
);

app.addEventListener('input', (e) => {
  const t = e.target;
  if (t instanceof HTMLTextAreaElement && t.matches('[data-pisanje-vnos]')) {
    pisanjeStanje = { ...pisanjeStanje, besedilo: t.value };
    osveziPisanjeStevec();
    shraniPisanjeKasneje();
    return;
  }
  if (t instanceof HTMLTextAreaElement && t.matches('[data-narek-vnos]')) {
    narekOsnutek = t.value;
    const gumb = document.querySelector<HTMLButtonElement>('[data-akcija="narek-preveri"]');
    if (gumb) gumb.disabled = !t.value.trim();
    prilagodiVisino(t);
    return;
  }
  if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) || !t.matches('[data-vnos]')) return;
  const k = t.closest<HTMLElement>('[data-id]');
  const n = poId(k?.dataset.id);
  if (!k || !n) return;
  osnutki.set(n.id, t.value);
  osveziVrzeli(k, n, t.value);
  const gumb = k.querySelector<HTMLButtonElement>('[data-akcija="preveri"]');
  if (gumb) gumb.disabled = !t.value.trim();
  // osnutek se spreminja brez ponovnega izrisa kartice, zato vidnost gumba osvežimo tu
  const ponastavi = k.querySelector<HTMLButtonElement>('[data-akcija="ponastavi-nalogo"]');
  if (ponastavi) ponastavi.hidden = !imaStanje(n);
  if (t instanceof HTMLTextAreaElement) prilagodiVisino(t);
});

// »✍️ Pisanje«: kljukice samopregleda se shranijo takoj
// »🧩 Sestavi poved«: stikalo »Vključi že rešene« (samo v tej seji, ne v localStorage)
app.addEventListener('change', (e) => {
  const t = e.target;
  if (t instanceof HTMLInputElement && t.matches('[data-sest-resene]')) {
    sestVkljuciResene = t.checked;
    osveziIzbirnik('[data-sest-resene]');
    return;
  }
  if (!(t instanceof HTMLInputElement) || !t.dataset.pisanjeKljukica) return;
  pisanjeStanje = preklopiKljukico(pisanjeIz, pisanjeStanje, t.dataset.pisanjeKljukica, t.checked);
  shraniPisanje();
  const el = document.getElementById('pisanje-oznacenih');
  if (el) el.textContent = steviloOznacenih();
});

// »✍️ Pisanje«: ob odhodu iz polja osnutek shranimo takoj (brez čakanja na zakasnitev)
app.addEventListener('focusout', (e) => {
  const t = e.target;
  if (t instanceof HTMLTextAreaElement && t.matches('[data-pisanje-vnos]')) shraniPisanje();
});

app.addEventListener('keydown', (e) => {
  const t = e.target;
  if (e.key !== 'Enter' || e.isComposing) return;
  // narek: poved je ena vrstica, zato Enter preveri (Shift + Enter = nova vrstica)
  if (t instanceof HTMLTextAreaElement && t.matches('[data-narek-vnos]')) {
    if (e.shiftKey || t.readOnly) return;
    e.preventDefault();
    narekPreveri();
    return;
  }
  if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) || !t.matches('[data-vnos]') || t.readOnly) return;
  const jeVrstica = t instanceof HTMLInputElement;
  if (!jeVrstica && !(e.ctrlKey || e.metaKey)) return; // v textarea Enter = nova vrstica
  e.preventDefault();
  const n = poId(t.closest<HTMLElement>('[data-id]')?.dataset.id);
  if (n) preveri(n);
});

/* ---------- zagon ---------- */

function lupina(vsebina: string): string {
  return `
    <header class="ovoj glava">
      <div class="glava-naslov min-w-0">
        <p id="nadnaslov" class="glava-nadnaslov">${esc(BESEDILA_RAVEN.nadnaslov[ravenFilter])}</p>
        <h1 class="glava-h1">Aljonina spletna vadnica slovenščine</h1>
        <p class="glava-podnaslov">Vezljivost, frazeologija, glagolski vid, dvojina in slog za napredne.</p>
      </div>
      <div class="glava-tema">${gumbTema()}</div>
      ${naloge.length ? `<div class="glava-preklop">${ravenIzbira()}</div>` : ''}
    </header>
    ${vsebina}`;
}

async function zagon() {
  app.innerHTML = lupina(`<p class="ovoj text-[var(--muted)]">Nalagam naloge …</p>`);
  try {
    ({ naloge } = await naloziNaloge());
    // pozabi rezultate nalog, ki jih v naloge.json ni več
    const ids = new Set(naloge.map((n) => n.id));
    for (const id of Object.keys(napredek)) if (!ids.has(id)) delete napredek[id];
    sestPodrocja = podrocjaSestavljank(naloge);
    sestIzbor = preberiIzbor(shrambaIzbora(), sestPodrocja);

    app.innerHTML = lupina(`
      <div id="vsebina" class="ovoj postavitev"></div>`);
    izrisiPogled();
  } catch (e) {
    const sporocilo = e instanceof Error ? e.message : String(e);
    app.innerHTML = lupina(`
      <div role="alert" class="ovoj">
        <div class="odziv odziv-napaka">
          <span class="odziv-znak">${ZNAK_NAPAKA}</span>
          <div><strong>Napaka:</strong> ${esc(sporocilo)}</div>
        </div>
      </div>`);
  }
}

zagon();
