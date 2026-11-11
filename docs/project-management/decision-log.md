# Product and project decision log

Use this log for material product, project, and architecture decisions. Keep proposals and assumptions visibly separate from approved decisions. Add new entries in chronological order at the bottom. Update a proposal to Approved only after the user explicitly agrees.

## Status definitions

- **Approved** — explicitly agreed by the user.
- **Proposal** — recommended direction awaiting the user's decision.
- **Assumption** — temporary belief used to make progress; validate it.
- **Open question** — information or a decision is still needed.

## Entries

| ID | Date | Area | Item | Status | Rationale / next step |
|---|---|---|---|---|---|
| D-001 | 2026-11-11 | Platform | Build a responsive web app first, using mobile-first design; start with a PWA and consider native iOS/Android later if justified by evidence. | Approved | User-approved platform direction. Revisit native apps only if validated needs support the added investment. |
| D-002 | 2026-11-11 | Architecture | Keep business logic and data access separate from UI code. | Approved | User-approved architecture principle. Apply during implementation and document concrete patterns when the stack is selected. |
| D-003 | 2026-11-11 | Product name | Use “Weekend Quest” as the working name. | Assumption | The name is provisional; revisit after user and market validation. |
| D-004 | 2026-11-11 | Product scope | Start the MVP with city exploration, including mapped points of interest and practical visit information. | Proposal | Suggested first focus, not approved. Confirm target users, problem, geography, and validation approach before treating it as committed scope. |
| D-005 | 2026-11-11 | Product concept | Explore three possible experience areas: destination exploration, nearby discovery, and route-based journey planning. | Proposal | Candidate product directions only. Determine which user need to validate first; do not assume all belong in the MVP. |
| D-006 | 2026-11-11 | Delivery | Use GitHub as the source of truth for code and project documentation; use Lovable as the primary build environment. | Approved | User-established working preference. Keep Lovable changes synchronized with GitHub and review changes before proceeding. |
| D-007 | 2026-11-11 | Project management | Create GitHub issues and dependencies manually, and implement one task at a time with review checkpoints. | Approved | User preference for guided, sequential delivery. |

| D-008 | 2026-11-11 | Product discovery | Use an adult planning a short visit to an unfamiliar city for a group that may include children as the first discovery scenario. | Approved | Agreed discovery focus; does not approve an MVP or exclude other future users. See `docs/product/initial-requirements.md`. |
| D-009 | 2026-11-11 | Differentiation | Investigate balancing recommendations for different group members and explaining why each recommended place is important or suitable. | Approved | Agreed priorities for validation, not a claim that these capabilities are unique to Weekend Quest. |
| D-010 | 2026-11-11 | Itinerary feasibility | Consider total available time, opening hours, ticket costs, and travel time between stops when exploring a realistic itinerary. | Approved | Agreed discovery constraints; details such as travel mode and budget roll-up remain open. |
| D-011 | 2026-11-11 | Product sequencing | Treat student research of local historical places as a separate, later product milestone. | Approved | Keep this educational use case separate from the first trip-planning discovery scope. |
| D-012 | 2026-11-11 | Group personalization | Investigate familiar traveler-type presets (solo, couple, family with children, friends/group) with optional shared-interest selection. | Approved | Agreed direction for discovery; detailed interaction and categories remain open. |
| D-013 | 2026-11-11 | Family recommendations | Collect children's age range(s) for family groups so activity recommendations can be age-appropriate. | Approved | Agreed discovery requirement; exact age bands and input details remain open. Prefer ranges unless more detail is justified. |
| D-014 | 2026-11-11 | Family recommendations | Use familiar infant/child/teen labels as general guidance, while applying the age limits stated for each activity when available. | Approved | Avoid assuming one worldwide age cutoff. Exact labels and cutoffs remain open. |

| D-015 | 2026-11-11 | Group recommendations | Show who each place may suit, then suggest a feasible mix with clear reasons while leaving the final choices to the planner. | Approved | Agreed discovery direction; exact balancing logic remains to validate. |

## Open questions to resolve

- Does the selected discovery focus reflect the best first user and problem to validate?
- Should city exploration be the MVP focus? What evidence or test will decide?
- Which initial location should be used for validation?
- What place-data sources are suitable and maintainable?
- What measurable outcomes define success for the first release?
- Should “Weekend Quest” remain the product name?





