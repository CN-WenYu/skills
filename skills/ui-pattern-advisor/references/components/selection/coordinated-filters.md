# Coordinated Filters

Use when several controls share a query, particularly in search results, admin tables or analytics dashboards.

## Decide When To Apply

Choose immediate updates when a change is independently meaningful and the results can refresh without blocking further edits. Use an explicit Apply action when users need to edit several conditions as one decision or when intermediate requests are costly. Base the choice on measured latency and the editing workflow. Surface the most-used controls and show whether collapsed filters are active.

With explicit Apply, distinguish draft selections from the query that produced the visible results. Keep independent controls operable during a refresh. Associate each response with its applied query and discard obsolete results. Make loading, empty and failed states distinguishable. When retry is available, resubmit the failed query with its original filters.

## Make The Selection Legible

- Show the resolved dates for relative presets when the range matters. Specify the reporting time zone, range bounds, and the definition of a comparison period.
- Summarize large hierarchical selections and provide a touch- and keyboard-accessible way to inspect or edit individual entries. If users can select a group, state whether future members are included or whether selection is a snapshot of current IDs.
- When the product supports sharing or restoring an analysis, carry the applied query in the appropriate route or saved view. If chart selection changes the query, expose the active scope and a way to clear or step back. Keep visible results, drill-down and export aligned with the scope each action promises.

For asynchronous queries, verify editing during a slow request, empty results and failure. If requests can overlap, verify reversed response order. Exercise retry and drill-down return where those actions exist. For a shared view, reopen it and check that the selected range and result scope agree.

See [Data Visualization Interactions](../../interactions/data-visualization/README.md) for chart selection, drill-down and reset behavior.
