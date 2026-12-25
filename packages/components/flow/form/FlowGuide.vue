<template>
  <VueFlow
    class="flow-guide"
    :nodes="nodes"
    :edges="edges"
    :delete-key-code="null"
    :nodes-draggable="false"
    :nodes-connectable="false"
    :zoom-on-scroll="false"
    :zoom-on-double-click="false"
    :zoom-on-pinch="false"
    :pan-on-drag="false"
    :min-zoom="1"
    :max-zoom="1"
  >
    <template #node-guide="data">
      <FlowGuideNode :data="data" :supportFallbackActions="supportFallbackActions" />
    </template>
  </VueFlow>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue'
import { VueFlow, setupVueFlow, type Node, type Edge } from '@xyflow/vue'
import FlowGuideNode from './FlowGuideNode.vue'
import useFlowGuideNodes from '../composables/useFlowGuideNodes'

const props = defineProps({
  guideFlowData: {
    type: Array as PropType<Array<Node | Edge>>,
    required: false,
  },
  supportFallbackActions: {
    type: Boolean,
    default: true,
  },
})

const { fitView } = setupVueFlow()

const { allGuideFlowData } = useFlowGuideNodes()

const guideData = computed(() => props.guideFlowData || allGuideFlowData)
const nodes = computed(() =>
  guideData.value
    .filter((item): item is Node => !('source' in item))
    .map((item) => {
      const topLevelLabel = (item as Node & { label?: unknown }).label
      const label = item.data?.label ?? topLevelLabel
      if (label === undefined || item.data?.label === label) {
        return item
      }
      return {
        ...item,
        data: {
          ...item.data,
          label,
        },
      }
    }),
)
const edges = computed(() => guideData.value.filter((item): item is Edge => 'source' in item))

defineExpose({
  fitView,
})
</script>

<style lang="scss">
.flow-guide {
  .vue-flow__node {
    cursor: default;
  }
}
</style>
