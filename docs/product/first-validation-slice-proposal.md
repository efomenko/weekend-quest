# First Validation Slice Proposal — One-Day Family Plan in Sofia

**Status:** Approved first validation slice; implementation tasks still require their own review checkpoints  
**Last updated:** 2026-11-11  
**Related documents:** [Initial Requirements](initial-requirements.md), [Roadmap and Deferred Features](roadmap-and-deferred-features.md), [Decision Log](../project-management/decision-log.md)

## Decision this proposal supports

Agree the smallest end-to-end experience that can test whether a family planner can create a realistic, group-suitable visit plan in an unfamiliar city without comparing many separate sites and maps.

## Proposed validation scenario

An adult plans a six-hour, single-day visit to Sofia for a family with children. The plan uses the selected local date, start and end times, an accommodation or chosen starting point, and walking or public transport.

This validates one family-planning scenario. It does not define every future traveler type or limit the product to Sofia.

## Proposed scope

### Trip setup

- Choose Sofia and a specific visit date; use the destination local date and time.
- Enter a start and end time.
- Set an accommodation or another starting point; optionally choose a different end point.
- Select walking or public transport for travel estimates.
- Enter adult count, each child age in years, and optional shared group interests.
- Pin any must-see places before generating suggestions.

### Curated place information

Use a small set that is practical to check manually. For each place, include available:

- Why it is important, such as a well-known landmark or historically significant place.
- Why it may suit this family and its selected interests.
- Visit-duration estimate, opening hours, ticket prices, and group cost estimate where age-specific prices are available.
- Rating and a concise summary of recurring review themes.
- Source links and last-checked information for factual details.

Include a seasonal activity only when a current published schedule overlaps the selected visit date. Clearly mark it as seasonal and link to its schedule. If no suitable event can be verified for the example date, do not invent one.

### Suggested itinerary

- Suggest a feasible itinerary from the curated information.
- Show visit durations, walking/public-transport time, opening hours, ticket costs, and breaks in the schedule.
- Offer an editable plan: the planner can add or remove stops and adjust visit duration.
- Recalculate after edits and warn about timing or opening-hour conflicts.
- Never silently drop a pinned must-see; explain the conflict and suggest changes for the planner to decide on.
- Show the itinerary and legs on a map, with a handoff to a map app for turn-by-turn directions.
- Provide the validation experience in Bulgarian and English.
- Save the plan on the current device if needed to continue the trip; do not require sign-in or cross-device sync for this slice.

## Proposed exclusions

- Manual visited/postponed tracking, which is planned as a follow-up after itinerary usefulness is validated.
- Multi-day planning and destinations beyond the Sofia validation set.
- Student homework/research mode.
- Solo, couple, and friend-group recommendation profiles in this first family-focused test.
- Broad live-data integrations; the initial place set is curated and checked.
- Discover Around Me, proximity notifications, and multi-destination journey planning.
- Currency conversion, in-app turn-by-turn navigation, bookings, and payments.
- Achievements, scoring, traveler levels, paid unlocks, and a selected commercial model.
- Native apps, account-based history, and cross-device sync.

## Success measures

Use the already agreed discovery measures:

1. The plan fits the selected time window and known opening hours and travel times; uncertain details are clearly flagged.
2. The planner can explain why the recommended places matter and why they may suit the family.
3. The planner can create an acceptable editable plan without comparing many separate sites and maps.
4. Review the result with the family after a real or realistic visit-planning exercise, capturing missing information and changes they would make.

Do not set numerical success targets until a baseline has been observed.

## Acceptance criteria for this scope decision

- The product owner approves or edits the included and excluded scope.
- The source and test-data assumptions for Sofia are recorded.
- Dependencies and acceptance criteria are split into small GitHub issues, created manually by the product owner.
- Product-feature implementation starts only after this proposal is approved.

