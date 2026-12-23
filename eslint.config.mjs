import nextVitals from 'eslint-config-next/core-web-vitals';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // Photos are local blob: and data: URLs, which next/image can't optimise.
      '@next/next/no-img-element': 'off',
      // Console output could leak ID card data.
      'no-console': 'error',
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'public/tesseract/**']),
]);
