# Roadmap and Deferred Features Register

**Status:** Working register; items here are not part of the first MVP unless explicitly promoted and approved.  
**Last updated:** 2026-11-11  
**Related documents:** [Initial Requirements](initial-requirements.md), [Product Vision & Strategy](vision-and-strategy.md), [Decision Log](../project-management/decision-log.md)

## How to use this register

Keep ideas that are important but intentionally outside the first single-day Sofia validation here. Distinguish agreed later direction from candidate ideas and decisions that still need approval. Review this register after validation and update the status before adding deferred work to a delivery milestone.

### Status meanings

- **Deferred — agreed:** explicitly planned for later, after the first validation or MVP slice.
- **Candidate — not approved:** discussed as a possible later capability; validate before planning it.
- **Open sequencing decision:** the product need is agreed, but whether it belongs in the first slice or a later one still needs approval.
- **Future workstream:** an area to examine later; no solution or commercial model is selected.

## Deferred and later product capabilities

| ID | Capability | Status | Timing or trigger |
|---|---|---|---|
| L-001 | Multi-day weekend planning for destinations that need several days to explore. | Deferred — agreed | After the single-day experience has been validated. |
| L-002 | Student research of historical places for homework, handled as a separate use case and milestone. | Deferred — agreed | Later product milestone; define separately from trip planning. |
| L-003 | Cross-device sync and account-based access to saved plans and visit history. | Deferred — agreed | After validating same-device saving and visit tracking. |
| L-004 | Native iOS and Android applications. | Candidate — conditional | Consider only if user evidence justifies the additional investment; PWA comes first. |
| L-005 | Discover Around Me, including optional nearby notifications. | Candidate — not approved | Revisit after validating the first destination-planning need. |
| L-006 | A distinct route-based journey-planning mode spanning destinations. | Candidate — not approved | Evaluate separately from routes between stops in a single-city itinerary. |
| L-007 | Broad live integrations for place, event, route, price, and review data. | Deferred — agreed for initial validation | Start with a small, carefully checked Sofia dataset; evaluate integrations after validation. |
| L-008 | Currency conversion. | Deferred — agreed | Initial validation shows venue-listed currency; consider conversion later. |
| L-009 | In-app turn-by-turn navigation. | Deferred — agreed | Initial direction is to hand off directions to a map app. |
| L-010 | Expanded traveler profiles beyond the family-with-children validation focus, including solo travelers, couples, and friend groups. | Candidate — not approved for first slice | Revisit after the family scenario has been tested. |
| L-011 | Wider seasonal-event coverage across cities and event sources. | Candidate — not approved for first slice | The initial dataset may include relevant date-matched events; expand only after validating data availability and user value. |
| L-012 | Manual visited/postponed tracking within the saved-trip experience. | Deferred — agreed | Add after the itinerary-planning experience has been validated; begin with manual status changes saved on the current device. |
| L-013 | Achievements, scoring, and traveler levels, potentially with different features unlocked at paid tiers or levels. | Candidate — not approved | Evaluate user value, fair progression, and fit with the future commercial plan before defining scoring, rewards, paywalls, or pricing. |

## Future commercial planning workstream

**Status:** Future workstream requested; no business model or monetization approach has been selected.

At a future planning checkpoint selected by the product owner, prepare a business plan that evaluates:

- Target customer and user segments, including who benefits and who might pay.
- Market and competitor landscape, with evidence and assumptions separated.
- Differentiated value proposition and validation evidence.
- Potential business-model and monetization options, including (but not presuming) subscriptions, advertising, commissions, paid features, and the proposed achievement/level-unlock idea.
- Data-provider and licensing costs, hosting, support, and ongoing content-maintenance costs.
- Distribution, partnerships, customer acquisition, and launch options.
- Risks, financial assumptions, and practical go/no-go criteria.

Do not select a monetization model or make revenue projections until the assumptions and evidence have been reviewed.

## Review after the first validation

After testing the single-day Sofia scenario:

1. Record what users valued, struggled with, and ignored.
2. Reassess each item above and its status.
3. Promote an item into the active roadmap only after scope, evidence, dependencies, and acceptance criteria are agreed.
4. Create GitHub issues manually for approved follow-up work, following the project decision log.


