import { defineConfig } from 'vite';

export default defineConfig({
  // This is a user site repository: https://Baldauren1.github.io
  // Therefore the site is deployed at the domain root.
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
