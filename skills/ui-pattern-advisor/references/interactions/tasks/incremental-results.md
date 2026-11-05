---
id: interactions.tasks.incremental-results
name: Incremental Results
name_zh: 结果逐步可用
kind: interaction-pattern
term_status: descriptive
platforms: [ios, android, web]
aliases: [progressive results, 部分结果开放]
tags: [task, results, identity]
confidence: medium
last_reviewed: 2026-11-04
---

# Incremental Results

## Definition

Independently usable result items become available as they finish.

## Problem solved

Reduces waiting without pretending incomplete output is complete.

## Recognition cues

Each stable result item has its own pending, ready, or failed state.

## Use when

Use when outputs are independently valid and useful.

## Avoid when

Avoid opening partially downloaded files or presenting streaming drafts as final output.

## States and behavior

Pending, processing, usable, failed; update by stable item ID, preserve valid completed items, focus and selection, and reserve realistic space to protect the reading position.

## Variants

Streaming drafts labeled as drafts and separately completed downloadable results.

## Platform notes

Use the real per-item completion contract rather than byte arrival or visual reveal completion.

## Accessibility and performance

Expose item readiness and local errors; avoid repeated disruptive announcements as results arrive.

## Common confusions

Partial retry recovers failures; incremental results make completed successes usable earlier.

## Related patterns

[Partial Retry](partial-retry.md), [Skeleton Screen](../../components/feedback/loading/skeleton-screen.md).
