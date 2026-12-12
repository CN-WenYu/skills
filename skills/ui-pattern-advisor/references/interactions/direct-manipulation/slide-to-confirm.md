---
id: interactions.direct-manipulation.slide-to-confirm
name: Slide to Confirm
name_zh: 滑动确认
kind: interaction-pattern
term_status: common-informal
platforms: [cross-platform]
aliases: [swipe to confirm, slide to submit, 滑动提交]
tags: [confirmation, drag, threshold]
confidence: high
last_reviewed: 2026-12-12
---

# Slide to Confirm

## Definition

Moving a handle along a marked track deliberately authorizes a named action.

## Problem solved

Adds a visible opportunity to reconsider an accidental activation before submission.

## Recognition cues

The track names the consequence, shows a destination and returns to rest on an incomplete attempt.

## Use when

Use for an occasional deliberate action when a directional gesture fits the task and the user can see the consequence before starting.

## Avoid when

Avoid for frequent actions, precision tasks or a flow that requires reviewing details the track cannot show.

## States and behavior

Start from the handle. Map directed travel to a bounded fraction of usable track length, preserving the grab offset. Show when release would confirm. Reversing below the threshold disarms it. On a valid release in the armed region, recheck eligibility and submit once. A short flick, cancelled pointer or lost capture before release resets without submitting. Keep pending, confirmed, rejected and unknown outcomes distinct. Restore retry only when safe.

## Variants

Handle drag or full-surface slide. If a product commits immediately on crossing, signal that boundary in advance and suppress a second activation at release.

## Platform notes

Respect the indicated direction, localized layout, system back gestures and orthogonal scrolling. Cancel or rebase if the track changes size. Use the alternative when travel disappears.

## Accessibility and performance

Offer a labeled button with equivalent confirmation and safeguards for keyboard, touch and assistive input. Preserve the ready state with a static cue under reduced motion.

## Common confusions

A slider retains a value. [Press-slide Cancel](press-slide-cancel.md) can activate without travel. A completed slide establishes intent, while the service determines success.

## Related patterns

[Hold to Confirm](hold-to-confirm.md), [Gesture Axis Lock](gesture-axis-lock.md), [Task Feedback](../tasks/README.md).
