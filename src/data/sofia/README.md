# Sofia sample data — current validation (issue #16)

## Approved dates

The owner [approved this in issue #16](https://github.com/efomenko/weekend-quest/issues/16#issuecomment-7476598118)
(checked 2026-12-07). `sample-trip.ts` uses **Saturday, 16 January 2027** as the active
validation date. Time zone, 10:00–16:00, two adults, children aged 8 and 12, public
transport default and the bilingual Largo start/end (42.69745, 23.321332) are unchanged.

`historical/` is the clearly separate **21 November 2026 regression fixture**: exact
copies of the trip, places, routes, sources, order and README from latest main
(`907e42c`). Its date-specific data is not current.

Frozen order: Largo → Alexander Nevsky Cathedral → Borisova Gradina → Muzeiko →
Earth and Man Museum → Largo. Boyana Church and the National History Museum stay in
the six-place dataset, outside the order, with their earlier source dates unchanged.

## Files

- `sample-trip.ts`, `sample-itinerary.ts`: active trip and frozen order.
- `places.ts`, `sources.ts`: six bilingual places; separately named current references.
- `validation-review.ts`: approval, date-specific uncertainty, published duration
  guidance and route-reuse limits. Static evidence only, not scheduling behavior.
- `routes.ts`, `tools/route_calc.py`: preserved route records and offline method.

## Venue evidence checked 2026-12-07

| Venue | Supported fact | Still uncertain |
| --- | --- | --- |
| Alexander Nevsky Cathedral | [Visit Sofia](https://visitsofia.bg/en/cityinfrastructure/what-to-see/temples/st-alexander-nevsky-cathedral): general hours 07:00–17:30. | No weekday breakdown or January exception calendar, so hours are now **unverified**. Duration, price and suitability missing. |
| Borisova Gradina | [Visit Sofia](https://visitsofia.bg/bg/cityinfrastructure/%D0%BA%D0%B0%D0%BA%D0%B2%D0%BE-%D0%B4%D0%B0-%D0%BF%D0%BE%D1%81%D0%B5%D1%82%D1%8F/%D0%B7%D0%B5%D0%BB%D0%B5%D0%BD%D0%B0-%D1%81%D0%BE%D1%84%D0%B8%D1%8F/borisova-gradina-garden): description and location only. | Hours, exceptions, price, duration and suitability missing; not assumed open or free. |
| Muzeiko | [Hours](https://muzeiko.com/en/pages/ceni-i-rabotno-vreme-36.html): Tuesday–Sunday 10:00–18:00, Monday closed. [FAQ](https://muzeiko.com/en/faq): allow 2–4 hours; tickets tied to date/slot. [Price table](https://muzeiko.com/uploads/files/Pages_Page/thumbs/big_33e7276dba37a9d2b83299ea98ce3d2ce96c6610.png). | Holiday list covers 2026 only; January opening and slots unconfirmed. 180 minutes remains an unverified midpoint. |
| Earth and Man Museum | [Venue page](https://www.earthandman.org/language/en/working-hours-prices/): daily 10:00–18:00 except Christmas, New Year and Easter; prices from 1 January 2026. | Holiday dates are not listed and not inferred; 16 January, duration and family eligibility unconfirmed. |

Empty `dateExceptions` means no supported exception, not confirmed opening.

### Ticket categories (original EUR amounts; published BGN kept in text)

- Earth and Man: individual EUR 5.00 / BGN 9.78; pupils, students and pensioners
  EUR 2.00 / BGN 3.91; persons under seven free; family ticket (parents with children)
  EUR 7.60 / BGN 14.86 total. Free entry is not applied to the children aged 8 and 12.
- Muzeiko: kids till 2 free; kids 2–18 EUR 6.14; adults above 18 EUR 6.14; university
  students till 25 / seniors EUR 5.11; happy hour 16:00–18:00 EUR 5.11; people with
  disabilities free. Boundary wording is preserved; concessions need documents; discounts
  do not combine. Voucher prices are not regular tickets.
- No family totals or eligibility are inferred; unknown prices are never free. Ratings stay missing.

## Route estimates (preserved, not newly checked)

| Leg | Public transport | Walking |
| --- | ---: | ---: |
| Largo → Alexander Nevsky Cathedral | 13 | 16 |
| Alexander Nevsky Cathedral → Borisova Gradina | 19 | 29 |
| Borisova Gradina → Muzeiko | 28 | 40 |
| Muzeiko → Earth and Man Museum | 25 | 58 |
| Earth and Man Museum → Largo | 16 | 28 |

All values remain **unverified**, with their unchanged GTFS/OSM sources and
**2026-11-13** check date. Transit was calculated for 2026-11-21, not 2027-01-16;
walking assumes 4.5 km/h. No downloads or recalculations were attempted. Largo pairs
for all six places and the two missing non-sample legs remain unchanged.

- Transit: “Contains public transport data from Sofia Urban Mobility Center, licensed
  under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Travel times were
  calculated by Weekend Quest and are not official.” Feed (data-file download):
  https://gtfs.sofiatraffic.bg/api/v1/static; reuse terms: https://www.sofia.bg/bg/w/6679634.
- Walking: “© OpenStreetMap contributors, ODbL (https://www.openstreetmap.org/copyright)”.
  Storing derived results requires attribution; adapted databases may carry share-alike duties.
- No Google data is used.

## Remaining gaps

Exact durations are missing or unverified; January opening, slots and route times are
unconfirmed; eligibility and group costs are unknown. The data does not establish a
feasible six-hour itinerary.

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
