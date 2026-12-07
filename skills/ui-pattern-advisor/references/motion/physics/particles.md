# Particle Interactions

These are expressive visual patterns, not status indicators by default. Establish the intended point field, prepared targets, rendering capability and fallback before implementation. Stable particle identity is required across frames and target changes.

| Mode | Contract | Check |
| --- | --- | --- |
| Local displacement and return | Nearby input displaces only the relevant points; each returns to its own prepared home position with bounded velocity | Approach, leave, re-enter and reverse without random identity changes or uncontrolled motion |
| Same-particle morph | Match one stable point set to prepared target shapes; define unequal counts, mapping and cancellation before transition | Switch targets rapidly and reach the newest target from the visible state, without resetting the cloud |
| Audio response | Real permitted playback/analysis data controls the response; pause/no input settles it | Pause audio and confirm movement quiets; denied playback/analysis never becomes fake reactive motion |

Expose understandable real controls and static content separately from the particle canvas. Clean up animation loops, input handlers, audio resources and large buffers when leaving. A measured point count and device budget determine renderer choice; do not add a GPU/3D dependency without the project's dependency authorization. Reduced motion, unavailable assets or constrained performance retain a usable static or direct presentation. Report simulated input separately from actual audio integration and measured performance.

## Ambient fields

Fixed textures, dot-matrix waves, character rain and animated particles around a scene can share a bounded field. Define source shape or grid, the affected region, recovery and idle behavior. Make pointer response optional. Keep the surface separate from reading and controls. A static frame must work when motion is reduced, the surface is offscreen or the renderer is unavailable.
