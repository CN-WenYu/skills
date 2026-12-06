---
name: Translator App
rounded:
  action-notice: 0.375rem
spacing:
  action-notice: 0.75rem
components:
  action-notice:
    rounded: "{rounded.action-notice}"
    padding: "{spacing.action-notice}"
---

## Overview

This guide covers the history interface in the worked example. The [theme stylesheet](src/theme.css) owns the values used at runtime. The YAML records its shared notice radius and padding for design tools.

## Components

For retryable list actions and field validation, follow the [history feedback guidance](docs/design-system/history-feedback.md) for when to reuse `.action-notice` and where feedback belongs.
