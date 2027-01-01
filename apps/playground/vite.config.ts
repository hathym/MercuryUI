import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';
import { cloudflare } from '@cloudflare/vite-plugin';
import { getMercuryThemeInitScript } from '../../packages/ui/src/theme/initScript.tsx';

const useHttps = process.env.MERCURY_HTTP !== '1';

function mercuryThemeHeadPlugin() {
  return {
    name: 'mercury-theme-head',
    transformIndexHtml() {
      return [
        {
          tag: 'script',
          injectTo: 'head' as const,
          children: getMercuryThemeInitScript({ defaultTheme: 'system' }),
        },
      ];
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), ...(useHttps ? [basicSsl()] : []), mercuryThemeHeadPlugin(), cloudflare()],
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
