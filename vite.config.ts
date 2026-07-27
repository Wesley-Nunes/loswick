import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
    resolve: {
        alias: {
            '@assets': path.resolve(import.meta.dirname, 'src/assets')
        }
    },
    test: {
        environment: 'happy-dom',
        globals: true
    }
});
