// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, type App } from 'vue'
import { NodeType } from '@emqx/shared-ui-constants'
import { enFlow } from '../../../i18n/lib/en/flow'
import { installFlowLocale } from '../composables/installFlowLocale'
import FlowGuide from './FlowGuide.vue'

const FlowLocalePlugin = { install: installFlowLocale }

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
})

describe('FlowGuide', () => {
  it('renders built-in guide node titles and descriptions', async () => {
    host = document.createElement('div')
    document.body.append(host)

    app = createApp({
      render: () => h(FlowGuide),
    })
    app.use(FlowLocalePlugin, { locale: 'en' })
    app.mount(host)
    await nextTick()

    const labels = Array.from(host.querySelectorAll('.flow-guide-node .label')).map(
      (el) => el.textContent?.trim(),
    )
    const descs = Array.from(host.querySelectorAll('.flow-guide-node .desc')).map(
      (el) => el.textContent?.trim(),
    )

    expect(labels).toEqual([
      enFlow.guideSourceNodeLabel,
      enFlow.guideProcessingNodeLabel,
      enFlow.guideSinkNodeLabel,
      enFlow.guideFallbackNodeLabel,
    ])
    expect(descs).toEqual([
      enFlow.guideSourceNodeDesc,
      enFlow.guideProcessingNodeDesc,
      enFlow.guideSinkNodeDesc,
      enFlow.guideFallbackNodeDesc,
    ])
  })

  it('preserves top-level label from custom guideFlowData', async () => {
    host = document.createElement('div')
    document.body.append(host)

    const customGuideFlowData = [
      {
        id: 'custom-source',
        label: 'Custom Source Title',
        data: { type: NodeType.Source, desc: 'Custom Source Desc' },
        type: 'guide',
        position: { x: 0, y: 0 },
      },
    ]

    app = createApp({
      render: () => h(FlowGuide, { guideFlowData: customGuideFlowData }),
    })
    app.use(FlowLocalePlugin, { locale: 'en' })
    app.mount(host)
    await nextTick()

    expect(host.querySelector('.flow-guide-node .label')?.textContent?.trim()).toBe(
      'Custom Source Title',
    )
    expect(host.querySelector('.flow-guide-node .desc')?.textContent?.trim()).toBe(
      'Custom Source Desc',
    )
  })
})
