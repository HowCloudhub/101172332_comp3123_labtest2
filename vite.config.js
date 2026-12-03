import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true'
    ? '/101172332_comp3123_labtest2/'
    : '/',
  plugins: [react()],
});