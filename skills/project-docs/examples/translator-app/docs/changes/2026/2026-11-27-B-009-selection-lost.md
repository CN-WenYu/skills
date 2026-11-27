# B-009 · Selection lost after deletion fails

**Trigger and impact.** Select two records and make the storage adapter reject deletion. The old routine removed the submitted IDs from the selection before awaiting the write. After failure the selection was empty and retry lost the batch. The expected behavior is defined in the [history spec](../../requirements/history.md).

**Cause and correction.** The rejection reached the caller after selection had already changed. Replaying that ordering in the regression case fails its retained-ID assertion. The [deletion routine](../../../src/history.mjs) now awaits the adapter and clears only submitted IDs after success. This restores the [storage ownership contract](../../architecture/history-storage.md).

**Regression.** Run `npm test` from the project root. The [retry test](../../../test/history.test.mjs) rejects the first write, checks both IDs are still selected, then accepts the second attempt and checks that both calls received the same batch. The success and retry tests pass. The integrated interaction has a separate check in the [R-024 results](2026-11-20-R-024-bulk-delete/result.md).
