/** Barra fixa que aparece depois do hero, com indicador da seção atual. */
export function initSticky() {
  const bar = document.getElementById('cb-sticky');
  const hero = document.getElementById('topo');
  if (!bar || !hero) return;
  const sw = bar.querySelector<HTMLElement>('.sw');
  const logo = bar.querySelector<HTMLElement>('.slogo');
  const size = () => {
    if (sw && logo) logo.style.setProperty('--lw', `${sw.offsetWidth}px`);
  };
  size();
  document.fonts?.ready.then(size);
  window.addEventListener('resize', size, { passive: true });

  const ind = bar.querySelector<HTMLElement>('.sind');
  const links = Array.from(bar.querySelectorAll<HTMLAnchorElement>('.slinks a'));
  const secs = links.map((a) => document.getElementById(a.getAttribute('href')!.slice(1)));
  const focusables = Array.from(bar.querySelectorAll<HTMLElement>('a, button'));
  let on: boolean | null = null;

  const spy = () => {
    if (!ind || !links.length || links[0].offsetWidth === 0) return;
    const Y = window.innerHeight * 0.35;
    const tops = secs.map((el) => (el ? el.getBoundingClientRect().top : 1e9));
    const last = secs[secs.length - 1];
    const endB = last ? last.getBoundingClientRect().bottom : 0;
    let pos = -1;
    for (let i = 0; i < tops.length; i++) if (tops[i] <= Y) pos = i;
    if (pos < 0 || endB < Y * 0.6) {
      ind.style.opacity = '0';
      return;
    }
    let f = 0;
    if (pos < tops.length - 1) {
      const span = tops[pos + 1] - tops[pos];
      const into = Y - tops[pos];
      const zone = Math.min(span, window.innerHeight * 0.5);
      f = Math.max(0, Math.min(1, (into - (span - zone)) / zone));
    }
    const ease = f * f * (3 - 2 * f);
    const A = links[pos];
    const B = links[Math.min(pos + 1, links.length - 1)];
    const x = A.offsetLeft + (B.offsetLeft - A.offsetLeft) * ease;
    const w = A.offsetWidth + (B.offsetWidth - A.offsetWidth) * ease;
    ind.style.opacity = '1';
    ind.style.width = `${w}px`;
    ind.style.transform = `translateX(${x}px)`;
  };

  let ticking = false;
  const check = () => {
    ticking = false;
    spy();
    const show = hero.getBoundingClientRect().bottom < 90;
    if (show === on) return;
    on = show;
    bar.classList.toggle('on', show);
    bar.setAttribute('aria-hidden', show ? 'false' : 'true');
    focusables.forEach((el) => (show ? el.removeAttribute('tabindex') : el.setAttribute('tabindex', '-1')));
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(check);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  check();
}
