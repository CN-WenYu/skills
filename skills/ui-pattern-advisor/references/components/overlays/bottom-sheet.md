---
id: components.overlays.bottom-sheet
name: Bottom Sheet
name_zh: 底部面板
kind: component
term_status: common-informal
platforms: [ios, android, web]
aliases: [bottom panel, 底部抽屉]
tags: [overlay, touch, detent]
confidence: medium
last_reviewed: 2026-11-04
---

# Bottom Sheet

## Definition

A bottom-aligned surface that presents a contextual task at one or more supported heights.

## Problem solved

Keeps controls near touch input while preserving context.

## Recognition cues

A panel rises from the bottom, optionally with a handle and discrete detents.

## Use when

Use for a mobile local task or a nonmodal inspector with a visible live preview.

## Avoid when

Avoid mandatory dragging, unnecessary detents, or modal focus trapping when the background must remain operable.

## States and behavior

Closed, open at a detent, dragging, settling, dismissed; arbitrate handle dragging with content scrolling, keep sliders from dismissing the sheet, and account for keyboard and safe areas.

## Variants

Modal sheet, nonmodal sheet, and content-height sheet.

## Platform notes

Prefer native sheet primitives where they supply correct gestures, detents, and keyboard behavior.

## Accessibility and performance

Provide a named close or height action; preserve visible input and actions above the keyboard.

## Common confusions

Bottom navigation switches destinations; a bottom sheet hosts contextual content or controls.

## Related patterns

[Drawer](drawer.md), [Gesture Axis Lock](../../interactions/direct-manipulation/gesture-axis-lock.md).
