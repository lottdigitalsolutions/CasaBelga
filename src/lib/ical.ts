const DAY = 86_400_000;

/** Converte DTSTART/DTEND (data ou data-hora) em milissegundos UTC à meia-noite. */
function parseDate(value: string): number | null {
  const m = value.match(/(\d{4})(\d{2})(\d{2})/);
  if (!m) return null;
  return Date.UTC(+m[1], +m[2] - 1, +m[3]);
}

/** Lê os eventos do iCal e devolve as noites ocupadas (YYYY-MM-DD). */
export function bookedNights(ics: string, from: number, to: number): Set<string> {
  const lines = ics.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '').split(/\r?\n/);
  const out = new Set<string>();
  let start: number | null = null;
  let end: number | null = null;
  let inEvent = false;
  for (const line of lines) {
    if (line.startsWith('BEGIN:VEVENT')) {
      inEvent = true;
      start = end = null;
    } else if (line.startsWith('END:VEVENT')) {
      if (inEvent && start !== null) {
        const stop = Math.min(end !== null && end > start ? end : start + DAY, to);
        for (let d = Math.max(start, from); d < stop; d += DAY) out.add(new Date(d).toISOString().slice(0, 10));
      }
      inEvent = false;
    } else if (inEvent && line.startsWith('DTSTART')) {
      start = parseDate(line.slice(line.indexOf(':') + 1));
    } else if (inEvent && line.startsWith('DTEND')) {
      end = parseDate(line.slice(line.indexOf(':') + 1));
    }
  }
  return out;
}
