---
name: project-docs
description: Maintain and query project docs for requirements, architecture, design-system guidance, rules, plans, and change history. Use when adopting existing docs, saving future ideas, syncing decisions or fixes, or tracing current behavior and unfinished work.
---

# Project Docs

Write for a maintainer who has the project and none of the conversation. Start with the nearest project instructions and documentation index. Follow the authoritative sources for the feature, platform and version in question. Use the project's language and naming conventions. Default new project documents to Chinese when no language convention exists.

## Choose the requested operation

| User intent | Action |
| --- | --- |
| Initialize documentation or repair its navigation | Locate the existing specs, plans, issue tracker, rules and design sources. Establish the missing routes using [Project layout and ownership](references/project-layout.md). |
| Save an idea, register a requirement or synchronize a correction | Search by capability and intent. Record “save this for later” as a candidate. Apply clear decisions to the existing item and relevant spec or pending proposal. Use [Planning ledger](references/planning-ledger.md). |
| Save an implementation plan, document a change or close a fix | Retrieve the affected requirement, active changes, interfaces and acceptance conditions. Update the change record, then reconcile the lasting decisions and evidence using [Plans and change records](references/change-records.md). |
| Ask what works, what is left or why something changed | Answer in chat. Start with the sources below, follow their links and cite the records supporting the answer. |

Keep discussion, a request to plan first, and queries in chat. A request to save the plan or retain an idea authorizes recording it. Work within the user's authorization for project files, external trackers and implementation.

## Answer from the records

- **Current behavior.** Read the effective feature spec and use architecture to explain the relevant flow. Identify the platform, scope and any documented gap between the approved behavior and the observed implementation. If the user asks for actual runtime behavior, state what the available checks establish.
- **Outstanding work.** Start with the ledger or its authoritative tracker. Separate saved ideas from confirmed unfinished work. Include the remaining slices and blockers for partial delivery. For a version query, use known delivery or release evidence. Link the relevant plans and checks. If the accessible records are incomplete, identify the gap.
- **Past decisions and bugs.** Search the symptom or feature as well as the item ID. Follow the change record to the cause, decision, affected flow, verification and current spec. A closed plan can explain the history even when a later decision changed the behavior.
- **UI conventions and project rules.** Follow the project index to the theme, component or closest scoped rule that governs the task. Cite the actual design or rule source when answering how to use it.

## After a write

Update only the affected documents. Preserve valid decisions, existing scope and unrelated edits. Check that links resolve and a fresh reader can tell what was agreed, what was implemented, what was verified and what remains open. Report the changed records and any evidence gaps.
