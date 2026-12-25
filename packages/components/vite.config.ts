import { resolve } from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'index.ts'),
      name: '@emqx/shared-ui-components',
      fileName: 'index',
      cssFileName: 'style',
    },
    rollupOptions: {
      external: [
        'vue',
        'element-plus',
        '@emqx/shared-ui-utils',
        '@emqx/shared-ui-constants',
        '@xyflow/vue',
        'sortablejs',
        'elkjs/lib/elk.bundled.js',
      ],
      output: {
        globals: {
          vue: 'Vue',
          'element-plus': 'ElementPlus',
          '@emqx/shared-ui-utils': 'SharedUIUtils',
          '@xyflow/vue': 'XyflowVue',
          sortablejs: 'Sortable',
          'elkjs/lib/elk.bundled.js': 'ELK',
        },
      },
    },
    cssCodeSplit: false,
  },
  plugins: [vue(), visualizer()],
  resolve: {
    extensions: ['.ts', '.vue'],
  },
})
