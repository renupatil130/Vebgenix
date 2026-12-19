import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import process from 'node:process';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { sitePages } from './scripts/sitePages.js';
import { policies } from './src/policies.js';

// Home, policy documents and generated service pages are all separate entries.
const input = Object.fromEntries([
  ['main', resolve(import.meta.dirname, 'index.html')],
  ...policies.map(({ href }) => [
    href.slice(1, -1),
    resolve(import.meta.dirname, '.' + href, 'index.html'),
  ]),
  ...readdirSync(resolve(import.meta.dirname, 'services')).map((slug) => [
    slug,
    resolve(import.meta.dirname, 'services', slug, 'index.html'),
  ]),
]);

export default defineConfig(({ mode }) => {
  const { PORT } = loadEnv(mode, process.cwd(), 'PORT');
  const proxy = { '/api': 'http://127.0.0.1:' + (Number(PORT) || 3001) };
  return {
    plugins: [sitePages(import.meta.dirname), react()],
    server: { proxy },
    preview: { proxy },
    build: { rolldownOptions: { input } },
  };
});
