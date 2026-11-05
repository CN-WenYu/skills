---
id: components.navigation.stepper
name: Stepper Navigation
name_zh: 步骤导航
kind: component
term_status: common-informal
platforms: [ios, android, web]
aliases: [wizard steps, 步骤条]
tags: [navigation, form, validation]
confidence: medium
last_reviewed: 2026-11-04
---

# Stepper Navigation

## Definition

A control represents and optionally navigates an ordered task sequence.

## Problem solved

Shows where a multi-step task stands and which steps can be revisited.

## Recognition cues

Steps distinguish current, complete, unavailable, and error states.

## Use when

Use for sequential forms or workflows with meaningful dependencies.

## Avoid when

Avoid inferring business completion from a decorative animated indicator.

## States and behavior

Unstarted, current, validating, complete, error; retain entered data on back navigation, enforce real prerequisites, and invalidate dependent steps when earlier input changes.

## Variants

Read-only progress, navigable wizard steps, and optional branches defined by the product.

## Platform notes

Use an ordered structure and the actual navigation model; not every stepper is a tab control.

## Accessibility and performance

Expose current position and errors textually; move focus to actionable validation feedback.

## Common confusions

A numeric increment/decrement control is also called a stepper but is a different component.

## Related patterns

[Spring Stepper Progress](../feedback/spring-stepper-progress.md), [Stage Progress](../../interactions/tasks/stage-progress.md).
