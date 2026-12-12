/** Pequenas interações: condomínio (ver todas), filtros de restaurantes, "ver mais" nos depoimentos e o vídeo do Instagram. */
export function initSections() {
  // Condomínio: mostrar/ocultar todas as áreas
  const toggle = document.querySelector<HTMLButtonElement>('[data-condo-toggle]');
  const all = document.getElementById('cb-condo-all');
  if (toggle && all) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      all.hidden = !open;
      const span = toggle.querySelector('span');
      if (span) span.textContent = (open ? toggle.dataset.less : toggle.dataset.more) ?? '';
      if (open) all.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
    });
  }

  // Bares, clubes e restaurantes: filtro por tipo
  const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const cards = Array.from(document.querySelectorAll<HTMLElement>('#cb-spots .spot'));
  chips.forEach((c) =>
    c.addEventListener('click', () => {
      const f = c.dataset.filter!;
      chips.forEach((x) => x.setAttribute('aria-pressed', x === c ? 'true' : 'false'));
      cards.forEach((card) => (card.hidden = !(card.dataset.cats ?? '').split(' ').includes(f)));
    }),
  );

  // Depoimentos: "Ver mais / Ver menos"
  const grid = document.querySelector('.rv-grid');
  document.querySelectorAll<HTMLButtonElement>('.review__more').forEach((b) =>
    b.addEventListener('click', () => {
      const q = document.getElementById(b.getAttribute('aria-controls')!);
      const open = b.getAttribute('aria-expanded') !== 'true';
      q?.classList.toggle('clamp', !open);
      b.setAttribute('aria-expanded', String(open));
      b.textContent = (open ? b.dataset.less : b.dataset.more) ?? '';
      grid?.classList.toggle('has-open', !!document.querySelector('.review__more[aria-expanded="true"]'));
    }),
  );

  // Vídeo do Instagram: só baixa e toca quando aparece na tela
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]').forEach((v) => {
    if (reduce || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    ).observe(v);
  });
}

/** Carrossel de avaliações no celular: setas, pontos e posição atual. */
export function initReviewsCarousel() {
  const track = document.getElementById('cb-rv-track');
  if (!track) return;
  const cards = Array.from(track.children) as HTMLElement[];
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-rv-dot]'));
  const prev = document.querySelector<HTMLButtonElement>('[data-rv-step="-1"]');
  const next = document.querySelector<HTMLButtonElement>('[data-rv-step="1"]');
  if (!cards.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const current = () => {
    const x = track.scrollLeft;
    let best = 0;
    cards.forEach((c, i) => {
      if (Math.abs(c.offsetLeft - track.offsetLeft - x) < Math.abs(cards[best].offsetLeft - track.offsetLeft - x)) best = i;
    });
    // No fim da rolagem, o último cartão é o atual mesmo que não encoste na borda.
    if (x + track.clientWidth >= track.scrollWidth - 4) best = cards.length - 1;
    return best;
  };
  const go = (i: number) => {
    const k = Math.max(0, Math.min(cards.length - 1, i));
    const pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    track.scrollTo({ left: cards[k].offsetLeft - track.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' });
  };
  const sync = () => {
    const i = current();
    dots.forEach((d, k) => (k === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === cards.length - 1;
  };
  let raf = 0;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(sync);
  }, { passive: true });
  prev?.addEventListener('click', () => go(current() - 1));
  next?.addEventListener('click', () => go(current() + 1));
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
  sync();
}
