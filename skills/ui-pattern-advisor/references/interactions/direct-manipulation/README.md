# Direct Manipulation

Model the operation first, then choose axis arbitration, snapping, and decorative physics. All coordinates must use the same container/world transform, including scroll and zoom offsets.

| Operation | Contract | Check |
| --- | --- | --- |
| Drag and drop | Store the original position and pointer offset, identify valid targets, capture or track the active pointer, and commit only a valid drop | Outside release, invalid target and cancellation preserve the original data; repeated drops do not duplicate it |
| [Drag-to-Reorder](drag-to-reorder.md) | Stable item IDs and a prospective insertion gap; support varying heights, autoscroll and failed persistence recovery | Cross multiple items, reverse, cancel and fail saving without losing or duplicating items |
| Slider drag | Map the actual track bounds to min/max/step; clamp values in the domain and preserve the thumb offset | Negative values, endpoints, different steps, resizing and keyboard changes agree |
| Resize drag | Define each handle's active axes and opposite anchor, min/max bounds and any aspect lock | Passing a limit never flips the object; text reflows rather than stretching |
| Marquee selection | Specify containment versus intersection, replace versus add/toggle, and selection identity | Reverse direction and zoom/scroll offsets still select the intended objects |
| Drag to upload | Offer file input, validate permitted type/size/count, and track real per-file upload/result states | Invalid files, mixed success, cancellation and repeated drops remain understandable |

## Gesture Support

Use [Gesture Axis Lock](gesture-axis-lock.md) for competing scroll/drag directions, [Press-slide Cancel](press-slide-cancel.md) for a press with release/cancel semantics, [Velocity-based Slider Snap](velocity-based-slider-snap.md) and [Predicted Snap Preview](predicted-snap-preview.md) for a shared preview/commit target. [Interruptible Motion](../../motion/behavior/interruptible-motion.md) starts takeover from the visible state; [Rubber-band Overscroll](../../motion/physics/rubber-band-overscroll.md) is constrained visual resistance, not unbounded document movement.

Handle pointer cancellation, capture loss, outside release, extra pointers and view removal. Release locks/listeners and let a later gesture work normally. Preserve page scrolling outside the gesture's necessary region. Commit persistent data at the operation boundary, not every display frame. For continuous edits use [Undo Grouping](../editing/undo-grouping.md); node workspaces additionally need the [canvas coordinate contract](../canvas/README.md).
