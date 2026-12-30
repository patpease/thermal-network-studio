// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

import { scrollInPanel } from '../src/ui/scrollInPanel';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('scrollInPanel', () => {
  it('scrolls the panel and never the page on a desk', () => {
    document.body.innerHTML = '<div id="panel" style="overflow-y: auto"><section><h2 id="t">x</h2></section></div>';
    const panel = document.getElementById('panel')!;
    const target = document.getElementById('t')!;
    const page = vi.fn();
    target.scrollIntoView = page;
    const scrollTo = vi.fn();
    panel.scrollTo = scrollTo as unknown as typeof panel.scrollTo;
    target.getBoundingClientRect = () => ({ top: 500, height: 20 }) as DOMRect;
    panel.getBoundingClientRect = () => ({ top: 100 }) as DOMRect;
    scrollInPanel(target, 'start');
    expect(scrollTo).toHaveBeenCalledWith({ top: 400, behavior: 'auto' });
    expect(page).not.toHaveBeenCalled();
  });

  it('scrolls the page where no panel scrolls, as on a phone', () => {
    document.body.innerHTML = '<div style="overflow-y: visible"><h2 id="t">x</h2></div>';
    const target = document.getElementById('t')!;
    const page = vi.fn();
    target.scrollIntoView = page;
    scrollInPanel(target, 'center', 'smooth');
    expect(page).toHaveBeenCalledWith({ block: 'center', behavior: 'smooth' });
  });
});
