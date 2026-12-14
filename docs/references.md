# References

The two reports draft 5 of the plan was revised against. Neither is
redistributed here; both are public at the links below. Figures quoted are
checked against the source text, with page numbers.

## EPRI — Mapping Heating and Cooling Loads to Assess the Potential of Thermal Energy Networks

EPRI, Palo Alto, CA: 2024. Technical Update 3002029431.
<https://restservice.epri.com/publicdownload/000000003002029431/0/Product>

What the game takes from it:

- **1R1C gray-box load model** per building (§4, p. 12–13):
  dT/dt = (1/C_eq)·((T₀(t) − T(t))/R_eq + G(t)). Chosen by EPRI as sufficient
  for urban-scale analysis with limited data. → PLAN D22.
- **Synthetic building stock** (Table 2–3, p. 11, 16–17): footprint × floors,
  box geometry at 10 ft floor-to-floor, vintage bands (<1950, 1950–69,
  1970–89, 1990–2009, >2010), U-values and capacity from Building America and
  TABULA, conditioned fraction residential 80–100 % and commercial 40–80 %,
  heating setpoint 60–72 °F, cooling 75–85 °F.
- **Demand overlap coefficient** (p. 14):
  DOC = 2·Σₜ min(Σ_b Q̇_h, Σ_b Q̇_c) / Σₜ Σ_b (Q̇_h + Q̇_c). 0 = no overlap,
  1 = perfect. → D24.
- **Load balance index** (p. 15): LBI = (Q_h − Q_c)/(Q_h + Q_c), −1 cooling
  only, +1 heating only. → D24.
- **Density thresholds** (p. 13–14): typical 50–150 GWh/km²·yr; sinks at
  ≥ 400 billion Btu/mi²·yr, connecting hexes 300–400, clusters under
  800 billion Btu/yr excluded. The report's parenthetical "(100 GWh)" does not
  match: 800 × 10⁹ Btu is 234 GWh.
- **The caveat** (p. 21–22): Framingham with space conditioning only came out
  DOC 1.5 % (range 0.3–3.4 %) and LBI 0.98. The authors note DHW and
  commercial cooling (data centres, ice rinks, supermarkets) could change the
  picture. → hard problem 3.

## Minnesota — Thermal Energy Network Site Suitability Study

Minnesota Department of Commerce, Division of Energy Resources. Prepared by
Buro Happold with Building Decarbonization Coalition, Slipstream and Thermal
Energy Insights. January 15, 2026. Pursuant to Minn. Laws 2024, ch. 126,
art. 6, sec. 51(d).
<https://www.lrl.mn.gov/docs/2026/mandated/260051.pdf>

What the game takes from it:

- **Eight weighted criteria** (Table 3-1, p. 28–30): bore field access 15 %,
  geology 10 %, load characteristics 18 %, environmental constraints 5 %,
  behind-the-meter costs 27 %, opportunistic thermal resources 10 %,
  disadvantaged communities 10 %, expansion 5 %. **Used as an information
  panel only — not a score.** → D25.
- **Load balance rubric** (Table D-1, p. 80): ≤ 80 % heating-dominant = 100,
  80–90 % = 50, > 90 % = 0. → reference marks on LBI, D24.
- **Opportunistic resources** (§D.1.6, p. 76): data centres, ice rinks,
  breweries, manufacturing, wastewater plants, large supermarkets, lakes,
  rivers, aquifers. → D26.
- **Anchor tenants** (§5.2, p. 46–47): city halls, libraries, courthouses,
  schools, hospitals. → D27.
- **Sixteen scored sites** (Table 5-2, p. 47–48), 34.98 to 74.61. → test
  fixtures for computable indicators only, D28.
- **Ten qualitative criteria** (Table 3-2, p. 31–32) — champion, ownership,
  financial capacity and so on. The report says they should only be applied
  by people assessing their own community. Not used.

## NLR — ComStock and ResStock (load calibration, phase 01)

The National Laboratory of the Rockies (formerly NREL). Public datasets on the
Open Energy Data Initiative; index at <https://comstock.nlr.gov/page/datasets>.

- **ComStock 2025 Release 3, AMY2018.** Component loads, national by state,
  baseline (`component_loads/.../upgrade0_agg.csv`, 2.3 GB, 163,751 models).
  Suggested citation: Parker, Andrew, et al. 2023. *ComStock Reference
  Documentation.* NREL/TP-5500-83819.
- **ResStock 2025 Release 1, AMY2018.** National metadata and annual results,
  baseline (`upgrade0.csv.gz`, 0.9 GB, 549,971 models): delivered heating,
  cooling and hot-water loads.
- **Weather.** NLR AMY2018 county files from the ComStock 2025 R3 release, one
  county per zone (`scripts/calibrate/weather.mjs` lists them).
- **Required attribution:** "Data includes information from the ComStock™ and
  ResStock™ datasets developed by the National Laboratory of the Rockies (NLR)
  with funding from the U.S. Department of Energy (DOE)."
- **Known issue carried:** ComStock 2025 R3 did not model service water heating
  in California; those rows are excluded from DHW figures.

## Engine sources (phase 02)

- **Cambium 2023 LRMER.** Gagnon, Pieter. 2024. *Long-run Marginal Emission
  Rates for Electricity — Workbooks for 2023 Cambium Data.* NREL Data Catalog,
  submission 230. <https://data.nlr.gov/submissions/230>. Mid-case, CO₂,
  combustion, start 2025, 20 years, 3% real, end-use — the workbook defaults.
- **EPA GHG Emission Factors Hub**, Table 1 (stationary combustion): natural
  gas 53.06, propane 62.87, distillate fuel oil No. 2 73.96 kg CO₂/MMBtu.
- **Claesson, J. and Javed, S. 2011.** An analytical method to calculate
  borehole fluid temperatures for time-scales from minutes to decades.
  *ASHRAE Transactions* 117(2). The finite line source used in
  `src/engine/gfunction.ts`.
- **Stull, R. 2011.** Wet-bulb temperature from relative humidity and air
  temperature. *J. Appl. Meteor. Climatol.* 50: 2267–2269.

## Learn tab sources (after phase 07)

### Building Decarbonization Coalition — Thermal Energy Networks

<https://buildingdecarb.org/initiatives/tens> (read 26 Sep 2026; latest item
dated 22 May 2026).

- TENs "use a network of underground, water-filled pipes to enable heat
  exchange between buildings and energy sources, such as lakes and rivers,
  energy intensive structures, wastewater systems, or even the stable
  temperature of the earth." Ground-source heat pumps serve the buildings.
- "Thirteen states have passed some form of TENs-related legislation,
  including laws that now allow or mandate regulated utilities to develop
  thermal energy network pilots."
- Claims ground-source heat pumps are "nearly six times more efficient" than
  an average gas furnace. **Not used**: the tool computes its own system COP
  and does not quote a multiplier.

### HEET — Networked Geothermal Toolkit

Toolkit index (Google Doc, "HEET Net Geo Toolkit ReadMe") and the documents
it links, read 26 Sep 2026.

- *Definition of Geothermal Networks* (© 2023): single closed loop in the
  street below the frost line (ground typically in the 50s °F); boreholes
  "several hundred feet" into bedrock as seasonal storage ("a percentage of
  that energy dissipates, but much … is available … weeks or even months
  later"); loop held at "approximately 40°–90° Fahrenheit"; load cancelling
  "allows systems to be designed at approximately 80% of peak load"; backup
  heater/cooler for unusual events.
- *Networked Geothermal Site & Design Considerations* (Massachusetts
  checklist): bedrock at ~35 ft average in most of MA; boreholes ~6 in wide,
  "roughly 200-700 feet deep, spaced as close as every 20 feet"; mixed
  heating and cooling buildings shrink the bore field; electric panel
  capacity; steam-heated buildings need replacement systems; planned
  repaving, leak-prone gas pipe and gas constraints as siting factors;
  "economies of scale inflection point is approximately at a shared load of
  300 tons, given that the annual heating and cooling loads are well
  balanced"; "avoid glycol" (adds installation and maintenance cost;
  plain-water systems in Canada); permitting (wetlands, rivers, drilling
  fluids).
- *Understanding Local Geological Assets*: key data — bedrock and overburden,
  depth to bedrock, thermal conductivity, static water table, well yield,
  contaminated sites.
- *Building Stock: What to Look For*: weatherization, mixed use, distribution
  system (steam), electric panel and wiring.
- *Mitigating Future Peaks*: networked geothermal gives the lowest winter
  electric peak, below air-source heat pumps and electric resistance.

### Vermont Community Thermal Networks (in the HEET toolkit)

<https://www.vctn.org/toolkit>

- *Moving Heat*: loop water about 50 °F; waste heat "can be recirculated to
  buildings within about ¼ mile"; one supermarket's refrigeration can heat
  "about 15-30 nearby homes"; a Vancouver ice rink supplies the equivalent of
  43 homes; a Vancouver neighbourhood meets "about 70%" of heating and
  cooling needs from wastewater heat.
- *Energy from Wastewater*: residential wastewater leaves buildings at about
  70 °F; commercial and industrial up to 140 °F; a wastewater system can be a
  source or a sink.
- *Thermal Energy Network Opportunities Chart*: wastewater plants, planned
  street openings, open land for bore fields, refrigeration, food and
  beverage manufacturing, water bodies, substations.

## Readings received December 2026

Recorded on 14 December 2026, for the backlog items "From the December 2026
readings" in `BACKLOG.md`. Neither document is redistributed here: the
checklist states no licence, and the paper is cited rather than copied. The
SHA-256 of each file as received is kept, so a later edition can be told
apart. Page numbers are the documents' own.

### Black Swan Lab — Don't Overpay: A Checklist of Smart Design Decisions for Thermal Energy Networks

Audrey Schulman, Black Swan Lab, November 2026, with credit to Cary Smith of
Sound Geothermal and Colorado Mesa University data. 35 pages. No licence is
stated.
<https://static1.squarespace.com/static/68644436a24d4729c1dae3bc/t/6b1a9acc4f0d4807c20fe70e/1796905676705/Don%27t-Overpay-A-Checklist-of-Smart-Design-Decisions-for-TENs-Dec.pdf>
SHA-256 `a442ead27403289493587dfaf7fd03f3887f5c5c1f8f2f76195b4cb3d95adc8b`.

Audience: regulators, utility executives, advocates and engineers new to
ambient TENs; Massachusetts-centric. Savings quoted are construction cost of
the shared infrastructure only (pipes and thermal source), not building
retrofits, design or O&M (p. 10, 12).

The checklist, with the figures it gives:

- **Ownership** (p. 12–18): an investor-owned utility should not own the
  whole TEN. IOU-proposed shared infrastructure costs 3.6× per ton of
  design-day peak what public or campus owners spend (18 IOU and 12 non-IOU
  projects, 2026 dollars, retrofits stripped out; a forthcoming Black Swan Lab
  paper). IOU capital (WACC ~7.6% after tax, ~9.7% grossed up, 40-year
  recovery) turns $1 M into ~$2.9 M paid by customers. ITC 30–50% for
  geothermal heat pump property through 2032. Hybrid models: IOU owns
  distribution, a competitive market or state authority owns the thermal
  source.
- **Don't install a tiny TEN** (p. 19): at least 300 tons of shared load;
  300 tons is roughly 100 average homes and a few small stores. Whisper
  Valley: phases of at least 200 units halve shared-infrastructure cost per
  building.
- **Connect buildings with diverse energy needs** (p. 20–21): aim for load
  diversity that cancels **at least a third of the network's peak**. Loop
  water stores heat: 8.33 Btu/°F·gal; 100,000 gal over 30 °F ≈ 250 therms.
- **Use the least expensive non-emitting source** (p. 22–23): bore heat costs
  on average more than twice as much per unit delivered as waste heat or
  wastewater (Thermal Energy Insight, Benchmarking & Budgeting, April 2026).
  Wastewater runs 50–90 °F; **10 million gallons a day changed by 3 °F meets
  about half the peak of roughly 1,000 homes**. **1 MW of continuous waste
  heat meets about half the peak heating of roughly 300 homes.** Open-loop
  water is usually cheaper than closed-loop.
- **Repurpose an existing chiller network** (p. 24): about 3 gpm per ton, the
  same flow as an ambient TEN.
- **Meet only 50% of the annual peak** (p. 25–27): a network sized for half
  the peak meets all heating and cooling for **over 85% of the year**
  (footnote 47: 87.5% at a 57.5 °F balance point, Boston, bin method); each
  added ton of borehole capacity in Massachusetts can cost over $12,000
  (Framingham's second loop: 250 tons budgeted over $3 M). Existing boilers
  and cooling towers cover the peak; Cambridge's Pacific Park study cut
  boreholes 35% by designing to 99% rather than 100%.
- **Replace backup assets with efficient electric ones when they die**
  (p. 28); **measure loop temperature at every interconnection** (p. 28).
- **Distribute thermal sources evenly** (p. 29–30): dispatch nearest and
  lowest-energy first — heat inside the building, then the loop, then a
  thermal source, then backup. Spreading bores round a perimeter saved
  34–43% of drilling (ORNL/OSU, 2022). Colorado Mesa University's loop stays
  near 60 °F at 10 °F outdoor.
- **Don't let one building set the loop temperature** (p. 31): a booster heat
  pump at that building instead.
- **Pipe depth** (p. 31): trench shoring from about 5 ft adds cost; model the
  optimum. **A demand-reduction button** (p. 31–32): shed pumps at grid peak;
  CMU was paid by Xcel to do so. **Technical peer review** at the start, 30%
  and 70% of design (p. 32).
- **Enabling growth** (p. 33): size mains for future customers; stub out for
  new loops. **Glycol** (p. 33–34): lowers heat capacity and raises pumping;
  insulate exposed runs instead; if used, at least 20% or it corrodes metal.
- **Bids** (p. 34): no competitive bid without 100% drawings, or use
  progressive design-build or CMAR.
- Cited elsewhere in the paper (p. 16): Synapse found a TEN cuts the local
  electric peak **25% to 62%** against the same buildings on air-source heat
  pumps.

### Darvishvand, Huang & Hewitt — Representative residential building archetypes for urban building energy modelling

L. Darvishvand, M. J. Huang, N. J. Hewitt. "Representative residential
building archetypes for urban building energy modelling: a data-driven
framework integrating explainable artificial intelligence." *Energy &
Buildings* 376 (2027) 118670. <https://doi.org/10.1016/j.enbuild.2026.118670>.
Open access, CC BY 4.0. Data available on request (p. 16).
SHA-256 of the copy received
`303ccafab1fd61f413cf88824e0f693197edab3d8929ade02af5fc1c33c6c9a1`.

- **Data** (p. 4): Northern Ireland EPCs (519,211 records, 351,200 after
  cleaning, ~42% of dwellings) joined to the Land & Property Services
  register (833,570 dwellings) for stock counts.
- **Method** (p. 3–6): segment by construction age band × property
  type–built form (detached, semi-detached, terrace, flat by floor), then
  k-modes clustering within each segment on categorical envelope and system
  features; features screened by correlation, SHAP importance against an
  XGBoost model of primary energy use, and domain knowledge; a minimum
  cluster size n_min = max(n_abs, α·N_s); the number of clusters chosen by
  Silhouette, Calinski–Harabasz or Davies–Bouldin.
- **Validation** (p. 6–7): total variation distance between the original and
  reconstructed stock for each characteristic, and MAE/NMAE of primary energy
  use intensity — not only internal cluster indices.
- **Findings** (p. 13–15): heating-system type and controls differentiate
  archetypes in every period; which envelope features matter changes with age
  — loft insulation, glazing and wall construction before 1919; floors, loft
  and cavity walls in 1950–1973; heating system and loft alone in 2000–2006.
  Davies–Bouldin gave the most archetypes and best preserved the stock's
  characteristics; all three gave similar energy reconstruction error.
- **Transferability** (p. 15): the workflow, not the archetypes, transfers;
  without EPCs it needs another stock source and a local energy indicator.
