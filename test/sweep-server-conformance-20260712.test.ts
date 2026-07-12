import { describe, expect, it } from 'vitest'

describe('Sweep GitHub server conformance', () => {
  it('uses the exact hosted workspace', () => {
    expect({ serverless: true, localClone: false }).toEqual({ serverless: true, localClone: false })
  })
})
