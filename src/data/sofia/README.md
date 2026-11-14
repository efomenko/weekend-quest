# Sofia sample data (issue #6)

Curated, static data for the first validation slice. Uses the types in
`src/domain/trip-planner.ts`. No fetching, scheduling, or calculations.

- `sample-trip.ts` – 2026-11-21, 10:00–16:00 (Europe/Sofia), 2 adults, children 8 and 12, start and return at the Largo.
- `places.ts` – the six approved places. Descriptions are our own short wording; facts link to their source.
- `routes.ts` – Largo ↔ place legs for walking and public transport.
- `sources.ts` – source links; facts were checked on 2026-11-11.

## Routes
`sample-itinerary.ts` records the requested order Largo → Alexander Nevsky Cathedral →
Muzeiko → National History Museum → Largo. `routes.ts` represents every leg of that
order plus the preserved Largo ↔ each place routes, for public transport and walking. All available values are
our own derived estimates, so they are marked `unverified`. No Google results used.
No visit times are assigned and no claim is made that this order fits 10:00–16:00.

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
- Reproduce with `tools/route_calc.py` (Python standard library).
- Delays, live disruptions, and accessibility aren't modelled. The National History Museum point snaps
  210 m to the nearest connected footpath, so its legs are less precise.

## Missing or unverified
- Ratings: missing for all places.
- Alexander Nevsky: price, visit duration, suitability missing; importance unverified (our summary).
- Earth and Man: visit duration, suitability, importance missing. €7.60 family ticket kept, eligibility unconfirmed; no group total.
- Muzeiko: regular ticket price missing (voucher price not used); 180 min is our unverified midpoint of the venue's 2–4 h; importance missing.
- National History Museum: visit duration, child-ticket amounts, suitability missing; importance unverified. Winter hours are officially Monday–Sunday.
- Boyana Church: visit duration, child ticket price, suitability missing; importance unverified. 10-minute limit is time inside the church.
- Borisova Gradina: hours, price, visit duration, suitability, importance missing.
- Routes: Alexander Nevsky Cathedral → Muzeiko and Muzeiko → National History Museum
  remain missing for both modes: the GTFS/OSM calculation was interrupted before
  usable results were produced. Known source references and their 2026-11-13 check
  dates are retained; no travel times were guessed. Re-run `tools/route_calc.py`
  with the downloaded GTFS files and `osm.json` to resolve these connections.
  Existing estimates remain unverified and unchanged, including all Largo ↔ place
  routes and the earlier between-stop connections. Other connections (e.g.
  Boyana ↔ National History Museum) aren't included.
- Interests are empty: no interest catalogue is decided.
