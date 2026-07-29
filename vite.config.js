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
        esaLetter: resolve(import.meta.dirname, 'esa-letter/index.html'),
        psdLetter: resolve(import.meta.dirname, 'psd-letter/index.html'),
        howItWorks: resolve(import.meta.dirname, 'how-it-works/index.html'),
        services: resolve(import.meta.dirname, 'services/index.html'),
        pricing: resolve(import.meta.dirname, 'pricing/index.html'),
        verifyLetter: resolve(import.meta.dirname, 'verify-letter/index.html'),
        blog: resolve(import.meta.dirname, 'blog/index.html'),
        contact: resolve(import.meta.dirname, 'contact/index.html'),
        blogEsaHousingRights: resolve(import.meta.dirname, 'blog/esa-housing-rights/index.html'),
        blogEsaVsPsd: resolve(import.meta.dirname, 'blog/esa-vs-psd-differences/index.html'),
        blogTalkToProvider: resolve(import.meta.dirname, 'blog/talk-to-provider-about-esa/index.html'),
        blogFhaAda: resolve(import.meta.dirname, 'blog/fha-ada-laws-esa/index.html'),
        blogTravel: resolve(import.meta.dirname, 'blog/traveling-with-esa/index.html'),
        blogRenew: resolve(import.meta.dirname, 'blog/renew-esa-letter/index.html'),
        faq: resolve(import.meta.dirname, 'faq/index.html')
      }
    }
  }
});
