import { describe, expect, it } from 'vitest'
import { calcSubtotal } from '../../src/utils/calcSubtotal'

describe('calcSubtotal', () => {
  it('calculates subtotal for a typical multiple-item cart', () => {
    const items = [
      {price: 5, qty: 2},
      {price: 8, qty: 5},
    ]

    expect(calcSubtotal(items)).toBe(50)
  })

  it('returns 0 for an empty cart', () => {

    expect(calcSubtotal([])).toBe(0)
  })

  it('handles an item with zero quantity', () => {
    const items = [
      {price: 5, qty: 0},
      {price: 8, qty: 4},
    ]

    expect(calcSubtotal(items)).toBe(32)
  })

  it('handles decimal prices', () => {
    const items = [
      {price: 5.2, qty: 1},
      {price: 8.5, qty: 4},
    ]

    expect(calcSubtotal(items)).toBe(39.2)
  })

  calcSubtotal
})
