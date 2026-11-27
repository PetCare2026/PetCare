const copFormatter = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

/** 60000 → "$60.000" */
export function formatCOP(value: number): string {
  return `$${copFormatter.format(value)}`;
}

const longDate = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/** 16 de noviembre de 2026 */
export function formatLongDate(date: Date): string {
  return longDate.format(date);
}

/** 16 / 11 / 2026 */
export function formatFieldDate(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd} / ${mm} / ${date.getFullYear()}`;
}

/** Minúsculas y sin tildes, para búsquedas. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}
