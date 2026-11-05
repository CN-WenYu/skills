---
id: interactions.media.envelope-reveal
name: Envelope Reveal
name_zh: 信封展开
kind: interaction-pattern
term_status: descriptive
platforms: [ios, android, web]
aliases: [letter opening, 拆信交互]
tags: [paper, reveal, reading]
confidence: medium
last_reviewed: 2026-11-04
---

# Envelope Reveal

## Definition

A layered envelope opens its flap before a real letter moves into reading position.

## Problem solved

Adds an optional reveal ritual to nonurgent personal content.

## Recognition cues

Back, letter, front pocket and flap occlude consistently as the letter emerges.

## Use when

Use for letters, daily messages, and deliberately paced content discovery.

## Avoid when

Avoid urgent warnings, required task instructions, or implying the visual seal provides encryption or actual message delivery.

## States and behavior

Closed, flap opening, extracting, reading, retracting, closing; reverse from current progress without passing through a closed flap. Keep loading/error separate and prevent duplicate letters, timers, or business actions.

## Variants

In-page reveal and a modal reader only when that reading task is actually modal.

## Platform notes

Measure real letter content and maintain local stacking/clipping; a large z-index alone cannot resolve transformed stacking contexts.

## Accessibility and performance

Use named open/close actions and expanded state, readable long content and reduced-motion direct disclosure.

## Common confusions

An opening animation is not confirmation of read status, unlocking, or sending a message.

## Related patterns

[Disclosure](../../components/disclosure/disclosure.md), [Paper selection](paper-interactions.md).
