import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import process from 'node:process';
import { resolve } from 'node:path';
import { sitePages } from './scripts/sitePages.js';
import { paths } from './scripts/seo.mjs';

// Home, policy documents and generated service pages are all separate entries.
const input = Object.fromEntries(paths.map(path => [
  path === '/' ? 'main' : path.split('/').at(-2),
  resolve(import.meta.dirname, '.' + path, 'index.html'),
]));

export default defineConfig(({ mode }) => {
  const { PORT } = loadEnv(mode, process.cwd(), 'PORT');
  const proxy = { '/api': 'http://127.0.0.1:' + (Number(PORT) || 3001) };
  return {
    appType: 'mpa',
    plugins: [sitePages(import.meta.dirname), react()],
    server: { proxy },
    preview: { proxy },
    build: { rolldownOptions: { input } },
  };
});
