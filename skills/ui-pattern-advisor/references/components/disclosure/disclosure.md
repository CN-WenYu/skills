---
id: components.disclosure.disclosure
name: Disclosure
name_zh: 折叠区域
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [collapse, expandable region, 展开收起]
tags: [disclosure, visibility, details]
confidence: medium
last_reviewed: 2026-11-04
---

# Disclosure

## Definition

A control shows or hides an associated region within the current context.

## Problem solved

Defers secondary information without introducing another destination.

## Recognition cues

An expand/collapse action controls one identifiable region.

## Use when

Use for supplementary detail or advanced settings.

## Avoid when

Avoid fixed maximum heights that crop unknown content or leaving invisible controls keyboard-reachable.

## States and behavior

Collapsed, expanding, expanded, collapsing; preserve source identity, respond to content/font/size changes, and restore an appropriate focus location before hiding focused children.

## Variants

Summary retained, full region hidden, and in-place detail expansion.

## Platform notes

A native disclosure is sufficient when no richer coordination is required.

## Accessibility and performance

Expose expanded state, keep text at its real size during animation, and retain direct state changes under reduced motion.

## Common confusions

A container transform concerns visual continuity; disclosure determines which content is available.

## Related patterns

[Accordion](accordion.md), [Container Transform](../../motion/transitions/container-transform.md).
