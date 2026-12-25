import { FlowNodeType, FrontendSinkType, ProcessingType } from '@emqx/shared-ui-constants'
import useFlowNode from './useFlowNode'
import { useFlowLocale } from './useFlowLocale'
import type { ConnectionEdge, FlowGraphNode } from '../types'

export default (): {
  checkConnection: (
    edge: ConnectionEdge,
    customValidator?: (edge: ConnectionEdge) => string,
  ) => Promise<void>
  isInputNode: (node: FlowGraphNode) => boolean
  isOutputNode: (node: FlowGraphNode) => boolean
  isDefaultNode: (node: FlowGraphNode) => boolean
} => {
  const { t } = useFlowLocale()

  const isInputNode = (node: FlowGraphNode) => node.type === FlowNodeType.Input
  const isOutputNode = (node: FlowGraphNode) => node.type === FlowNodeType.Output
  const isDefaultNode = (node: FlowGraphNode) => node.type === FlowNodeType.Default
  const { isBridgerNode, isActionBridgeNode, isWithFallbackNodes, isLikeFunctionType } =
    useFlowNode()
  const checkConnection = async (
    edge: ConnectionEdge,
    customValidator?: (edge: ConnectionEdge) => string,
  ) => {
    const { sourceNode, targetNode } = edge
    if (
      sourceNode.id === targetNode.id ||
      (isInputNode(sourceNode) && isInputNode(targetNode)) ||
      (isOutputNode(sourceNode) && isOutputNode(targetNode) && !isBridgerNode(sourceNode))
    ) {
      return Promise.reject(t('flow.incorrectConnection'))
    }
    if (isDefaultNode(sourceNode) && isDefaultNode(targetNode)) {
      const sourceType = sourceNode.data?.specificType
      const targetType = targetNode.data?.specificType
      if (!sourceType || !targetType) {
        return Promise.resolve()
      }
      if (sourceType === ProcessingType.Filter && isLikeFunctionType(targetType)) {
        return Promise.reject(t('flow.filterFunctionsWrongOrder'))
      }
    }
    if (isActionBridgeNode(sourceNode)) {
      if (targetNode.data.specificType === FrontendSinkType.Console) {
        return Promise.reject(t('flow.consoleFallbackWrong'))
      }
      if (isWithFallbackNodes(targetNode)) {
        return Promise.reject(t('flow.multipleFallbackWrong'))
      }
    }

    if (customValidator) {
      const errorMessage = customValidator(edge)
      if (errorMessage) {
        return Promise.reject(errorMessage)
      }
    }
    return Promise.resolve()
  }

  return {
    checkConnection,
    isInputNode,
    isOutputNode,
    isDefaultNode,
  }
}
