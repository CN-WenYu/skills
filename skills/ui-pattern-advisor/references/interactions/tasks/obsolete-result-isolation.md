---
id: interactions.tasks.obsolete-result-isolation
name: Obsolete Result Isolation
name_zh: 过期结果隔离
kind: interaction-pattern
term_status: descriptive
platforms: [ios, android, web]
aliases: [stale response isolation, 旧请求隔离]
tags: [async, task, cancellation, version]
confidence: medium
last_reviewed: 2026-11-04
---

# Obsolete Result Isolation

## Definition

Only responses belonging to the active task and relevant input version may update its current interface.

## Problem solved

Prevents older work from overwriting a newer user intention.

## Recognition cues

Results, errors and progress are checked against task/object/query identity.

## Use when

Use for rapid search, generation, object switching, and cancel-then-restart flows.

## Avoid when

Avoid assuming aborting a client request guarantees the server stopped or all callbacks disappeared.

## States and behavior

Start a logical task with identity and input version; guard every progress/result/error/retry callback. Cancellation requested and cancellation confirmed are different states; retain unknown status when confirmation is unavailable.

## Variants

Query sequence guards, task tokens, and service task IDs with version checks.

## Platform notes

Use the existing state/request model rather than requiring a backend rewrite; history may retain old results only with their own identity.

## Accessibility and performance

Do not announce stale errors or success as current; a replacement task must keep a clear accessible status.

## Common confusions

Cancellation controls execution where supported; isolation protects the current UI even when cancellation fails.

## Related patterns

[Stage Progress](stage-progress.md), [Partial Retry](partial-retry.md).
