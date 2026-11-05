---
id: components.commands.command-palette
name: Command Palette
name_zh: 命令面板
kind: component
term_status: common-informal
platforms: [ios, android, web]
aliases: [global command menu, 全局命令搜索]
tags: [commands, search, keyboard]
confidence: medium
last_reviewed: 2026-11-04
---

# Command Palette

## Definition

A searchable surface for finding content or executing real application commands.

## Problem solved

Provides a compact route to actions and destinations without browsing every menu.

## Recognition cues

Grouped results distinguish content from actions and may collect parameters in-place.

## Use when

Use when a product has enough real actions or content to benefit from a unified entry.

## Avoid when

Avoid fake commands, treating highlighted items as executed, or confusing ordinary text search with command execution.

## States and behavior

Closed, querying, results/empty/error, collecting parameters, executing, completed/failed; isolate old search results, retain inputs on failure, recheck permissions/object context on execute, and prevent duplicate submission.

## Variants

Direct commands, content results, and multi-step parameter collection in one panel.

## Platform notes

Use existing accessible overlay and result-list primitives; during IME composition let Enter and arrows serve candidate selection, and require a later explicit confirmation to execute.

## Accessibility and performance

Offer a clickable entry, valid active-item semantics and focus restoration. Closing the UI does not mean a backend operation was cancelled.

## Common confusions

A Menu lists actions; a Combobox provides input/list interaction; neither alone supplies the full command lifecycle.

## Related patterns

[Menu](../selection/menu.md), [Combobox](../selection/combobox.md), [Task feedback](../../interactions/tasks/README.md).
