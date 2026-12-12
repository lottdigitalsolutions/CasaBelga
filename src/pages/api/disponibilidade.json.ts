import type { APIRoute } from 'astro';
import { bookedNights } from '../../lib/ical';

/**
 * Datas ocupadas da CasaBelga, lidas do calendário (iCal) exportado pelo Airbnb.
 *
 * Variáveis de ambiente (configure na Vercel → Settings → Environment Variables):
 *   AIRBNB_ICAL_URL   link de exportação do calendário do anúncio (termina em .ics)
 *   EXTRA_ICAL_URLS   opcional: outros calendários (Booking etc.), separados por vírgula
 *
 * A resposta é guardada na CDN da Vercel por 15 minutos, então o Airbnb recebe no máximo
 * poucas requisições por hora, não importa quantas pessoas visitem o site.
 */
export const prerender = false;

const MAX_BYTES = 1_000_000;
const TIMEOUT_MS = 8000;
const DAY = 86_400_000;

function urlsFromEnv(): URL[] {
  const raw = [import.meta.env.AIRBNB_ICAL_URL ?? process.env.AIRBNB_ICAL_URL, import.meta.env.EXTRA_ICAL_URLS ?? process.env.EXTRA_ICAL_URLS]
    .filter(Boolean)
    .join(',');
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      try {
        const u = new URL(s);
        return u.protocol === 'https:' ? u : null;
      } catch {
        return null;
      }
    })
    .filter((u): u is URL => u !== null);
}

async function fetchText(url: URL): Promise<string> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { Accept: 'text/calendar, text/plain;q=0.8', 'User-Agent': 'CasaBelga-Site/1.0 (+calendar sync)' },
      redirect: 'follow',
    });
    if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
    const reader = res.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        throw new Error('Calendário grande demais');
      }
      chunks.push(value);
    }
    return new TextDecoder().decode(Buffer.concat(chunks));
  } finally {
    clearTimeout(timer);
  }
}

const json = (body: unknown, status: number, cache: string) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cache,
      'X-Content-Type-Options': 'nosniff',
    },
  });

export const GET: APIRoute = async () => {
  const urls = urlsFromEnv();
  const now = Date.now();
  const today = Date.UTC(new Date(now).getUTCFullYear(), new Date(now).getUTCMonth(), new Date(now).getUTCDate());
  const from = today - 31 * DAY;
  const to = today + 430 * DAY;

  if (!urls.length) {
    return json({ ok: true, source: 'none', booked: [], updated: new Date(now).toISOString() }, 200, 'public, max-age=60, s-maxage=300');
  }

  try {
    const texts = await Promise.all(urls.map(fetchText));
    const all = new Set<string>();
    for (const ics of texts) {
      if (!ics.includes('BEGIN:VCALENDAR')) throw new Error('Resposta não é um calendário iCal');
      for (const d of bookedNights(ics, from, to)) all.add(d);
    }
    return json(
      { ok: true, source: 'ical', booked: [...all].sort(), updated: new Date(now).toISOString() },
      200,
      'public, max-age=300, s-maxage=900, stale-while-revalidate=86400',
    );
  } catch (err) {
    console.error('[disponibilidade] falha ao ler o calendário:', err instanceof Error ? err.message : err);
    return json({ ok: false, booked: [], updated: new Date(now).toISOString() }, 502, 'public, max-age=30, s-maxage=60');
  }
};
