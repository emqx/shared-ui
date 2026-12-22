import { resolve } from 'path'
import { createViteConfig } from '../../vite.config'

const globals = {
  '@emqx/shared-ui-constants': 'SharedUIConstants',
  '@emqx/shared-ui-i18n': 'SharedUII18n',
  'hocon-parser': 'parseHocon',
  'json-bigint': 'JSONbig',
  papaparse: 'Papa',
  vue: 'Vue',
  'vue-i18n': 'VueI18n',
}

const baseConfig = createViteConfig({
  name: '@emqx/shared-ui-utils',
  entry: 'packages/utils/lib/index.ts',
  fileName: 'index',
  external: [
    '@emqx/shared-ui-constants',
    '@emqx/shared-ui-i18n',
    'hocon-parser',
    'json-bigint',
    'papaparse',
    'vue',
    'vue-i18n',
  ],
  globals,
})

export default {
  ...baseConfig,
  build: {
    ...baseConfig.build,
    rollupOptions: {
      ...baseConfig.build?.rollupOptions,
      output: [
        {
          format: 'es' as const,
          preserveModules: true,
          preserveModulesRoot: resolve(__dirname, 'lib'),
          entryFileNames: '[name].js',
        },
        {
          format: 'umd' as const,
          name: '@emqx/shared-ui-utils',
          entryFileNames: 'index.umd.cjs',
          globals,
        },
      ],
    },
  },
}
