export function formatNumber(value = 0) {
  return new Intl.NumberFormat('en', {
    notation: 'compact', maximumFractionDigits: 1,
  }).format(value);
}

export function formatDate(value) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return 'Unknown date';
  return new Intl.DateTimeFormat('en', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  }).format(date);
}

export const PAGE_SIZE = 12;
export const SEARCH_WINDOW = 1000;
export function availablePages(total) {
  return Math.ceil(Math.min(Math.max(total, 0), SEARCH_WINDOW) / PAGE_SIZE);
}
