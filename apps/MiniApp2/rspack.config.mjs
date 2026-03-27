import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as Repack from '@callstack/repack';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STANDALONE = Boolean(process.env.STANDALONE);
/**
 * Rspack configuration enhanced with Re.Pack defaults for React Native.
 *
 * Learn about Rspack configuration: https://rspack.dev/config/
 * Learn about Re.Pack configuration: https://re-pack.dev/docs/guides/configuration
 */

export default Repack.defineRspackConfig({
  context: __dirname,
  entry: './index.js',
  resolve: {
    ...Repack.getResolveOptions(),
  },
  module: {
    rules: [
      {
        test: /\.[cm]?[jt]sx?$/,
        type: 'javascript/auto',
        use: {
          loader: '@callstack/repack/babel-swc-loader',
          parallel: true,
          options: {},
        },
      },
      ...Repack.getAssetTransformRules(),
    ],
  },
  plugins: [
    new Repack.RepackPlugin(),
    new Repack.plugins.ModuleFederationPluginV2({
      name: 'RepackModule2',
      dts: false,
      filename: 'RepackModule2.container.js.bundle',
      exposes: { './MiniApp2': './App' },
      shared: {
        //libs(que usam cod nativo) e pods de todos os MiniApps que este MiniApp2 consome
        // e que ele usa

        react: { singleton: true, eager: STANDALONE },
        'react-native': {
          singleton: true,
          eager: STANDALONE,
        },
        'react-native-safe-area-context': {
          singleton: true,
          eager: STANDALONE,
        },
        'react-native-linear-gradient': {
          singleton: true,
          eager: STANDALONE,
        },
      },
    }),
  ],
});
