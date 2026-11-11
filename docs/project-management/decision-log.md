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
| D-007 | 2026-11-11 | Project management | The user creates or updates GitHub issues and dependencies manually; prepare copy-ready task titles, descriptions, milestones, labels, dependencies, and timing. Implement one task at a time with review checkpoints. | Approved | User preference for guided, sequential delivery. |

| D-008 | 2026-11-11 | Product discovery | Use an adult planning a short visit to an unfamiliar city for a group that may include children as the first discovery scenario. | Approved | Agreed discovery focus; does not approve an MVP or exclude other future users. See `docs/product/initial-requirements.md`. |
| D-009 | 2026-11-11 | Differentiation | Investigate balancing recommendations for different group members and explaining why each recommended place is important or suitable. | Approved | Agreed priorities for validation, not a claim that these capabilities are unique to Weekend Quest. |
| D-010 | 2026-11-11 | Itinerary feasibility | Consider total available time, opening hours, ticket costs, and travel time between stops when exploring a realistic itinerary. | Approved | Agreed discovery constraints; details such as travel mode and budget roll-up remain open. |
| D-011 | 2026-11-11 | Product sequencing | Treat student research of local historical places as a separate, later product milestone. | Approved | Keep this educational use case separate from the first trip-planning discovery scope. |
| D-012 | 2026-11-11 | Group personalization | Investigate familiar traveler-type presets (solo, couple, family with children, friends/group) with optional shared-interest selection. | Approved | Agreed direction for discovery; detailed interaction and categories remain open. |
| D-013 | 2026-11-11 | Family recommendations | Collect children's age range(s) for family groups so activity recommendations can be age-appropriate. | Approved | Agreed discovery requirement; exact age bands and input details remain open. Prefer ranges unless more detail is justified. |
| D-014 | 2026-11-11 | Family recommendations | Use familiar infant/child/teen labels as general guidance, while applying the age limits stated for each activity when available. | Approved | Avoid assuming one worldwide age cutoff. Exact labels and cutoffs remain open. |

| D-015 | 2026-11-11 | Group recommendations | Show who each place may suit, then suggest a feasible mix with clear reasons while leaving the final choices to the planner. | Approved | Agreed discovery direction; exact balancing logic remains to validate. |

| D-016 | 2026-11-11 | Place recommendations | Treat well-known landmarks and highly rated places as important candidates, and explain importance separately from group suitability. | Approved | Agreed discovery direction; definitions, rating source, and selection logic remain open. |
| D-017 | 2026-11-11 | Itinerary planning | Offer a suggested itinerary that the planner can edit, add stops to, or remove stops from. | Approved | Agreed discovery direction; detailed controls and first-release scope remain open. |
| D-018 | 2026-11-11 | Information trust | Show sources and last-checked information for opening hours and ticket costs when available, and clearly flag missing or unverified details. | Approved | Agreed discovery direction; provider choices and freshness rules remain open. |
| D-019 | 2026-11-11 | Reviews | Show ratings and summarize recurring review themes to support comparison. | Approved | Agreed discovery direction; review source and summary method remain open. |
| D-020 | 2026-11-11 | Itinerary feasibility | Let the planner choose a travel mode for time estimates between stops. | Approved | Agreed discovery direction; initial supported modes remain open. |
| D-021 | 2026-11-11 | Itinerary editing | Recalculate feasibility after edits and warn about time or opening-hour conflicts, while allowing the planner to continue editing. | Approved | Agreed discovery behavior; detailed conflict handling remains open. |
| D-022 | 2026-11-11 | Trip costs | Show ticket costs per stop and an estimated group total when age-specific prices are available. | Approved | Agreed discovery direction; discounts, fees, and unknown prices remain open. |
| D-023 | 2026-11-11 | Uncertain place information | Keep places with unverified hours or prices visible as options, clearly label uncertainty, and do not treat those details as confirmed in feasibility checks. | Approved | Agreed discovery behavior. |
| D-024 | 2026-11-11 | Validation geography | Use Sofia, Bulgaria, as the first city for examples and initial validation. | Approved | This is a validation choice, not a launch-market commitment. |
| D-025 | 2026-11-11 | Information sources | Use official attraction/tourism sources for hours, prices, and significance; a map/routing source for travel times; and a review source for ratings and themes. Show source links and last-checked information when available. | Approved | Agreed source hierarchy; provider selection and conflict handling remain open. |
| D-026 | 2026-11-11 | Travel modes | Treat walking and public transport as foundational modes for initial unfamiliar-city planning. | Approved | Agreed discovery direction; longer-distance trips and other modes remain open. |
| D-027 | 2026-11-11 | Itinerary starting point | Let the planner use accommodation or another selected place as the itinerary starting point, with an optional ending point. | Approved | Agreed discovery direction; return-to-start behavior remains open. |
| D-028 | 2026-11-11 | Farther-away places | Show the longer travel leg and its schedule impact for a farther-away attraction rather than silently excluding it. | Approved | Agreed discovery behavior; handling of an infeasible itinerary remains open. |
| D-029 | 2026-11-11 | Localization | Provide the initial Sofia validation experience in Bulgarian and English. | Approved | Agreed direction; default language and switching behavior remain open. |
| D-030 | 2026-11-11 | Costs and currency | Show venue-listed ticket prices and defer currency conversion. | Approved | Agreed initial-scope constraint. |
| D-031 | 2026-11-11 | Group cost estimates | Collect adult count and age in years for each child to estimate age-specific group admission costs when source data supports it. | Approved | Agreed discovery requirement; detailed input controls remain open. |
| D-032 | 2026-11-11 | Date and time planning | Capture the destination, visit date, planned start time, and planned end time; evaluate hours and time-bound activities using destination local time and weekday. | Approved | User prefers start and end time inputs. |
| D-033 | 2026-11-11 | Breaks | Let the planner add meal/rest breaks manually and allow the app to suggest breaks based on the schedule; count breaks in feasibility. | Approved | Agreed discovery behavior; suggestion rules remain open. |
| D-034 | 2026-11-11 | Seasonal activities | Show date-matched seasonal activities in the same itinerary suggestions as landmarks, clearly labeled and highlighted as seasonal. | Approved | Agreed discovery direction; data sources and first-release scope remain open. |
| D-035 | 2026-11-11 | Itinerary pacing | Suggest only a feasible number of stops for the available time; allow edits and warn when the plan no longer fits. | Approved | Agreed discovery behavior; exact pace controls remain open. |
| D-036 | 2026-11-11 | Product sequencing | Validate a single-day city visit first and keep multi-day weekend planning as a later product capability. | Approved | User noted that some destinations can need three to five days and still offer more places than visitors can cover. |

| D-037 | 2026-11-11 | Must-see places | Allow the planner to pin places before suggestions. Never silently drop a pin; explain infeasibility and suggest adjustments for the planner to accept or reject. | Approved | Agreed discovery behavior. |
| D-038 | 2026-11-11 | Visit tracking | Track planned, visited, and postponed places in one place, retaining visited history and postponed places for later. | Approved | Agreed discovery requirement; save on the current device initially and defer cross-device sync. |
| D-039 | 2026-11-11 | Discovery success measures | Evaluate feasibility, recommendation clarity, reduced research effort, and post-visit usefulness. | Approved | Agreed measures for discovery; numeric targets wait for baseline validation. |
| D-040 | 2026-11-11 | Visit tracking interaction | Let the planner manually mark places planned, visited, or postponed; do not use background location tracking for this. | Approved | Agreed interaction; cross-device persistence remains open. |
| D-041 | 2026-11-11 | Pinned-place conflicts | Never silently drop a pinned must-see; explain the time conflict and suggest adjustments for the planner to decide on. | Approved | Agreed planner-control behavior. |
| D-042 | 2026-11-11 | Visit durations | Show estimated visit duration per place, include it in feasibility, and let the planner adjust it. | Approved | Agreed discovery behavior; source and estimation method remain open. |
| D-043 | 2026-11-11 | Maps and directions | Show the itinerary and walking/public-transport legs on a map; hand off turn-by-turn navigation to a map app. | Approved | Agreed discovery direction; map provider and handoff details remain open. |
| D-044 | 2026-11-11 | Cross-device sync | Defer syncing saved plans and visit history across devices to a later capability. | Approved | Agreed scope sequence; first-release persistence on one device remains open. |
| D-045 | 2026-11-11 | Validation data | Start with a small, carefully checked set of Sofia places and seasonal activities before considering broad live-data integrations. | Approved | Agreed validation approach; exact places and later providers remain open. |
| D-046 | 2026-11-11 | Visit-history storage | Save visited and postponed places on the current device initially; defer sign-in and cross-device sync. | Approved | Agreed first-validation scope; storage method remains a technical decision. |
| D-047 | 2026-11-11 | Product validation | Evaluate the experience with a real or realistic six-hour Sofia visit for the family. | Approved | Review group fit, timing, costs, and missing or uncertain information. |
| D-048 | 2026-11-11 | Product planning | Maintain a roadmap/deferred-features register so later ideas remain visible without becoming MVP commitments. | Approved | Keep agreed later items distinct from unapproved candidates and open sequencing decisions. |
| D-049 | 2026-11-11 | Commercial planning | Consider a commercial approach and prepare a business plan as future work. | Approved | User requested future work; timing, evidence requirements, and business model remain open. |
| D-050 | 2026-11-11 | Visit tracking sequence | Add manual visited/postponed tracking after validating the itinerary-planning experience; begin with current-device saving. | Approved | Agreed sequencing recommendation; no account, background tracking, or cross-device sync in this follow-up. |
| D-051 | 2026-11-11 | Commercial/product idea | Explore achievements, scoring, traveler levels, and possible feature unlocks in a paid version. | Proposal | User-raised idea; progression design, benefits, paid access, and commercial viability are undecided. See roadmap register L-013. |
| D-052 | 2026-11-11 | MVP scope | Approve the one-day family-planning validation in Sofia as the first product slice. | Approved | Scope is documented in `docs/product/first-validation-slice-proposal.md`; implementation proceeds as small, reviewed tasks. |

## Open questions to resolve

- Does the selected discovery focus reflect the best first user and problem to validate?
- Should city exploration be the MVP focus? What evidence or test will decide?
- Which initial location should be used for validation?
- What place-data sources are suitable and maintainable?
- What measurable outcomes define success for the first release?
- Should “Weekend Quest” remain the product name?





















