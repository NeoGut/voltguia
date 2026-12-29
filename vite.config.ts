import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * Injects exact hashed JS/CSS bundle paths from dist/assets into dist/sw.js
 * using relative paths so GitHub Pages subpaths (/voltguia/) precache 100% offline.
 */
function injectSwPrecache(): Plugin {
  return {
    name: 'voltguia-sw-precache',
    closeBundle() {
      const distDir = path.resolve(import.meta.dirname, 'dist');
      const swPath = path.join(distDir, 'sw.js');
      const assetsDir = path.join(distDir, 'assets');
      if (!fs.existsSync(swPath) || !fs.existsSync(assetsDir)) return;

      const assetFiles = fs
        .readdirSync(assetsDir)
        .filter((f) => /\.(js|css|svg|png|woff2?)$/i.test(f))
        .map((f) => `./assets/${f}`);

      let swCode = fs.readFileSync(swPath, 'utf-8');
      const listStr = assetFiles.map((f) => `  '${f}',`).join('\n');
      swCode = swCode.replace(
        "  './apple-touch-icon.png',",
        `  './apple-touch-icon.png',\n${listStr}`
      );
      fs.writeFileSync(swPath, swCode, 'utf-8');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), injectSwPrecache()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
