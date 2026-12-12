import { reducedMotion } from './types';

/**
 * Elementos com [data-reveal] surgem suavemente ao entrar na tela (com atraso escalonado entre irmãos).
 * Só esconde o que ainda está abaixo da dobra, então nada pisca no carregamento.
 */
export function initReveal() {
  if (reducedMotion() || !('IntersectionObserver' in window)) return;
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  const vh = window.innerHeight;
  const pending = els.filter((el) => el.getBoundingClientRect().top > vh * 0.92);
  pending.forEach((el) => el.classList.add('rv'));
  const counts = new Map<Element | null, number>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement;
        io.unobserve(el);
        const k = counts.get(el.parentElement) ?? 0;
        counts.set(el.parentElement, k + 1);
        el.style.transitionDelay = `${Math.min(k * 90, 450)}ms`;
        el.classList.add('in');
        setTimeout(() => {
          el.style.transitionDelay = '';
        }, 1600);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  pending.forEach((el) => io.observe(el));
}
