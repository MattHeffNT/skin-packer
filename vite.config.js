import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://MattHeffNT.github.io/skin-packer/
export default defineConfig({
    base: '/skin-packer/',
    plugins: [react()],
    build: {
        outDir: 'build',
    },
});
