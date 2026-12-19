import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import process from 'node:process';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';

// index.html plus every generated page under services/<slug>/index.html
const input = Object.fromEntries([
  ['main', resolve(import.meta.dirname, 'index.html')],
  ...readdirSync(resolve(import.meta.dirname, 'services')).map((slug) => [
    slug,
    resolve(import.meta.dirname, 'services', slug, 'index.html'),
  ]),
]);

export default defineConfig(({ mode }) => {
  const { PORT } = loadEnv(mode, process.cwd(), 'PORT');
  const proxy = { '/api': 'http://127.0.0.1:' + (Number(PORT) || 3001) };
  return {
    plugins: [react()],
    server: { proxy },
    preview: { proxy },
    build: { rollupOptions: { input } },
  };
});
