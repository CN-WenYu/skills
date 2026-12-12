# Overlays And Notifications

Choose from the message purpose, required action, anchor and modality; an appearing box is not a semantic category.

| Need | Read | Boundary |
| --- | --- | --- |
| Supplementary description | [Tooltip](tooltip.md) | No essential instructions or interactive content |
| Contextual detail or a small task | [Popover](popover.md) | Choose focus behavior from actual contents |
| Invoke a command | [Menu](../selection/menu.md) | A stored value belongs to selection controls |
| Necessary isolated decision | [Modal Dialog](modal-dialog.md) | Background unavailable only for the real modal task |
| Side details, navigation, or editing | [Drawer](drawer.md) | Overlay/pushing layout and modality are independent choices |
| Bottom contextual controls | [Bottom Sheet](bottom-sheet.md) | Coordinate content scrolling, detents, sliders and keyboard |
| A bottom panel fits content, stretches at its limits or snaps on release | [Adaptive sheet detents](sheet-detents.md) | Measured heights, scroll ownership, release velocity and dismissal policy |
| Ordinary result confirmation | [Toast](../feedback/toast.md) | No stolen focus or disappearing critical information |
| A condition requiring continued visibility | [Inline Alert](../feedback/inline-alert.md) | Visual naming does not determine announcement urgency |

Verify only the chosen surface and directly affected behavior: open at viewport edges, enter real content, dismiss/cancel, restore focus, handle anchor removal, and repeat activation. Nested surfaces give dismissal and focus to the active layer. Unknown or failed work never produces success merely because its notification animation completed.

Read [Overlay Motion](motion.md) when choosing or diagnosing how the surface appears, exits or reverses.
