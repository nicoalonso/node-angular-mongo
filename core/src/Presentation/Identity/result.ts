export class Result<T = unknown> {
  constructor(public data: T | never[] | null = null) {}

  static success<T>(data: T | never[] = []): Result<T> {
    return new Result<T>(data);
  }
}

export function formatDate(
  date: Date | null,
  timeZone = 'Europe/Madrid',
): string | null {
  if (!date) {
    return null;
  }

  const formatter = new Intl.DateTimeFormat('es', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
    timeZoneName: 'longOffset', // GMT+01:00
  });

  const parts = Object.fromEntries(
    formatter
      .formatToParts(date)
      .filter(({ type }) => type !== 'literal')
      .map(({ type, value }) => [type, value]),
  );

  const offset = parts.timeZoneName.replace('GMT', '') || '+00:00';

  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}${offset}`;
}

export function formatShortDate(
  date: Date | null,
  timeZone = 'Europe/Madrid',
): string | null {
  if (!date) {
    return null;
  }

  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}
