# Set up project documentation

Use this sequence on first adoption and when reorganizing existing docs. Apply it within the requested project or module.

## 1. Establish scope and find the effective instructions

Identify the project root, current working directory and rule files the active agent loads. In Codex, trace the chain from the project root to the working directory. In each directory a nonempty `AGENTS.override.md` takes precedence over `AGENTS.md`, followed by configured fallback names. Check any nearer scoped instructions that affect this task. Put shared maintenance rules in the effective project-wide entrypoint or link from it to the project's existing shared guidance. Keep module-specific rules local.

Use the host's project entrypoint when one needs creating (normally `AGENTS.md` for Codex). When several agent tools already have project entrypoints, route each applicable entrypoint to the same maintained guidance using its supported link or include convention. Preserve unrelated instructions. Limit setup writes to this project. If an effective override is personal or outside the writable project scope, identify the missing route and report which launch context it affects.

## 2. Inventory the sources

Read the README and docs index and look for unlinked specs, trackers, release notes, active and archived plans, themes and component guidance. Choose the depth from the materials and the user's task. The user can start with a bare invocation.

- **New project.** Establish a minimal rules entrypoint and a place to track planning. Capture any confirmed first feature and its known acceptance criteria. Add architecture, design and history documents as decisions accumulate.
- **Established code, sparse docs.** Publish a short overview of identifiable capabilities from observable entrypoints (screens, commands or APIs). If a module was named or is under active maintenance, trace that slice through its implementation, tests and delivery records. Cite sources and state the boundaries of the inventory. If no module was specified, deliver the overview at that depth. Code can support an observation about implementation. Tests, executed acceptance checks and release evidence each support different claims. Preserve an old plan as historical intent until decisions establish its current standing.
- **Established documentation.** Identify which source owns effective behavior, status, active work, historical decisions and shared design. For conflicting claims, compare the affected scope, versions, later decisions and acceptance evidence. Record the supported conclusion or the specific uncertainty with its sources. Ask the user only if the remaining uncertainty changes the current decision.

Inspect manifests, resolved dependencies, build scripts and delivery configuration for the components in scope. Derive the document headings, commands and acceptance slices from those sources. Distinguish tools adopted by the project from tools introduced by the local verification environment. Follow the project language and call out important details that the available sources leave open.

## 3. Assign ownership before moving content

Use the [document responsibilities](project-layout.md) to match each reader question to an existing authority or choose a home for a genuine gap. Before shortening an entrypoint or technical document, pair each affected technology choice, direct dependency, instruction and guarantee with its source and intended destination. An existing rule stays in force until a superseding decision or evidence establishes a change in scope. Use this mapping during the review. The maintained index only needs the routes readers use.

## 4. Write the records and establish daily maintenance

Keep the project entrypoint short. Link a documentation index from the README or the project's usual starting point. Follow the [technical documentation guide](technical-docs.md) for the stack, engineering standards and dedicated build guide.

Adapt the five workflows below to the project's terminology and sources. Merge equivalent rules. Give each rule a trigger, an action and a route a fresh session can follow from the project instructions alone. Route project-wide feature work and bug fixes through the index to the affected feature. Scope direct module links to work on that module. Use working links and describe future record locations in plain text until they exist.

| Ordinary request | Behavior the project's instructions must convey |
| --- | --- |
| Save an idea for later | Look up the intent in the authoritative ledger, reuse its ID or register one candidate. |
| Add or change a feature | Read the effective spec and active plan. Write the agreed behavior and acceptance for each delivery scope in the project's workflow. Put consequential decision history in its change record. Consult the relevant architecture or design source when shared behavior changes. |
| Fix a bug | Check the expected behavior. Record the symptom, cause, impact, fix and regression result in a searchable change record linked from the ledger or feature item. Scope each diagnosis and verification claim to the implementation and checks that support it. |
| Discuss or plan first | Keep the discussion in chat. If the user also requests a specific write, carry it out within the stated scope and answer any accompanying question. Honor explicit read-only requests. |
| Ask what's unfinished | Read the authoritative ledger, separate candidates from confirmed work, and link plans and evidence for pending, failed or blocked slices. Mark an item complete only when passing evidence covers the agreed scope. |

Include a delivery rule for features and fixes. Keep the stack inventory in sync with adopted technologies and added, removed or upgraded direct dependencies. Changes to build commands, prerequisites or artifacts update the dedicated build guide. Update affected engineering standards, feature specs, architecture decisions and shared design guidance at the project's normal synchronization point. Link the change record to the updated source.

Include this distinction in the project's feature-change rule. Write the approved behavior, its explicit restrictions and its acceptance criteria. Omit never-adopted suggestions from the spec, acceptance criteria and delivery reply, including statements or checks asserting their absence. Keep consequential changes to earlier commitments in the change record.

Translate the [shared convention workflow](shared-conventions.md) into a self-contained delivery rule in the effective instructions. Include all three outcomes and the actual project destinations, so future sessions can apply it without the skill.

- **New or changed shared practice.** When it would guide another task, update its authoritative entry in this delivery, including on first use. Name the scenario, the component or practice to reuse, its strength and known exceptions. A first-use recommendation becomes mandatory only with a supporting decision or contract.
- **Ordinary reuse.** Follow the existing entry. Edit it only if the task changes what a future contributor should do.
- **Local adjustment.** Keep a value or exception specific to one page, command or feature in its implementation and, when useful, its scoped spec or work record. Shared design and engineering guides cover decisions that apply beyond that one location.

## 5. Verify facts and rule preservation

Check version claims against declarations, resolutions and support decisions. Trace build commands to their targets and verify the stated handoff against scripts or CI. Distinguish recorded acceptance from checks performed during setup. Compare each affected rule along its new reading path with the original wording for scope, strength, exceptions, guarantees, limits and mandatory reading. Restore any lost condition. When evidence conflicts, keep the specific uncertainty visible.

## 6. Check discovery and repeatability

From the intended launch directory, walk the effective instruction chain as a new session would. From the project README or index, follow links to a current behavior, outstanding work and a change with its evidence, wherever such records exist. Also locate the stack, build instructions and the applicable rule for an ordinary change. If setup already covers the inventory, daily behaviors and routes, finish without rewriting them. Repeating setup on the same inputs should produce identical project files.

Report the inspected scope, the effective rules entrypoint, the routes for requirements and progress, and any material gap that remains.
