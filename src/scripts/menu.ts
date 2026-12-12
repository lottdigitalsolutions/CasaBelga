/** Fecha o menu suspenso ao escolher uma seção e sincroniza o ícone dos botões. */
export function initMenu() {
  const menu = document.getElementById('cb-menu');
  if (!menu || !('hidePopover' in menu)) return;
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a[href^="#"]')) menu.hidePopover();
  });
  const btns = Array.from(document.querySelectorAll<HTMLButtonElement>('[popovertarget="cb-menu"]'));
  menu.addEventListener('toggle', (e) => {
    const open = (e as ToggleEvent).newState === 'open';
    btns.forEach((b) => b.classList.toggle('is-open', open));
    document.documentElement.classList.toggle('menu-open', open);
  });
}
