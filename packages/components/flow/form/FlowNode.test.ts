// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, type App } from 'vue'
import { VueFlow, type NodeProps } from '@xyflow/vue'
import { FlowNodeType } from '@emqx/shared-ui-constants'
import { installFlowLocale } from '../composables/installFlowLocale'
import useGenerateFlowDataUtils from '../composables/useGenerateFlowDataUtils'
import FlowNode from './FlowNode.vue'

vi.mock('@xyflow/vue', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@xyflow/vue')>()),
  Handle: () => null,
}))

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  }
  if (typeof globalThis.DOMMatrixReadOnly === 'undefined') {
    globalThis.DOMMatrixReadOnly = class DOMMatrixReadOnly {
      m22 = 1
      constructor() {}
    } as unknown as typeof DOMMatrixReadOnly
  }
})

let app: App | undefined
let host: HTMLDivElement | undefined

afterEach(() => {
  app?.unmount()
  host?.remove()
  app = undefined
  host = undefined
})

describe('FlowNode label', () => {
  it.each([
    ['Explicit', 'Nested', 'Explicit'],
    ['', 'Nested', 'Nested'],
    ['', undefined, 'Legacy'],
  ])('renders %s with nested label %s as %s', (nodeLabel, label, expected) => {
    host = document.createElement('div')
    app = createApp({
      render: () =>
        h(FlowNode, {
          data: {
            type: FlowNodeType.Input,
            label: 'Legacy',
            data: { label, specificType: 'topic' },
          },
          nodeLabel,
          nodeIconSrc: '',
          overflowTooltipComponent: {},
        }),
    })
    app.use({ install: installFlowLocale }, { locale: 'en' })
    app.mount(host)
    expect(host.querySelector('.label')?.textContent?.trim()).toBe(expected)
  })

  it('renders a generated source title through the VueFlow node slot', async () => {
    host = document.createElement('div')
    document.body.append(host)
    app = createApp({
      setup() {
        const { generateNodesBaseRuleFrom } = useGenerateFlowDataUtils()
        const nodes = generateNodesBaseRuleFrom(
          ['test/topic'],
          () => 'Topic',
          () => 'test/topic',
          (type) => type,
        )
        return () =>
          h(
            VueFlow,
            { nodes },
            {
              [`node-${nodes[0].type}`]: (data: NodeProps) =>
                h(FlowNode, { data, nodeLabel: '', nodeIconSrc: '', overflowTooltipComponent: {} }),
            },
          )
      },
    })
    app.use({ install: installFlowLocale }, { locale: 'en' })
    app.mount(host)
    await nextTick()

    expect(host.querySelector('.flow-node .label')?.textContent?.trim()).toBe('Topic')
  })
})
