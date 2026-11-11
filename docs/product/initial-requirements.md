# Initial Requirements — Discovery Draft

**Status:** Discovery draft for review; not an approved MVP specification  
**Last updated:** 2026-11-11  
**Related documents:** [Product Vision & Strategy](vision-and-strategy.md), [Decision Log](../project-management/decision-log.md), [Architecture Overview](../architecture/README.md)

## 1. Status guide

- **Approved for discovery** — the user explicitly agreed this should guide product discovery. It does not approve a feature or MVP scope.
- **Proposal** — a candidate requirement or product idea to evaluate.
- **Open** — needs further definition or validation.
- **Approved constraint** — an existing approved platform or architecture direction.

## 2. Discovery focus

### Agreed scenario for discovery

An adult is planning a short visit to Sofia, Bulgaria, for a group that may include children. A useful example is having about six hours on a Saturday and wanting to choose worthwhile places without spending the morning researching them individually. Sofia is the initial validation city for examples, not a launch-market commitment.

**Status:** Approved for discovery; this is not yet the approved MVP scope or the only group Weekend Quest may serve.

### Problem hypothesis

The planner currently gathers information across multiple maps, travel sites, reviews, and listings. They must judge which places suit the group, check opening hours and ticket costs, plan travel between stops, and decide what can fit in the available time. Selecting many places independently can leave too little time to visit them all or cause the group to miss places they would have valued.

**Status:** Working problem hypothesis based on the user's experience; validate with other intended users before treating it as a proven general need.

### Later use case

Local students researching historical places for homework should be considered as a separate, later product milestone. It should not be combined with the first trip-planning discovery scope.

**Status:** Approved direction for sequencing; the feature scope for that later milestone remains open.

## 3. Requirements to investigate

| ID | Requirement | Status |
|---|---|---|
| DR-01 | Help an adult plan a short visit to an unfamiliar city for a group that may include children. | Approved for discovery |
| DR-02 | Show which group members or interests each place may suit, then suggest a feasible mix of places with reasons while leaving the final choice to the planner. | Approved for discovery; recommendation logic and mix remain to validate |
| DR-03 | Highlight well-known landmarks and highly rated places as important candidates, while explaining separately how each may suit the selected group. | Approved for discovery; definitions, rating source, and selection logic remain open |
| FR-01 | Account for the total time available when judging whether candidate stops can fit into a visit. | Approved for discovery |
| FR-02 | Consider opening hours when judging whether candidate stops fit the planned visit. | Approved for discovery |
| FR-03 | Show or account for ticket costs when helping the planner compare candidate stops. | Approved for discovery |
| FR-04 | Consider travel time between stops; a plan should not treat map distance alone as sufficient evidence that it is practical. | Approved for discovery |
| FR-05 | Offer a simple traveler-type starting point—solo, couple, family with children, or friends/group—with optional shared-interest selection. | Approved for discovery; categories and interaction details remain open |
| FR-06 | Collect the number of adults and the age in years of each child to support age-appropriate recommendations and age-specific group admission estimates. | Approved for discovery; exact input controls remain open |
| FR-07 | Treat well-known landmarks and high ratings as distinct signals for important candidates, separate from group suitability. | Approved for discovery; definitions and rating source remain open |
| FR-08 | Show ratings and summarize recurring review themes to help compare candidate places. | Approved for discovery; review source and summary method remain open |
| FR-09 | Consider destination exploration, nearby discovery, and route-based journey planning as possible product areas. | Proposal; the first release scope is still open |
| FR-10 | Offer a suggested itinerary that the planner can edit, add stops to, or remove stops from. | Approved for discovery; first-release scope and detailed controls remain open |
| FR-11 | Show a reference link to the source and last-checked information for opening hours and ticket costs when available; make unavailable or unverified details clear. | Approved for discovery; source choices and freshness rules remain open |
| FR-12 | Use walking and public transport as foundational travel modes for initial unfamiliar-city planning, with mode selection where relevant. | Approved for discovery; handling of longer trips and other modes remains open |
| FR-13 | Suggest a feasible number of stops for the available visit window; recalculate after edits and warn about time or opening-hour conflicts while allowing the planner to keep editing. | Approved for discovery; conflict handling details remain open |
| FR-14 | Show ticket cost per stop and an estimated total for the group when age-specific prices are available, using adult count and child ages. | Approved for discovery; fees, discounts, and unknown prices remain open |
| FR-16 | Let the planner use their accommodation or another selected place as the itinerary starting point, and optionally as the ending point. | Approved for discovery; start/end controls remain open |
| FR-17 | For farther-away attractions, show the longer travel leg and its effect on the schedule rather than silently excluding the place. | Approved for discovery; treatment of infeasible plans remains open |
| FR-18 | Provide the initial Sofia validation experience in Bulgarian and English. | Approved for discovery; default language and switching behavior remain open |
| FR-19 | Show ticket prices in the currency listed by the venue; defer currency conversion. | Approved for discovery |
| FR-20 | Evaluate opening hours and time-bound activities against the selected destination date and weekday, using the destination local time. | Approved for discovery; exact date/time input flow remains open |
| FR-21 | Allow meal or rest breaks to be added manually or suggested by the app based on the visit schedule, and count them in time feasibility. | Approved for discovery; suggestion rules remain open |
| FR-22 | Show seasonal or date-bound activities, such as markets and festivals, in the same itinerary suggestions as landmarks; clearly label and highlight them as seasonal, and include them only when published dates overlap the visit. | Approved for discovery; data sources and first-release scope remain open |
| FR-23 | Let the planner pin must-see places before suggestions. Never silently drop a pin; if pinned places do not fit, explain the conflict and suggest adjustments for the planner to accept or reject. | Approved for discovery |
| FR-24 | Let the planner manually mark places as planned, visited, or postponed, with a visited history and a postponed-for-later list in one place. Do not use background location tracking for this. | Approved for discovery; save on the current device initially, with cross-device sync later |
| FR-25 | Show an estimated visit duration for each place, include it in schedule feasibility, and let the planner adjust it. | Approved for discovery; source and estimation method remain open |
| FR-26 | Show the itinerary and travel legs on a map with walking and public-transport estimates, and let the planner open turn-by-turn directions in a map app. | Approved for discovery; map provider and handoff details remain open |
| FR-27 | Use a small, carefully checked set of Sofia places and seasonal activities for the first validation before considering broad live-data integrations. | Approved for discovery; exact places and later providers remain open |
| FR-15 | Keep places with uncertain hours or prices visible as options, clearly mark the details as unverified, and do not treat them as confirmed when judging feasibility. | Approved for discovery |

### Group setup and recommendation explanations

The agreed discovery direction is to use familiar traveler-type presets as a quick start—solo, couple, family with children, or friends/group—then allow optional shared-interest choices. For families, collect each child age in years so activity recommendations can fit the children better. The interface can use familiar labels such as infant, child, and teen as general guidance.

A recommendation should keep importance and group suitability distinct. For this discovery direction, well-known landmarks and highly rated places are candidate importance signals; a high rating alone does not mean a place suits every group. Explain these two dimensions separately:

- **Why the place matters:** for example, a well-known landmark or a historically significant site.
- **Why this group may enjoy it:** for example, an activity suitable for the selected child age ranges or aligned with the group's interests.

Familiar labels such as infant, child, and teen are a starting guide, not a universal age standard. Exact category cutoffs vary by provider and attraction, so use the stated age limits and suitability guidance for each activity when available. Do not collect names or dates of birth for this purpose. The precise labels, age cutoffs, and handling of multiple children with different ages remain open.
## 4. Illustrative example

A planner says they have six hours in an unfamiliar city and are travelling with children. A useful planning experience might help them compare a landmark, a museum, and an outdoor activity; explain which options suit the group and why; and show how opening hours, ticket costs, visit durations, and travel between stops affect feasibility.

This example is for clarifying the problem. It does not decide the number or type of stops, transportation mode, budget, or a required itinerary-generation method.

## 5. Differentiation hypothesis

The product goal is to provide distinctive value compared with existing travel-planning products. The two priorities selected for investigation are:

1. Balance recommendations for a mixed-interest group.
2. Explain why a place is important or suitable for that particular group.

A possible combined value proposition to test is: **help a group make the most of limited time in an unfamiliar city with recommendations that suit the group, explain their value, and account for practical constraints.**

This is a hypothesis, not a verified uniqueness claim. An initial desk review found that Google Maps offers reviewed recommendations and noteworthy sights, Wanderlog combines maps, itineraries, and trip costs, and Tripadvisor offers editable AI itineraries. The product must be compared more deeply and tested with intended users before claiming a competitive gap.

- [Google Maps Explore](https://support.google.com/maps/answer/10014587?hl=en-419)
- [Wanderlog travel planner](https://apps.apple.com/us/app/wanderlog-travel-planner/id1476732439)
- [Tripadvisor AI trip planner](https://www.tripadvisor.com/AIAssistant)

## 6. Date, time, and seasonal activity planning

### Agreed date and time input flow

1. Select the destination.
2. Select the visit date; show the weekday using the destination local calendar and time zone.
3. Enter the planned start and end times. For example: Sofia, Saturday, 10:00 to 16:00.

Use that date and time window to check venue hours, seasonal activity dates, travel time, and itinerary feasibility. Evaluate times in the destination local time zone.

### Seasonal activities — discovery requirement

Show time-bound activities such as seasonal markets, Christmas festivals, and recurring events in the same suggestions as landmarks. Clearly label and highlight them as seasonal. Show published dates and hours, link to the source, and include the activity only when the planned visit overlaps its stated schedule. Do not assume an event recurs on the same dates each year without current source evidence.
## 7. Information source approach

Use different sources for different kinds of information:

- **Official attraction or tourism sources:** opening hours, ticket costs, and historical or cultural significance.
- **Map or routing source:** walking and public transport time between places.
- **Review source:** ratings and recurring review themes.

Show the supporting source and last-checked information when available. Clearly mark unavailable, unverified, or conflicting details rather than presenting them as confirmed.
## 8. Approved platform and architecture constraints

- Responsive web app first, designed mobile-first.
- Start as a PWA; consider native iOS/Android later only if evidence justifies it.
- Keep business logic and data access separate from UI code.

## 9. Agreed success measures for discovery

These measures are approved for discovery. Set numeric thresholds only after a baseline validation.

- **Plan feasibility:** the proposed schedule fits the selected visit window and known opening hours, travel times, and breaks; uncertain facts are visibly flagged.
- **Recommendation clarity:** the planner can understand why a place is important and separately why it may suit the group.
- **Reduced research effort:** the planner can create an acceptable editable draft without manually comparing many separate sites and maps.
- **Post-visit usefulness:** the planner can mark what was visited and retain postponed places for a later visit.
- **Validation exercise:** try planning a real or realistic six-hour Sofia visit for the family and review group fit, schedule feasibility, costs, and missing information.

## 10. Open questions before an MVP is approved

The initial discovery validation focuses on a single-day visit. Multi-day trips remain a later product capability; some destinations can need three to five days and still offer more places than a visitor can cover.

- How should the planner describe the group and its different interests?
- How should the product balance conflicting interests, such as children wanting active activities while adults prefer museums or landmarks?
- What thresholds and sources should define a well-known landmark or a highly rated place?
- Which specific providers should supply Sofia place, routing, event, and review information, and how should conflicting details be handled?
- Should the itinerary return to the accommodation, end elsewhere, or let the planner choose for each plan?
- How should the group cost estimate handle discounts, fees, free admission, and missing age-specific prices?
- Which official sources can reliably provide Sofia seasonal event dates and schedules?
- What criteria should the app use when suggesting meal/rest breaks?
- What data model and itinerary flow will be needed for multi-day weekend planning after the single-day experience is validated?
- Which familiar age labels and age limits should be displayed, while following the requirements stated by each activity?
- Which specific Sofia places should be included in the first curated validation set?
- Which specific slice is small enough to validate before implementation?

Do not begin a product-feature implementation until the MVP scope and its acceptance criteria have been explicitly agreed and recorded in the decision log.















