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

An adult is planning a short visit to an unfamiliar city for a group that may include children. A useful example is having about six hours on a Saturday and wanting to choose worthwhile places without spending the morning researching them individually.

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
| DR-03 | Help the planner choose important places and explain clearly why each is recommended for this group. | Approved as a differentiation hypothesis to investigate |
| FR-01 | Account for the total time available when judging whether candidate stops can fit into a visit. | Approved for discovery |
| FR-02 | Consider opening hours when judging whether candidate stops fit the planned visit. | Approved for discovery |
| FR-03 | Show or account for ticket costs when helping the planner compare candidate stops. | Approved for discovery |
| FR-04 | Consider travel time between stops; a plan should not treat map distance alone as sufficient evidence that it is practical. | Approved for discovery |
| FR-05 | Offer a simple traveler-type starting point—solo, couple, family with children, or friends/group—with optional shared-interest selection. | Approved for discovery; categories and interaction details remain open |
| FR-06 | For a family with children, collect child age range(s) so activities can be recommended appropriately. | Approved for discovery; exact age bands and input details remain open |
| FR-07 | Consider well-known landmarks, child-suitable activities, highly rated places, romantic places, and historically significant places as possible recommendation signals for different group profiles. | Proposal; do not assume all signals belong in the first release |
| FR-08 | Consider place descriptions, visit duration, opening hours, entrance fees, and ratings/reviews as information that may support place comparison. | Proposal; prioritize after the first user need is confirmed |
| FR-09 | Consider destination exploration, nearby discovery, and route-based journey planning as possible product areas. | Proposal; the first release scope is still open |

### Group setup and recommendation explanations

The agreed discovery direction is to use familiar traveler-type presets as a quick start—solo, couple, family with children, or friends/group—then allow optional shared-interest choices. For families, collect each child age in years so activity recommendations can fit the children better. The interface can use familiar labels such as infant, child, and teen as general guidance.

A recommendation should keep these two explanations distinct:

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

## 6. Approved platform and architecture constraints

- Responsive web app first, designed mobile-first.
- Start as a PWA; consider native iOS/Android later only if evidence justifies it.
- Keep business logic and data access separate from UI code.

## 7. Open questions before an MVP is approved

- How should the planner describe the group and its different interests?
- How should the product balance conflicting interests, such as children wanting active activities while adults prefer museums or landmarks?
- How should "important places" be defined and whose evidence should support that judgment?
- Which city and place-data sources can provide reliable hours, costs, visit durations, reviews, and significance?
- Should travel estimates support walking only, or additional modes such as public transit or driving?
- Should the planner include a total cost estimate, or only show individual ticket prices?
- Does the first useful experience recommend a shortlist, arrange a draft itinerary, or let the user choose and then check feasibility?
- What measurable outcome would demonstrate that the plan is balanced, useful, and realistic?
- Which specific slice is small enough to validate before implementation?

Do not begin a product-feature implementation until the MVP scope and its acceptance criteria have been explicitly agreed and recorded in the decision log.




