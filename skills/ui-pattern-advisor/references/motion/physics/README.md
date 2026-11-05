# Physical Feedback

Choose a physical cue only when it explains input, boundaries, continuity or a requested expressive surface. Semantic task state remains the source of truth.

| Need | Read | Boundary and check |
| --- | --- | --- |
| Attraction near a target | [Magnetic Attraction](../attention/magnetic-attraction.md) | Repeat approach/leave across targets without jitter; visual attraction and the valid committed drop agree |
| Speed changes apparent material | [Velocity-driven Deformation](velocity-driven-deformation.md) | Different speeds produce different bounded deformation; stopping and reversing recover without stretched text |
| Nearby items respond to contact | [Collision and Spring Response](collision-and-spring-response.md) | Multi-object and edge collisions settle; restore from background without explosive time steps |
| Resist a scroll edge | [Rubber-band Overscroll](rubber-band-overscroll.md) | Both boundaries recover with no drift and no conflict with refresh |
| Local image waves | [Ripple Distortion](ripple-distortion.md) | Keep controls/readable details stable and provide a non-distorted result |
| A field of stable points reacts or changes shape | [Particle interactions](particles.md) | Identity, finite recovery, real audio data and a bounded rendering budget |

[Center-focus Scaling](../attention/center-focus-scaling.md) uses the distance to the visible center without feeding scale back into its own layout measurements. [Liquid Tab Indicator](../../components/navigation/liquid-tab-indicator.md) follows actual selected bounds and interruptible motion. For continuous input follow the input directly; automatic settling starts from the current state. One controller owns a property at a time.
