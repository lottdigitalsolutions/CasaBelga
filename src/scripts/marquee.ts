import { reducedMotion } from './types';

/** Carrossel infinito da galeria: anda sozinho, pausa no hover e pode ser arrastado (mouse ou toque). */
export function initMarquee() {
  const wrap = document.querySelector<HTMLElement>('.gwrap');
  const loop = wrap?.querySelector<HTMLElement>('.gloop');
  if (!wrap || !loop || loop.dataset.js) return;
  loop.dataset.js = '1';
  const reduce = reducedMotion();
  loop.classList.add('js');
  wrap.classList.add('drag-on');

  let off = 0;
  let half = loop.scrollWidth / 2;
  let hover = false;
  let visible = true;
  let drag: { x: number; off: number; t: number; px: number } | null = null;
  let moved = false;
  let vel = 0;
  let last = performance.now();
  let raf = 0;

  const wrapOff = () => {
    if (half > 0) {
      off %= half;
      if (off > 0) off -= half;
    }
  };
  const apply = () => {
    wrapOff();
    loop.style.transform = `translate3d(${off}px,0,0)`;
  };
  const step = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!drag) {
      if (Math.abs(vel) > 4) {
        off += vel * dt;
        vel *= Math.pow(0.04, dt);
      } else {
        vel = 0;
        if (!hover && !reduce) off -= (half / 120) * dt;
      }
      apply();
    }
    raf = visible ? requestAnimationFrame(step) : 0;
  };
  const start = () => {
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(step);
    }
  };

  wrap.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, off, t: performance.now(), px: e.clientX };
    moved = false;
    vel = 0;
  });
  wrap.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!moved && Math.abs(dx) > 5) {
      moved = true;
      wrap.classList.add('dragging');
      try {
        wrap.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    if (moved) {
      const now = performance.now();
      const dtm = Math.max(1, now - drag.t);
      vel = ((e.clientX - drag.px) / dtm) * 1000;
      drag.t = now;
      drag.px = e.clientX;
      off = drag.off + dx;
      apply();
    }
  });
  const up = () => {
    if (!drag) return;
    drag = null;
    wrap.classList.remove('dragging');
    if (!moved) vel = 0;
    setTimeout(() => (moved = false), 0);
  };
  wrap.addEventListener('pointerup', up);
  wrap.addEventListener('pointercancel', up);
  wrap.addEventListener('click', (e) => {
    if (moved) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
  wrap.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      off -= e.deltaX;
      vel = 0;
      apply();
    }
  }, { passive: false });
  wrap.addEventListener('mouseenter', () => (hover = true));
  wrap.addEventListener('mouseleave', () => {
    hover = false;
    up();
  });
  wrap.addEventListener('focusin', () => (hover = true));
  wrap.addEventListener('focusout', () => (hover = false));
  wrap.addEventListener('dragstart', (e) => e.preventDefault());
  const onResize = () => (half = loop.scrollWidth / 2);
  window.addEventListener('resize', onResize, { passive: true });
  document.fonts?.ready.then(onResize);
  // Só anima quando a galeria está na tela (economiza bateria no celular).
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible) start();
  }).observe(wrap);
  start();
}
