# History storage flow

The history view owns selection. Confirmation hands the selected IDs to the [deletion routine](../../src/history.mjs). It keeps a snapshot for cleanup and gives the storage adapter its own batch. The adapter can consume that batch. On success, the routine removes the IDs in its snapshot and preserves selections added during the write. A rejected write propagates the error with the selection intact.

The view owns the error message and retry action. Retry submits the retained IDs. Read the [adapter contract](../rules/storage.md) before changing this boundary and the [feedback guidance](../design-system/history-feedback.md) when changing how failure is shown.
