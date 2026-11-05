---
id: components.selection.segmented-control
name: Segmented Control
name_zh: 分段控制器
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [segmented selector, 分段选择]
tags: [selection, mode, mutually-exclusive]
confidence: medium
last_reviewed: 2026-11-04
---

# Segmented Control

## Definition

A compact set of segments chooses one mutually exclusive value or view.

## Problem solved

Makes a small set of peer alternatives visible without opening a list.

## Recognition cues

Several labeled segments share one selected indicator.

## Use when

Use for a small fixed set of modes, scopes, or related views.

## Avoid when

Avoid treating a stored setting and content-panel navigation as the same accessibility role.

## States and behavior

Selected, focused, disabled; derive visuals from the true value and real segment measurements, and preserve relevant context when switching.

## Variants

Single-choice setting and peer-view navigation with the corresponding semantics.

## Platform notes

Use native segments when appropriate; choose radio-like or tab-like behavior from the actual function.

## Accessibility and performance

Keep long/localized labels readable and support selection without relying on color or a moving background.

## Common confusions

Tabs select associated panels; a segmented control may simply change a value.

## Related patterns

[Tabs](../navigation/tabs.md), [Select](select.md).
