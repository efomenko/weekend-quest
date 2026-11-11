# Product and project decision log

Use this log for material product, project, and architecture decisions. Keep proposals and assumptions visibly separate from approved decisions. Add new entries at the top. Update a proposal to Approved only after the user explicitly agrees.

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

## Open questions to resolve

- Who is the first target user, and what specific problem should be solved first?
- Should city exploration be the MVP focus? What evidence or test will decide?
- Which initial location should be used for validation?
- What place-data sources are suitable and maintainable?
- What measurable outcomes define success for the first release?
- Should “Weekend Quest” remain the product name?
