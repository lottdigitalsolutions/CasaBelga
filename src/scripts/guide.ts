/** Guia do hóspede: diálogo com abas (teclado: setas, Home, End). */
export function initGuide() {
  const dlg = document.getElementById('cb-guide') as HTMLDialogElement | null;
  if (!dlg) return;
  const tabs = Array.from(dlg.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(dlg.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const scroller = dlg.querySelector<HTMLElement>('.guide__panels');
  let opener: HTMLElement | null = null;

  const select = (k: number, focus = false) => {
    tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', i === k ? 'true' : 'false');
      t.tabIndex = i === k ? 0 : -1;
    });
    panels.forEach((p, i) => (p.hidden = i !== k));
    if (scroller) scroller.scrollTop = 0;
    tabs[k].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (focus) tabs[k].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const n = tabs.length;
      const map: Record<string, number> = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 };
      if (e.key in map) {
        e.preventDefault();
        select((map[e.key] + n) % n, true);
      }
    });
  });

  document.querySelectorAll('[data-guide-open]').forEach((b) =>
    b.addEventListener('click', () => {
      opener = b as HTMLElement;
      dlg.showModal();
      document.body.classList.add('locked');
      select(0);
      tabs[0]?.focus();
    }),
  );
  dlg.querySelector('[data-guide-close]')?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener('close', () => {
    document.body.classList.remove('locked');
    opener?.focus({ preventScroll: true });
  });
}
