# Batch Curation

Use this workflow for a source with multiple cases, such as an upstream component catalog.

1. Record the reviewed source snapshot and enumerate its unique case identifiers before editing. Use the source index for coverage and verify behavior from details or code where it affects classification. Track what was observed and what remains unverified.
2. Describe each case using its user task, triggering action, state change and actual outcome. Capture cancellation, failure and access constraints when they affect whether or how the pattern should be used.
3. Apply the [behavior coverage check](../SKILL.md#check-behavior-before-merging) before grouping duplicates. Keep a compound example intact while tracing the dependency between its parts. For an anthology, track the actual examples and the reusable rules separately where the evidence supports them. Identify entries known only from titles or summaries.
4. Choose one disposition per source case. Record **covered** when reachable guidance explains the full behavior, **variant** when a card or guide gains a reusable treatment or constraint, and **new card** when the case adds an independently selectable behavior. Mark an unresolved case with its evidence gap and keep the rest of the batch moving. Use cross-links for secondary independent behaviors.
5. Put equivalent names in aliases and natural questions in the scenario index or a linked family guide. For near neighbors, state the observable result that distinguishes them. Avoid ambiguous style words as standalone aliases.
6. Keep the coverage record in the work report outside the advisor's runtime references. Include the case identifier, canonical path or unresolved status, decision, and evidence. For combinations include the outcome-changing condition and the check that demonstrates it. Verify that every source identifier appears once and each recorded destination is reachable.

Use the advisor's [knowledge-card schema](../../ui-pattern-advisor/references/schema.md) for canonical cards and guides. Rebuild the catalog and run the knowledge checks from the curator skill after the batch.
