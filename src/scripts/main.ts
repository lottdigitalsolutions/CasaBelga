import { initReveal } from './reveal';
import { initSticky } from './sticky';
import { initMenu } from './menu';
import { initBird } from './bird';
import { initMarquee } from './marquee';
import { initLightbox } from './lightbox';
import { initGuide } from './guide';
import { initSections, initReviewsCarousel } from './sections';
import { initCalendar } from './calendar';
import type { PageData } from './types';

const el = document.getElementById('cb-data');
const data: PageData | null = el?.textContent ? JSON.parse(el.textContent) : null;

const safe = (name: string, fn: () => void) => {
  try {
    fn();
  } catch (err) {
    console.error(`[CasaBelga] ${name}:`, err);
  }
};

safe('reveal', initReveal);
safe('sticky', initSticky);
safe('menu', initMenu);
safe('sections', initSections);
safe('reviews', initReviewsCarousel);
safe('guide', initGuide);
if (data) {
  safe('lightbox', () => initLightbox(data));
  safe('calendar', () => initCalendar(data));
}
// Efeitos que não afetam o conteúdo começam depois da primeira pintura.
const later = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 200);
later(() => {
  safe('marquee', initMarquee);
  safe('bird', initBird);
});
