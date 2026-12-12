/**
 * O canário do logo sai do título do hero e voa, conforme a rolagem, até pousar
 * em cada título de seção (mesma lógica do protótipo).
 */
interface Spot { x: number; y: number; w: number }

export function initBird() {
  const doc = document;
  const bird = doc.getElementById('cb-bird');
  const inner = bird?.querySelector<HTMLElement>('.bird__inner');
  if (!bird || !inner || bird.dataset.ready) return;
  bird.dataset.ready = '1';
  const heroImg = doc.querySelector<HTMLImageElement>('#topo h1 img');
  // Só títulos visíveis da página (o título do guia, dentro de um <dialog>, não é ponto de pouso).
  const titles = Array.from(doc.querySelectorAll<HTMLElement>('main h2')).filter((h) => !h.closest('dialog'));
  if (!titles.length) return;
  const FEET = 333 / 520;
  const spots = titles.map((h) => h.closest('section')?.querySelector<HTMLImageElement>('img[data-perch]') ?? null);

  const perch = (i: number): Spot => {
    if (i < 0 && heroImg) {
      const r = heroImg.getBoundingClientRect();
      return { x: r.left, y: r.top, w: r.width };
    }
    const h = titles[i];
    const spot = spots[i];
    if (spot) {
      const r = spot.getBoundingClientRect();
      return { x: r.left, y: r.top, w: r.width };
    }
    const fs = parseFloat(getComputedStyle(h).fontSize) || 48;
    const w = Math.max(42, Math.min(76, fs * 0.95));
    const word = h.querySelector('[data-perch-word]');
    if (word) {
      const r = word.getBoundingClientRect();
      return { x: r.left + r.width / 2 - w * 0.43, y: r.top + fs * 0.36 - w * FEET, w };
    }
    // pousa na última letra do título
    const tw = doc.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    let tn: Text | null = null;
    let n: Node | null;
    while ((n = tw.nextNode())) if (/\S/.test(n.nodeValue ?? '') && !(n.parentElement?.closest('.sr-only'))) tn = n as Text;
    if (tn) {
      const ci = (tn.nodeValue ?? '').replace(/\s+$/, '').length - 1;
      const range = doc.createRange();
      range.setStart(tn, ci);
      range.setEnd(tn, ci + 1);
      const r = range.getBoundingClientRect();
      if (r.width) return { x: r.left + r.width / 2 - w * 0.43, y: r.top + fs * 0.36 - w * FEET, w };
    }
    const last = h.getBoundingClientRect();
    return { x: last.right - w * 0.5, y: last.top + fs * 0.16 - w * FEET, w };
  };

  const topEl = doc.getElementById('topo') ?? doc.body;
  const scrolled = () => -topEl.getBoundingClientRect().top;
  let stops: number[] = [];
  const rel = new Map<HTMLElement, number>();
  const measure = () => {
    const sy = scrolled();
    const vh = window.innerHeight;
    rel.clear();
    stops = [0].concat(
      titles.map((h) => {
        const sec = h.closest('section') ?? h;
        const secTop = sec.getBoundingClientRect().top + sy;
        const r = h.getBoundingClientRect().top + sy - secTop;
        rel.set(h, r);
        if (h.dataset.land === 'section') return Math.max(1, secTop - vh * 0.05);
        return Math.max(1, secTop + r - vh * 0.38);
      }),
    );
    for (let i = 1; i < stops.length; i++) if (stops[i] <= stops[i - 1]) stops[i] = stops[i - 1] + 1;
  };

  const place = (x: number, y: number, w: number, flip: boolean, tilt: number, flying: boolean) => {
    bird.style.width = `${w}px`;
    bird.style.transform = `translate3d(${x}px,${y}px,0)`;
    inner.style.transform = `scaleX(${flip ? -1 : 1}) rotate(${tilt}deg)`;
    bird.classList.toggle('flying', flying);
  };
  const smooth = (t: number) => t * t * (3 - 2 * t);

  const tick = () => {
    const sy = scrolled();
    const vh = window.innerHeight;
    const TOP = 72;
    let k = 0;
    while (k < stops.length - 1 && sy >= stops[k + 1]) k++;
    const A = perch(k - 1);
    if (k >= stops.length - 1) return place(A.x, A.y, A.w, false, 0, false);
    const B = perch(k);
    const hB = titles[k];
    const landSec = hB.dataset.land === 'section';
    const ref = landSec ? (hB.closest('section') ?? hB).getBoundingClientRect().top : hB.getBoundingClientRect().top;
    const line = landSec ? vh * 0.05 : vh * 0.38;
    const rB = Math.max(0, ref - line);
    const dA = Math.max(0, TOP - A.y);
    const qEnter = Math.min(1, Math.max(0, (vh - ref) / (vh - line)));
    let qDep = qEnter;
    if (k >= 1) {
      const secA = titles[k - 1].closest('section');
      if (secA) {
        const arr = sy + rB;
        const dep = Math.min(sy + (secA.getBoundingClientRect().bottom - vh * 0.45), arr - vh * 0.3);
        qDep = arr > dep ? Math.min(1, Math.max(0, (sy - dep) / (arr - dep))) : 1;
      }
    }
    const qExit = dA > 0 ? dA / (dA + rB) : 0;
    const q = Math.max(qDep, qExit);
    if (q <= 0) return place(A.x, A.y, A.w, false, 0, false);
    if (q >= 1 || rB === 0) return place(B.x, B.y, B.w, false, 0, false);
    const S = { x: A.x, y: Math.min(Math.max(A.y, TOP), vh * 0.8), w: A.w };
    const T = { x: B.x, y: Math.min(B.y, vh * 0.78), w: B.w };
    const e = smooth(q);
    const arc = Math.sin(Math.PI * q);
    const dist = Math.hypot(T.x - S.x, T.y - S.y);
    const lift = Math.min(120, dist * 0.18) + 24;
    const w = S.w + (T.w - S.w) * e;
    const x = S.x + (T.x - S.x) * e - arc * 30;
    const y = Math.min(vh - w * 0.9 - 24, Math.max(TOP, S.y + (T.y - S.y) * e - arc * lift));
    const flip = T.x > S.x + 4;
    place(x, y, w, flip, (flip ? -1 : 1) * 8 * arc, true);
  };

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      tick();
    });
  };
  const remeasure = () => {
    measure();
    schedule();
  };

  spots.forEach((sp) => sp && (sp.style.visibility = 'hidden'));
  measure();
  tick();
  if (heroImg) heroImg.style.visibility = 'hidden';
  bird.style.opacity = '1';
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', remeasure, { passive: true });
  doc.fonts?.ready.then(remeasure);
  // Conteúdo que muda de altura (condomínio, filtros, depoimentos) desloca os títulos.
  if ('ResizeObserver' in window) new ResizeObserver(remeasure).observe(doc.querySelector('main') ?? doc.body);
}
