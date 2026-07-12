import { describe, expect, it } from 'vitest'
import { isExternalUrl } from '../../../packages/utils/src/helpers'

describe('jest-matcher-utils', () => {
  expect.extend({
    toBeJestEqual(received: any, expected: any) {
      return {
        message: () => this.utils.diff(expected, received) || '',
        pass: received === expected,
      }
    },
  })

  it('diff', () => {
    let error!: Error
    try {
      // @ts-expect-error "toBeJestEqual" is a custom matcher we just created
      expect('a').toBeJestEqual('b')
      expect.unreachable()
    }
    catch (err: any) {
      error = err
    }
    expect(error.message).toMatch(/- b.*\+ a/s)
  })
})

describe('isExternalUrl', () => {
  it.each([
    'https://vitest.dev',
    'HTTPS://vitest.dev',
    'git+ssh://github.com/vitest-dev/vitest',
    '//cdn.example.com/vitest.js',
  ])('recognizes external URL %s', (url) => {
    expect(isExternalUrl(url)).toBe(true)
  })

  it.each([
    './relative.ts',
    '/absolute/path.ts',
    'C:/windows/path.ts',
    'mailto:test@example.com',
  ])('rejects local or non-network URL %s', (url) => {
    expect(isExternalUrl(url)).toBe(false)
  })
})
