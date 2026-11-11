# domain
Pure business logic and types. No React, no I/O. Easy to unit-test.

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
