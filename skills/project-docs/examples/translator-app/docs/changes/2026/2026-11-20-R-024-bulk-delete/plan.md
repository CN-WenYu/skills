# R-024 · Bulk deletion plan

The [approved item](../../../planning/items/R-024-bulk-delete.md) covers one selection across a storage attempt and retry. First verify that storage receives the selected IDs and success clears them. Then force a write failure and check that the same IDs can be submitted again. At the integration boundary, exercise the error message and retry action with real storage from the history view.

Use the [storage flow](../../../architecture/history-storage.md) and [feedback guidance](../../../design-system/history-feedback.md) when wiring the view. Record the outcome of each check in the [results](result.md).
