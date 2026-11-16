# domain
Pure business logic and types. No React, no I/O. Easy to unit-test.

## Schedule proposal (issue #10)

`proposeSchedule` in `schedule.ts` accepts a trip, ordered place IDs, places and
route estimates. Pass the existing Sofia `sampleTrip`, `proposedStopOrder`,
`sofiaPlaces` and `sofiaRoutes`; select the transport mode on the trip argument.
It neither imports these datasets nor changes them. No UI integration is added.

- Visits follow the supplied order, directly after each incoming journey. There
  is no waiting, replacement duration, reordering, skipped stop or break insertion.
- Times use destination-local calendar arithmetic, including date rollover.
  Dated opening exceptions override weekly entries. Opening windows are checked
  against the proposed visit, not used to infer durations. A closed day produces
  a warning even when visit times are unknown.
- Missing durations make the dependent departure, later arrivals and final time
  null. A known incoming journey can still produce an arrival before the first
  missing visit duration. Unverified inputs can produce provisional times, but
  never verified times or confirmed overall feasibility.
- Stops retain original route, duration and opening-hours objects, including
  source references and check dates. Duration totals retain all contributing
  sources and become null if any component is missing; they are not partial sums.
- Missing or unverified schedule facts take precedence over conflicts: overall
  feasibility is `unknown`, with conflicts still explained in bilingual warnings.
- Admission categories are not selected or multiplied without eligibility rules.
  Group costs stay explicitly missing (null), never zero or free. This function
  checks temporal feasibility, not affordability, ticket availability, holidays
  described only in prose, accessibility or live disruption. Weekly Sofia hours
  are curated for the November sample, not a year-round guarantee.

For the frozen Sofia sample, arrival at Alexander Nevsky is provisionally 10:13
by public transport or 10:16 walking. Its missing visit duration makes departure
and every later visit/return time unknown. Total travel is an unverified 101 or
171 minutes respectively, including the return; total visits and group costs
are unknown. Muzeiko's 180 minutes remain unverified; Borisova's hours remain
missing. Neither mode establishes that the trip fits 10:00–16:00.

## Initial trip-planner types

`trip-planner.ts` defines trip inputs, places, source references, route estimates,
and itinerary results for GitHub issue #5. It exports types only: no validation,
scheduling, cost calculation, fetching, storage, or sample venue facts.

- Trip, itinerary, and opening-exception dates (`LocalDate`) are destination-local
  `YYYY-MM-DD` dates; clock times use destination-local `HH:mm`. The trip carries
  the destination's time-zone identifier.
- Source check dates (`CalendarDate`) are `YYYY-MM-DD` calendar dates recording
  when a source was checked; they are not destination-local by definition.
  These aliases document formats but do not validate them.
- Place names, descriptions, addresses, and trip-point labels are localized.
- Importance has a localized rationale plus explicit signals (well-known
  landmark, historically significant), kept separate from family suitability.
- Ratings are source-backed summaries with value, scale, optional review count,
  and optional localized themes. No provider or "highly rated" threshold is set.
- Warnings carry a stable code alongside the localized message.
- Text has Bulgarian and English versions. Interest IDs remain open strings;
  the types do not invent an interest catalogue.
- `SourcedInformation` distinguishes verified, unverified, and missing facts.
  Only verified facts require a verified source and check date. Unverified
  sources may have a null check date; missing sources have no URL or check date.
  A known source can also accompany a missing fact.
- An explicitly free admission is different from an unknown price or missing
  price information. Known amounts retain their venue-listed currency.
- Cost estimates distinguish known, partial, and unknown totals. Unknown totals
  are null, not zero. Multiple currencies remain separate, without conversion.
- Opening hours distinguish open, closed, and unknown days and support dated
  exceptions. Venue-specific age guidance has optional inclusive age bounds;
  no universal age categories are introduced.
- Route duration information carries its source/check date even when missing.
  No incoming travel leg is represented by null; this is distinct from a leg
  whose duration is unknown. Feasibility can explicitly remain unknown.

Still needed before later implementation: sample visit date and starting point,
endpoint defaults, pins and breaks (planned for later issues), rating provider, map provider/handoff, Sofia fact and route sources, source
freshness/conflict rules, interests, venue-specific age and ticket conditions,
and rules for cost aggregation, feasibility, and break suggestions. None are
selected by these types.
