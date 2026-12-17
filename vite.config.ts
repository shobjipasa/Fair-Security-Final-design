import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build:standalone` makes one self-contained HTML file that opens with a double-click.
export default defineConfig(({ mode }) => ({
  plugins: mode === 'standalone' ? [react(), viteSingleFile()] : [react()],
  base: mode === 'standalone' ? './' : '/',
  build: mode === 'standalone' ? { outDir: 'standalone', assetsInlineLimit: 100_000_000 } : {},
}));
