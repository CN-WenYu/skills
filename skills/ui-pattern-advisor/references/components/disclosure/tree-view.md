---
id: components.disclosure.tree-view
name: Tree View
name_zh: 树形视图
kind: component
term_status: standard
platforms: [ios, android, web]
aliases: [hierarchical tree, 树形结构]
tags: [hierarchy, selection, disclosure]
confidence: medium
last_reviewed: 2026-11-04
---

# Tree View

## Definition

A navigable hierarchical collection with expandable nodes.

## Problem solved

Supports browsing and selecting objects in deep structures.

## Recognition cues

Nodes have stable identities, indentation, and independent expansion/selection states.

## Use when

Use when users need to navigate meaningful multi-level structure.

## Avoid when

Avoid imposing tree keyboard complexity on a simple short list.

## States and behavior

Collapsed, expanding/loading, expanded, empty, error; keep selection, checking, and expansion separate, support retry, and relocate focus when an ancestor collapses.

## Variants

Single or multiple selection, lazy-loaded nodes, and independent checkboxes.

## Platform notes

Use platform tree behavior; distinguish arrow-key navigation of visible nodes from selecting a node.

## Accessibility and performance

Expose level and expanded state; handle focus during virtualization and provide understandable names.

## Common confusions

A grouped sidebar can remain ordinary navigation links rather than a full tree widget.

## Related patterns

[Sidebar Navigation](../navigation/sidebar-navigation.md), [Accordion](accordion.md).
