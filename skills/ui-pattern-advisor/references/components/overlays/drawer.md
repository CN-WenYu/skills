---
id: components.overlays.drawer
name: Drawer
name_zh: 侧边抽屉
kind: component
term_status: common-informal
platforms: [ios, android, web]
aliases: [side sheet, 侧边面板]
tags: [overlay, details, navigation]
confidence: medium
last_reviewed: 2026-11-04
---

# Drawer

## Definition

A surface entering from a side edge to expose navigation, details, or editing.

## Problem solved

Provides contextual capacity while retaining a relationship to the current page.

## Recognition cues

A side-aligned panel has its own content and dismissal boundary.

## Use when

Use for secondary navigation or contextual detail and editing.

## Avoid when

Avoid compressing the primary workspace below a readable width or silently discarding edits on dismissal.

## States and behavior

Closed, open, dirty, submitting, error; decide overlay versus layout-pushing and modal versus nonmodal independently. Preserve form input through failures and handle unsaved changes using product rules.

## Variants

Modal overlay, nonmodal inspector, and persistent side panel.

## Platform notes

Adapt width and modality to the actual platform and available space; the side entrance alone does not define semantics.

## Accessibility and performance

Keep long content scrollable and actions reachable; modal drawers need focus containment and restoration.

## Common confusions

A sidebar is usually persistent navigation; a drawer may contain either navigation or a local task.

## Related patterns

[Modal Dialog](modal-dialog.md), [Navigation selection](../navigation/README.md).
