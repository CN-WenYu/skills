---
id: interactions.tasks.stage-progress
name: Stage Progress
name_zh: 真实阶段反馈
kind: interaction-pattern
term_status: descriptive
platforms: [ios, android, web]
aliases: [task stages, 分阶段反馈]
tags: [task, progress, state]
confidence: medium
last_reviewed: 2026-11-04
---

# Stage Progress

## Definition

A task view represents actual service stages and terminal outcomes.

## Problem solved

Explains work whose meaningful progress is a sequence rather than a trustworthy percentage.

## Recognition cues

Completed, current, pending, and failed stages follow real events.

## Use when

Use when the operation exposes real stages or reliable status.

## Avoid when

Avoid inventing stages or using elapsed time to fake a percentage.

## States and behavior

Submitting, running, success, partial failure, failure, unknown, and cancellation states only where supported. Use task identity and event sequence/version to reject late updates and prevent terminal-state regression.

## Variants

Read-only stage list and stages with explicitly supported local recovery.

## Platform notes

Inspect the request/status/push contract before choosing frontend state names; missing service abilities remain explicit limits.

## Accessibility and performance

Announce meaningful stage changes rather than each frame; combine text and symbols with color.

## Common confusions

A loading indicator is presentation; this pattern describes the task contract.

## Related patterns

[Obsolete Result Isolation](obsolete-result-isolation.md), [Determinate Progress](../../components/feedback/loading/determinate-progress.md).
