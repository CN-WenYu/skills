---
id: components.overlays.tooltip
name: Tooltip
name_zh: 工具提示
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [hint, 图标提示]
tags: [overlay, help, focus]
confidence: medium
last_reviewed: 2026-11-04
---

# Tooltip

## Definition

A short noninteractive description associated with a trigger.

## Problem solved

Explains an unfamiliar control without interrupting the current task.

## Recognition cues

A small anchored label appears on pointer hover or keyboard focus.

## Use when

Use for supplementary descriptions of already named controls.

## Avoid when

Avoid essential instructions, forms, actions, or information that touch users cannot otherwise reach.

## States and behavior

Hidden, pending, visible, dismissed; keep it readable while pointer is on trigger or tooltip, dismiss with Escape, and remove stale descriptions when the trigger disappears.

## Variants

Plain text, delayed appearance, and wrapping descriptions.

## Platform notes

Use platform tooltip semantics; provide a discoverable touch alternative rather than assuming hover.

## Accessibility and performance

Associate the description with its trigger; do not move focus into it or hide critical errors here.

## Common confusions

A popover can contain interactive content; a tooltip cannot substitute for one.

## Related patterns

[Popover](popover.md), [Inline Alert](../feedback/inline-alert.md).
