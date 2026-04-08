export function formatCurrency(value: string | number): string {
  const num = typeof value === 'number' ? value : parseFloat(value);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(num);
}
