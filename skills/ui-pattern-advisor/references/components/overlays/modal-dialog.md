---
id: components.overlays.modal-dialog
name: Modal Dialog
name_zh: 模态对话框
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [modal, confirmation dialog, 模态弹窗]
tags: [overlay, focus, confirmation]
confidence: medium
last_reviewed: 2026-11-04
---

# Modal Dialog

## Definition

A dialog that requires interaction within it while the background is unavailable.

## Problem solved

Isolates a necessary decision or bounded task.

## Recognition cues

The dialog has a title, an initial focus location, and an inactive background.

## Use when

Use when continuing with background content would conflict with the active task.

## Avoid when

Avoid upgrading ordinary success messages and passive warnings into blocking dialogs.

## States and behavior

Closed, opening, active, submitting, error, closing; cancellation performs no business action. Only the top dialog handles dismissal, and closing restores a valid originating focus target.

## Variants

Confirmation, form dialog, and alert dialog for an urgent response.

## Platform notes

Use native or established modal primitives; backdrop and Escape behavior follow the actual task.

## Accessibility and performance

Name the dialog, contain focus, prevent background interaction, and avoid initially focusing a destructive confirmation.

## Common confusions

Visual overlays are not automatically modal; a persistent page alert does not require focus trapping.

## Related patterns

[Popover](popover.md), [Inline Alert](../feedback/inline-alert.md).
