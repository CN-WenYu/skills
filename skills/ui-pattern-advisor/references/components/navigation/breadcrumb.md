---
id: components.navigation.breadcrumb
name: Breadcrumb
name_zh: 面包屑导航
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [breadcrumb trail, 层级路径]
tags: [navigation, hierarchy, location]
confidence: medium
last_reviewed: 2026-11-04
---

# Breadcrumb

## Definition

A path showing the current location within an information hierarchy.

## Problem solved

Provides orientation and reachable ancestor destinations.

## Recognition cues

Ancestor links precede a clearly identified current item.

## Use when

Use for meaningful nested content and direct-link entry.

## Avoid when

Avoid presenting arbitrary browsing history as a structural hierarchy.

## States and behavior

Derive the path from the current object and route; handle renamed or unavailable ancestors and accessible expansion of truncated middle segments.

## Variants

Full path and collapsed middle ancestors.

## Platform notes

Preserve the platform navigation role and real destinations; the current page need not be a misleading link.

## Accessibility and performance

Name the navigation region and distinguish the current location without depending on separators being spoken.

## Common confusions

A back action follows navigation history; breadcrumbs represent hierarchy.

## Related patterns

[Navigation selection](README.md).
