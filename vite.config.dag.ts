import { crx, type ManifestV3Export } from '@crxjs/vite-plugin';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

import { localeMessages } from './custom-vite-plugins';
import manifest from './manifest.dag.json';

export default defineConfig({
  publicDir: false,
  plugins: [tsconfigPaths(), localeMessages(), crx({ manifest: manifest as ManifestV3Export })],
  define: {
    'import.meta.env.VOYAGER_PLUGIN_CATALOG_REMOTE': JSON.stringify('off'),
  },
  build: { outDir: 'dist_dag', modulePreload: false },
});
