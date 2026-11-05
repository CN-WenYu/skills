---
id: components.navigation.pagination
name: Pagination
name_zh: 分页
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [pager, 页码导航]
tags: [navigation, data, query]
confidence: medium
last_reviewed: 2026-11-04
---

# Pagination

## Definition

A control navigates a collection with explicit page boundaries.

## Problem solved

Lets users reach and return to bounded portions of a dataset.

## Recognition cues

Page controls correspond to query state and a current page.

## Use when

Use when pages are meaningful and the data contract supports them.

## Avoid when

Avoid invented totals, inaccessible last-page states, or stale responses replacing a newer page.

## States and behavior

Loading, ready, empty, error; synchronize page/filter/query identity, reset or clamp after filtering, and handle deletion changing the last valid page.

## Variants

Page numbers, previous/next, and cursor-based forward/back navigation without invented numbers.

## Platform notes

Preserve actual URL or navigation history conventions when pages are shareable.

## Accessibility and performance

Name page links, expose the current page, and restore an appropriate reading and focus position.

## Common confusions

Infinite scrolling appends content; pagination changes a bounded result window.

## Related patterns

[Obsolete Result Isolation](../../interactions/tasks/obsolete-result-isolation.md).
