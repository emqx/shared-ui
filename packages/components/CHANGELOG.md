# @emqx/shared-ui-components

## 0.1.0

### Minor Changes

- **Breaking change for Flow consumers.** Replace `@vue-flow/core` with `@xyflow/vue@^2.1.0` for canvases that render shared Flow nodes or edges. Upgrade the canvas and shared components together so they use the same Vue Flow provider.

  - Bind `v-model:nodes` and `v-model:edges` separately and import `@xyflow/vue/dist/style.css`. Use `setupVueFlow()` when a parent component needs access to the canvas. `FlowGuide` still accepts a mixed `guideFlowData` array and exposes `fitView()`.
  - Use `FlowGraphNode` and `FlowNodeData` for custom nodes. Pass titles through `data.label` or the `nodeLabel` prop. Generated nodes retain the deprecated top-level `label` for compatibility, but v2 node slots do not forward it.
  - When validating connections or serializing a flow, resolve each edge's `source` and `target` IDs to `sourceNode` and `targetNode` as required by `EdgeData`.

- Fix native Node.js ESM imports by using the full `elkjs/lib/elk.bundled.js` path.

- Update the `@emqx/shared-ui-utils` peer dependency to `~0.0.30`.

## 0.0.21

### Patch Changes

- Update development Tailwind CSS to 3.4.19 and refresh vulnerable tooling dependencies while preserving the existing Tailwind peer range.

- Upgrade Vue I18n to fix translation escaping vulnerabilities, Vue to fix an SSR XSS vulnerability, and Lodash to fix prototype pollution vulnerabilities. Require patched Vue and Element Plus peers in components.

  `@emqx/shared-ui-utils` now requires Node.js 22 or later because the patched Vue I18n dependency requires it. `@emqx/shared-ui-components` now requires Vue `^3.5.42` and Element Plus `^2.11.1`.

  When using `useLocale` translations with `escapeParameter: true`, supply named parameters as own enumerable properties. Pass inherited fields or prototype getters explicitly, for example `{ name: person.name }`.

- Updated dependencies
  - @emqx/shared-ui-utils@0.0.29

## 0.0.20

### Patch Changes

- Add opt-in OpenAI Decisions nodes with predicate, choice, and score question editing, validation, and output guidance. Preserve separate Decisions profile and provider names.
- Updated dependencies
  - @emqx/shared-ui-constants@0.0.16
  - @emqx/shared-ui-i18n@0.0.86

## 0.0.19

### Patch Changes

- Add optional Traditional Chinese dictionaries for integration schemas, rule SQL, rule functions, and Flow. Support injected locale messages in Flow components and utilities, with English fallback when Traditional Chinese resources are absent. Include S3 signing region labels and descriptions in the i18n release.
- Updated dependencies
  - @emqx/shared-ui-utils@0.0.28

## 0.0.18

### Patch Changes

- Filter Flow processing functions by EMQX version while preserving saved function expressions.
- Updated dependencies
  - @emqx/shared-ui-constants@0.0.14
  - @emqx/shared-ui-utils@0.0.27

## 0.0.17

### Patch Changes

- Adapt new rule input format `$sources/`
- Updated dependencies
  - @emqx/shared-ui-constants@0.0.10

## 0.0.16

### Patch Changes

- New fields in IoTDB
  Do not merge same nodes in flow

## 0.0.15

### Patch Changes

- Dep of components and label for AWS Timestamp

## 0.0.14

### Patch Changes

- Updated desc and fixed a issue in flow

## 0.0.13

### Patch Changes

- Fixed some issues in flow

## 0.0.12

### Patch Changes

- Fixed issue that some sql could not be processed
- Updated dependencies
  - @emqx/shared-ui-constants@0.0.6

## 0.0.11

### Patch Changes

- Add `label-extra` slot in FlowNode
- Updated dependencies
  - @emqx/shared-ui-constants@0.0.4

## 0.0.10

### Patch Changes

- add shared AI node form

## 0.0.9

### Patch Changes

- add useEditFlow hook

## 0.0.8

### Patch Changes

- repulish shared components due to CI fixed

## 0.0.7

### Patch Changes

- add shared flow codes
- Updated dependencies
  - @emqx/shared-ui-constants@0.0.3
  - @emqx/shared-ui-utils@0.0.19

## 0.0.6

### Patch Changes

- fix SQLGenerator component and add ruleSQL ja translations
- Updated dependencies
  - @emqx/shared-ui-utils@0.0.18

## 0.0.5

### Patch Changes

- add i18n & component & hook for rule
- Updated dependencies
  - @emqx/shared-ui-utils@0.0.17

## 0.0.4

### Patch Changes

- Tip for streaming host

## 0.0.3

### Patch Changes

- Update Form Component to Adapt API Changed and Fixed Some Issues

## 0.0.2

### Patch Changes

- Add Streaming
- Updated dependencies
  - @emqx/shared-ui-constants@0.0.2
  - @emqx/shared-ui-utils@0.0.15
