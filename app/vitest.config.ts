import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/__tests__/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'dist/',
        'src/__tests__/',
        '**/*.d.ts',
        'src/types/',
        'vite.config.ts',
        'vitest.config.ts',
        'src/index.tsx',
        '**/.eslintrc.*',
        '**/*.config.*',
      ],
      thresholds: {
        global: {
          statements: 80,
          branches: 80,
          functions: 80,
          lines: 80,
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@machinemetrics/mm-react-tools': resolve(
        __dirname,
        './src/__tests__/mocks/mm-react-tools.ts',
      ),
    },
  },
});
