import { test, expect } from 'vitest'
import { calcularTotal } from './gastos.js'

test('lista vazia devolve 0', () => {
  expect(calcularTotal([])).toBe(0)
})

test('um gasto devolve o próprio valor', () => {
  expect(calcularTotal([{ valorCentavos: 8540 }])).toBe(8540)
})

test('vários gastos somam corretamente', () => {
  const gastos = [{ valorCentavos: 8540 }, { valorCentavos: 1210 }, { valorCentavos: 3820 }]
  expect(calcularTotal(gastos)).toBe(13570)
})

test('10 centavos + 20 centavos dá exatamente 30', () => {
  expect(calcularTotal([{ valorCentavos: 10 }, { valorCentavos: 20 }])).toBe(30)
})

test('um gasto de 1 centavo é somado', () => {
  expect(calcularTotal([{ valorCentavos: 1 }])).toBe(1)
})