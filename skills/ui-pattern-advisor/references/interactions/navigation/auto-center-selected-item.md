---
id: interactions.navigation.auto-center-selected-item
name: Auto-Center Selected Item
name_zh: 选中项自动居中滚动
kind: interaction-pattern
term_status: descriptive
platforms: [ios, android, web]
aliases: [auto-center selected tab, scroll-to-center tab, center on selection, 选中标签自动居中, 分类标签居中滚动]
tags: [selection, scroll, tabs, chips, alignment]
confidence: medium
last_reviewed: 2026-12-13
---

# Auto-Center Selected Item

## Definition

When selection changes, scroll the containing strip to place the selected item as close to the viewport center as the existing scroll range allows.

## Problem solved

Keeps the active choice easy to locate and exposes neighboring choices when space permits.

## Recognition cues

Activating a visible tab near an edge moves the whole row. Interior items can reach the center. At either end the row stops at its normal limit without extra blank space.

## Use when

Use for overflowing peer tabs, single-select category chips or thumbnail strips when seeing adjacent items helps the next choice. Preserve each control's selection semantics.

## Avoid when

Skip movement when everything fits. Prefer minimal scrolling to reveal a clipped item when users depend on stable target positions or frequently compare neighboring choices.

## States and behavior

1. Resolve the committed selection by stable ID after layout. Measure actual item bounds with the selected style applied. Account for variable labels, spacing, insets and any controls obscuring the viewport.
2. In one coordinate system increasing from the logical start, compute `target = clamp(currentOffset + itemMidpoint - visibleMidpoint, minOffset, maxOffset)`. Both midpoints are measured in the same frame. Skip negligible deltas. For a simple zero-based strip the maximum is `max(0, contentWidth - viewportWidth)`.
3. On activation, scroll smoothly from the current position. Preserve the row across redraws. If recreated, capture its offset before the update and restore it within the new bounds before paint, then animate. On direct entry with a preselected item, position it immediately at the first valid layout before showing the row.
4. Retarget rapid selections from the current position. Invalidate pending measurements and completions for older selections or removed items. Yield to manual scrolling and let users browse freely until a new activation. Scroll events may update edge fades from actual remaining travel, without changing selection.
5. Recheck the target on font, content or viewport changes while positioning. Preserve an intentional manual browsing position on unrelated renders. Check the first, middle and last items, a nonzero initial offset, rapid reversal and RTL.

## Variants

The same alignment works along the vertical axis. A strip that deliberately adds end spacers to center the first and last items uses a different edge policy.

## Platform notes

- iOS — After layout use `collectionView.scrollToItem(at: indexPath, at: .centeredHorizontally, animated: shouldAnimate)`. Resolve the current index path and check adjusted insets.
- Android — For a horizontal RecyclerView, a LinearSmoothScroller can return `boxCenter - viewCenter` from `calculateDtToFit`. For an attached child, `smoothScrollBy(dx, 0)` takes the opposite physical delta, `viewCenter - boxCenter`. Include decorations, margins and viewport padding. For an offscreen target, locate it by adapter position and refine alignment once measured.
- Web — Convert the logical target to the row's native scroll coordinates before calling `row.scrollTo({ left, behavior })`. RTL scrollLeft can be negative. Use smooth for activation and instant for initial placement. Use `scrollIntoView({ inline: 'center', block: 'nearest' })` only when ancestor scrolling is acceptable.

## Accessibility and performance

Keep keyboard focus visible. With manual tab activation, reveal focus as needed and center on activation. Preserve the selected state and avoid stealing focus on direct entry. Use immediate positioning for reduced motion. Batch layout reads before scrolling.

## Common confusions

Here selection drives scrolling. A snapping picker can derive selection from the final scroll position. [Center-focus Scaling](../../motion/attention/center-focus-scaling.md) changes item size, and a [Liquid Tab Indicator](../../components/navigation/liquid-tab-indicator.md) changes the marker.

## Related patterns

[Tabs](../../components/navigation/tabs.md), [Selection Controls](../../components/selection/README.md), [Interruptible Motion](../../motion/behavior/interruptible-motion.md).
