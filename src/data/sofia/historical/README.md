# Historical regression fixture — 21 November 2026

Frozen latest-main (`907e42c`) data before the issue #16 refresh. Do not use it as current January 2027 venue evidence. Original check dates are unchanged. References to `tools/route_calc.py` mean `../tools/route_calc.py`, which still targets 2026-11-21.

---

# Sofia sample data (issue #6)

Curated, static data for the first validation slice. Uses the types in
`src/domain/trip-planner.ts`. No fetching, scheduling, or calculations.

- `sample-trip.ts` – 2026-11-21, 10:00–16:00 (Europe/Sofia), 2 adults, children 8 and 12, start and return at the Largo.
- `places.ts` – the six approved places. Descriptions are our own short wording; facts link to their source.
- `routes.ts` – Largo ↔ place legs for walking and public transport.
- `sources.ts` – source links; facts were checked on 2026-11-11.
- `places.ts` also exports `venueVisitConditions`, bilingual sourced restrictions
  for holiday closures, seasonal hours, ticket-office cutoffs and church access.
  Museum accompanying-adult (€3) and accompanying-child-over-7 (€2) categories
  and these restrictions were reviewed on 2026-11-14 using separately dated sources.
  Prices are published categories, not confirmation of this family's eligibility.

## Routes
`sample-itinerary.ts` records the frozen order restored from commit `d92a49b`:
Largo → Alexander Nevsky Cathedral → Borisova Gradina → Muzeiko → Earth and Man
Museum → Largo. `routes.ts` represents every leg of that
order plus the preserved Largo ↔ each place routes, for public transport and walking. All available values are
our own derived estimates, so they are marked `unverified`. No Google results used.
No visit times are assigned and no claim is made that this order fits 10:00–16:00.
Boyana Church and the National History Museum remain among the six curated places,
with their Largo routes preserved, but are outside this sample order.

### Frozen-order coverage (reviewed 2026-11-15)

All five legs retain both estimates exactly as recorded in `d92a49b`, with their
original source references, 2026-11-13 check dates and `unverified` value status:

| Leg | Public transport (minutes) | Walking (minutes) |
| --- | ---: | ---: |
| Largo → Alexander Nevsky Cathedral | 13 | 16 |
| Alexander Nevsky Cathedral → Borisova Gradina | 19 | 29 |
| Borisova Gradina → Muzeiko | 28 | 40 |
| Muzeiko → Earth and Man Museum | 25 | 58 |
| Earth and Man Museum → Largo | 16 | 28 |

There are no missing estimates in the frozen order. This is a review of saved
data, not a fresh source check or calculation; no failed downloads were retried.

- **Public transport:** median door-to-door minutes over departures every 15 min,
  10:00–15:45 on 2026-11-21, including walking to and from stops (up to 1 km) and
  feed transfers. Data: Sofia Urban Mobility Center GTFS, feed 1.1, downloaded
  2026-11-13 from https://gtfs.sofiatraffic.bg/api/v1/static. Reuse terms:
  https://www.sofia.bg/bg/w/6679634 (CC BY 4.0). Attribution: "Contains public
  transport data from Sofia Urban Mobility Center, licensed under CC BY 4.0
  (https://creativecommons.org/licenses/by/4.0/). Travel times were calculated
  by Weekend Quest and are not official." The feed was not changed.
- **Walking:** shortest path on OpenStreetMap footways (Overpass API, downloaded
  2026-11-13) at an assumed 4.5 km/h, which isn't checked against families with children. Attribution: "© OpenStreetMap
  contributors, ODbL (https://www.openstreetmap.org/copyright)". ODbL allows
  storing derived results with attribution.
- Recalculate with `tools/route_calc.py` (Python standard library); instructions below.
- Delays, live disruptions, and accessibility aren't modelled. The National History Museum point snaps
  210 m to the nearest connected footpath, so its legs are less precise.

## Missing or unverified
- Ratings: missing for all places.
- Alexander Nevsky: price, visit duration, suitability missing; importance unverified (our summary).
- Earth and Man: visit duration, suitability, importance missing. €7.60 family ticket kept, eligibility unconfirmed; no group total.
- Muzeiko: regular ticket price missing (voucher price not used); 180 min is our unverified midpoint of the venue's 2–4 h; importance missing.
- National History Museum: visit duration and suitability missing; importance unverified.
  Published accompanying-adult and accompanying-child-over-7 amounts are now retained;
  family eligibility and group total remain unknown. Winter hours are Monday–Sunday.
- Boyana Church: visit duration, child ticket price, suitability missing; importance unverified. 10-minute limit is time inside the church.
- Borisova Gradina: hours, price, visit duration, suitability, importance missing.
- Non-sample routes: Alexander Nevsky Cathedral → Muzeiko and Muzeiko → National History Museum
   remain missing for both modes. On 2026-11-14 the GTFS download succeeded
   (feed 1.1, coverage 2026-11-14–2027-11-14), but a usable OSM extract could not
   be downloaded: Overpass services returned timeouts, 429/504 errors; the direct
   OSM map API also failed. The earlier raw 2026-11-13 input files are not available
   in this checkout. Both modes require that walking network under the current
   method (transit includes stop access and egress), so no numeric result is supported.
   Original source references and their 2026-11-13 dates are retained, not falsely
   relabelled as successfully recalculated on 2026-11-14. No times were guessed.
  Existing estimates remain unverified and unchanged, including all Largo ↔ place
  routes and the earlier between-stop connections. Other connections (e.g.
  Boyana ↔ National History Museum) aren't included.
- Interests are empty: no interest catalogue is decided.

## Acceptance review (facts 2026-11-14; frozen order 2026-11-15)

- All six approved places retain original English/Bulgarian names, descriptions,
  addresses and supplied coordinates. Ratings remain explicitly missing.
- Sample trip remains 2026-11-21, Europe/Sofia, 10:00–16:00, public transport,
  two adults and children aged 8 and 12. Start and end remain the same bilingual
  Largo point (42.69745, 23.321332).
- Original fact checks remain dated 2026-11-11; reviewed museum categories and
  additional official restrictions use sources dated 2026-11-14.
- Weekly hours represent the November sample, not a year-round guarantee.
  Seasonal ranges, holiday exceptions and last-ticket times are retained in
  `venueVisitConditions`; empty `dateExceptions` is not proof of holiday opening.
  Boyana's individual slots and reservation restrictions are separate from opening
  hours, and its ten-minute interior limit is not a total visit duration.
- All five directed legs of the frozen order have numeric records for both modes,
  as listed above and compared with `d92a49b`. The two unresolved connections are
  preserved explicitly missing outside the sample order.
  Existing Largo ↔ all six places and earlier between-place estimates are preserved.
  All numeric route estimates remain **unverified**, not official travel times.
- No visits are scheduled, no group totals are calculated, and no claim is made
  that this order fits the six-hour window. The frozen order has complete estimate
  coverage, not verified journey times or established itinerary feasibility.

## Reproducing the route estimates

Run the preserved offline calculation script from a scratch directory containing
the GTFS files and `osm.json`; it uses only Python's standard library and makes no
network requests. Inputs and generated `legs.json` must stay outside the project.

1. Download `https://gtfs.sofiatraffic.bg/api/v1/static` into a scratch directory,
   save the original ZIP unchanged, and extract its files there. Inspect
   `feed_info.txt` and confirm service for 2026-11-21 in `calendar_dates.txt`.
   Required files: `calendar_dates.txt`, `trips.txt`, `stops.txt`, `stop_times.txt`,
   `transfers.txt`. Current feed dates change; retaining version 1.1 alone does not
   identify an identical snapshot.
2. Request Overpass JSON with the following query from a working public endpoint
   such as `https://overpass-api.de/api/interpreter`. Save the complete response as
   `osm.json` in that same directory; reject errors, `remark` entries and incomplete
   extracts rather than treating them as disconnected routes:

   ```text
   [out:json][timeout:120];
   way["highway"~"^(footway|path|pedestrian|steps)$"]
      ["foot"!~"^(no|private)$"]["access"!~"^(no|private)$"]
      (42.635,23.255,42.705,23.365);
   (._;>;);
   out body;
   ```

3. From that input directory run:

   ```bash
   python3 /absolute/path/to/project/src/data/sofia/tools/route_calc.py
   ```

   The default covers the frozen-order legs and Largo pairs. `--missing-only`
   covers the two unresolved non-sample connections. These instructions are for
   future offline reproduction; no downloads or calculations were retried during
   the final freeze review.
   Output `legs.json` records distance, rounded walking minutes, transit median,
   min/max and successful departure count (`n`, expected 24 for full coverage).
   Preserve the JSON, original ZIP/extract, query, download dates and SHA-256 hashes
   with the calculation inputs. Do not silently replace the preserved older batch.
4. Check snapping distances printed by the script, route connectivity and all 24
   departures before curating values. Null results stay missing; numeric derived
   results stay unverified. Record the actual download/calculation date in a new
   source reference when adding a new batch.

### Method and limits

- Walking uses bidirectional Dijkstra paths in the largest connected component,
  at an assumed 75 m/min (4.5 km/h), rounded to whole minutes. Nearest-node snapping
  offsets are printed but not added to path lengths. Surface, steps, conditional
  access, crossing safety and route accessibility are not assessed. The query is
  a restricted footway graph, not a comprehensive pedestrian router.
- Transit scans timed GTFS connections for the sample date, sampling every 15
  minutes from 10:00 to 15:45. Access/egress use that same footway graph within 1 km;
  feed transfers are applied once when arrival improves. General multi-hop walking
  transfers, pathway constraints and complex transfer rules are not fully modeled.
  These limitations are another reason results must stay unverified.
- Exact historical reproduction of the 2026-11-13 values is **not currently
  possible** without the original GTFS/OSM snapshots and their query. The commands
  above reproduce the documented method with newly downloaded inputs; they do not
  guarantee identical historical values. The 2026-11-14 attempt produced no usable
  route output, so the two unresolved non-sample connections still lack estimates.
- GTFS input is unchanged; derived medians are Weekend Quest's calculations,
  not official journey results. Use the full CC BY 4.0 credit above, linking the
  feed, reuse terms and licence. OSM extracts and derived walking values require
  the OSM/ODbL credit above; publishing an adapted database may carry additional
  ODbL share-alike obligations. No Google data is used.
