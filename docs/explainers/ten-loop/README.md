# A thermal energy network, drawn as a loop

A six-step drawing of a demo network: ten buildings on one ambient loop, two
plants that add heat (sewer water, a data centre) and two that take it away (a
cooling tower, a river). It is the figure under "A thermal energy network" on
the **Learn** tab, stepped with Back and Next.

![The whole network: ten buildings, four plants and one loop](../../../public/learn/ten-loop-6.svg)

| File | What it is |
|---|---|
| `ten-loop.sketch.txt` | The scene, in Sketchy's scene language. The source of every drawing. |
| `export-svg.mjs` | Drives Sketchy's Download panel in a headless browser to write one SVG per step. |
| `crop-svg.mjs` | Crops every step to the last step's drawing: drops Sketchy's title (the card has its own) and the empty right margin. |
| `../../../public/learn/ten-loop-1.svg` … `-6.svg` | The six steps the app serves. Fonts are embedded; no script, no external fetch. |

Drawn with [Sketchy](https://github.com/ddkbs/sketchy) v0.3.0 (MIT), commit
`b5cb4a4`. It was tried against a box-and-arrow layout of the same network;
the loop told the story better.

## Rules the drawing keeps

- **No temperature is drawn.** The loop's band is printed in the caption,
  from `DEFAULT_BAND` in the units shown. A °F in the picture would be wrong
  under SI (rule 2 in CLAUDE.md). `tests/learn.test.ts` fails if `°F` or `°C`
  appears in any of the SVGs.
- **Heat is orange, cooling is blue**, as everywhere else in the tool.
- **The app shows SVGs in `<img>`, never Sketchy's HTML.** The HTML runs two
  inline scripts, which the CSP refuses, and bundles libraries under licences
  this repo does not otherwise carry (elkjs is EPL-2.0). It is not committed.
- **The captions live in `copy.ts` (`LOOP_COPY`)**, so the wording test reads
  them; each step cites its source in `education/learn.ts` (`loopFigure`).
- **No link to open a drawing on its own.** Served as a page, an SVG falls
  under the site's CSP, which refuses its embedded font style; inside an
  `<img>` it is an image and draws as made.

## Redrawing it

```bash
git clone https://github.com/ddkbs/sketchy && cd sketchy
npm ci --ignore-scripts && npm run build && npm run build:skill
node build/skill/sketchy/scripts/render.mjs \
  <repo>/docs/explainers/ten-loop/ten-loop.sketch.txt /tmp/ten-loop.html
node <repo>/docs/explainers/ten-loop/export-svg.mjs /tmp/ten-loop.html /tmp/ten-loop-svg
# copy the-same-network-drawn-as-a-loop-0N-*.svg to public/learn/ten-loop-N.svg, then
node <repo>/docs/explainers/ten-loop/crop-svg.mjs <repo>/public/learn/ten-loop-{1,2,3,4,5,6}.svg
```

If the frame it prints changes, update `LOOP_FIGURE_SIZE` in `education/learn.ts`;
the test fails until it matches.

The HTML from the third step is the interactive version: open it in a browser
to step through, watch the water move on the last step, and draw on it.

## What Sketchy cannot show

It draws structure, not quantities: no kW, no flow, no hourly balance. That is
the Results tab's job. The drawing suits Learn and explainers, not design.

## Licences of what is in the SVGs

- Sketchy — MIT, © 2026 ddkbs.
- Kalam — SIL Open Font License 1.1, Indian Type Foundry. A subset is embedded.
- Lucide icons — ISC, © Lucide Contributors.

All three are listed in `THIRD-PARTY-NOTICES.md`.
