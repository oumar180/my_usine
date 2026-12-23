import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le dossier de sortie reste « build », comme avec Create React App.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  build: { outDir: 'build' },
});
