---
id: components.feedback.inline-alert
name: Inline Alert
name_zh: 页内警示
kind: feedback-pattern
term_status: common-informal
platforms: [ios, android, web]
aliases: [banner message, 页内提醒]
tags: [feedback, error, recovery]
confidence: medium
last_reviewed: 2026-11-04
---

# Inline Alert

## Definition

A persistent contextual message explaining a condition and its consequences or recovery.

## Problem solved

Keeps an important problem available while users decide what to do.

## Recognition cues

A message near the affected content includes a clear explanation and optional action.

## Use when

Use for recoverable page conditions, permission restrictions, and errors requiring continued visibility.

## Avoid when

Avoid treating the visual name Alert as proof that every instance needs an interruptive announcement.

## States and behavior

Absent, active, resolving, resolved or dismissed; retain relevant input and actions, and remove the warning only when its condition ends or dismissal is allowed.

## Variants

Page banner, field-group error summary, and contextual warning.

## Platform notes

Choose live-region urgency from message importance; a static message is not automatically a newly announced alert.

## Accessibility and performance

Expose text and recovery independently of color; focus an error summary only when that helps a failed task.

## Common confusions

A toast is transient; an alert dialog is modal and asks for a decision.

## Related patterns

[Toast](toast.md), [Modal Dialog](../overlays/modal-dialog.md).
