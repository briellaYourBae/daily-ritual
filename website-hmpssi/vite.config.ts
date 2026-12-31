import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [tailwindcss()],
    build: {
        outDir: resolve(import.meta.dirname, 'dist'),
        emptyOutDir: true,
    },
});
