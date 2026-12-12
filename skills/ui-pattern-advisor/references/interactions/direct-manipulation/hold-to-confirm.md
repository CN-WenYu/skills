---
id: interactions.direct-manipulation.hold-to-confirm
name: Hold to Confirm
name_zh: 长按确认
kind: interaction-pattern
term_status: common-informal
platforms: [cross-platform]
aliases: [press and hold to confirm, hold to submit, 蓄力确认]
tags: [confirmation, press, duration]
confidence: high
last_reviewed: 2026-12-12
---

# Hold to Confirm

## Definition

Sustained activation for a stated interval confirms a named action or arms it for release.

## Problem solved

Gives the user time to withdraw before a deliberate command takes effect.

## Recognition cues

An instruction names the action and completion rule. A ring, fill or label shows elapsed hold progress and resets on early release.

## Use when

Use for occasional commands where maintaining contact is feasible and the product benefits from deliberate intent.

## Avoid when

Avoid on routine controls, during scrolling conflicts, or where platform long press already owns selection or a context menu.

## States and behavior

Track a single active press and elapsed time from a monotonic clock. Show bounded progress. Early release, leaving the allowed region, interruption, lost focus or disabled state cancels the pending hold. Clear timers and invalidate old callbacks. Recheck eligibility at the commit boundary. Submit at most once even when a click follows release. After submission, display the actual result or pending status.

## Variants

Commit at elapsed time when clearly indicated, or arm at the threshold and require a valid release. In the latter case the user can still cancel while armed.

## Platform notes

Prefer platform gesture recognition. Verify a hold just short of the threshold, release at the boundary, backgrounding, repeated presses and competing gestures.

## Accessibility and performance

Offer a time-independent action with equivalent confirmation. Explain how to cancel and expose armed and pending states. Avoid per-frame announcements and replace animated fills with discrete feedback under reduced motion.

## Common confusions

A long press can open a menu or preview content. A confirmation authorizes a specific action. A filled ring measures contact time only.

## Related patterns

[Slide to Confirm](slide-to-confirm.md), [Press-slide Cancel](press-slide-cancel.md), [Button Loading](../../components/feedback/loading/button-loading.md).
