---
id: components.input.one-time-code-input
name: One-Time Code Input
name_zh: 一次性验证码输入
kind: component
term_status: common-informal
platforms: [cross-platform]
aliases: [otp input, verification code input, 验证码输入框]
tags: [input, verification, form]
confidence: high
last_reviewed: 2026-12-07
---

# One-Time Code Input

## Definition

A field collects a short, single-use code and submits it for verification. It can present one field or show the characters in separate visual cells.

## Problem solved

Helps people enter or paste a received code, correct transcription errors, and recover from an expired or rejected attempt.

## Recognition cues

One logical code has a defined length and character set. Entry, submission, and verification outcome are distinguishable.

## Use when

Use when the service expects a short code, such as an emailed or texted sign-in, enrollment, or verification code.

## Avoid when

Use the credential control already supported for permanent passwords or passkeys. Avoid segmenting an arbitrary-length value.

## States and behavior

Keep a single logical value across typing, editing, paste and autofill. Enforce the service's format, retain leading zeros, and normalize separators only when the format allows it. Mark the attempt pending on submission. Assign each verification its own attempt ID, including retries of the same code under the same challenge. Apply success, invalid, expired or transport error only for the active attempt and challenge. Editing or resending invalidates the active attempt. Preserve a clear retry or resend path.

## Variants

Single field, visually segmented field, explicit submit, or auto-submit on completion when the product permits it. A shake or color change can supplement an error message.

## Platform notes

Use the platform's one-time-code autofill where supported. On web, expose one named input with appropriate autocomplete and a keyboard mode that matches the accepted characters.

## Accessibility and performance

Expose the field name, length and status in text. Pasting the complete code and editing from any position should work with a keyboard and assistive technology. Provide direct, readable pending and error states under reduced motion.

## Common confusions

Completing all cells makes a code ready to submit. The verification response establishes whether it is valid.

## Related patterns

[Stage Progress](../../interactions/tasks/stage-progress.md) and [Obsolete Result Isolation](../../interactions/tasks/obsolete-result-isolation.md).
