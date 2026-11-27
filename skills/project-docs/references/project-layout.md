# Project layout and ownership

## Locate the effective project rules

Identify the project root, current working directory and rule files the active agent loads. In Codex, trace the chain from the project root to the working directory. In each directory a nonempty `AGENTS.override.md` takes precedence over `AGENTS.md`, followed by configured fallback names. Check any nearer scoped instructions that affect this task. Put shared maintenance rules in the effective project-wide entrypoint or link from it to the project's existing shared guidance. Keep module-specific rules local.

Use the host's project entrypoint when one needs creating (normally `AGENTS.md` for Codex). When several agent tools already have project entrypoints, route each applicable entrypoint to the same maintained guidance using its supported link or include convention. Preserve unrelated instructions. Limit setup writes to this project. If an effective override is personal or outside the writable project scope, identify the missing route and report which launch context it affects.

## Decide what to inventory

Read the README and docs index and look for unlinked specs, trackers, release notes, active and archived plans, themes and component guidance. Choose the depth from the materials and the user's task. The user can start with a bare invocation.

- **New project.** Establish a minimal rules entrypoint and a place to track planning. Capture any confirmed first feature and its known acceptance criteria. Add architecture, design and history documents as decisions accumulate.
- **Established code, sparse docs.** Publish a short overview of identifiable capabilities from observable entrypoints (screens, commands or APIs). If a module was named or is under active maintenance, trace that slice through its implementation, tests and delivery records. Cite sources and state the boundaries of the inventory. If no module was specified, deliver the overview at that depth. Code can support an observation about implementation. Tests, executed acceptance checks and release evidence each support different claims. Preserve an old plan as historical intent until decisions establish its current standing.
- **Established documentation.** Identify which source owns effective behavior, status, active work, historical decisions and shared design. For conflicting claims, compare platform, version, later decisions and acceptance evidence. Record the supported conclusion or the specific uncertainty with its sources. Ask the user only if the remaining uncertainty changes the current decision.

## Default document locations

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

For UI work, link the design library, theme and usage guidance that the project uses. Keep token values in the theme and document which shared component and interaction states apply.

## Establish daily maintenance in the project

Adapt the five workflows below to the project's terminology and sources. Merge equivalent rules. Give each rule a trigger, an action and a route a fresh session can follow from the project instructions alone. Route project-wide feature work and bug fixes through the index to the affected feature. Scope direct module links to work on that module. Use working links and describe future record locations in plain text until they exist.

| Ordinary request | Behavior the project's instructions must convey |
| --- | --- |
| Save an idea for later | Look up the intent in the authoritative ledger, reuse its ID or register one candidate. |
| Add or change a feature | Read the effective spec and active plan. Write the agreed behavior and acceptance for each delivery scope in the project's workflow. Put consequential decision history in its change record. Consult the relevant architecture or design source when shared behavior changes. |
| Fix a bug | Check the expected behavior. Record the symptom, cause, impact, fix and regression result in a searchable change record linked from the ledger or feature item. Scope each diagnosis and verification claim to the implementation and checks that support it. |
| Discuss or plan first | Keep the discussion in chat. If the user also requests a specific write, carry it out within the stated scope and answer any accompanying question. Honor explicit read-only requests. |
| Ask what's unfinished | Read the authoritative ledger, separate candidates from confirmed work, and link plans and evidence for pending, failed or blocked slices. Mark an item complete only when passing evidence covers the agreed scope. |

Include a delivery rule that applies to both feature changes and bug fixes. When implementation alters a lasting contract, update the relevant feature spec, architecture decision, shared design guidance or scoped rule at the project's normal synchronization point. Link the change record to the updated source.

Include this distinction in the project's feature-change rule. Write the approved behavior, its explicit restrictions and its acceptance criteria. Omit never-adopted suggestions from the spec, acceptance criteria and delivery reply, including statements or checks asserting their absence. Keep consequential changes to earlier commitments in the change record.

Walk the effective instruction chain from the intended launch directory and verify the routes. When the inventory, five behaviors and relevant routes already cover the request, report the existing setup as complete. Only edit to address an identified gap or a requested change. Tell the user where the project rules landed, where to look up requirements and progress, which scope was inspected and any consequential unanswered question.
