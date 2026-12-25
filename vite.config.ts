import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths: the built app also works from a subfolder of a website.
  base: './',
  plugins: [react(), tailwindcss()],
  server: { port: 3000 },
  preview: { port: 3000 },
});
