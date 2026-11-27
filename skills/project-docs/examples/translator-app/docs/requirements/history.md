# Delete selected history entries

After confirmation, submit the selected record IDs to storage. A successful deletion clears the submitted selection. A failed deletion must preserve it, show an actionable error and allow retry with the same IDs.

The [storage module](../../src/history.mjs) implements the selection contract. See the [flow](../architecture/history-storage.md) for ownership and the [acceptance results](../changes/2026/2026-11-20-R-024-bulk-delete/result.md) for the verified outcomes and the pending interaction check.
