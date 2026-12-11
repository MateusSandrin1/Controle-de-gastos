import { test, expect } from 'vitest'
import { calcularTotal, converterParaCentavos } from './gastos.js'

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

test('85.40 vira 8540 centavos', () => {
  expect(converterParaCentavos('85.40')).toEqual({ valido: true, valorCentavos: 8540 })
})

test('19.99 vira 1999 centavos (sem erro de arredondamento)', () => {
  expect(converterParaCentavos('19.99')).toEqual({ valido: true, valorCentavos: 1999 })
})

test('número inteiro é aceito', () => {
  expect(converterParaCentavos('10')).toEqual({ valido: true, valorCentavos: 1000 })
})

test('vazio e só espaços são inválidos', () => {
  expect(converterParaCentavos('').valido).toBe(false)
  expect(converterParaCentavos('   ').valido).toBe(false)
})

test('espaço no valor é inválido', () => {
  expect(converterParaCentavos('8 5').valido).toBe(false)
  expect(converterParaCentavos(' 5').valido).toBe(false)
})

test('letras e notação científica são inválidas', () => {
  expect(converterParaCentavos('abc').valido).toBe(false)
  expect(converterParaCentavos('1e3').valido).toBe(false)
})

test('vírgula é inválida', () => {
  expect(converterParaCentavos('85,40').valido).toBe(false)
})

test('zero e negativo são inválidos', () => {
  expect(converterParaCentavos('0').valido).toBe(false)
  expect(converterParaCentavos('-5').valido).toBe(false)
})

test('mais de duas casas decimais mostra a mensagem certa', () => {
  expect(converterParaCentavos('19.999')).toEqual({ valido: false, erro: 'No máximo duas casas decimais' })
})