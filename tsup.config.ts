import { defineConfig } from 'tsup';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  entry: {
    index: 'src/package.ts',
    tokens: 'src/tokens/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  splitting: false,
  treeshake: true,
  target: 'es2022',
  tsconfig: 'tsconfig.lib.json',
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    'react-coolicons',
    '@coolicons-dev/solid',
    'geist',
  ],
  esbuildOptions(options) {
    options.alias = {
      '@': path.resolve(dirname, 'src'),
    };
  },
});
