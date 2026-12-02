import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Every site file is inside /public, so Vite's root is set to thta folder.
// publicDir is off because the whole root is "public".
export default defineConfig({
    root: 'public',
    publicDir: false,
    plugins: [react()],
    build: {
        outDir: '../dist',
        emptyOutDir: true,
    },
});