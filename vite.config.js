import os from 'os';
import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base './' ensures the production bundle works cleanly on GitHub Pages
// regardless of the repository subpath.
// Store Vite's pre-bundled cache in the OS temp folder to avoid OneDrive file locking.
export default defineConfig({
  plugins: [react()],
  base: './',
  cacheDir: path.join(os.tmpdir(), 'sunny-lilac-cafe-vite-cache'),
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'three',
      '@react-three/fiber',
      '@react-three/drei/web/Html',
    ],
  },
});
