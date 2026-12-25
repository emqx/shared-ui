import {
  AIProviderType,
  EditedWay,
  FilterLogicalOperator,
  NodeType,
  ProcessingType,
  FallbackActionKind,
  FlowNodeType,
} from '@emqx/shared-ui-constants'
import type { Position, Edge, Node } from '@xyflow/vue'

export type FetchSuggestionsCallback = (result: Array<{ value: string }>) => void

export interface FunctionItem {
  id: string
  field: string
  func: {
    name: string
    args: Array<string | number>
  }
  alias: string
}

export type FunctionFormType = {
  editedWay: EditedWay
  form: Array<FunctionItem>
  sql: string
}

export interface FilterItem {
  field: string
  operator: string
  valueForComparison: string | number
}

export interface FilterFormData {
  groupOperator: FilterLogicalOperator
  // It can be used as the ID attribute for list elements, and can be used to
  // identify the source list and target list after a drag-and-drop operation.
  id: string
  items: Array<FilterItem | FilterFormData>
}

export interface FilterFormType {
  editedWay: EditedWay
  sql: string
  form: FilterFormData
}

export interface NodeItem {
  name: string
  specificType: string
}

export type PositionData =
  | { sourcePosition: Position; targetPosition?: undefined }
  | { targetPosition: Position; sourcePosition?: undefined }
  | { sourcePosition: Position; targetPosition: Position }

export type FlowData = Array<Node | Edge>

export interface RePub {
  payload: string
  topic: string
  qos: string | number
  retain: boolean
  mqtt_properties: Record<string, string>
  user_properties: string
  direct_dispatch?: boolean | string
}

export interface OutputItemObj {
  function: string
  args?: RePub
}

export interface FallbackActionRepublish {
  kind: FallbackActionKind.Republish
  args: RePub
}

export interface FallbackActionReference {
  kind: FallbackActionKind.Reference
  type: string
  name: string
  tags?: Array<string>
}

export type FallbackAction = FallbackActionRepublish | FallbackActionReference

export type FlowNodeData = {
  label?: string
  specificType: string
  isCreated?: boolean
  isChanged?: boolean
  isRemoved?: boolean
  /**
   * This value is true when acting as a fallback for any node
   */
  isFallback?: boolean
  desc?: string
  formData: any
}

export type FlowGraphNode = Node<FlowNodeData> & {
  /**
   * @deprecated `@xyflow/vue` v2 node slots do not forward top-level `label`; use `data.label` instead.
   */
  label?: string
}

/**
 * Sort by column
 * ‼️‼️‼️‼️‼️ Note that since the AI part is essentially a function, it is grouped together in the function part
 */
export type GroupedNode = {
  [NodeType.Source]: Array<FlowGraphNode>
  [ProcessingType.Filter]: Array<FlowGraphNode>
  [ProcessingType.Function]: Array<FlowGraphNode>
  [NodeType.Sink]: Array<FlowGraphNode>
  [NodeType.Fallback]?: Array<FlowGraphNode>
}

export interface AITransportOptions {
  checkout_timeout?: string
  connect_timeout?: string
  /** @minimum 1 */
  max_connections?: number
  recv_timeout?: string
}

export interface AIProviderForm {
  api_key: string
  base_url?: string
  name: string
  type: AIProviderType
  transport_options?: AITransportOptions
  anthropic_version?: string
}

export interface AnthropicCompletionProfile {
  anthropic_version?: string
  /** @minimum 1 */
  max_tokens?: number
  model?: string
  name: string
  provider_name: string
  system_prompt?: string
  type: AIProviderType.Anthropic
}

export interface OpenAICompletionProfile {
  model?: string
  name: string
  provider_name: string
  system_prompt?: string
  type: AIProviderType.OpenAI
}

export enum DecisionQuestionType {
  Predicate = 'predicate',
  Choice = 'choice',
  Score = 'score',
}

export interface DecisionChoiceOption {
  value: string | boolean
  description?: string
}
export interface DecisionScoreLevel {
  label: string
  description?: string
}
export type DecisionQuestion = { name: string; instructions: string } & (
  | { type: `${DecisionQuestionType.Predicate}` }
  | { type: `${DecisionQuestionType.Choice}`; choices: DecisionChoiceOption[] }
  | { type: `${DecisionQuestionType.Score}`; levels: DecisionScoreLevel[] }
)
export interface OpenAIDecisionsCompletionProfile {
  name: string
  provider_name: string
  type: AIProviderType.OpenAIDecisions
  model?: string
  questions: DecisionQuestion[]
}
export type AICompletionProfile =
  | AnthropicCompletionProfile
  | OpenAICompletionProfile
  | OpenAIDecisionsCompletionProfile

type OmitCompletionKeys = 'name' | 'provider_name' | 'type'
type AICompletion<T> = Omit<T, OmitCompletionKeys>
type AITotalConfig<T> = AIProviderForm & { input: string; alias: string } & AICompletion<T>

export type AIOpenAIConfig = AITotalConfig<OpenAICompletionProfile>
export type AIAnthropicConfig = AITotalConfig<AnthropicCompletionProfile>
export type AIDecisionsConfig = AITotalConfig<OpenAIDecisionsCompletionProfile>
export type AIConfig = AIOpenAIConfig | AIAnthropicConfig | AIDecisionsConfig
export interface RuleFunc {
  name: string
  args: Array<{
    name: string
    type: string
    required: boolean
    default?: any
    range?: Array<number | null>
    optionalValues?: Array<string>
    isReference?: boolean
  }>
}

export type FlowDataItemForSubmit<T> = {
  isCreated: boolean
  data: T
  needUpdateByAPI?: boolean
}

export type BridgeData = FlowDataItemForSubmit<Record<string, any>>

export interface NodeData {
  id: string
  type: FlowNodeType
  data: FlowNodeData
}

export interface EdgeData {
  source: string
  target: string
  sourceNode: FlowGraphNode
  targetNode: FlowGraphNode
}

export type ConnectionEdge = EdgeData

export type NodesAfterGroup = Record<FlowNodeType, Array<NodeData>>

export interface FlowDataMap {
  nodes: Array<NodeData>
  edges: Array<EdgeData>
}
