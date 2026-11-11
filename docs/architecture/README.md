# Architecture overview

**Status:** Initial inventory for review — only the platform principles below are approved. The observed scaffold is descriptive, not a commitment to keep every library or hosting choice.

## Approved architecture principles

- Start with a responsive, mobile-first web app and a PWA. Consider native iOS/Android only if later evidence justifies it.
- Keep business logic and data access separate from UI code.

## Current scaffold inventory

Based on the read-only review of the Lovable project on 2026-11-11:

- **Application:** TanStack Start v1 with React 19 and Vite.
- **Styling and UI:** Tailwind CSS v4, shadcn/Radix components, and Lucide icons.
- **Data and forms:** TanStack Query, Zod, and React Hook Form are present in the scaffold.
- **Quality tools:** Vitest, Testing Library, ESLint, and Prettier are present.
- **Current backend:** No backend, database, or login has been connected.
- **Hosting:** The scaffold was described as Cloudflare-style; the deployment target has not been approved.

Library presence does not mean a library is required for the MVP. Reassess dependencies as features are approved and implemented.

## Code responsibility map

- `src/routes/` — route-level pages and app layout.
- `src/features/` — feature-specific screens and UI.
- `src/domain/` — business rules and domain types.
- `src/services/` — data access and integrations.
- `src/components/` — shared layout and reusable UI components.
- `src/config/` — app configuration.

Treat this as the intended separation for the current scaffold; refine it only when implementation needs make the boundaries clearer.

## Decisions still open

- Which place-data provider or providers to use.
- Whether the first release needs a backend, persistence, or user accounts.
- What offline behavior the PWA needs.
- Which hosting and deployment setup to use.
- Which scaffold dependencies are needed for the approved first feature.

Record material architecture decisions in `docs/project-management/decision-log.md` before treating them as approved.
