# Task Feedback

Read the actual submit, status/push, result-storage and state-management paths. Establish service task ID, current logical task, input/dependency versions, per-item identity, cancellation confirmation and retry/idempotency support. Reuse equivalent existing structures; do not invent unsupported service abilities.

| Problem | Canonical pattern | Evidence to check |
| --- | --- | --- |
| Work has real stages but no reliable percentage | [Stage Progress](stage-progress.md) | Delaying one stage keeps the view on that stage; old events never regress a terminal state |
| Finished units can be used separately | [Incremental Results](incremental-results.md) | One completed output is usable while others run; incomplete files stay unavailable |
| Changing inputs lets an older response replace newer work | [Obsolete Result Isolation](obsolete-result-isolation.md) | Finish B before delayed A; B still owns results, errors and progress |
| Only some units failed | [Partial Retry](partial-retry.md) | Successful valid units remain; retries do not duplicate charged/side-effecting work |

Choose [loading presentation](../../components/feedback/loading/README.md) after establishing the contract. Stopping a spinner is not confirmed cancellation. A network timeout may leave an unknown business outcome. Polling/retries require bounded attempts or elapsed-time/stop conditions and an allowed operation contract; these references never authorize production costs or repeated submission.
