# Overlay Motion

Use when motion should explain where an overlay came from, distinguish a layer change, or make a state transition easier to follow.

| Situation | Choose | Recheck |
| --- | --- | --- |
| A popover or menu is attached to a trigger | Use the placed panel edge nearest the trigger as the visual origin when scale conveys that relationship | The origin stays coherent when placement flips at a viewport edge |
| A dialog interrupts a task without a nearby anchor | Use the platform's modal transition or a brief change in opacity and scale if it helps convey the new layer | Content and backdrop settle together, with modal focus and dismissal handled by the surface |
| A drawer or sheet enters from an edge | Make the travel consistent with the edge or gesture that revealed it | Close and drag cancellation preserve orientation and the correct final position |
| Several related elements animate | Give the primary surface an immediate response and use overlapping or staggered movement only where it clarifies order | Actions become available with the state and the last element does not delay a frequent action |
| Shared tooltip moves across triggers | Retarget the bubble from its rendered bounds and bind text to the active trigger. Clip the text transition to the current bubble | On rapid hover changes, text, position and dismissal stay tied to the current trigger |

Translate subjective feedback into a specific change to origin, distance, duration, or easing. Use existing motion tokens and account for how often the overlay opens. Compare timing changes against the same content, trigger, input and viewport.

Keep dismissal semantics and focus correct when closing midway or reopening before exit completes. Use [Interruptible Motion](../../motion/behavior/interruptible-motion.md) when continuity matters. A reduced-motion form can use an immediate update or a brief opacity change while keeping the same state and access to controls. Check repeated activation and the surface's supported keyboard and dismissal paths, including focus restoration where applicable. For anchored surfaces, also check placement near a screen edge.
