import { createSystem, defaultConfig } from '@chakra-ui/react';
import Palette from './palette';

import '@fontsource/noto-sans/latin-400.css';
import '@fontsource/noto-sans/latin-500.css';
import '@fontsource/noto-sans/latin-600.css';
import '@fontsource/noto-sans/latin-700.css';

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      fonts: {
        body: { value: "'Noto Sans', sans-serif" },
        heading: { value: "'Noto Sans', sans-serif" },
        mono: { value: 'Menlo, monospace' },
      },
      colors: {
        brand: {
          grey: { value: Palette.Grey100 },
          lightGrey: { value: Palette.Grey300 },
          darkGrey: { value: Palette.Grey600 },
          white: { value: Palette.White },
          indigo: {
            500: { value: Palette.Indigo500 },
          },
        },
        palette: {
          ...Object.fromEntries(
            Object.entries(Palette).map(([key, value]) => [key, { value }]),
          ),
        },
        indigo: {
          50: { value: Palette.Indigo50 },
          100: { value: Palette.Indigo100 },
          200: { value: Palette.Indigo200 },
          300: { value: Palette.Indigo300 },
          400: { value: Palette.Indigo400 },
          500: { value: Palette.Indigo500 },
          600: { value: Palette.Indigo600 },
          700: { value: Palette.Indigo700 },
          800: { value: Palette.Indigo800 },
          900: { value: Palette.Indigo900 },
        },
      },
    },
  },
  globalCss: {
    body: {
      bg: {
        base: Palette.Grey100,
        _dark: Palette.Grey900,
      },
      color: {
        base: Palette.Grey700,
        _dark: Palette.White,
      },
    },
  },
});
