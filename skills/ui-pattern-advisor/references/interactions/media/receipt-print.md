---
id: interactions.media.receipt-print
name: Receipt Print
name_zh: 小票打印展示
kind: interaction-pattern
term_status: descriptive
platforms: [ios, android, web]
aliases: [receipt reveal, 结果小票]
tags: [paper, result, export]
confidence: medium
last_reviewed: 2026-11-04
---

# Receipt Print

## Definition

A complete result receipt moves through a stationary outlet before settling for reading and optional export.

## Problem solved

Gives an already successful record a readable and shareable presentation.

## Recognition cues

A fully laid-out paper is progressively unoccluded without stretching its typography.

## Use when

Use for completed focus sessions, check-ins, and explicit summaries.

## Avoid when

Avoid generating a success record from animation completion or presenting export initiation as confirmed device storage.

## States and behavior

Wait for the real result, prepare fonts/images, feed, settle, offer export. Replay changes only presentation, not records; stop obsolete animation on record change and retain real save failures.

## Variants

Presentation-only receipt and actual image export where the platform supports it.

## Platform notes

Use existing export APIs and legal accessible assets; export the complete same-data receipt, excluding clipping and temporary transforms.

## Accessibility and performance

Provide readable long receipts, direct reduced-motion results, and an independently reachable export action.

## Common confusions

A receipt animation is neither a physical printer nor proof that backend saving succeeded.

## Related patterns

[Paper selection](paper-interactions.md), [Incremental Results](../tasks/incremental-results.md).
