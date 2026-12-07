---
id: components.input.ai-composer
name: AI Composer
name_zh: AI 对话输入框
kind: component
term_status: common-informal
platforms: [cross-platform]
aliases: [agent composer, ai chat composer, 智能体输入框]
tags: [input, ai, message, attachment]
confidence: high
last_reviewed: 2026-12-07
---

# AI Composer

## Definition

A message input combines a draft with optional attachments, model settings and other context for a single AI request.

## Problem solved

Keeps editable input and request options together so the user can see what will be submitted.

## Recognition cues

A text field and send action own a draft. Optional controls change the request's context, model or permissions.

## Use when

Use when at least one request option, such as an attachment, tool access or model choice, affects what the next submitted message can do.

## Avoid when

Use a simpler message input when there are no contextual controls. Hide infrequent options behind a named disclosure when the main writing area needs space.

## States and behavior

Keep draft text, attachment readiness, and request options separate from the active request. Snapshot the actual inputs and settings on submission. Respect IME composition and the product's Enter and newline behavior. Keep recoverable draft data through upload or send failures and show a retry path suited to the service. Allow stopping ongoing work only where the service supports it. Keep editable draft changes scoped to the next request.

## Variants

Compact draft, expanded multiline draft, attachment and context chips, and model settings in a nested popover.

## Platform notes

Use the project's existing text input, selection controls and attachment components. Preserve keyboard and touch access to collapsed options and account for the on-screen keyboard.

## Accessibility and performance

Name the composer and each action, expose attachment status and blocking errors, and keep focus usable when sending, canceling or retrying. The meaning of a control must survive reduced motion.

## Common confusions

Selecting a model or permission changes a request setting. Sending the draft commits the request. A configured permission and a runtime authorization can have different lifecycles.

## Related patterns

[Selection Controls](../selection/README.md), [Direct Manipulation](../../interactions/direct-manipulation/README.md), and [Task Feedback](../../interactions/tasks/README.md).
