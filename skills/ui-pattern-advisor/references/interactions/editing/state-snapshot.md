---
id: interactions.editing.state-snapshot
name: State Snapshot
name_zh: 编辑状态快照
kind: interaction-pattern
term_status: common-informal
platforms: [ios, android, web]
aliases: [editable preset snapshot, 方案快照]
tags: [editing, snapshot, preview, restore]
confidence: medium
last_reviewed: 2026-11-04
---

# State Snapshot

## Definition

A saved representation restores editable document state rather than only its thumbnail.

## Problem solved

Supports comparing and applying alternatives while protecting current work.

## Recognition cues

A named variant stores parameters, asset references, effect order, and relevant version data.

## Use when

Use when users save A, explore B, then preview or apply A.

## Avoid when

Avoid applying on preview, shared references that mutate old snapshots, or promising persistence through temporary asset URLs.

## States and behavior

Capture, preview, cancel, apply, explicitly update; preview preserves the working state, cancel restores it, and application follows existing undo rules. Explain missing assets or incompatible state versions.

## Variants

Session-only snapshots and persistent variants where storage actually supports them.

## Platform notes

Define editing during preview explicitly; either require apply first or keep a clearly independent preview state.

## Accessibility and performance

Keep preview/application actions distinct and preserve focus and unsaved work.

## Common confusions

A thumbnail is navigation into a snapshot, not the complete recoverable state.

## Related patterns

[Non-destructive Editing](non-destructive-editing.md), [Undo Grouping](undo-grouping.md).
