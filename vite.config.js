import { defineConfig } from 'vite';

export default defineConfig({
  root: 'public',
  build: { outDir: '../dist', emptyOutDir: true },
  // The app is a single self-contained HTML file with inline scripts and
  // gzipped wasm assets — Vite must not touch or re-bundle it.
  assetsInclude: [],
  optimizeDeps: { disabled: true },
  server: {
    host: '0.0.0.0',
    port: 5173,
    // 6.5 MB single file; on-the-fly transformation is pure overhead.
    middlewareMode: false,
  },
});
