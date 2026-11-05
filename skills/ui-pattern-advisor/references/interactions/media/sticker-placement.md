---
id: interactions.media.sticker-placement
name: Sticker Placement
name_zh: 贴纸揭起摆放
kind: interaction-pattern
term_status: descriptive
platforms: [ios, android, web]
aliases: [lift drag place, 贴纸拖动摆放]
tags: [paper, drag, placement, persistence]
confidence: medium
last_reviewed: 2026-11-04
---

# Sticker Placement

## Definition

A sticker lifts from its surface, follows input, and settles at a valid new position.

## Problem solved

Supports arranging tangible-looking decorations while preserving placement intent.

## Recognition cues

The lifted back, removed front region and shadow share one peel progress; pointer offset stays stable during movement.

## Use when

Use for scrapbooks, collections, and explicit personal-layout editing.

## Avoid when

Avoid hiding essential content, treating arbitrary alpha artwork as a proven curl mesh, or silently replacing peeling with whole-image scaling.

## States and behavior

Flat, grabbed, lifted, dragging, placed; store the pickup position and pointer offset, validate the drop, and persist only a committed placement. Cancel/lost capture clears drag state and restores pickup unless an explicit draft policy says otherwise.

## Variants

Outline-aware peel and an explicitly agreed lift-only approximation.

## Platform notes

Recompute container/world coordinates after scrolling, resizing or zoom; prefer existing clipping and drawing capabilities.

## Accessibility and performance

Provide pickup/place and directional alternatives, keep page scrolling usable, and remove decorative curl under reduced motion.

## Common confusions

Sticker Peel reveals content beneath a top layer; placement changes the sticker position and its save lifecycle.

## Related patterns

[Sticker Peel](sticker-peel.md), [Direct manipulation](../direct-manipulation/README.md).
