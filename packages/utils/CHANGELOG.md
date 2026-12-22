# @emqx/shared-ui-utils

## 0.0.30

### Patch Changes

- Externalize runtime and peer dependencies in the Vite library build, enable `preserveModules` with `"sideEffects": false` for ESM tree-shaking, upgrade `papaparse` to `^5.7.2`, and move `vue` (`^3.5.42`) and `vue-i18n` (`^11.4.22`) to `peerDependencies`.

## 0.0.29

### Patch Changes

- Refresh the locked Vue I18n source-map dependency to address a denial-of-service vulnerability.

- Upgrade Vue I18n to fix translation escaping vulnerabilities, Vue to fix an SSR XSS vulnerability, and Lodash to fix prototype pollution vulnerabilities. Require patched Vue and Element Plus peers in components.

  `@emqx/shared-ui-utils` now requires Node.js 22 or later because the patched Vue I18n dependency requires it. `@emqx/shared-ui-components` now requires Vue `^3.5.42` and Element Plus `^2.11.1`.

  When using `useLocale` translations with `escapeParameter: true`, supply named parameters as own enumerable properties. Pass inherited fields or prototype getters explicitly, for example `{ name: person.name }`.

## 0.0.28

### Patch Changes

- Add optional Traditional Chinese dictionaries for integration schemas, rule SQL, rule functions, and Flow. Support injected locale messages in Flow components and utilities, with English fallback when Traditional Chinese resources are absent. Include S3 signing region labels and descriptions in the i18n release.
- Updated dependencies
  - @emqx/shared-ui-i18n@0.0.85

## 0.0.27

### Patch Changes

- Accept compatible shared constants and i18n releases and remove import-time debug output.

## 0.0.26

### Patch Changes

- Externalize shared constants and i18n dependencies so consumers use their installed package versions.

## 0.0.25

### Patch Changes

- Process quota in hocon

## 0.0.24

### Patch Changes

- Correct template for IoTDB table

## 0.0.23

### Patch Changes

- Adapt new dialect in IoTDB

## 0.0.22

### Patch Changes

- add getKeywordsFromSQL function

## 0.0.21

### Patch Changes

- Enhance objectToHocon function to support nested objects with indentation

## 0.0.20

### Patch Changes

- Add HOCON parser and formatter

## 0.0.19

### Patch Changes

- add shared flow codes
- Updated dependencies
  - @emqx/shared-ui-constants@0.0.3

## 0.0.18

### Patch Changes

- fix SQLGenerator component and add ruleSQL ja translations
- Updated dependencies
  - @emqx/shared-ui-i18n@0.0.48

## 0.0.17

### Patch Changes

- add i18n & component & hook for rule
- Updated dependencies
  - @emqx/shared-ui-i18n@0.0.47

## 0.0.16

### Patch Changes

- Fixed IoTDB batch template issue

## 0.0.15

### Patch Changes

- Add Streaming
- Updated dependencies
  - @emqx/shared-ui-constants@0.0.2
  - @emqx/shared-ui-i18n@0.0.31

## 0.0.14

### Patch Changes

- Supported batch settings for datalayers

## 0.0.13

### Patch Changes

- 7f32b99: Fix can not export useBatchSettings & formatValueToMinUnit type

## 0.0.12

### Patch Changes

- add batch settings

## 0.0.11

### Patch Changes

- ca4ee85: Fix can not export the download util

## 0.0.10

### Patch Changes

- Add download utils function

## 0.0.9

### Patch Changes

- Add format functions

## 0.0.8

### Patch Changes

- 874faac: Add isEmptyObj func and fix can not import json utils
- 5a1924c: Add is json string func

## 0.0.7

### Patch Changes

- 846a6fb: Update JSON utils

## 0.0.6

### Patch Changes

- Add more test caess

## 0.0.5

### Patch Changes

- 6ddc2d7: Add object utils functions
- d64ee91: Update test unit function
- 64628ec: Add object untils
