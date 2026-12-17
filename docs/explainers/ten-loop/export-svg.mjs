// Exports one SVG per step from a Sketchy HTML page by driving its Download panel.
// Usage: node export-svg.mjs <abs path to html> <abs out dir>   (needs Playwright + Chromium)
import { chromium } from 'playwright';
const [file, outDir] = process.argv.slice(2);
const b = await chromium.launch();
const ctx = await b.newContext({ acceptDownloads: true, viewport: { width: 1400, height: 1000 } });
const p = await ctx.newPage();
await p.goto('file://' + file); await p.waitForTimeout(2500);
await p.click('button[aria-label="Download the drawing or its steps"]');
await p.waitForTimeout(300);
const labels = await p.$$eval('form.download-panel label', (ls) => ls.map((l) => l.textContent.trim()));
console.log(labels);

await p.getByLabel('SVG').check();
await p.getByLabel('One file per slide').check();
const btn = await p.textContent('button.download-go'); console.log(btn);
const n = parseInt(btn.match(/\d+/)?.[0] ?? '1');
const got = [];
p.on('download', async (d) => { const f = outDir + '/' + d.suggestedFilename(); await d.saveAs(f); got.push(f); });
await p.click('button.download-go');
for (let i = 0; i < 40 && got.length < n; i++) await p.waitForTimeout(500);
await p.waitForTimeout(1000);
console.log(got);
await b.close();
