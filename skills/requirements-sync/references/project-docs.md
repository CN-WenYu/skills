# Project Documentation Setup

Read this reference when initializing requirement maintenance, adopting an existing project, or establishing missing document homes. Adapt the document roles and examples to existing paths, formats, and language; default generated project documents to Chinese when no convention exists.

## Choose Existing Homes First

Inspect the project's agent entrypoints, README, documentation index, relevant source, specs, and active changes. Map requirements, architecture, and work records to their authoritative homes. Preserve existing specification schemas and their distinction between current specs and pending changes. Add only missing routing or maintenance guidance.

When no equivalent structure exists, establish:

```text
AGENTS.md
docs/
├── README.md          # Document roles and read-when links
├── requirements.md    # Target behavior, constraints, and acceptance
└── architecture.md    # Responsibilities, boundaries, and intended design
```

Create `docs/changes/` when a cross-module, interface, or architectural change needs a record. Preserve the project's application structure.

Populate the documents with supported content. For a project awaiting implementation, one concise architectural status is enough until useful boundaries are established. Record an open question when it affects an actual decision, rather than listing everything the project has not specified.

## Content Outlines

Use these outlines to select relevant content, following any existing specification schema. Write for future users and maintainers; each statement should help them understand or operate the system. Keep editing instructions and session narration in the work report.

### Documentation Index

Explain which document is authoritative for each purpose and when it should be read. Use working relative links:

| Task | Read |
| --- | --- |
| Change behavior or business rules | Relevant requirements and active change, if any |
| Change ownership, state flow, or interfaces | Relevant architecture section and linked constraints |
| Deliver a change | Its acceptance conditions and relevant work records |

### Requirements

For each confirmed capability or rule, describe:

- **Target:** Observable behavior and conditions under which it applies.
- **Constraints:** Relevant business or platform limits; link shared rules instead of duplicating them.
- **Acceptance:** Concrete conditions and expected results, including consequential failure cases that are known.

For example, a corrected export requirement can read:

```markdown
## Record Export

Users can export records as CSV while the application is in the foreground. Each row contains the date, amount, and note.

Acceptance: exporting a saved record produces a CSV row containing those values.
```

Retain relevant business restrictions and failure behavior. Include source links or rationale where they resolve a real ambiguity; routine statements about the conversation or editing task add no product meaning.

Place requested candidate ideas in a separate section with a concise candidate label. Use the existing work record for implementation and verification. If no such record exists and delivery state matters, add one compact project status summary with links; preserve the distinction between pending, implemented, and verified without repeating a status checklist under every requirement. Reassess evidence when the requirement changes.

### Architecture

Record the relevant modules or existing directories, responsibilities, state ownership, data flow, and interface boundaries that can be established from inspected sources. Include a short rationale for consequential decisions that code cannot explain.

Identify observed implementation and approved intended design where they differ. Record the smallest useful map and consequential open decisions, using inspected sources to support implementation claims.

### Complex Change Note

Use the project's existing change format; otherwise create a descriptively named Markdown note under `docs/changes/` when needed. Include goal, links to affected requirements, affected modules/interfaces, material decisions or open questions, acceptance, and useful implementation or verification evidence. Keep coordination history in the established work record and canonical behavior in its authoritative document.

## Persistent Entrypoint Fragment

Adapt this fragment to actual paths, language, and existing rules. Merge equivalent instructions in place. Keep one authoritative definition across agent entrypoints and use links elsewhere. The instructions should work independently of skill installation.

```markdown
## Requirements Maintenance

- Before changing behavior, read the relevant requirements in `docs/requirements.md` and architectural constraints in `docs/architecture.md`; use `docs/README.md` to find scoped documents and active changes.
- Synchronize explicit behavior changes and corrections directly into their authoritative documents, preserving unaffected decisions. Clarify material ambiguity or unresolved conflicts. Keep discussion-only and planning-only work in the conversation; save tentative ideas as separate candidates only when asked.
- Give each rule one authoritative home and link related documents. Use the existing change workflow for cross-module, interface, or architectural changes, synchronizing delivered-state specs at the appropriate point.
- Check affected ownership, state flow, interfaces, and entrypoints before implementation. Ground architecture in inspected implementation or approved design, identifying consequential open questions.
- Write formal deliverables for a reader who has not seen the conversation: describe effective behavior and useful constraints directly. Keep task history, implementation progress, and check results in the relevant work record or delivery report, distinguishing pending, implemented, and verified work.
```

## Setup Check

- Preserve existing requirements, safety rules, language, and unrelated edits.
- Confirm the entrypoint tells a future agent what to read and when, and that every new link resolves.
- Read the generated documents independently of the conversation: current behavior and constraints should be clear, with delivery state available in the appropriate record.
- Re-read before writing on a repeated initialization. If nothing material is missing or changed, leave file contents unchanged.
