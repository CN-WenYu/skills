---
id: motion.transitions.container-transform
name: Container Transform
name_zh: 容器转换
kind: motion-pattern
term_status: common-informal
platforms: [ios, android, web]
aliases: [shared container transition, 容器形态转换]
tags: [transition, identity, geometry]
confidence: medium
last_reviewed: 2026-11-04
---

# Container Transform

## Definition

A source container changes bounds and shape into a related destination while preserving object identity.

## Problem solved

Explains continuity between a compact representation and its expanded task or detail.

## Recognition cues

Source and target share a visual container while content is revealed at a readable size.

## Use when

Use when a summary and detail truly refer to the same object.

## Avoid when

Avoid scaling a full screenshot into a fake interactive page or duplicating event handlers on animated clones.

## States and behavior

Measure source and destination after real layout; animate bounds/corners with readable content, reverse from current progress, and handle source removal or geometry changes with a valid ordinary transition.

## Variants

Circle-to-pill, pill-to-card, compact expansion, and shared card-to-detail container.

## Platform notes

Choose native shared-element or platform transitions where available; web geometry techniques are not native APIs.

## Accessibility and performance

Keep one semantic active target, maintain appropriate focus, and provide direct state changes for reduced motion.

## Common confusions

Disclosure defines availability; this pattern explains geometry and continuity between states.

## Related patterns

[Disclosure](../../components/disclosure/disclosure.md), [Shared-element Image Expansion](shared-element-image-expansion.md).
