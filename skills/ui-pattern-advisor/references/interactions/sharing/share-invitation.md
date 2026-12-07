---
id: interactions.sharing.share-invitation
name: Share Invitation
name_zh: 分享邀请
kind: interaction-pattern
term_status: common-informal
platforms: [cross-platform]
aliases: [invite panel, share and invite, 成员邀请, 分享与权限]
tags: [sharing, invitation, permissions, clipboard]
confidence: high
last_reviewed: 2026-12-07
---

# Share Invitation

## Definition

A sharing workflow invites recipients, manages allowed access roles, or copies a link for a resource.

## Problem solved

Helps users distinguish who can access a resource, what access they receive, and whether an invitation or copy action succeeded.

## Recognition cues

A resource identity is visible alongside recipients, permission choices and a send or copy action.

## Use when

Use when the user needs to grant access or obtain a link that can be shared with others.

## Avoid when

Use a simpler copy action when there is only a public link. Expose permission-management controls only where the current user can change access.

## States and behavior

Track recipient and role drafts, pending, confirmed and failed outcomes per submission. Use authoritative membership and permission data, including an invitation-pending state when supported. Keep link generation, link copying and inviting people as distinct actions. Report a successful copy only after clipboard confirmation. Retain recoverable drafts on failure. Retry failed recipients when the service supports safe retry, and reconcile unknown delivery outcomes before resending.

## Variants

Single recipient, multiple recipients, roles in place, and a copy-only link panel.

## Platform notes

Use existing permission models and platform clipboard behavior. A web clipboard denial should offer a usable way to select and copy the link.

## Accessibility and performance

Use named fields and status feedback that can be read by assistive technology. Keep focus with the active editor or confirmation target after validation errors. Reveal the access scope at the point of action.

## Common confusions

A copied URL is available to paste. Access still follows the link's configured scope and the server's permission state.

## Related patterns

[Modal Dialog](../../components/overlays/modal-dialog.md), [Selection Controls](../../components/selection/README.md), and [Task Feedback](../tasks/README.md).
