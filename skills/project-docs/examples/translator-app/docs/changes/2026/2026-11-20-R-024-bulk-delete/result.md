# R-024 · Acceptance results

| Check | Outcome | Evidence or next action |
| --- | --- | --- |
| Accepted write submits both IDs and clears selection | Passed in the module | The success case in the [test suite](../../../../test/history.test.mjs) asserts the submitted batch and remaining selection. |
| Storage rejection followed by a successful retry | Passed in the module | The [B-009 regression record](../2026-11-27-B-009-selection-lost.md) describes the previous failure and the check. |
| Retry from the history view with real storage | Awaiting verification | Cause a write failure in the integrated view, verify the error stays visible, retry, and confirm the entries disappear only after success. |

See the [original plan](plan.md) and [overall item](../../../planning/index.md).

## Selection remained after a successful deletion

An adapter that removed IDs from its input as it processed them also emptied the array used for selection cleanup. Both records were deleted, but their IDs stayed selected. The [deletion routine](../../../../src/history.mjs) now keeps the submitted IDs separately from the adapter's batch. The [regression test](../../../../test/history.test.mjs) consumes both IDs, adds a third selection while the write is pending, and verifies that only the third remains. It failed with the shared array and passed with separate batches. See the [expected behavior](../../../requirements/history.md).
