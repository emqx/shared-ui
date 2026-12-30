import { baseCompile } from '@intlify/message-compiler'
import { expect, it } from 'vitest'
import { SQLTemplates } from '../sqlTemplate'

const dictionaries = import.meta.glob(
  ['../*/**/*.ts', '!../__test__/**', '!../zh-TW/integration.ts'],
  {
    eager: true,
  },
)

it('compiles all translations with the Vue I18n message compiler', () => {
  const errors: string[] = []

  function check(value: unknown, path: string) {
    if (typeof value === 'string') {
      baseCompile(value, {
        jit: true,
        onError: (error) => errors.push(`${path}: ${error.message}`),
      })
    } else if (value && typeof value === 'object') {
      for (const [key, entry] of Object.entries(value)) {
        check(entry, `${path}.${key}`)
      }
    }
  }

  expect(Object.keys(dictionaries).length).toBeGreaterThan(0)
  for (const [file, messages] of Object.entries(dictionaries)) {
    check(messages, file)
  }
  SQLTemplates.forEach(({ title, scene }, index) => {
    check({ title, scene }, `SQLTemplates[${index}]`)
  })

  expect(errors).toEqual([])
})
