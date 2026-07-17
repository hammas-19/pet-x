import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    open: true
  },
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        services: resolve(import.meta.dirname, 'services/index.html'),
        pricing: resolve(import.meta.dirname, 'pricing/index.html'),
        verifyLetter: resolve(import.meta.dirname, 'verify-letter/index.html'),
        resources: resolve(import.meta.dirname, 'resources/index.html'),
        contact: resolve(import.meta.dirname, 'contact/index.html')
      }
    }
  }
});
