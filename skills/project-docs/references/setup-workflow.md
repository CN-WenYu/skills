# Set up project documentation

Use this sequence on first adoption and when reorganizing existing docs. Apply it within the requested project or module.

## 1. Establish scope and find the effective instructions

Identify the project root, current working directory and rule files the active agent loads. In Codex, trace the chain from the project root to the working directory. In each directory a nonempty `AGENTS.override.md` takes precedence over `AGENTS.md`, followed by configured fallback names. Check any nearer scoped instructions that affect this task. Put shared maintenance rules in the effective project-wide entrypoint or link from it to the project's existing shared guidance. Keep module-specific rules local.

Use the host's project entrypoint when one needs creating (normally `AGENTS.md` for Codex). When several agent tools already have project entrypoints, route each applicable entrypoint to the same maintained guidance using its supported link or include convention. Preserve unrelated instructions. Limit setup writes to this project. If an effective override is personal or outside the writable project scope, identify the missing route and report which launch context it affects.

## 2. Inventory the sources

Read the README and docs index and look for unlinked specs, trackers, release notes, active and archived plans, themes and component guidance. Choose the depth from the materials and the user's task. The user can start with a bare invocation.

- **New project.** Establish a minimal rules entrypoint and a place to track planning. Capture any confirmed first feature and its known acceptance criteria. Add architecture, design and history documents as decisions accumulate.
- **Established code, sparse docs.** Publish a short overview of identifiable capabilities from observable entrypoints (screens, commands or APIs). If a module was named or is under active maintenance, trace that slice through its implementation, tests and delivery records. Cite sources and state the boundaries of the inventory. If no module was specified, deliver the overview at that depth. Code can support an observation about implementation. Tests, executed acceptance checks and release evidence each support different claims. Preserve an old plan as historical intent until decisions establish its current standing.
- **Established documentation.** Identify which source owns effective behavior, status, active work, historical decisions and shared design. Reconcile outstanding work in the existing sources with the [planning ledger](planning-ledger.md#reconcile-existing-planning-sources). For conflicting claims, compare the affected scope, versions, later decisions and acceptance evidence. Record the supported conclusion or the specific uncertainty with its sources. Ask the user only if the remaining uncertainty changes the current decision.

Inspect manifests, resolved dependencies, build scripts and delivery configuration for the components in scope. Derive the document headings, commands and acceptance slices from those sources. Distinguish tools adopted by the project from tools introduced by the local verification environment. Follow the project language and call out important details that the available sources leave open.

## 3. Assign ownership before moving content

Use the [document responsibilities](project-layout.md) to match each reader question to an existing authority or choose a home for a genuine gap. Before shortening a source, identify what each affected capability does, which inputs or relationships determine its result, and which obligations apply to which cases. Trace these facts, technology choices, direct dependencies and guarantees to their destinations. Treat obligations with different subjects, scopes or triggers individually, even when they fit in one sentence. An existing rule stays in force until a superseding decision or evidence establishes a change in scope.

For a project with an existing or confirmed graphical UI, establish the [DESIGN.md entrypoint](design-system.md) during setup. Add its read trigger to the effective project instructions and route it from the documentation index when there is one.

## 4. Write the records and establish daily maintenance

Keep high-frequency obligations in the effective project rules. Give each applicable topic in the [document map](project-layout.md) a route from those rules with a task-specific read trigger and an actual destination. A linked task index can serve several topics. Link it from the README or usual starting point as well. Follow the [technical documentation guide](technical-docs.md) for the stack, engineering standards and dedicated build guide.

Adapt the applicable workflows below to the project's terminology and sources. Merge equivalent rules. Give each rule a trigger, an action and a route a fresh session can follow from the project instructions alone. Route project-wide feature work and bug fixes through the index to the affected feature. Scope direct module links to work on that module. Use working links and describe future record locations in plain text until they exist.

| Ordinary request | Behavior the project's instructions must convey |
| --- | --- |
| Save an idea for later | Look up the intent in the authoritative ledger, reuse its ID or register one candidate. |
| Add or change a feature | Read the effective spec and active plan. Write the agreed behavior and acceptance for each delivery scope in the project's workflow. Put consequential decision history in its change record. Consult the relevant architecture or design source when shared behavior changes. |
| Fix a bug | Check the expected behavior. Record the symptom, cause, impact, fix and regression result in a searchable change record linked from the ledger or feature item. For a recurring issue, look for earlier records with the same cause, link the evidence and prevention step, and prefer a focused regression check when feasible. Scope each claim to the implementation and checks that support it. |
| Change the graphical UI | Read the project's `DESIGN.md` and follow the relevant source links for the screen, component or interaction. Update the owning design source when an approved shared choice changes. |
| Discuss or plan first | Keep the discussion in chat. If the user also requests a specific write, carry it out within the stated scope and answer any accompanying question. Honor explicit read-only requests. |
| Ask what's unfinished | Start at the ledger, follow the linked planning sources and consult relevant feature records if coverage is uncertain. Distinguish candidates, confirmed work and pending decisions. Link evidence for pending, failed or blocked slices. Mark an item complete only when passing evidence covers the agreed scope. |

Include a delivery rule for features and fixes. Keep the stack inventory in sync with adopted technologies and added, removed or upgraded direct dependencies. Changes to build commands, prerequisites or artifacts update the dedicated build guide. Update affected engineering standards, feature specs, architecture decisions and shared design guidance at the project's normal synchronization point. Link the change record to the updated source.

Include a check for confirmed stale guidance within the delivery scope. Correct it at its maintained source and use the effective agreement to diagnose departures in the implementation. When a rule change affects entrypoint summaries, read triggers or links, update them in each applicable entrypoint that carries them.

Include this distinction in the project's feature-change rule. Write the approved behavior, its explicit restrictions and its acceptance criteria. Omit never-adopted suggestions from the spec, shared design records, acceptance criteria and delivery reply, including statements or checks asserting their absence. Keep consequential changes to earlier commitments in the change record.

Put a self-contained rule in the effective project instructions, using the project's language and linking its actual destinations. Adapt this wording from [Shared conventions](shared-conventions.md):

> When adding or changing a feature, fix, component, interaction or implementation, identify what another task should reuse. Update the owning guide in the same change when the practice is new or has changed. State when it applies, what to reuse and any known exceptions. A first use can justify a recommendation. Mark a practice as required only when a project decision, an applicable contract or a demonstrated consequence makes that specific practice necessary. State that basis alongside the requirement. Follow existing guidance when it covers the task. Add or repair read triggers and links in the project entrypoint or task index when guidance is new or hard to find. Keep one-off choices with their implementation or work record.

## 5. Verify facts and rule preservation

Check version claims against declarations, resolutions and support decisions. Trace build commands to their targets and verify the stated handoff against scripts or CI. Distinguish recorded acceptance from checks performed during setup. For moved or condensed material, answer the same concrete question from the source and from its destination. Include cases covered by only one of two adjacent rules and the defining behavior of a summarized capability. Restore any lost meaning, scope, strength, exceptions, guarantees, limits or mandatory reading. When evidence conflicts, keep the specific uncertainty visible.

## 6. Check discovery and repeatability

From the intended launch directory, start at the effective project rules. Using only their read triggers and links, trace ordinary tasks to the applicable requirement, architecture, planning and change records, stack, build instructions, design sources and engineering rules that exist in scope. Check that a progress query reaches outstanding work discovered in specialist documents. If setup already covers the inventory, daily behaviors and routes, finish without rewriting them. Repeating setup on the same inputs should produce identical project files.

Report the inspected scope, the effective rules entrypoint, the routes for requirements and progress, and any material gap that remains.
