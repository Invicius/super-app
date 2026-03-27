import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as Repack from '@callstack/repack';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Rspack configuration enhanced with Re.Pack defaults for React Native.
 *
 * Learn about Rspack configuration: https://rspack.dev/config/
 * Learn about Re.Pack configuration: https://re-pack.dev/docs/guides/configuration
 */

export default Repack.defineRspackConfig(({ _, platform }) => {
  return {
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
        name: 'RepackCore',
        filename: 'RepackCore.container.js.bundle',
        dts: false,
        remotes: {
          RepackModule: `RepackModule@http://localhost:9000/${platform}/RepackModule.container.js.bundle`,
          RepackModule2: `RepackModule2@http://localhost:9001/${platform}/RepackModule2.container.js.bundle`,
          // RepackModule: `RepackModule@https://splendorous-yeot-3ecb37.netlify.app/${platform}/remotes/RepackModule.container.js.bundle`,
          // RepackModule2: `RepackModule2@https://frabjous-rugelach-02ecf8.netlify.app/${platform}/remotes/RepackModule2.container.js.bundle`,
        },
        shared: {
          //libs(que usam cod nativo) e pods de todos os MiniApps que o host consome
          react: { singleton: true, eager: true },
          'react-native': { singleton: true, eager: true },
          'react-native-safe-area-context': {
            singleton: true,
            eager: true,
          },
          'react-native-linear-gradient': {
            singleton: true,
            eager: true,
          },
        },
      }),
    ],
  };
});
