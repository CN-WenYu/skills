---
id: components.navigation.bottom-navigation
name: Bottom Navigation
name_zh: 底部导航
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [tab bar navigation, 底栏导航]
tags: [navigation, mobile, destination]
confidence: medium
last_reviewed: 2026-11-04
---

# Bottom Navigation

## Definition

A bottom region provides access to a small set of primary destinations.

## Problem solved

Makes frequent destination switching reachable on mobile.

## Recognition cues

Stable labeled destination controls sit above the bottom safe area.

## Use when

Use for peer top-level destinations in a touch-oriented application.

## Avoid when

Avoid mixing a create action into the destination state as if it selected a page.

## States and behavior

Derive current destination from routing, preserve appropriate per-destination state, and reserve content space above the bar. Handle keyboard appearance and back navigation.

## Variants

Fixed bar, floating dock presentation, and destination bars with a separately identified primary action.

## Platform notes

Use native destination-navigation behavior; website links do not automatically become tabs.

## Accessibility and performance

Keep labels and targets readable, account for safe areas, and ensure the final content item can scroll above the bar.

## Common confusions

A sheet exposes a local task; navigation selects a destination.

## Related patterns

[Bottom Sheet](../overlays/bottom-sheet.md), [Navigation selection](README.md).
