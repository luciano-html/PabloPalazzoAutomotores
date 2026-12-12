import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Multi-página: "/" es el diseño actual (v0) y v1.html … v5.html son los mockups.
// Todos viven en la raíz del sitio para que las rutas relativas (./vehicles/…) funcionen igual.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        v1: resolve(__dirname, 'v1.html'),
        v2: resolve(__dirname, 'v2.html'),
        v3: resolve(__dirname, 'v3.html'),
        v4: resolve(__dirname, 'v4.html'),
        v5: resolve(__dirname, 'v5.html'),
      },
    },
  },
});
