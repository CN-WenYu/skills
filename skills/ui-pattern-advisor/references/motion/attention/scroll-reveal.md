---
id: motion.attention.scroll-reveal
name: Scroll Reveal
name_zh: 滚动显现
kind: motion-pattern
term_status: common-informal
platforms: [cross-platform]
aliases: [scroll-triggered reveal, viewport entrance, 入屏显现, 滚动入场]
tags: [scroll, visibility, entrance]
confidence: high
last_reviewed: 2026-12-12
---

# Scroll Reveal

## Definition

Entering a visibility region triggers a finite entrance for content.

## Problem solved

Helps readers notice a newly encountered section without taking control of scrolling.

## Recognition cues

Once the section crosses the trigger, it finishes appearing even when scrolling stops.

## Use when

Use for occasional landmarks in a longer page or a newly visible group with useful reading order.

## Avoid when

Avoid delaying primary content, repeated controls, search results or anything a user may need before the trigger fires.

## States and behavior

Keep the default document readable. Observe the correct scroll container and a reachable threshold, including for oversized items. Handle initial visibility and restored scroll position. On entry reveal once per logical item by default. On focus, fragment navigation or a fast jump, show the target immediately. Cancel obsolete observers and settle visibly on interruption. If replay is useful, require a clear exit before rearming.

## Variants

Opacity change, short translation or a bounded [stagger](../transitions/list-motion.md) within a visible group.

## Platform notes

Use platform visibility callbacks or IntersectionObserver on the web. Keep content available when observation fails, scripts are disabled or layout changes.

## Accessibility and performance

Retain reading and focus order. Expose final content immediately for reduced motion. Avoid invisible active controls and per-frame scans of the full document.

## Common confusions

In a [scroll-driven opening](../../interactions/navigation/scroll-driven-opening.md), progress stops and reverses with scrolling.

## Related patterns

[Scroll and navigation](../../interactions/navigation/README.md), [Motion Principles](../../foundations/motion-principles.md).
