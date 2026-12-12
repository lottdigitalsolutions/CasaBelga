import type { PageData } from './types';

/**
 * Agenda: mostra 2 meses por vez (12 meses à frente), marca as noites ocupadas
 * (vindas de /api/disponibilidade.json, que lê o calendário do Airbnb) e monta
 * a mensagem de WhatsApp com as datas escolhidas.
 */
const WA = 'https://wa.me/5582988259470?text=';
const DAY = 86_400_000;

export function initCalendar(data: PageData) {
  const root = document.getElementById('cb-cal');
  if (!root) return;
  const L = data.cal;
  const months = root.querySelector<HTMLElement>('.cal__months')!;
  const status = document.getElementById('cb-cal-status')!;
  const elIn = document.getElementById('cb-in')!;
  const elOut = document.getElementById('cb-out')!;
  const elN = document.getElementById('cb-nights')!;
  const clear = document.getElementById('cb-clear') as HTMLButtonElement;
  const wa = document.getElementById('cb-wa') as HTMLAnchorElement;
  const waLabel = document.getElementById('cb-wa-label')!;

  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const base = { y: now.getFullYear(), m: now.getMonth() };
  const SPAN = 12;
  let page = 0;
  let booked = new Set<string>();
  let start: number | null = null;
  let end: number | null = null;

  const key = (t: number) => new Date(t).toISOString().slice(0, 10);
  const isBooked = (t: number) => booked.has(key(t));
  const fmt = (t: number) => {
    const d = new Date(t);
    return `${d.getUTCDate()} ${L.short[d.getUTCMonth()]}`;
  };
  const fmtLong = (t: number) => {
    const d = new Date(t);
    return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`;
  };
  /** Pode sair no dia `t` se todas as noites de `start` até a véspera estiverem livres. */
  const canCheckout = (t: number) => {
    if (start === null || t <= start) return false;
    for (let d = start; d < t; d += DAY) if (isBooked(d)) return false;
    return true;
  };

  const pick = (t: number) => {
    if (start === null || end !== null || t <= start) {
      if (isBooked(t)) return;
      start = t;
      end = null;
    } else if (canCheckout(t)) {
      end = t;
    } else if (!isBooked(t)) {
      start = t;
      end = null;
    }
    render();
  };

  const perPage = () => (window.innerWidth >= 760 ? 2 : 1);
  const monthEl = (y: number, m: number, idx: number, count: number) => {
    const wrap = document.createElement('div');
    wrap.className = 'cal__month';
    const head = document.createElement('div');
    head.className = 'cal__mhead';
    const name = document.createElement('div');
    name.className = 'cal__name';
    name.id = `cb-m-${idx}`;
    name.textContent = `${L.months[m]} ${y}`;
    if (m === 11 || m === 0) {
      const p = document.createElement('span');
      p.className = 'peak';
      p.textContent = `★ ${L.peak}`;
      name.append(p);
    }
    const nav = (dir: -1 | 1) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `cal__nav${dir > 0 ? ' cal__nav--next' : ''}`;
      b.textContent = dir > 0 ? '→' : '←';
      b.setAttribute('aria-label', dir > 0 ? L.next : L.prev);
      b.disabled = dir > 0 ? (page + 1) * count >= SPAN : page === 0;
      b.addEventListener('click', () => {
        page += dir;
        render();
        months.querySelector<HTMLButtonElement>(dir > 0 ? '.cal__nav--next' : '.cal__nav')?.focus();
      });
      return b;
    };
    if (idx === 0) head.append(nav(-1));
    head.append(name);
    if (idx === count - 1) head.append(nav(1));
    wrap.append(head);

    const grid = document.createElement('div');
    grid.className = 'cal__grid';
    grid.setAttribute('role', 'grid');
    grid.setAttribute('aria-labelledby', name.id);
    L.week.forEach((w) => {
      const s = document.createElement('span');
      s.className = 'cal__wd';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = w;
      grid.append(s);
    });
    const first = new Date(Date.UTC(y, m, 1)).getUTCDay();
    const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    for (let i = 0; i < first; i++) {
      const s = document.createElement('span');
      s.className = 'day pad';
      grid.append(s);
    }
    for (let d = 1; d <= days; d++) {
      const t = Date.UTC(y, m, d);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'day';
      b.textContent = String(d);
      const past = t < today;
      const bk = isBooked(t);
      const co = bk && start !== null && end === null && canCheckout(t);
      const isEnd = t === start || t === end;
      const mid = start !== null && end !== null && t > start && t < end;
      if (past) b.classList.add('past');
      else if (isEnd) b.classList.add('end');
      else if (mid) b.classList.add('mid');
      if (!past && bk && !isEnd) b.classList.add('bk');
      if (co) b.classList.add('co');
      b.disabled = past || (bk && !co && !isEnd);
      b.setAttribute('aria-label', `${d} ${L.months[m]} ${y}${bk && !co ? ` · ${L.booked}` : ''}`);
      if (isEnd || mid) b.setAttribute('aria-pressed', 'true');
      if (!b.disabled) b.addEventListener('click', () => pick(t));
      grid.append(b);
    }
    wrap.append(grid);
    return wrap;
  };

  const render = () => {
    // No celular, um mês por vez para caber na tela.
    const count = perPage();
    const nodes = Array.from({ length: count }, (_, k) => {
      const mi = base.m + page * count + k;
      return monthEl(base.y + Math.floor(mi / 12), mi % 12, k, count);
    });
    months.replaceChildren(...nodes);

    elIn.textContent = start !== null ? fmt(start) : '—';
    elOut.textContent = end !== null ? fmt(end) : '—';
    const n = start !== null && end !== null ? Math.round((end - start) / DAY) : null;
    elN.textContent = n !== null ? String(n) : '—';
    clear.hidden = start === null;
    const msg =
      n !== null
        ? L.msgDates.replace('{a}', fmtLong(start!)).replace('{b}', fmtLong(end!)).replace('{n}', String(n))
        : L.msgGeneric;
    wa.href = WA + encodeURIComponent(msg);
    waLabel.textContent = n !== null ? L.wa[0] : start !== null ? L.wa[1] : L.wa[2];
  };

  // No celular cada página mostra 1 mês: ajusta a paginação ao redimensionar.
  let wide = window.innerWidth >= 760;
  window.addEventListener('resize', () => {
    const w = window.innerWidth >= 760;
    if (w !== wide) {
      wide = w;
      page = w ? Math.floor(page / 2) : page * 2;
      render();
    }
  }, { passive: true });

  clear.addEventListener('click', () => {
    start = end = null;
    render();
  });

  render();

  // Carrega as reservas quando a agenda chega perto da tela.
  const load = async () => {
    status.textContent = L.loading;
    try {
      const res = await fetch('/api/disponibilidade.json', { headers: { Accept: 'application/json' } });
      const json = (await res.json()) as { ok: boolean; booked: string[] };
      if (!res.ok || !json.ok) throw new Error('indisponível');
      booked = new Set(json.booked.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)));
      if (start !== null && isBooked(start)) start = end = null;
      if (start !== null && end !== null && !canCheckout(end)) end = null;
      status.textContent = '';
      render();
    } catch {
      status.textContent = L.error;
    }
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) {
        io.disconnect();
        load();
      }
    }, { rootMargin: '600px 0px' });
    io.observe(root);
  } else load();
}
