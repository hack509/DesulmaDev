import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Deployed at the domain root (Vercel: https://desulma-dev.vercel.app).
// For a GitHub Pages project site, build with: BASE_PATH=/<repo>/ npm run build
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
});
