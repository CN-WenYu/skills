# Storage adapter contract

Before editing a deletion adapter or a caller, read the [storage flow](../architecture/history-storage.md). An adapter must resolve only after deletion has succeeded and reject on failure. The caller must retain the submitted selection until the write succeeds. Exercise both outcomes with the [regression checks](../../test/history.test.mjs).
