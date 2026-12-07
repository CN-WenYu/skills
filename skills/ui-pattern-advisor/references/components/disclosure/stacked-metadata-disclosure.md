---
id: components.disclosure.stacked-metadata-disclosure
name: Stacked Metadata Disclosure
name_zh: 标签叠放展开
kind: component
term_status: descriptive
platforms: [ios, android, web]
aliases: [stacked metadata, expandable metadata chips, 元数据标签叠放]
tags: [disclosure, metadata, list, chips]
confidence: medium
last_reviewed: 2026-12-07
---

# Stacked Metadata Disclosure

## Definition

A dense list row keeps a compact group of secondary metadata chips that can unfold into individually readable values in the same row.

## Problem solved

Gives the primary title room while preserving quick access to related fields such as due date, priority, and assignee.

## Recognition cues

The title and primary action stay identifiable in both states. The compact group shows a summary or a partial stack, and the expanded group shows the full labels in a consistent order.

## Use when

Use when secondary values belong to the row, are only needed occasionally, and can fit legibly in an expanded presentation.

## Avoid when

Keep fields visible when people need to compare them across rows, when one is essential to choosing a row, or when multiple expanded chips would crowd out the primary action. Use a wrap or a persistent details row when space or text size makes overlap impractical.

## States and behavior

The default state is compact. Hover or focus may preview the full group where appropriate. Provide an explicit control for toggling a persistent expanded state with touch or keyboard. Leaving a transient preview restores the compact group unless it is pinned. If the row opens a destination, keep the metadata toggle independently operable.

Explicit dismissal returns the group to compact. Restore focus to the disclosure trigger if a focused descendant would be hidden. Suppress the current hover and focus previews, including any focus restored during dismissal. A new pointer entry, a fresh focus entry from outside the group, or explicit activation can open it again.

## Variants

Overlapping chips that separate into a row, or a compact count that reveals a labeled chip group. On narrow layouts the expanded group can wrap beneath the title.

## Platform notes

Use hover only on devices that support it. On touch interfaces, ensure the disclosure remains discoverable and operable alongside the row action. On the web, use a button with an accessible name and expanded state for the disclosure.

## Accessibility and performance

Keep the visual and reading orders coherent. Ensure concealed interactive chips stay out of the focus order, preserve a readable expanded layout at large text sizes, and allow immediate expansion under reduced motion. Check that dismissal stays closed while the pointer remains over the row and when focus returns to the trigger from an expanded chip. Also check long titles, repeated toggles, and touch.

## Common confusions

A disclosure reveals stored row attributes. Selectable tags change a value or filter, and a tooltip supplies contextual help about an anchor.

## Related patterns

[Disclosure](disclosure.md), [Visual Hierarchy and Grouping](../../foundations/visual-hierarchy-and-grouping.md), and [Container Transform](../../motion/transitions/container-transform.md).
