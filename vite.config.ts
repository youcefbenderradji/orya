import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.ORYA_SITE_URL;
const basePath = siteUrl ? new URL(siteUrl).pathname.replace(/\/+$/, '') + '/' : '/';

export default defineConfig({
  base: basePath === '/' ? './' : basePath,
  define: { 'import.meta.env.VITE_ORYA_BASE_PATH': JSON.stringify(basePath) },
  ssr: { noExternal: ['gsap'] },
  plugins: [react(), tailwindcss()],
});