---
id: interactions.tasks.optimistic-update
name: Optimistic Update
name_zh: 乐观更新
kind: interaction-pattern
term_status: common-informal
platforms: [cross-platform]
aliases: [optimistic ui, optimistic mutation, 乐观界面更新]
tags: [feedback, pending, rollback, reconciliation]
confidence: high
last_reviewed: 2026-12-12
---

# Optimistic Update

## Definition

The interface reflects the user's intended change locally while a write awaits confirmation.

## Problem solved

Allows continued interaction with a likely, recoverable result despite network latency.

## Recognition cues

A favorite changes immediately. Refresh, rejection or a conflicting update can reconcile that local state with the authoritative record.

## Use when

Prefer for reversible, usually successful edits with stable identity, a recoverable baseline and a clear way to reconcile writes.

## Avoid when

Wait for confirmation when a false success has serious consequences, such as a payment, or a rejected edit cannot be recovered reliably.

## States and behavior

Track the last confirmed value or version and each outstanding intent per item. Derive the display from that baseline plus pending changes. Serialize writes per item or use supported conditional versions to prevent server reordering. Reconcile acknowledgments with the matching request and authoritative value. On rejection remove only that change, recompute valid later intents and explain what failed. Revalidate dependent edits before replay. Resolve unknown outcomes through status or refresh before unsafe retries.

## Variants

An explicit target state such as saved or unsaved can supersede an earlier intent. A relative toggle depends on prior state. For a new row reconcile the temporary identity with the server ID without displaying two copies.

## Platform notes

Use existing mutation, cache and persistence facilities. Check stale refreshes, retries and reconnects where supported. Ignoring an old response locally cannot control server write order.

## Accessibility and performance

Keep pending changes understandable without animation. Preserve focus, drafts and unrelated work on recovery. Announce consequential failures with a reachable remedy.

## Common confusions

Press feedback shows input acceptance. Optimistic UI changes the displayed data. Undo is a new operation after a committed change.

## Related patterns

[Obsolete Result Isolation](obsolete-result-isolation.md), [Partial Retry](partial-retry.md), [Drag-to-Reorder](../direct-manipulation/drag-to-reorder.md).
