import { describe, it, expect } from 'vitest'
import { isValidPassword } from '../../src/utils/isValidPassword'

describe('isValidPassword', () => {
  it('accepts a valid password', () => {
    expect(isValidPassword("Ab1234567")).toBeTruthy
  })

  it('rejects passwords shorter than 8 chars', () => {
    expect(isValidPassword("Ab12")).toBeFalsy
  })
  it('rejects passwords with no uppercase letter', () => {
    expect(isValidPassword("ab12cdefghnml")).toBeFalsy
  })
  it('rejects passwords with no lowercase letter', () => {
    expect(isValidPassword("AB12345678")).toBeFalsy
  })
  it('rejects passwords with no number', () => {
    expect(isValidPassword("ABabnfhdhe")).toBeFalsy
  })

  isValidPassword
})
