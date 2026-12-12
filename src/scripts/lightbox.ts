import type { LbPhoto, PageData } from './types';

type SetKind = 'all' | 'gcat' | 'condo' | 'spots';

/** Visualizador de fotos em tela cheia (galeria, quartos, condomínio e restaurantes). */
export function initLightbox(data: PageData) {
  const dlg = document.getElementById('cb-lb') as HTMLDialogElement | null;
  if (!dlg) return;
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const pos = $('cb-lb-pos');
  const cat = $('cb-lb-cat');
  const label = $('cb-lb-label');
  const sub = $('cb-lb-sub');
  const rooms = $('cb-lb-rooms');
  const info = $<HTMLUListElement>('cb-lb-info');
  const strip = $('cb-lb-strip');
  const stage = $('cb-lb-stage');
  const img = $<HTMLImageElement>('cb-lb-img');

  let list: LbPhoto[] = [];
  let i = 0;
  let kind: SetKind = 'all';
  let catIdx = 0;
  let room = 0;
  let opener: HTMLElement | null = null;
  const pad = (n: number) => String(n).padStart(2, '0');

  const setList = () => {
    if (kind === 'gcat') {
      const c = data.photos.cats[catIdx];
      list = c.rooms ? c.rooms[room].photos : c.photos ?? [];
    }
  };

  const renderStrip = () => {
    strip.replaceChildren(
      ...list.map((p, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'lb__thumb';
        b.setAttribute('aria-label', p.label);
        const t = document.createElement('img');
        t.src = p.thumb;
        t.alt = '';
        t.loading = 'lazy';
        t.decoding = 'async';
        b.append(t);
        b.addEventListener('click', () => go(k));
        return b;
      }),
    );
  };

  const renderRooms = () => {
    const c = kind === 'gcat' ? data.photos.cats[catIdx] : null;
    if (!c?.rooms) {
      rooms.hidden = true;
      info.hidden = true;
      return;
    }
    rooms.hidden = false;
    rooms.replaceChildren(
      ...c.rooms.map((r, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.textContent = r.name;
        b.setAttribute('aria-pressed', k === room ? 'true' : 'false');
        b.addEventListener('click', () => {
          room = k;
          setList();
          renderRooms();
          renderStrip();
          go(0, true);
        });
        return b;
      }),
    );
    const r = c.rooms[room];
    info.hidden = !r.info.length;
    info.replaceChildren(...r.info.map((txt) => Object.assign(document.createElement('li'), { textContent: txt })));
  };

  const unzoom = () => img.classList.remove('zoom');

  const go = (k: number, instant = false) => {
    if (!list.length) return;
    i = (k + list.length) % list.length;
    const p = list[i];
    unzoom();
    img.src = p.full;
    img.width = p.w;
    img.height = p.h;
    // Fotos pequenas não são esticadas além de 1,5× o tamanho real (evita imagem borrada).
    img.style.setProperty('--mw', `${Math.max(p.w * 1.5, 720)}px`);
    img.alt = p.label;
    pos.textContent = `${pad(i + 1)} / ${pad(list.length)}`;
    const c = kind === 'gcat' ? data.photos.cats[catIdx] : null;
    cat.hidden = !c;
    cat.textContent = c ? c.name : '';
    label.textContent = p.label;
    sub.hidden = !(kind === 'gcat' && p.sub);
    sub.textContent = p.sub ? `— ${p.sub}` : '';
    Array.from(strip.children).forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
    const cur = strip.children[i] as HTMLElement | undefined;
    if (cur) {
      const x = cur.offsetLeft - strip.clientWidth / 2 + cur.offsetWidth / 2;
      if (instant) {
        strip.style.scrollBehavior = 'auto';
        strip.scrollLeft = x;
        strip.style.scrollBehavior = '';
      } else strip.scrollLeft = x;
    }
    // pré-carrega a próxima foto
    const nx = list[(i + 1) % list.length];
    if (nx) new Image().src = nx.full;
  };

  const open = (k: SetKind, start: number, photos?: LbPhoto[], ci = 0) => {
    kind = k;
    catIdx = ci;
    room = 0;
    list = photos ?? [];
    setList();
    if (!list.length) return;
    opener = document.activeElement as HTMLElement | null;
    renderRooms();
    renderStrip();
    if (!dlg.open) dlg.showModal();
    document.body.classList.add('locked');
    go(start, true);
  };
  const close = () => {
    if (dlg.open) dlg.close();
  };
  dlg.addEventListener('close', () => {
    document.body.classList.remove('locked');
    unzoom();
    opener?.focus?.({ preventScroll: true });
  });

  // Gatilhos
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const g = t.closest<HTMLElement>('[data-gcat]');
    if (g) return open('gcat', 0, undefined, Number(g.dataset.gcat));
    if (t.closest('[data-lb-all]')) return open('all', 0, data.photos.all);
    const cz = t.closest<HTMLElement>('[data-ci]');
    if (cz) return open('condo', Number(cz.dataset.ci), data.photos.condo);
    const sp = t.closest<HTMLElement>('[data-spot]');
    if (sp) {
      const visible = Array.from(document.querySelectorAll<HTMLElement>('#cb-spots .spot:not([hidden]) [data-spot]')).map((el) => el.dataset.spot!);
      const photos = visible.map((n) => data.photos.spots[n]).filter(Boolean);
      return open('spots', Math.max(0, visible.indexOf(sp.dataset.spot!)), photos);
    }
  });

  dlg.querySelector('[data-lb-prev]')?.addEventListener('click', () => go(i - 1));
  dlg.querySelector('[data-lb-next]')?.addEventListener('click', () => go(i + 1));
  dlg.querySelector('[data-lb-close]')?.addEventListener('click', close);
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(i + 1);
    else if (e.key === 'ArrowLeft') go(i - 1);
  });
  // Clique no fundo escuro fecha
  dlg.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t === dlg || t === stage) close();
  });

  // Zoom: clique amplia no ponto clicado; o mouse move a área ampliada.
  const inside = (x: number, y: number) => {
    const r = img.getBoundingClientRect();
    const p = list[i];
    if (!p) return true;
    const k = Math.min(r.width / p.w, r.height / p.h);
    const w = p.w * k;
    const h = p.h * k;
    const l = r.left + (r.width - w) / 2;
    const tp = r.top + (r.height - h) / 2;
    return x >= l && x <= l + w && y >= tp && y <= tp + h;
  };
  img.addEventListener('click', (e) => {
    if (img.classList.contains('zoom')) return unzoom();
    if (!inside(e.clientX, e.clientY)) return close();
    const r = img.getBoundingClientRect();
    img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    img.classList.add('zoom');
  });
  img.addEventListener('mousemove', (e) => {
    if (!img.classList.contains('zoom')) {
      img.style.cursor = inside(e.clientX, e.clientY) ? 'zoom-in' : 'default';
      return;
    }
    const w = stage.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - w.left) / w.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - w.top) / w.height) * 100));
    img.style.transformOrigin = `${x}% ${y}%`;
  });
  img.addEventListener('mouseleave', unzoom);

  // Deslizar no celular troca de foto
  let sx: number | null = null;
  let sy = 0;
  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return (sx = null);
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (sx === null || img.classList.contains('zoom')) return;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? i + 1 : i - 1);
    sx = null;
  }, { passive: true });
}
