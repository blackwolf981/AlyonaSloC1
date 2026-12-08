import { defineConfig, type Plugin } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * naloge.json ostane v korenu projekta (ureja ga Codex).
 * V razvoju ga Vite servira neposredno iz korena, ob buildu pa ga ta vtičnik
 * nespremenjenega skopira v dist/, kjer ga aplikacija naloži s fetch().
 */
function copyNaloge(): Plugin {
  return {
    name: 'copy-naloge-json',
    apply: 'build',
    generateBundle() {
      const path = fileURLToPath(new URL('./naloge.json', import.meta.url));
      const source = readFileSync(path, 'utf-8');
      JSON.parse(source); // build pade, če JSON ni veljaven
      this.emitFile({ type: 'asset', fileName: 'naloge.json', source });
    },
  };
}

/**
 * Prednalaganje pisav: v <head> doda <link rel="preload"> za osnovni teži 400 obeh pisav v
 * podmnožicah latin in latin-ext (č š ž), da se pisavi začneta nalagati hkrati s CSS-jem.
 * Imena datotek imajo zgoščeno pripono, zato jih poiščemo v končnem paketu.
 */
function prednaloziPisave(): Plugin {
  const VZOREC = /^assets\/(inter|source-serif-4)-latin(-ext)?-400-normal-[\w-]+\.woff2$/;
  return {
    name: 'prednalozi-pisave',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        return Object.keys(ctx.bundle ?? {})
          .filter((f) => VZOREC.test(f))
          .sort()
          .map((f) => ({
            tag: 'link',
            attrs: { rel: 'preload', href: `./${f}`, as: 'font', type: 'font/woff2', crossorigin: '' },
            injectTo: 'head' as const,
          }));
      },
    },
  };
}

export default defineConfig({
  // Relativna pot: deluje na https://<uporabnik>.github.io/<poljubno-ime-repozitorija>/
  // in lokalno, ne glede na ime repozitorija.
  base: './',
  plugins: [tailwindcss(), copyNaloge(), prednaloziPisave()],
  build: { outDir: 'dist', emptyOutDir: true },
});
