---
id: motion.transitions.container-transform
name: Container Transform
name_zh: 容器转换
kind: motion-pattern
term_status: common-informal
platforms: [ios, android, web]
aliases: [shared container transition, animated card resize, 容器形态转换, 卡片尺寸过渡]
tags: [transition, identity, geometry, layout]
confidence: medium
last_reviewed: 2026-12-12
---

# Container Transform

## Definition

A container changes bounds or shape between presentations of the same object. This can happen in place or across layouts.

## Problem solved

Helps people track the same object when a card changes size, a collection changes layout, or a summary leads into its detail view.

## Recognition cues

The outline moves continuously between states. A persistent edge, title, image, or icon gives the eye a reference point while other content moves or appears.

## Use when

Use when a selected card changes dimensions, items move among list, grid, and stack layouts, or a summary and detail refer to the same object.

## Avoid when

Avoid scaling a full screenshot into a fake interactive page or duplicating event handlers on animated clones.

## States and behavior

Measure source and destination after real layout; animate bounds/corners with readable content, reverse from current progress, and handle source removal or geometry changes with a valid ordinary transition.

For in-place resizing, choose a stable edge or corner and coordinate the background, border, and clipping with the changing bounds. Keep persistent text and controls at their intended sizes. Move elements that change position and stage newly visible content only when it helps explain the change.

For collection layout changes, match items by stable identity across layouts. Include neighbors whose visible positions change. When input changes the target mid-flight, continue from the currently rendered geometry and settle at the latest layout.

In a fixed-width photo row, expanding one photo reallocates width to its neighbors. Keep each photo identifiable with meaningful cropping and reachable targets. If hover previews the image, support keyboard focus and explicit touch activation. Use a grid or ordinary gallery when the row is too narrow to keep legible targets.

For a pill button opening a panel, measure the trigger and the placed panel in a common space. Interpolate bounds, clipping and corner radii together. Keep the label and panel content at readable sizes. Give the real panel focus and interaction according to its [overlay role](../../components/overlays/README.md). Reverse toward the current trigger if still available. Fall back to the normal close transition if it disappeared.

For repeated entry, filter, delete and undo, see [List Entrance And Reflow](list-motion.md).

## Variants

Circle-to-pill, pill-to-card, in-place card resizing, list/grid/stack transitions, and shared card-to-detail containers. A brief, bounded overshoot can emphasize an isolated size change if there is room to overshoot. Use a curve that stops at the destination when clearance is tight or layout changes are frequent.

## Platform notes

Choose native layout or shared-element transitions where available. On the web, direct width and height transitions can suit isolated elements with known endpoints. For collection reflow, use the existing layout animation system or FLIP. FLIP measures initial and final bounds, applies a transform to make the new layout look like the old one, then animates that transform away.

## Accessibility and performance

Keep one semantic instance per item, maintain appropriate focus, and provide direct state changes for reduced motion.

Check long titles, narrow widths, and rapid layout switches. Watch for stretched text, repeated line wrapping, clipped controls, and neighbors jumping to their final positions before the card moves.

## Common confusions

Disclosure defines whether details are available. Container transform explains geometry and continuity. A photo row redistributes space among items, while an [Image Comparison Slider](../../components/media/image-comparison-slider.md) moves a divider over an aligned image pair.

## Related patterns

[Disclosure](../../components/disclosure/disclosure.md), [Shared-element Image Expansion](shared-element-image-expansion.md), and [Interruptible Motion](../behavior/interruptible-motion.md).
