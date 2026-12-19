import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import process from 'node:process';

export default defineConfig(({ mode }) => {
  const { PORT } = loadEnv(mode, process.cwd(), 'PORT');
  const proxy = { '/api': 'http://127.0.0.1:' + (Number(PORT) || 3001) };
  return {
    plugins: [react()],
    server: { proxy },
    preview: { proxy },
  };
});
