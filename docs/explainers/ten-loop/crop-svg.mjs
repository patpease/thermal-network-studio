// Crops the step SVGs to the drawing: Sketchy's own title and subtitle repeat
// the Learn card's heading, and the page leaves a wide margin on the right.
// The frame is the last step's drawing (it holds everything), padded, and is
// applied to every step so the picture does not jump as the reader steps.
// Usage: node crop-svg.mjs public/learn/ten-loop-{1..6}.svg   (needs Playwright + Chromium)
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const files = process.argv.slice(2).map((f) => resolve(f));
const PAD = 14;
const b = await chromium.launch();
const p = await b.newPage();
await p.goto('file://' + files[files.length - 1]);
const box = await p.evaluate(() => {
  const r = document.querySelector('g.layer-nodes').getBBox();
  return { x: r.x, y: r.y, w: r.width, h: r.height };
});
await b.close();
const x = Math.floor(box.x - PAD), y = Math.floor(box.y - PAD);
const w = Math.ceil(box.w + 2 * PAD), h = Math.ceil(box.h + 2 * PAD);
console.log('frame', { x, y, w, h });
for (const f of files) {
  const svg = readFileSync(f, 'utf8');
  const out = svg.replace(/<svg ([^>]*?)viewBox="[^"]*" width="[^"]*" height="[^"]*"/, `<svg $1viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}"`);
  if (out === svg) throw new Error(`no viewBox found in ${f}`);
  writeFileSync(f, out);
}
