export function formatDate(value: string) {
  if (!value) {
    return ''
  }

  return new Intl.DateTimeFormat('hu-HU', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(value))
}

export function formatBudget(value: number) {
  return new Intl.NumberFormat('hu-HU', {
    style: 'currency',
    currency: 'HUF',
    maximumFractionDigits: 0,
  }).format(value)
}

export function isValidBudget(value: string | number) {
  const numericValue = Number(value)
  return !Number.isNaN(numericValue) && numericValue > 0
}
