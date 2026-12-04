import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { target: 'es2022', outDir: 'dist', chunkSizeWarningLimit: 650 }, server: { host: '0.0.0.0', allowedHosts: true } });
