# Plans and change records

## Choose one record per outcome

Keep a searchable record for each independently acceptable addition, behavior adjustment or fix. Use the project's existing Issue, PR, plan or OpenSpec change when it contains the necessary context. Enrich the existing record within the user's authorization, or link a local supplement for facts that have no home. Search active and archived records first. Continue the same record across days and commits while the outcome stays the same.

Follow the project's naming convention. The Markdown default is `YYYY-MM-DD-<item-id>-<searchable-topic>.md`. For a complex change, use a directory of the same form with `plan.md` and `result.md`. Distinguish separately accepted changes under one item with the distinguishing scope or outcome in the topic. A shared fix can link several affected items.

## Plan and record implementation

When asked to save a plan, capture the goal, scope, related requirements, approach, affected interfaces or delivery scopes, open decisions and acceptance. Link it from the planning entry. While work proceeds, update milestones, remaining work and the evidence for each completed slice. Preserve the original goal and consequential decisions in the work record so the next maintainer can resume or understand a cancelled plan.

Before changing a shared flow, trace its entrypoints, state owner, callers, success and failure paths. For a repair that restores existing behavior, link the existing spec. If expected behavior was undecided, identify the product question and synchronize the decision when established.

## Write a searchable bug record

| Reader question | What to record |
| --- | --- |
| How does it manifest? | Searchable symptom, trigger, affected scope and any relevant version, expected and observed result, and the relevant acceptance condition. |
| What caused it? | The causal path and supporting reproduction, logs, source or regression evidence. When the cause is still a hypothesis, label it and state what would establish it. |
| What else is affected? | Other entrypoints, shared state or interfaces inspected, the actual impact, and any violated architectural assumption. Describe a local failure as such when the evidence supports it. |
| What resolved it? | The change, why it addresses the cause, and a link to the relevant implementation or decision. |
| What passed and what remains? | Checks actually run, expected and observed outcomes, scope and any residual gaps. Group static checks, builds, tests, runtime and visual results according to the evidence available. Track follow-up work as linked ledger items. |

## Close or revisit a change

Re-read the latest spec and other active plans touching the same behavior. Reconcile their acceptance conditions before merging concurrent changes. If decisions conflict and the outcome is unclear, surface the specific conflict before replacing a valid requirement.

Compare the agreed scope with the actual result. Record delivery, cancellation or replacement in the original plan, and link to successor work when relevant. Synchronize changes to behavior, architecture, engineering standards and shared UI conventions at their authoritative locations. For features and fixes, use [Shared conventions](shared-conventions.md) to identify decisions another task should reuse. For dependency, toolchain or build changes, reconcile the [stack inventory and build guide](technical-docs.md) with the delivered configuration. With OpenSpec, retain the project's proposal, delta, archive and spec-sync conventions. Leave pending slices in the active workflow.

Update the authoritative ledger from the acceptance results. From the item's row or linked change record, provide paths to the fix, its regression evidence and the applicable spec. Cite read-only reports and locked or archived records from a maintained document. A return link is optional when the destination is maintained and the edit is authorized. Check discoverability by starting at the project entrypoint and following the item's links.
