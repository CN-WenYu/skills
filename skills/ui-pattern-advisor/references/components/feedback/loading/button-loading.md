---
id: components.feedback.loading.button-loading
name: Button Loading
name_zh: 按钮加载态
kind: feedback-pattern
term_status: common-informal
platforms: [ios, android, web]
aliases: [pending button, 提交中按钮]
tags: [loading, submission, deduplication]
confidence: medium
last_reviewed: 2026-11-04
---

# Button Loading

## Definition

A button exposes the lifecycle of the operation it triggered.

## Problem solved

Keeps submission feedback local and prevents accidental duplicate activation.

## Recognition cues

The button retains a stable size while its label or indicator shows pending work.

## Use when

Use for save, submit, upload initiation, and similar bounded actions.

## Avoid when

Avoid implying success when only an animation ended or retrying uncertain non-idempotent work automatically.

## States and behavior

Idle, pending, success, error or cancellation; apply one in-flight boundary shared by keyboard and pointer activation, preserve input after failure, and isolate late callbacks after target changes.

## Variants

Busy label, embedded spinner, and result feedback beside the button.

## Platform notes

Retain a semantic button and follow platform busy/disabled conventions without losing error discoverability.

## Accessibility and performance

Use readable progress text, stable width, and an explicit recovery path rather than color or rotation alone.

## Common confusions

Disabling a button does not replace server-side idempotency or task identity.

## Related patterns

[Task feedback](../../../interactions/tasks/README.md), [Spinner](spinner.md).
