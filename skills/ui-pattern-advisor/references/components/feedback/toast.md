---
id: components.feedback.toast
name: Toast
name_zh: 短暂状态通知
kind: feedback-pattern
term_status: common-informal
platforms: [ios, android, web]
aliases: [snackbar, 状态提示]
tags: [feedback, notification, result]
confidence: medium
last_reviewed: 2026-11-04
---

# Toast

## Definition

A compact transient message reporting an operation result without taking focus.

## Problem solved

Confirms completion while allowing the current task to continue.

## Recognition cues

A small message appears following a real result, then dismisses or updates.

## Use when

Use for low-risk confirmations whose disappearance does not hide required information.

## Avoid when

Avoid transient-only critical errors or necessary actions with too little time to discover and activate them.

## States and behavior

Queued, visible, updated, dismissed; deduplicate the same result, ignore stale or cancelled requests, and choose persistence from content and recovery needs rather than a fixed timer.

## Variants

Passive status, persistent actionable snackbar, and an updated existing notification.

## Platform notes

Toast is a presentation pattern, not a universal accessibility role; ordinary results usually merit noninterruptive status announcements.

## Accessibility and performance

Do not steal focus or repeatedly announce duplicates. Make undo reachable for sufficient time or through another stable entry.

## Common confusions

An inline alert stays associated with the affected region; modal confirmation requires a response.

## Related patterns

[Inline Alert](inline-alert.md), [Modal Dialog](../overlays/modal-dialog.md).
