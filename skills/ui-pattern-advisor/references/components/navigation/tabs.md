---
id: components.navigation.tabs
name: Tabs
name_zh: 标签页
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [tab panels, 页签]
tags: [navigation, panel, selection]
confidence: medium
last_reviewed: 2026-12-13
---

# Tabs

## Definition

A linked set of controls selects one content panel within a shared context.

## Problem solved

Switches among peer views without losing the current task.

## Recognition cues

Each tab maps to a panel, with distinct focus and selected states.

## Use when

Use for closely related peer panels whose relationship remains clear.

## Avoid when

Avoid making every site destination a tab or forcing immediate activation when switching has substantial latency.

## States and behavior

Focused, selected, loading, available, empty, error; associate controls and panels, choose manual activation when needed, and isolate responses for rapid switches.

## Variants

Automatic or manual activation and scrollable tab strips.

Use [Auto-Center Selected Item](../../interactions/navigation/auto-center-selected-item.md) when activating a tab should bring neighboring choices into view.

## Platform notes

Use native tab semantics where applicable; route navigation may need links rather than a tablist.

## Accessibility and performance

Support appropriate directional keyboard navigation, readable long labels, and selected state beyond color.

## Common confusions

A segmented control can store a single value; a liquid indicator is only visual feedback.

## Related patterns

[Segmented Control](../selection/segmented-control.md), [Liquid Tab Indicator](liquid-tab-indicator.md).
