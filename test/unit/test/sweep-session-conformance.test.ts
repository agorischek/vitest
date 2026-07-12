import { expect, test } from 'vitest'
import { isExternalUrl } from '@vitest/utils/helpers'

test('Sweep explicit change session', () => {
  expect(isExternalUrl('//cdn.example.com/session.js')).toBe(true)
})
