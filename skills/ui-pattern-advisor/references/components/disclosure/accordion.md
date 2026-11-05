---
id: components.disclosure.accordion
name: Accordion
name_zh: 手风琴
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [expandable sections, 折叠面板组]
tags: [disclosure, hierarchy, panel]
confidence: medium
last_reviewed: 2026-11-04
---

# Accordion

## Definition

A group of headings controls the visibility of associated sections.

## Problem solved

Lets users inspect selected details without displaying every section at once.

## Recognition cues

A heading button exposes an expanded state and its associated panel.

## Use when

Use for independently useful detail groups.

## Avoid when

Avoid hiding the primary task or forcing mutually exclusive expansion without a reason.

## States and behavior

Collapsed, expanding, expanded, collapsing; define single/multiple expansion, measure real content, remeasure async changes, and reverse from the current state.

## Variants

One section open, multiple open, and persistent expansion state.

## Platform notes

Use native disclosure or established accessible primitives when they match the product.

## Accessibility and performance

Associate heading buttons and panels, remove hidden descendants from focus traversal, and handle focus before collapsing its containing section.

## Common confusions

One disclosure controls one region; an accordion coordinates a group.

## Related patterns

[Disclosure](disclosure.md), [Tree View](tree-view.md).
