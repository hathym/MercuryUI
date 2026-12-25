import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

const useHttps = process.env.MERCURY_HTTP !== '1';

export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), ...(useHttps ? [basicSsl()] : [])],
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
    },
  },
});
