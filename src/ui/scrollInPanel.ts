/**
 * Bring an element into view by scrolling its panel, not the page.
 *
 * `scrollIntoView` scrolls every ancestor that can move. On a desk the page is
 * a little taller than the window, so a tour step pushed the app header off
 * the top. Where no ancestor scrolls (the phone layout, one screen at a time)
 * the page is the scroller, and scrollIntoView is right.
 */
export function scrollInPanel(el: HTMLElement, block: 'start' | 'center', behavior: ScrollBehavior = 'auto'): void {
  let panel = el.parentElement;
  while (panel && panel !== document.body && !/^(auto|scroll)$/.test(getComputedStyle(panel).overflowY)) {
    panel = panel.parentElement;
  }
  if (!panel || panel === document.body) {
    el.scrollIntoView({ block, behavior });
    return;
  }
  const target = el.getBoundingClientRect();
  const offset = target.top - panel.getBoundingClientRect().top;
  // The tabs stick to the top of the panel and would cover the heading.
  const tabs = panel.querySelector<HTMLElement>('[role="tablist"]')?.offsetHeight ?? 0;
  const top =
    block === 'center'
      ? panel.scrollTop + offset - (panel.clientHeight - target.height) / 2
      : panel.scrollTop + offset - tabs;
  panel.scrollTo({ top: Math.max(0, top), behavior });
}
