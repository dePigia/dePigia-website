import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
    build: {
        rolldownOptions: {
            input: {
                index: resolve(import.meta.dirname, 'index.html'),
                about: resolve(import.meta.dirname, 'about/index.html'),
                games: resolve(import.meta.dirname, 'games/index.html'),
		        whoiam: resolve(import.meta.dirname, 'whoiam/index.html'),
                software: resolve(import.meta.dirname, 'software/index.html')
            }
        }
    }
});
