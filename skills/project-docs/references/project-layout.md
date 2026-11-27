# Project layout and ownership

## Adopt an existing project

Read the agent entrypoint, README and documentation index. Inspect the sources behind their links, including active and archived plans, feature specs, issue tracking, architecture, themes and shared components as relevant. Locate the source of each fact before choosing where to write it. A single document can serve several roles through separate sections.

Use the existing agent entrypoint and documentation index. On initialization or an explicit routing repair, create a short AGENTS.md if the project has no equivalent. Give future agents working relative links and concrete read triggers they can follow without this skill installed. Keep durable rules at their existing scope. Re-read the entrypoint before editing and merge equivalent instructions. Repeated initialization with the same inputs should produce no content changes.

For a new Markdown project, these are default homes. Introduce a document or directory when there is content for it. Make the ledger discoverable when establishing planning.

| Task | Default home | What belongs there |
| --- | --- | --- |
| Locate authoritative documents | `docs/README.md` | A short task-to-source index with read triggers. |
| Look up ideas, unfinished work or deliveries | `docs/planning/index.md` | Stable item identities, status and links to details and evidence. Expand a substantial item under `docs/planning/items/`. |
| Understand a feature | `docs/requirements/` | Observable behavior, business limits, acceptance and consequential failures, linked to the relevant flow. |
| Trace how a feature works | `docs/architecture/` | A system overview with module responsibilities and interfaces. Expand relevant flows with entrypoints, state ownership, data boundaries and recovery. Describe shared flows once and link consumers. |
| Resume or investigate a change | `docs/changes/` | Searchable plans and results grouped by change. Reuse existing Issue, PR and OpenSpec records. |
| Apply or change a UI convention | `docs/design-system/` | Links to the project's color, radius, typography, spacing, component and interaction-state sources. Explain which semantic token or component applies, where it is defined and any approved platform exception. |
| Apply a lasting constraint | `docs/rules/` or the closest scoped project instructions | Local rules and when they apply. The main agent entrypoint holds the common rules and short read triggers. |

For example, an agent working on a delete dialog should be able to start at the project index, find the shared confirmation component and its destructive, disabled and failure states, then locate the theme it consumes. If the project already has a design library, a theme file and usage guidance, link them directly. Update the shared design guidance when the reusable convention changes. Keep exact token values in their authoritative source. Only UI projects need this route.

## Publish the routes

Adapt a few lines like these to the project's actual files, language and scope. Link only to existing destinations.

- Before changing feature behavior, read its current spec and active plan. Apply confirmed changes to the appropriate spec or proposal. Preserve earlier acceptance conditions that still apply.
- For a future idea or progress question, open the planning ledger. Use the linked change and acceptance records for implementation and verification details.
- When ownership, interfaces, themes or shared components change, follow the relevant architecture or design-system entry in the documentation index.
- Record an independently verifiable change in its existing work record. When the change closes, update affected lasting decisions and reconcile the ledger with the actual outcome.

Ground descriptions of existing architecture in inspected implementation. Label approved designs that have yet to land and retain consequential open questions. Keep session narration and superseded wording in change history. Make routes to external sources usable within the project's access conventions and distinguish an unavailable source from an empty one.
