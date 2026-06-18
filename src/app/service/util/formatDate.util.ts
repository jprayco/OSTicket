export function formatDate(date: string, endOfDay = false): string  {
  return `${date} ${endOfDay ? '23:59:59' : '00:00:00'}`;
}
