---
id: interactions.editing.undo-grouping
name: Undo Grouping
name_zh: 撤销分组
kind: interaction-pattern
term_status: common-informal
platforms: [ios, android, web]
aliases: [undo transaction, 一次操作一步撤销]
tags: [editing, undo, gesture, transaction]
confidence: medium
last_reviewed: 2026-11-04
---

# Undo Grouping

## Definition

One continuous logical edit commits one history entry rather than every intermediate update.

## Problem solved

Makes undo correspond to the user intention instead of the event stream.

## Recognition cues

A drag or repeated-key sequence previews many values but undoes in one step.

## Use when

Use for slider adjustments, object dragging, resizing, and equivalent continuous edits.

## Avoid when

Avoid combining unrelated actions or recording cancelled and unchanged operations.

## States and behavior

Begin captures the starting state, updates affect the preview, commit stores the final difference, and cancel restores the starting state. Handle release outside, lost capture and explicit keyboard grouping boundaries. New editing after undo follows the existing redo-branch policy.

## Variants

Pointer transaction, keyboard repeat session, and grouped multi-property edit.

## Platform notes

Use the project history manager and immutable snapshots or equivalent safe copying.

## Accessibility and performance

Expose undo/redo via non-gesture controls; independent drags remain independent history entries.

## Common confusions

Throttling updates reduces event frequency but does not define a correct transaction boundary.

## Related patterns

[State Snapshot](state-snapshot.md), [Direct manipulation](../direct-manipulation/README.md).
