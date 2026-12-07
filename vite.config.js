import { defineConfig } from 'vite';

// base relativa: el mismo build funciona en GitHub Pages
// (/blackjack-web-optV2/) y en Netlify (raíz del dominio).
export default defineConfig({
    base: './',
});
