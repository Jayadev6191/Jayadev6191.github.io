import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// User site (jayadev6191.github.io) is served from the domain root, so base stays '/'.
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: { silenceDeprecations: ['import'] },
    },
  },
  build: {
    outDir: 'dist',
    // Keep Vite's hashed bundles apart from the static files in public/assets.
    assetsDir: 'static',
  },
});
