---
id: interactions.editing.text-selection-annotation
name: Text Selection Annotation
name_zh: 文字选区标注
kind: interaction-pattern
term_status: descriptive
platforms: [cross-platform]
aliases: [text range annotation, persistent text highlight, 选区调色器, 划词标注]
tags: [text, selection, annotation, editing]
confidence: medium
last_reviewed: 2026-12-07
---

# Text Selection Annotation

## Definition

A text-range selection becomes an editable annotation, such as a stored highlight. A toolbar can offer actions scoped to that range.

## Problem solved

Lets people apply or change a mark on precise text while keeping their place and revisiting the result.

## Recognition cues

A selected range can span more than one line, the toolbar follows that range, and the mark persists after selection ends.

## Use when

Use for notes, document review and reading tools when the user needs to manipulate a specific textual range.

## Avoid when

Use hover or selection feedback for transient emphasis. Avoid storing screen coordinates as annotation boundaries.

## States and behavior

Capture the document identity and the range before toolbar focus moves. In the live view, position the toolbar from rendered range rectangles and update after scrolling, wrapping or zoom. Apply only to a still-valid range. Keep preview, committed mark, cancel and undo distinct. If intervening edits invalidate the range, re-anchor unambiguously or request a new selection.

## Variants

Color highlight, anchored comment, remove or recolor an existing mark, and recent annotation navigation.

## Platform notes

Use native selection and document position APIs where practical. Resolve stored range positions via the editor's model and rendering system.

## Accessibility and performance

Make the actions usable from keyboard and touch. Label color choices, preserve selection and focus during toolbar use, and expose annotations without relying only on color. Provide a direct static rendering of persisted marks.

## Common confusions

Selecting text is temporary. An annotation persists after selection ends, and its toolbar acts on text rather than screen geometry.

## Related patterns

[Undo Grouping](undo-grouping.md) and [Non-destructive Editing](non-destructive-editing.md).
