---
id: components.overlays.popover
name: Popover
name_zh: 轻量浮面
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [anchored panel, 浮面]
tags: [overlay, anchor, context]
confidence: medium
last_reviewed: 2026-11-04
---

# Popover

## Definition

An anchored surface for contextual content or controls.

## Problem solved

Keeps a small local task near its originating object.

## Recognition cues

A trigger opens a panel whose position tracks that trigger.

## Use when

Use for contextual detail, a small form, or local controls.

## Avoid when

Avoid assuming every popover is modal or every popup is a menu.

## States and behavior

Closed, open, updating, dismissed; measure available space, distinguish internal from outside interaction, handle anchor removal, and restore focus appropriately on close.

## Variants

Nonmodal panel, interactive detail, and contextual editor.

## Platform notes

Choose focus and accessibility semantics from the contents and modality; reuse the platform overlay system.

## Accessibility and performance

Keep interactive children reachable, support dismissal, and reposition on viewport or keyboard changes.

## Common confusions

Menu items invoke commands; a popover describes placement rather than the content role.

## Related patterns

[Menu](../selection/menu.md), [Modal Dialog](modal-dialog.md).
