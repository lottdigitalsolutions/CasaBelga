// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

/**
 * URL pública do site (usada em canonical, hreflang, sitemap, Open Graph e dados estruturados).
 * Ordem de prioridade:
 *  1. SITE_URL (defina na Vercel quando o domínio próprio estiver registrado, ex.: https://www.casabelga.com.br)
 *  2. VERCEL_PROJECT_PRODUCTION_URL (preenchida automaticamente pela Vercel com o domínio de produção)
 *  3. localhost (desenvolvimento)
 */
const site =
  process.env.SITE_URL?.replace(/\/+$/, '') ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4321');

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // CSS crítico embutido no HTML: uma requisição a menos antes da primeira pintura.
    inlineStylesheets: 'always',
  },
  adapter: vercel({
    // Cache de imagens e assets fica a cargo da CDN da Vercel (ver vercel.json).
    webAnalytics: { enabled: false },
  }),
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', en: 'en', es: 'es' },
      },
    }),
  ],
  image: {
    // Sharp gera versões menores (WebP) de cada foto durante o build.
    responsiveStyles: false,
  },
  prefetch: false,
  devToolbar: { enabled: false },
});
