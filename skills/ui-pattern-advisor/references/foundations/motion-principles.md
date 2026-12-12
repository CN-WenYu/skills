# Motion Principles

Motion earns its place by providing feedback, preserving spatial continuity, clarifying state, preventing a jarring change, or explaining an unfamiliar interaction. Decoration alone is not enough for frequently used UI.

Evaluate motion in this order:

1. Identify the user's action and the state change.
2. Decide whether motion adds information.
3. Preserve the spatial origin and destination of persistent objects.
4. Keep user-driven motion interruptible and continuous with gesture velocity.
5. Prefer transform and opacity for smooth rendering; avoid repeated layout work.
6. Shorten and simplify motion as interaction frequency increases.
7. Provide a reduced-motion form that keeps essential state feedback.

Do not prescribe a duration, curve, or spring value without considering element size, distance, platform conventions, input method, and existing product tokens.

## Turn a request into a motion specification

When a request describes a feeling, identify the visible symptom and the change that should resolve it. For example, a panel that feels heavy might lag behind the finger, travel too far after release or settle too slowly. Inspect those phases separately. Include only the decisions that affect the requested behavior.

| Decision | Specify |
| --- | --- |
| Subject and event | Which object persists, what activates it, who owns input, and what state changes |
| Geometry | Measured start and end, coordinate space, origin, affected properties and allowable ranges |
| Progress | Gesture mapping, threshold and release rule for direct manipulation, or delay, duration and easing for a timed change |
| Settlement | Destination, initial velocity, allowed overshoot, damping and stable end state where relevant |
| Interruption | Response to reversal, cancellation, repeated activation, changed geometry and removal |
| Delivery | Reduced-motion equivalent, alternate input, performance risks and a reproducible acceptance check |

Use a touch origin for local ripples, the actual trigger bounds for a [container transition](../motion/transitions/container-transform.md), and the control's stable center for ordinary compression. For keyboard activation use a real anchor such as the focused control. Label proposed values with units and their tuning purpose. Compare them against current tokens at the same distance, frequency and device load.

Choose easing for a known time course and a spring when release velocity or repeated retargeting matters. For a spring, check time to settle and peak overshoot together. For staggered entrances, bound total delay across the group. Shorten or remove ceremonial feedback on frequent actions. A change in input frequency can justify a direct update even if an isolated animation looks good.

## Coordinate related changes

Choose one source of progress for changes that explain the same event. Give each visual property a single owner. Derive bounded local intervals for different layers. Handle coincident endpoints by rendering the resolved state directly.

- **Shared progress.** For a collapsing title, normalize scroll distance between measured expanded and compact positions. Map title size, position and backing opacity from that value. At the same offset they must agree after scrolling in either direction.
- **Stages.** A compact panel can fade secondary content before its bounds contract. Tie availability and focus to the real state. Reverse each phase from its visible progress.
- **Layers.** Clip faster-moving artwork to a stable card and keep its label and hit area readable. Under reduced motion retain only the state change.
- **Path.** For a curved archive flight, map horizontal and vertical displacement from one clock with different curves. Recompute the endpoint if layout changes. Persist the action through its own data flow.
- **Live values.** Derive the slider thumb, track fill and displayed value from the same bounded value. For a gauge bind the pointer and reading to one model sample. Keep decorative deformation outside the value calculation.

Pause halfway, reverse, interrupt during settling and change the available space. Check for a jump, stale callback, duplicated action or mismatched readout. Under load, simplify auxiliary layers first and preserve input response. See [Interruptible Motion](../motion/behavior/interruptible-motion.md) and [List Entrance And Reflow](../motion/transitions/list-motion.md).
