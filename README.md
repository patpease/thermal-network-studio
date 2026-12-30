# Thermal Network Studio

**Could this neighbourhood share its heat?**

A web game about thermal energy networks. Pick a neighbourhood on the map, see
every building's hourly heating and cooling demand, build an ambient-temperature
loop from bore fields, reversible air-source heat pumps, cooling towers and waste heat from
data centres and sewers — and see how it scores on efficiency and carbon
against the buildings as they are today.

**Open the tool: [thermalnetwork.peasestudio.com](https://thermalnetwork.peasestudio.com/)** (beta)

Part of [Pease Studio](https://peasestudio.com/): free, lightweight tools for
building performance. Everything runs in your browser. No account, no upload,
nothing kept.

Use to explore how a shared thermal network could work in a neighborhood.
Uses first-principle physics and publicly accessible building data. Use it to
convey an idea, learn about thermal energy networks and your neighborhood.
**Not for a full feasibility study, to learn more find an expert and start a
dialog.**

![Thermal Network Studio on downtown Mankato, Minnesota. The map shows the drawn boundary, its buildings, the river, a bore field, a cooling tower and an air-source heat pump. The Results tab shows the loop temperature through the year and the heat shared each month.](docs/screenshots/overview.png)

## What it does

- **Site.** Search for a place and draw a boundary. Buildings come from
  OpenStreetMap, with gaps filled from federal structure data, and each gets an
  hourly heating, cooling and hot water load. Nearby heat sources, existing
  networks and substations are listed.
- **Design.** Start from a suggested network or build one: bore fields, air-source
  heat pumps, cooling towers, river, sewer and waste heat, loop temperature
  limits and envelope retrofits.
- **Results.** A score on energy and carbon, the loop's heat in and out, its
  temperature through the year, the winter electric peak, and the ground over 25
  years.
- **Challenges and awards.** Goals to design for, with an image to post when one is
  met.
- **Learn.** The facts behind the tool, each with its source, and a guided tour of
  a finished study.
- **Save and share.** A project file that opens with no connection, a share link,
  and PNG export of every chart.

<img src="docs/screenshots/loop-heat.png" width="640" alt="A Sankey diagram of the loop's heat over a year. Cooling, the Minnesota River, the bore field and an air-source heat pump feed the loop; heating and hot water, the bore field and the river take from it.">

## Sources

The tool's figures and its Learn tab cite their sources in the app (EPRI,
NLR, Cambium, EPA, OpenStreetMap). Two reports shaped the plan; full notes
with page numbers are in `docs/references.md`.

- **EPRI.** *Mapping Heating and Cooling Loads to Assess the Potential of
  Thermal Energy Networks.* Technical Update 3002029431, 2024. The load
  model's form, demand overlap, load balance and density.
- **Minnesota Department of Commerce.** *Thermal Energy Network Site
  Suitability Study.* Buro Happold with Building Decarbonization Coalition,
  Slipstream and Thermal Energy Insights, January 2026.
  <https://www.lrl.mn.gov/docs/2026/mandated/260051.pdf>. The site features
  the tool looks for — load balance, density, nearby thermal resources
  (data centres, ice rinks, breweries, wastewater plants, lakes, rivers),
  open ground for bore fields, dividing roads and rail, anchor buildings —
  follow the study's site-suitability criteria. Its sixteen Minnesota sites
  are test fixtures. The app does not reproduce the study's scores or
  weights.
- **Building Decarbonization Coalition**, *Thermal Energy Networks*
  (<https://buildingdecarb.org/initiatives/tens>), **HEET**'s *Networked
  Geothermal Toolkit*, and **Vermont Community Thermal Networks**' sheets
  within it — cited in the Learn tab.

None of the organizations cited here or in the app reviewed or endorses this
tool. In the app they are named only on the Learn tab, beside the facts taken
from them.

## Layout

```
src/loads/       the building load model, archetypes and schedules
src/engine/      demand, the loop and its dispatch, the bore field, carbon, score
src/site/        map data into a site: buildings, sources, wastewater, steam
src/relay/       the server-side relay for map, weather and structure data
src/map/         the map view and basemap style
src/charts/      hand-authored SVG charts and their export
src/challenges/  the challenges, as data
src/award/       the award graphic
src/education/   the Learn tab and the guided tour
src/io/          project files and share links
src/config/      branding, copy and the data-source register
src/ui/          the page
worker/          the Cloudflare Worker entry point
data/            calibration targets, weather and existing networks
scripts/         the generators that turn source data into committed files
docs/            references, deploying and validation
tests/           the suite
```

## Getting started

You need Node 22.

```bash
npm install
npm run dev              # http://localhost:5186
npm run dev:fixtures     # offline: map data and weather from committed fixtures
npm test
npm run build
npm run preview:worker   # the built site in the real Workers runtime, on :8790
```

[CLAUDE.md](CLAUDE.md) is the orientation to the code, [PLAN.md](PLAN.md) records
the decisions and [BACKLOG.md](BACKLOG.md) is what is open.
[docs/deploying.md](docs/deploying.md) covers hosting.

## Contributing

Bug reports, corrections to the engineering, and pull requests are welcome.

- **Report a problem or suggest something** by opening an
  [issue](https://github.com/patpease/thermal-network-studio/issues). For a number that looks
  wrong, include the inputs, the unit system and the value you expected with its
  source. A saved project file or a share link carries the whole design.
- **Before a large change**, open an issue first so the approach can be agreed.
- **To send a change**, fork the repository, branch from `main`, and open a pull
  request that says what changed and why. Run the checks first:

  ```bash
  npm run typecheck && npm test && npm run build
  ```

- **For anything visible**, look at it in the browser in both themes, in IP and
  SI, and at phone width. A green suite does not prove the page works.
- **Do not edit generated files** (anything under a `generated/` folder). Edit the
  source, run its script and commit both. A change to the load model needs
  `npm run calibrate:fit`.
- **Register new data.** A new dataset needs its licence, credit and release in
  `src/config/sources.ts`; a test fails without it.
- **Put new wording in `src/config/copy.ts`**, as short statements of fact.


Contributions are accepted under the project's [MIT licence](LICENSE).

## Licence

[MIT](LICENSE). Map data © OpenStreetMap contributors, ODbL. Basemap ©
OpenFreeMap / OpenMapTiles. Load calibration from NLR ComStock™ and ResStock™.
Every dataset, with its licence, credit and release, is listed in
[`src/config/sources.ts`](src/config/sources.ts) and on the Learn tab under Data
sources. Bundled packages are in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
