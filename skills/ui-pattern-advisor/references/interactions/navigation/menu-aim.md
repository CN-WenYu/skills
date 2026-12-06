---
id: interactions.navigation.menu-aim
name: Menu Aim
name_zh: 子菜单指针意图判断
kind: interaction-pattern
term_status: common-informal
platforms: [web]
aliases: [menu-aim, safe triangle, safe polygon, submenu aim, 预测锥, 安全三角]
tags: [menu, submenu, hover, pointer, trajectory]
confidence: high
last_reviewed: 2026-12-06
---

# Menu Aim

## Definition

Hold an open hover submenu briefly when a pointer trajectory suggests the user is moving into it. A safe triangle or polygon is one way to infer the trajectory.

## Problem solved

A diagonal path from a parent item to its submenu can cross a sibling item and switch panels before the pointer reaches its target.

## Recognition cues

One parent owns the open panel. The pointer can move directly toward that panel across other parent rows without an immediate switch, and a deliberate move toward another parent still works.

## Use when

Use where fast pointer browsing matters and changing the panel distance or closing the gap does not make the route reliable. Compare simple hover delay if the route is short or ambiguous.

## Avoid when

Prefer a direct click or tap disclosure when users need persistent panels, hover is unavailable, or switching panels on pointer movement provides little value. Use existing platform menu behavior where available.

## States and behavior

Track the active parent, the rendered panel bounds and any pending sibling. While the recent path heads toward the open panel, defer hover-driven sibling activation for a bounded period. Entering the panel preserves it. A deliberate departure or an expired hold can activate the sibling if it is still the target. Recheck bounds after scroll, resize or an edge flip. Clear deferred work on close, focus-driven navigation, or removal of the anchor.

## Variants

A triangle from a recent pointer position to the near edge works for simple geometry. A polygon can accommodate a panel offset or gap. Short hover grace alone is simpler when shape-based intent adds little.

## Platform notes

For web, use the actual opening direction and available hover input. Test left- and right-opening panels when layout or writing direction can flip them.

## Accessibility and performance

Keep keyboard navigation, Escape, focus restoration and touch activation independent of pointer heuristics. Compare diagonal and horizontal-then-vertical entry, intentional sibling switching, stopping in the gap and dismissal while a switch is pending. Avoid repeatedly measuring layout on each pointer event.

## Common confusions

A hover delay defers activation by time. Menu aim conditions the delay on movement toward the current panel. The menu itself still owns command semantics and focus.

## Related patterns

[Menu](../../components/selection/menu.md) and [Popover](../../components/overlays/popover.md).
