/**
 * Build SATU fail HTML (semua JS, CSS & gambar disatukan) untuk hos statik
 * seperti GitHub Pages. Guna: npm run build:github → docs/index.html
 */
import { defineConfig, mergeConfig } from 'vite';
import base from './vite.config.js';

export default defineConfig(async (env) => {
  const cfg = typeof base === 'function' ? await base(env) : base;
  delete cfg.build?.rollupOptions?.output?.manualChunks; // satu bundle sahaja
  return mergeConfig(cfg, {
    base: './',
    build: {
      outDir: '.single-build',
      emptyOutDir: true,
      cssCodeSplit: false,
      assetsInlineLimit: 100_000_000,
      rollupOptions: { output: { inlineDynamicImports: true } }
    }
  });
});
