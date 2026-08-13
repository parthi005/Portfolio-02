import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// If deploying to GitHub Pages under a repo (not a custom domain / username.github.io root),
// set base to '/<your-repo-name>/'. Otherwise leave as '/'.
export default defineConfig({
  plugins: [react()],
  base: '/Portfolio-02/',
  build: {
    target: 'es2019',
    sourcemap: false,
  },
});
