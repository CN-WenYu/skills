# Loading Feedback

Choose loading feedback from what is known about duration and progress, and from whether existing content can remain usable.

| Situation | Preferred pattern | Why |
| --- | --- | --- |
| Progress is unknown and the wait is short | [Spinner](spinner.md) or [Indeterminate Progress](indeterminate-progress.md) | Shows ongoing work without inventing precision |
| A measurable fraction is available | [Determinate Progress](determinate-progress.md) | Communicates advancement and remaining work |
| A content layout is known before data arrives | [Skeleton Screen](skeleton-screen.md) | Preserves structure and perceived continuity |
| The user explicitly refreshes existing content | [Pull to Refresh](pull-to-refresh.md) | Connects the gesture to the refresh lifecycle |

Prefer keeping useful existing content visible. Do not replace stable content with a full-screen indicator merely because a background request started. Loading feedback must end in content, empty, error, cancellation, or retry rather than remaining indefinitely.

Use [Button Loading](button-loading.md) for one initiating action: stable width, real pending/result state, duplicate-activation protection and preserved input on failure. A full-page loader is justified only while no dependent page content is usable; repeated initialization should share real task state and release its overlay/focus when done.

Shimmer is a visual skeleton variant, not another task state. Keep it clipped and restrained, stop immediately when content is ready, and retain static placeholders under reduced motion. Linear and circular determinate indicators use the same trustworthy progress; a ring's geometry, displayed percentage and accessible value must agree at zero, midpoint and completion. Transfer completion may precede server processing and must not falsely announce overall success.

For stages, independently usable results, cancellation uncertainty and partial retries, read [Task feedback](../../../interactions/tasks/README.md) before choosing appearance.

## Expressive status feedback

Choose a static label or low-motion indicator when status changes frequently. Dot sequences, point fields, particle orbs and avatars can supplement actual idle, active, complete and failed states. Keep the label bound to the task and stop idle loops while hidden or under reduced motion. A dot or particle count can represent measured progress only when a trustworthy fraction is available.

An audio glow can show live input level from real, permitted capture or playback. Keep listening, processing, and speaking status distinct from amplitude. Silence, denied microphone access and disconnected input have separate states. Provide readable status with the glow disabled.
