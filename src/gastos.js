export function calcularTotal(gastos) {
  return gastos.reduce((acumulado, gasto) => acumulado + gasto.valorCentavos, 0)
}