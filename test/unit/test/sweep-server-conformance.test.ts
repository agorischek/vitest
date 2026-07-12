import { expect, test } from 'vitest'
import { isExternalUrl } from '@vitest/utils/helpers'

test('Sweep atomic GitHub workspace mutation', () => {
  expect(isExternalUrl('//cdn.example.com/vitest.js')).toBe(true)
})
