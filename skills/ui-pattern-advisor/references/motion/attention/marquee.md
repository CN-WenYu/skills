---
id: motion.attention.marquee
name: Marquee
name_zh: 跑马灯
kind: motion-pattern
term_status: common-informal
platforms: [cross-platform]
aliases: [continuous ticker, looping logo strip, 无缝循环滚动, 滚动字幕]
tags: [loop, ticker, pause]
confidence: high
last_reviewed: 2026-12-12
---

# Marquee

## Definition

A strip of text, logos or items advances automatically through a viewport, often in a continuous loop.

## Problem solved

Exposes a sequence in limited space where slow ambient browsing is appropriate.

## Recognition cues

Items move without user scrolling and reappear after a complete cycle.

## Use when

Use for supplementary content with a readable stationary presentation and an accessible way to control movement.

## Avoid when

Avoid mandatory instructions, time-critical alerts, dense reading or controls that users would have to chase.

## States and behavior

Measure one full sequence including its boundary gap. Repeat enough decorative copies to cover the viewport, advance by elapsed time and wrap by the measured distance. Preserve the visible item and offset across resize, font load and data changes. Stop when the sequence is empty or fits without movement. Preserve explicit pause across focus, visibility and hover changes.

## Variants

Horizontal logo strip, vertical headline loop or a moving decorative copy alongside the stationary originals.

## Platform notes

Use a translated strip with stable layout. Pause when offscreen, on pointer hover where available, and on focus. Resume only when all pause reasons clear.

## Accessibility and performance

Provide a persistent keyboard and touch pause or stop control. Keep one accessible sequence. Make decorative duplicates inert and hidden from accessibility APIs. Keep interactive originals visible and reachable in a stationary layout. Offer a wrapped list under reduced motion.

## Common confusions

A carousel selects a page or item. Marquee selection draws a region on a canvas.

## Related patterns

[Scroll Reveal](scroll-reveal.md), [Text Motion](../text/README.md).
