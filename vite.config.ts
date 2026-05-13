import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@components': path.resolve(__dirname, 'src/components'),
      '@api':        path.resolve(__dirname, 'src/api'),
      '@context':    path.resolve(__dirname, 'src/context'),
      '@hooks':      path.resolve(__dirname, 'src/hooks'),
      '@store':      path.resolve(__dirname, 'src/store'),
      '@utils':      path.resolve(__dirname, 'src/utils'),
      '@validation': path.resolve(__dirname, 'src/validation'),
    },
  },
  server: { port: 5173 },
});
