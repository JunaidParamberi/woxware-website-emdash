// A highlight that slides to the chosen button in a row of tabs or pills.
//
// Put class "glide" on the row, a <span class="glider" aria-hidden="true">
// as its first child, and aria-pressed on the buttons. Until the script has
// measured the row, the chosen button keeps its own fill, so the page still
// reads right before (or without) JavaScript.
import { useEffect, useLayoutEffect, useRef } from 'preact/hooks';

function place(row: HTMLElement, instant: boolean) {
  const bar = row.querySelector<HTMLElement>(':scope > .glider');
  const on = row.querySelector<HTMLElement>(':scope > button[aria-pressed="true"]');
  if (!bar || !on) return;
  if (instant) bar.style.transition = 'none';
  bar.style.width = `${on.offsetWidth}px`;
  bar.style.height = `${on.offsetHeight}px`;
  bar.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop}px)`;
  if (instant) {
    void bar.offsetWidth;
    bar.style.removeProperty('transition');
  }
  row.classList.add('ready');
}

export function useGlide<T extends HTMLElement = HTMLDivElement>(index: unknown) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const row = ref.current;
    if (row) place(row, !row.classList.contains('ready'));
  }, [index]);

  // Web fonts and screen changes alter button sizes, so follow them.
  useEffect(() => {
    const row = ref.current;
    if (!row || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => place(row, true));
    ro.observe(row);
    for (const b of row.querySelectorAll(':scope > button')) ro.observe(b);
    return () => ro.disconnect();
  }, []);

  return ref;
}
