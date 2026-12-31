import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const projectRoot = resolve(process.cwd(), 'company-profile-organisasi');

export default defineConfig({
    root: projectRoot,
    build: {
        outDir: resolve(process.cwd(), 'dist'),
        emptyOutDir: true,
        rollupOptions: {
            input: {
                home: resolve(projectRoot, 'index.html'),
                struktur: resolve(projectRoot, 'struktur.html'),
                rkt: resolve(projectRoot, 'rkt.html'),
                capaian: resolve(projectRoot, 'capaian.html'),
                buletin: resolve(projectRoot, 'buletin.html'),
                masukan: resolve(projectRoot, 'masukan.html'),
            },
        },
    },
});
