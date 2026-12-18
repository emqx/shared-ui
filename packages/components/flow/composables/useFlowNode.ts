import { Position } from '@xyflow/vue'
import {
  AI_PLACEHOLDER_TYPE,
  BridgeType,
  FlowNodeType,
  FrontendSinkType,
  FrontendSourceType,
  isNotBridgeSourceTypes,
  NodeType,
  ProcessingType,
  OptionalProcessingType,
  SourceTypeAllMsgsAndEvents,
} from '@emqx/shared-ui-constants'
import { useFlowLocale } from './useFlowLocale'
import type {
  FilterFormData,
  FilterFormType,
  FlowGraphNode,
  NodeItem,
  PositionData,
} from '../types'

export interface FlowNodeOptions {
  /** Additional processing nodes to expose. Existing consumers keep the default list. */
  additionalProcessingTypes?: Array<ProcessingType | OptionalProcessingType>
}

export default (
  options: FlowNodeOptions = {},
): {
  nodeWidth: number
  getNodeHeight: (specificType: string) => number
  processingNodeList: Array<NodeItem>
  getNodeClass: (type: NodeType) => string
  getFlowNodeHookPosition: (nodeType: FlowNodeType) => PositionData
  getTypeCommonData: (type: NodeType) => { type: FlowNodeType; class: string } & PositionData
  isBridgerNode: (node: Partial<FlowGraphNode>) => boolean
  isActionBridgeNode: (node: Partial<FlowGraphNode>) => boolean
  isWithFallbackNodes: (node: FlowGraphNode) => boolean
  isBridgeType: (type: string) => boolean
  isAIType: (type: string) => boolean
  isLikeFunctionType: (type: string) => boolean
  getCommonTypeLabel: (specificType: string) => string
  getNodeInfoFunc: (node: FlowGraphNode, getEventLabel?: (event: string) => string) => string
} => {
  const { t } = useFlowLocale()

  /**
   * just record, not for setting
   */
  const nodeWidth = 200
  const getNodeHeight = (specificType: string) => {
    const list: Array<string> = [ProcessingType.Function, FrontendSinkType.Console]
    if (list.includes(specificType)) {
      return 42
    }
    return 66
  }

  const nodeClassMap: Record<NodeType, string> = {
    [NodeType.Source]: 'node-source',
    [NodeType.Processing]: 'node-processing',
    [NodeType.Sink]: 'node-sink',
    [NodeType.Fallback]: 'node-sink',
  }
  const getNodeClass = (type: NodeType) => nodeClassMap[type]

  const getFlowNodeHookPosition = (nodeType: FlowNodeType) => {
    if (nodeType === FlowNodeType.Input) {
      return { sourcePosition: Position.Right }
    }
    if (nodeType === FlowNodeType.Output) {
      return { targetPosition: Position.Left }
    }
    return { sourcePosition: Position.Right, targetPosition: Position.Left }
  }

  const typeMap = {
    [NodeType.Source]: FlowNodeType.Input,
    [NodeType.Processing]: FlowNodeType.Default,
    [NodeType.Sink]: FlowNodeType.Output,
    [NodeType.Fallback]: FlowNodeType.Output,
  }
  const getTypeCommonData = (type: NodeType) => {
    const flowNodeType = typeMap[type]
    return {
      class: `node-item ${getNodeClass(type)}`,
      type: flowNodeType,
      ...getFlowNodeHookPosition(flowNodeType),
    }
  }

  const commonTypeLabelMap: Record<string, string> = {
    [FrontendSourceType.Message]: t('flow.message'),
    [FrontendSourceType.Event]: t('flow.event'),
    [ProcessingType.Function]: t('flow.dataProcessing'),
    [ProcessingType.Filter]: t('flow.filter'),
    [ProcessingType.AIOpenAI]: 'OpenAI',
    [OptionalProcessingType.AIOpenAIDecisions]: 'OpenAI Decisions',
    [ProcessingType.AIAnthropic]: 'Anthropic',
    [ProcessingType.AIGemini]: 'Gemini',
    [FrontendSinkType.Console]: t('flow.consoleOutput'),
    [FrontendSinkType.Republish]: t('flow.republish'),
  }
  const getCommonTypeLabel = (specificType: string): string => {
    return commonTypeLabelMap[specificType] || ''
  }

  const countFiltersNum = (filter: FilterFormData) => {
    return filter.items.reduce((count, item) => {
      if ('items' in item) {
        count += countFiltersNum(item)
      } else {
        count += 1
      }
      return count
    }, 0)
  }

  const isNotBridgeSourceNodeSpecificTypes = [
    FrontendSourceType.Message,
    FrontendSourceType.Event,
    SourceTypeAllMsgsAndEvents,
  ]
  const isNotBridgeSinkNodeTypes: Array<string> = [
    FrontendSinkType.Console,
    FrontendSinkType.Republish,
  ]
  /**
   * ‼️‼️‼️ bridge node contains source and action node
   */
  const isBridgerNode = ({ type, data }: Partial<FlowGraphNode>): boolean => {
    const { specificType } = data || {}
    return (
      (type === FlowNodeType.Input &&
        !isNotBridgeSourceNodeSpecificTypes.includes(specificType ?? '')) ||
      (type === FlowNodeType.Output && !isNotBridgeSinkNodeTypes.includes(specificType ?? ''))
    )
  }
  const isActionBridgeNode = (node: Partial<FlowGraphNode>): boolean =>
    node.type === FlowNodeType.Output && isBridgerNode(node)

  const isWithFallbackNodes = (node?: FlowGraphNode) => {
    if (!node || node?.type !== FlowNodeType.Output || !isBridgerNode(node)) {
      return false
    }
    const fallbackActions = node.data.formData?.fallback_actions ?? []
    return fallbackActions.length > 0
  }

  const processingTypes: Array<string> = [
    ...Object.values(ProcessingType),
    ...Object.values(OptionalProcessingType),
  ]
  const isNotBridgeTypes: Array<string> = [
    ...isNotBridgeSourceTypes,
    ...processingTypes,
    FrontendSinkType.Republish,
    FrontendSinkType.Console,
  ]
  const isBridgeType = (type: string) => {
    const isBridge = Object.entries(BridgeType).some(([, value]) => value === type)
    return !isNotBridgeTypes.includes(type) && isBridge
  }

  const defaultTypesNotAI: Array<string> = [ProcessingType.Filter, ProcessingType.Function]
  const isAIType = (type: string) => {
    return (
      type === AI_PLACEHOLDER_TYPE ||
      (processingTypes.includes(type) && !defaultTypesNotAI.includes(type))
    )
  }

  const isLikeFunctionType = (type: string) => {
    return isAIType(type) || type === ProcessingType.Function
  }

  const getFilterInfo = (filter: FilterFormType) => {
    const num = countFiltersNum(filter.form)
    return `${num} ${t('flow.condition', num)}`
  }

  const getNodeInfoFunc = (
    node: FlowGraphNode,
    getEventLabel?: (event: string) => string,
  ): string => {
    const { specificType, formData } = node.data
    if (!specificType || !formData) {
      return ''
    }
    if (specificType === OptionalProcessingType.AIOpenAIDecisions) {
      return (formData.questions ?? [])
        .map((question: { name: string }) => question.name)
        .join(', ')
    }
    if (isAIType(specificType)) {
      return `${t('flow.systemPrompt')}${t('common.colon')}${formData.system_prompt}`
    }
    switch (specificType) {
      case FrontendSourceType.Message:
        return `${t('common.topic')}${t('common.colon')}${formData.topic}`
      case FrontendSourceType.Event:
        return `${t('flow.event')}${t('common.colon')}${
          getEventLabel ? getEventLabel(formData.event) : formData.event
        }`
      case ProcessingType.Function:
        return ''
      case ProcessingType.Filter:
        return getFilterInfo(formData)
      case FrontendSinkType.Console:
        return ''
      case FrontendSinkType.Republish:
        return `${t('common.topic')}${t('common.colon')}${formData.args?.topic}`
      default:
        return `${t('common.name')}${t('common.colon')}${formData.name}`
    }
  }

  const generateProcessingNodeByType = (type: string): NodeItem => ({
    name: getCommonTypeLabel(type),
    specificType: type,
  })
  const processingNodeTypes: Array<ProcessingType | OptionalProcessingType> =
    Object.values(ProcessingType)
  if (options.additionalProcessingTypes?.includes(OptionalProcessingType.AIOpenAIDecisions)) {
    processingNodeTypes.splice(
      processingNodeTypes.indexOf(ProcessingType.AIOpenAI) + 1,
      0,
      OptionalProcessingType.AIOpenAIDecisions,
    )
  }
  const processingNodeList: Array<NodeItem> = [
    ...new Set([...processingNodeTypes, ...(options.additionalProcessingTypes ?? [])]),
  ].map(generateProcessingNodeByType)

  return {
    nodeWidth,
    getNodeHeight,
    processingNodeList,
    getNodeClass,
    getFlowNodeHookPosition,
    getTypeCommonData,
    isBridgerNode,
    isActionBridgeNode,
    isWithFallbackNodes,
    isBridgeType,
    isAIType,
    isLikeFunctionType,
    getCommonTypeLabel,
    getNodeInfoFunc,
  }
}
