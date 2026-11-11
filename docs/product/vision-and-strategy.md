# Product Vision & Strategy

**Status:** Initial working draft — review required  
**Product name:** Weekend Quest (provisional)  
**Last updated:** 2026-11-11

## 1. Vision

Help people make more of their free time by making it easier to discover meaningful places and turn them into enjoyable real-world trips.

**Status:** Proposal for review. This wording is a starting point, not an approved product decision.

## 2. Product concept

Weekend Quest is a proposed travel and exploration companion. It may help people discover places, understand what is worth visiting, and plan outings around their interests, location, and available time.

**Status:** Proposal. The product concept and target audience need user confirmation.

## 3. Product principles

- **Mobile-first and responsive:** Design for use on a phone while supporting larger screens.
- **Useful in the real world:** Make place information and itineraries practical while someone is out exploring.
- **Clear and trustworthy information:** Show useful details such as visit duration, opening hours, and entrance fees when those details are available and can be kept current.
- **Lean implementation:** Start with a small, coherent experience and avoid architecture that is not justified by validated needs.
- **Separation of concerns:** Keep business logic and data access separate from UI code.

The first, fourth, and fifth principles reflect the currently approved direction. The remaining principles are proposed product principles for review.

## 4. Proposed experience areas

These are concepts to evaluate; they are not commitments to build all three in the first release.

1. **Explore a Destination** — discover historical and cultural points of interest in a city, with map locations and practical visit details.
2. **Discover Around Me** — find interesting places nearby. Optional notifications could be considered later.
3. **Plan a Journey** — build an itinerary along a route between places.

## 5. MVP direction

**Proposal:** Begin by validating a focused city-exploration experience before expanding into nearby discovery or route planning.

This is not yet approved. The MVP scope should be agreed after discussing the intended first users, their most important problem, and how the first experience will be tested.

## 6. Platform direction

**Approved direction:**

- Responsive web app first, with mobile-first design.
- Start as a Progressive Web App (PWA).
- Consider native iOS and Android apps later if evidence justifies the added investment.
- Separate business logic and data access from UI code.

## 7. Success measures to define

No success targets are approved yet. Candidate measures to discuss include:

- Whether users can find a relevant place and understand why it is worth visiting.
- Whether users can create a usable outing plan without assistance.
- Whether users complete a planned visit or itinerary.
- Whether users return to plan another outing.

Targets, measurement methods, and privacy expectations remain open.

## 8. Open questions

1. Does the selected discovery focus reflect the best first user and problem to validate, and what evidence supports it?
2. Which user problem should the first release solve?
3. Is city exploration the right MVP focus, or should another experience area come first?
4. Which initial city or geography should be used to validate the experience?
5. What information sources can provide accurate, maintainable place details?
6. What is the smallest testable first release, and how will it be evaluated?
7. What does the name “Weekend Quest” mean to intended users, and should it remain the product name?

## 9. Lovable build guidance

Use Lovable to implement one small, reviewable user outcome at a time. Before asking it to build a feature, state the user, goal, acceptance criteria, and relevant constraints. Ask it to inspect existing code before changing files, keep business logic and data access outside UI components, and summarize the files changed. Review the result before moving to the next task; keep the approved scope and decisions in these GitHub documents.

