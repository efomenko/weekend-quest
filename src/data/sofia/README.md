# Sofia sample data (issue #6)

Curated, static data for the first validation slice. Uses the types in
`src/domain/trip-planner.ts`. No fetching, scheduling, or calculations.

- `sample-trip.ts` – 2026-11-21, 10:00–16:00 (Europe/Sofia), 2 adults, children 8 and 12, start and return at the Largo.
- `places.ts` – the six approved places. Descriptions are our own short wording; facts link to their source.
- `routes.ts` – Largo ↔ place legs for walking and public transport.
- `sources.ts` – source links; facts were checked on 2026-11-11.

## Routes
No route duration is filled in. Public transport must come only from the Sofia
Urban Mobility Center GTFS data (https://www.sofia.bg/bg/w/6679634), licensed
CC BY 4.0. Required attribution: "Contains data from Sofia Urban Mobility Center,
licensed under CC BY 4.0"; any derived estimate must say it was calculated from
that data. Walking needs an OSM-based router whose terms allow storing results
("© OpenStreetMap contributors", ODbL). Neither has been computed, so all legs are
`missing` rather than guessed.

## Missing or unverified
- Ratings: missing for all places.
- Alexander Nevsky: price, visit duration, suitability missing; importance unverified (our summary).
- Earth and Man: visit duration, suitability, importance missing. €7.60 family ticket kept, eligibility unconfirmed; no group total.
- Muzeiko: regular ticket price missing (voucher price not used); 180 min is our unverified midpoint of the venue's 2–4 h; importance missing.
- National History Museum: visit duration, child-ticket amounts, suitability missing; importance unverified. Weekday pattern of winter hours assumed daily as published.
- Boyana Church: visit duration, child ticket price, suitability missing; importance unverified. 10-minute limit is time inside the church.
- Borisova Gradina: hours, price, visit duration, suitability, importance missing.
- Interests are empty: no interest catalogue is decided.
