import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// O domínio ainda não existe. SITE_URL define o endereço; na Vercel, sem ela,
// vale o endereço de produção que a própria Vercel informa.
const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };
const site =
  env.SITE_URL ||
  (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'always',
  // O CSS é pequeno: dentro do HTML, a página aparece sem esperar outro arquivo.
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap()],
});
