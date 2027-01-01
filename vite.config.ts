import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: true,
    target: 'es2022',
    // The recorded replies are most of the first file, and every visitor needs them.
    chunkSizeWarningLimit: 1200,
    // The copy in a single file has nowhere to load a second script from.
    rollupOptions: process.env.VITE_DEMO === 'yes' ? { output: { inlineDynamicImports: true } } : {},
  },
});
