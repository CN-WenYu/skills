# History feedback

When a list action can be retried, prefer a persistent inline message next to that action. Reuse the `.action-notice` style and keep the retry control reachable while the error is displayed. Field validation stays beside the affected input.

The [theme stylesheet](../../src/theme.css) owns the error color, spacing, typography and corner radius. Use its semantic properties when extending action feedback. The [history requirement](../requirements/history.md) defines what retry must do.
