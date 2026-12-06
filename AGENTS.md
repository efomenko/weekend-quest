<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project structure

- `src/domain`: pure business logic/types, no React or I/O — keeps rules testable.
- `src/services`: all data access; UI reaches it only via hooks — keeps UI decoupled from data sources.
- `src/features/<name>`: feature UI + hooks; `src/components` shared UI; `src/routes` thin pages — keeps routes minimal.
- Styles are mobile-first: base classes target phones, `md:`/`lg:` add larger layouts.
- Scheduling accepts trip, ordered IDs, places and routes as arguments in `src/domain`; it never imports curated data or performs I/O, so schedule rules stay independent of data access and UI.
- Setup validation lives separately from scheduling in `src/domain`; form errors must not change schedule or venue eligibility rules.
