export function formatPkr(amount: number): string {
  return `Rs. ${new Intl.NumberFormat('en-PK').format(Math.round(amount))}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export type PriceRangeKey = 'all' | 'under-50k' | '50k-100k' | '100k-250k' | '250k-plus';

export const PRICE_RANGES: { key: PriceRangeKey; label: string; min: number; max: number }[] = [
  { key: 'all', label: 'All Budgets', min: 0, max: Number.POSITIVE_INFINITY },
  { key: 'under-50k', label: 'Under Rs. 50,000', min: 0, max: 49999 },
  { key: '50k-100k', label: 'Rs. 50k – 100k', min: 50000, max: 100000 },
  { key: '100k-250k', label: 'Rs. 100k – 250k', min: 100001, max: 250000 },
  { key: '250k-plus', label: 'Flagship Rs. 250k+', min: 250001, max: Number.POSITIVE_INFINITY },
];
