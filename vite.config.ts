import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import chatHandler from './api/chat.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  // Dev middleware runs in Node (never shipped to the browser), so the key
  // stays server-side. Only assign when truthy so undefined isn't coerced to "undefined".
  const geminiApiKey = (env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '').trim();
  if (geminiApiKey) {
    process.env.GEMINI_API_KEY = geminiApiKey;
  }
  const geminiModel = (env.GEMINI_MODEL || process.env.GEMINI_MODEL || '').trim();
  if (geminiModel) {
    process.env.GEMINI_MODEL = geminiModel;
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'dev-api-chat',
        configureServer(server) {
          server.middlewares.use('/api/chat', chatHandler);
        },
        configurePreviewServer(server) {
          server.middlewares.use('/api/chat', chatHandler);
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true,
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
