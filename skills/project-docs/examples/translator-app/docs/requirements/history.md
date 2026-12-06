# Delete selected history entries

After confirmation, submit the selected record IDs to storage. A successful deletion clears the submitted selection. A failed deletion must preserve it, show an actionable error and allow retry with the same IDs.

| Starting condition and action | Expected result | How to check |
| --- | --- | --- |
| Two records are selected. Confirm deletion and let storage succeed. | Storage receives the submitted IDs. Their selection clears after storage succeeds. | Run the [successful deletion check](../../test/history.test.mjs). |
| Two records are selected. Confirm deletion and make storage reject it, then retry with storage available. | The first attempt keeps both IDs selected. Retry submits the same IDs and clears them on success. | Run the [failure and retry check](../../test/history.test.mjs). |
| In the application, select entries and confirm deletion while storage is failing. | The selection remains visible and an actionable error lets the user retry. | Observe the selection and feedback, then restore storage and retry the operation. |

The [storage module](../../src/history.mjs) implements the selection contract. See the [flow](../architecture/history-storage.md) for ownership and the [acceptance results](../changes/2026/2026-11-20-R-024-bulk-delete/result.md) for the verified outcomes and the pending interaction check.
