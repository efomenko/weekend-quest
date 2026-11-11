# Weekend Quest documentation

This folder is the home for product, project-management, and architecture documentation. GitHub is the source of truth for these files and for the application code. Lovable is the primary environment for building the app; changes made there should be kept in sync with this repository.

## Where documents live

- `product/vision-and-strategy.md` — product purpose, target users, product direction, and current scope hypotheses.
- `product/initial-requirements.md` — discovery scenario, requirements hypotheses, differentiation priorities, and open questions.
- `product/roadmap-and-deferred-features.md` — later capabilities, deferred ideas, and the future commercial-planning workstream.
- `product/first-validation-slice-proposal.md` — proposed scope for the first single-day Sofia family-planning validation.
- `project-management/decision-log.md` — decisions, proposals, assumptions, and open questions with status and rationale.
- `architecture/` — solution architecture, technical principles, and architecture decision records as they are approved.

## Working rules

- Mark items as **Approved**, **Proposal**, **Assumption**, or **Open question**. Do not present a proposal as an approved decision.
- Record material product, delivery, and technical decisions in the decision log.
- The user creates or updates GitHub issues manually; prepare copy-ready task details and dependencies before each task is added or changed.
- Keep the app responsive and mobile-first. Initial platform direction is a Progressive Web App (PWA); consider native iOS/Android only if later evidence justifies it.
- Keep business logic and data access separate from UI code.
- Update documentation through GitHub commits so it remains reviewable alongside code changes.




