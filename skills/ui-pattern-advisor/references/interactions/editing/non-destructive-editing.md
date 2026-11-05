---
id: interactions.editing.non-destructive-editing
name: Non-destructive Editing
name_zh: 非破坏性编辑
kind: interaction-pattern
term_status: standard
platforms: [ios, android, web]
aliases: [parameterized editing, 参数化编辑]
tags: [editing, source, effects]
confidence: medium
last_reviewed: 2026-11-04
---

# Non-destructive Editing

## Definition

An editable result is derived from preserved source content and separately stored effect parameters.

## Problem solved

Allows experimentation without overwriting the original material.

## Recognition cues

Independent effect parameters and enable states regenerate the view.

## Use when

Use for reversible image, layout, color, and similar editing operations.

## Avoid when

Avoid overwriting original assets during preview or assuming effect order never matters.

## States and behavior

Original source, parameter state, temporary preview, and explicit export; disabling one effect preserves its settings and other effects. Re-enabling restores its prior value.

## Variants

Ordered effect stacks and source-preserving document operations.

## Platform notes

Reuse the current render and storage pipeline; export and source replacement remain distinct actions.

## Accessibility and performance

Keep controls and rendered values consistent and provide a readable record of enabled effects.

## Common confusions

Undo records changes over time; non-destructive editing preserves the source and editable representation.

## Related patterns

[Undo Grouping](undo-grouping.md), [State Snapshot](state-snapshot.md).
