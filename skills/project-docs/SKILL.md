---
name: project-docs
description: Maintain and query project docs for requirements, architecture, technology stacks and dependencies, build and packaging guides, design systems, engineering rules, plans, and change history. Use when adopting existing docs, saving ideas, syncing decisions or fixes, or tracing current behavior and unfinished work.
---

# Project Docs

Write for a maintainer who has the project and none of the conversation. Start with the nearest project instructions and documentation index. Follow the authoritative sources for the requested scope and version. Use the project's language and naming conventions. Default new project documents to Chinese when no language convention exists.

## Choose the requested operation

A bare `$project-docs` or a broad request to organize this project means **set up document management in the current project**. Follow the [setup workflow](references/setup-workflow.md) to inventory existing sources and establish the effective project rules and routes. A named module scopes the inventory. If the user also asks to save an idea or plan, complete both in this invocation.

| User intent | Action |
| --- | --- |
| Set up or reorganize project documentation | Find the effective project instructions. Make the technology stack and engineering standards discoverable, preserve existing decisions when moving them, and follow the [setup workflow](references/setup-workflow.md). Use the [document map](references/project-layout.md) to decide where each topic belongs. |
| Document technologies, dependencies, engineering conventions or build commands | Maintain the requested technical sources using [Technology stack, dependencies and builds](references/technical-docs.md). |
| Set up, use or update a UI project's design documentation | Follow the [DESIGN.md workflow](references/design-system.md) to establish the design entrypoint, use the existing system, or record an approved change. |
| Save an idea, register a requirement or synchronize a correction | Search by capability and intent. Record “save this for later” as a candidate. Apply clear decisions to the existing item and relevant spec or pending proposal. Use [Planning ledger](references/planning-ledger.md). |
| Save an implementation plan, document a change or close a fix | Retrieve the affected requirement, active changes, interfaces and acceptance conditions. Update the change record, then reconcile the lasting decisions and evidence using [Plans and change records](references/change-records.md). |
| Ask what works, what is left or why something changed | Answer in chat. Start with the sources below, follow their links and cite the records supporting the answer. |

When writing or updating an agreed feature spec, use [checkable feature acceptance](references/project-layout.md#write-checkable-feature-acceptance) for the affected outcomes.

Handle each part of a combined request. For “save this idea, then show unfinished requirements,” record the candidate once and answer from the updated ledger. A standalone query, discussion or request to plan first stays in chat, including on first use. Honor an explicit read-only constraint for the scope the user gives it. Work within the user's authorization for project files, external trackers and implementation.

## Answer from the records

- **Current behavior.** Read the effective feature spec and use architecture to explain the relevant flow. Identify the agreed scope and any documented gap between the approved behavior and the observed implementation. If the user asks for actual runtime behavior, state what the available checks establish.
- **Engineering questions.** Use the stack overview for technologies and third-party dependencies, the build guide for commands and artifacts, and the applicable standard for obligations and required reading. Cite the source for the component and version in question.
- **Outstanding work.** Start with the ledger or tracker and follow its routes to active plans and open decisions. If coverage is unclear, check the relevant feature and design records before drawing a project-wide conclusion. Distinguish saved ideas, confirmed work, remaining delivery slices and undecided questions. Cite their sources and identify any scope you could not verify. For version queries, use known delivery or release evidence.
- **Past decisions and bugs.** Search the symptom or feature as well as the item ID. Follow the change record to the cause, decision, affected flow, verification and current spec. A closed plan can explain the history even when a later decision changed the behavior.
- **UI conventions and project rules.** Follow the project index to the theme, component or closest scoped rule that governs the task. Cite the actual design or rule source when answering how to use it.

For a worked example of a finished documentation tree and its reading paths, see the [translator project](examples/translator-app/README.md). Its filenames, technologies and acceptance cases belong to that example.

## After a write

When adding or changing a feature, component, interaction or implementation, identify what another contributor should reuse and apply [Shared conventions](references/shared-conventions.md) in the same delivery. Update the affected records and preserve unrelated decisions and edits. State the agreed behavior and acceptance directly, including explicit access limits and failure outcomes. A suggestion dismissed before adoption creates no requirement, prohibition or acceptance test. Omit it and incidental editing details from project documents and the handoff. Record the reason for changing a previous commitment or shipped behavior when it explains an impact, a fix or a verification step.

At delivery, compare the documents affected by the work with the agreed behavior, contracts and conventions. Correct confirmed stale guidance at its maintained source at the project's normal synchronization point. If the implementation deviates from an effective agreement, diagnose it against that agreement and record the discrepancy in the change record.

Check that links resolve and that a reader can distinguish approved scope, implementation, verification and remaining work. Report the effective change, supporting records and open work. Explain alternatives when the user asks for that comparison.
