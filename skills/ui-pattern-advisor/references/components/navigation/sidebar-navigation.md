---
id: components.navigation.sidebar-navigation
name: Sidebar Navigation
name_zh: 侧栏导航
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [side navigation, 侧边导航]
tags: [navigation, route, hierarchy]
confidence: medium
last_reviewed: 2026-11-04
---

# Sidebar Navigation

## Definition

A persistent side region links to destinations, often grouped by hierarchy.

## Problem solved

Supports navigation among many related sections.

## Recognition cues

Destination links show a route-derived current item and optionally expandable groups.

## Use when

Use for broad workspaces with enough horizontal space.

## Avoid when

Avoid narrowing the primary content to preserve a desktop sidebar on small screens.

## States and behavior

Current route, expanded groups, collapsed presentation, unavailable items; preserve route truth after refresh/back and keep the active child discoverable.

## Variants

Icon rail, labeled sidebar, and grouped navigation.

## Platform notes

A small-screen drawer can host the same destinations; choose its modality explicitly.

## Accessibility and performance

Provide names for icon-only links, keep long menus scrollable, and remove hidden children from keyboard traversal.

## Common confusions

Expansion state and route selection are independent; opening a group must not navigate implicitly.

## Related patterns

[Drawer](../overlays/drawer.md), [Tree View](../disclosure/tree-view.md).
