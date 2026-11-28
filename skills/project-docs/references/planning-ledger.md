# Planning ledger

Use the project's existing authority for planning status, whether it is a tracker, a board or a Markdown ledger such as `ROADMAP.md`. Point the project entrypoint there. Create `docs/planning/index.md` only when the project needs a ledger and has no existing authority. Keep each item's current status in that one place and link to the dated evidence supporting it.

## Reconcile existing planning sources

During setup, check feature specs, proposals, architecture notes and delivery records for explicit future scope, pending decisions and partially accepted work. Compare each finding with later decisions, the tracker and delivery evidence. Reuse the matching item or register the supported intent and link its source. Keep a pending design choice with its owner and link it from the relevant item or the planning index as an open question. A proposal alone establishes neither an agreed commitment nor a delivery.

Where an external tracker owns status, link its existing items or views. If relevant records are inaccessible or you can only read the tracker, expose the missing coverage through a source link or report the gap. For project-wide queries, use these routes before concluding that a category is empty. Keep read-only queries in chat.

## Register or update an item

1. Search the ledger, tracker and linked items for the same feature and intent, including deferred and superseded entries. Reuse the existing ID for clarifications, corrections and partial deliveries. Check for collisions before adding a new ID. Use existing issue numbers or the project's identifier format. Simple local defaults are `R-001` for a requirement and `B-001` for a bug.
2. Give each item an ID, a searchable title, a state and a route to its details. A one-line idea can live entirely in the ledger. Add a revisit condition when known. As scope, constraints and acceptance grow, move the detail into a same-ID item page or issue and link it from the row. Use known dates, priorities and releases only.
3. For explicit behavior changes, express the resulting behavior and acceptance directly. Correct the matching requirement in place and preserve unaffected decisions. In a workflow with delivered-state specs, keep pending decisions in the active proposal or delta until its normal synchronization point. A request to remember an idea creates a candidate. A question or agent suggestion stays in discussion until the user asks to retain it.
4. On cancellation or replacement, identify the affected scope and link any successor. Preserve the distinction between giving up a planned change and retiring a capability that still exists in a released version.

## Read and change state

Adopt the project's terms when their meaning matches. Use these defaults where no lifecycle exists.

| State | Meaning and evidence |
| --- | --- |
| Candidate | Saved for consideration. Record the problem or intent as expressed. |
| Confirmed, unscheduled | Scope or outcome agreed and scheduling is open. Once an iteration is assigned, show it and use the project's scheduled status or Scheduled until work starts. |
| In progress | Work has started on at least one agreed slice. Link its active plan. |
| Awaiting acceptance | Implementation is ready and checks or rechecks remain open. For a failure, link the result and identify the affected scope and remaining work. Use the project's active-work state when a repair is underway. |
| Complete | Mark complete only when passing evidence covers every agreed acceptance condition across the full scope. A failed, missing or superseded result leaves that scope open until a passing result covers it. Link the evidence. Record release or version separately when supported. |
| Deferred | Record whether the item was a candidate or already confirmed, why work paused and the revisit condition. If the trigger has yet to be decided, say so. |
| Cancelled | Keep the decision and its reason when known. |
| Superseded | Link the successor and retain enough context to find it from the former title. |

One item can span several changes or delivery stages. Track the result for each agreed slice in its change or acceptance record, with one overall state in the ledger. Reassess acceptance when scope changes. For “confirmed work left,” include deferred confirmed items and identify the remaining slices. For “future ideas,” return candidates and relevant deferred ideas. A broad planning query can show both groups. Completed, cancelled and superseded records remain searchable.
