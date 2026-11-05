---
id: interactions.tasks.partial-retry
name: Partial Retry
name_zh: 失败项局部重试
kind: interaction-pattern
term_status: descriptive
platforms: [ios, android, web]
aliases: [item retry, 局部继续处理]
tags: [task, retry, idempotency]
confidence: medium
last_reviewed: 2026-11-04
---

# Partial Retry

## Definition

Only failed or invalid result units are reprocessed while valid successes remain usable.

## Problem solved

Recovers useful work without unnecessarily repeating completed operations.

## Recognition cues

Failed items expose their own explanation and retry state.

## Use when

Use for independently recoverable batch units with known inputs and dependencies.

## Avoid when

Avoid automatic resubmission of potentially charged or non-idempotent work when a timeout leaves its status unknown.

## States and behavior

Ready/failed/retrying/completed per item; reuse success only for matching input/dependency versions, deduplicate retries, query unknown task status when possible, and bound any polling or automatic retry.

## Variants

Manual item retry and bounded retries allowed by the existing service contract.

## Platform notes

Respect service idempotency and distinguish resending one attempt from intentionally creating a new attempt.

## Accessibility and performance

Preserve successful content and focus; state the reason and scope of each retry.

## Common confusions

A timeout is missing confirmation, not proof of a failed operation.

## Related patterns

[Incremental Results](incremental-results.md), [Obsolete Result Isolation](obsolete-result-isolation.md).
