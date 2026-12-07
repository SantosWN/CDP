const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatCentavos(value: number): string {
  return currency.format(value / 100)
}

export function toCentavos(value: string | number): number {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error('Informe um valor monetário válido.')
    const centavos = Math.round(value * 100)
    if (!Number.isSafeInteger(centavos)) throw new Error('O valor informado é muito alto.')
    return centavos
  }

  let normalized = value.trim().replace(/R\$\s*/i, '').replace(/\s/g, '')
  if (!normalized) throw new Error('Informe um valor monetário válido.')

  const commaIndex = normalized.lastIndexOf(',')
  const dotIndex = normalized.lastIndexOf('.')

  if (commaIndex !== -1 && dotIndex !== -1) {
    const decimalSeparator = commaIndex > dotIndex ? ',' : '.'
    const thousandsSeparator = decimalSeparator === ',' ? '.' : ','
    normalized = normalized.replaceAll(thousandsSeparator, '')
  } else if (commaIndex !== -1) {
    normalized = normalized.replaceAll('.', '')
  } else if (dotIndex !== -1 && normalized.length - dotIndex - 1 === 3) {
    normalized = normalized.replaceAll('.', '')
  }

  const match = /^([+-]?)(\d+)(?:[.,](\d{1,2}))?$/.exec(normalized)
  if (!match) throw new Error('Informe um valor com até duas casas decimais.')

  const amount = BigInt(match[2]) * 100n + BigInt((match[3] ?? '').padEnd(2, '0') || '0')
  const signedAmount = match[1] === '-' ? -amount : amount
  const centavos = Number(signedAmount)
  if (!Number.isSafeInteger(centavos)) throw new Error('O valor informado é muito alto.')
  return centavos
}
