# Direct Manipulation

Model the operation first, then choose axis arbitration, snapping, and decorative physics. All coordinates must use the same container/world transform, including scroll and zoom offsets.

| Operation | Contract | Check |
| --- | --- | --- |
| Drag and drop | Store the original position and pointer offset, identify valid targets, capture or track the active pointer, and commit only a valid drop | Outside release, invalid target and cancellation preserve the original data; repeated drops do not duplicate it |
| [Drag-to-Reorder](drag-to-reorder.md) | Stable item IDs and a prospective insertion gap; support varying heights, autoscroll and failed persistence recovery | Cross multiple items, reverse, cancel and fail saving without losing or duplicating items |
| Slider drag | Map the actual track bounds to min/max/step; clamp values in the domain and preserve the thumb offset | Negative values, endpoints, different steps, resizing and keyboard changes agree |
| [Resize drag](#elastic-resize-feedback) | Define each handle's active axes and opposite anchor, min/max bounds and any aspect lock | Passing a limit never flips the object; text reflows rather than stretching |
| Marquee selection | Specify containment versus intersection, replace versus add/toggle, and selection identity | Reverse direction and zoom/scroll offsets still select the intended objects |
| Drag to upload | Offer file input, validate permitted type/size/count, and track real per-file upload/result states | Invalid files, mixed success, cancellation and repeated drops remain understandable |

## Elastic Resize Feedback

For a bounded split pane, drawer, or sidebar, keep the previewed layout size and any eventual commit within the legal range. If elastic feedback clarifies the limit, apply diminishing resistance to a visual edge or handle after the limit is reached. Within bounds the resize tracks input directly. On release, commit a legal size and settle the visual edge from its current position. On cancellation, restore the starting size clamped to the current bounds.

Check both limits, releasing outside, reversing back into range, and grabbing the handle again while the edge is settling. Verify that cancellation restores a legal size when the container shrinks during a drag. Offer keyboard resizing from a focusable handle, with its current value and bounds exposed. Under reduced motion, show the clamped size directly and preserve the same resize and cancellation behavior.

An elastic handle may become prominent on proximity or focus, then bend in the drag direction. Keep its hit area and focus indication available before it animates. Use the bounded size for layout, keyboard values and persistence. Let only the visual handle or edge extend past the boundary.

## Drag to collapse and reopen

For a pane that explicitly supports collapse, track the raw proposed width separately from the clamped layout. Normalize the drag direction for the pane edge and writing direction. Resize directly above the minimum. Below it, hold the minimum until the raw width passes a lower collapse threshold. Preview the collapsed state and keep tracking the same pointer even if the pane disappears.

Reopen only when the raw width reaches a higher threshold, such as the usable minimum. Between thresholds, retain the previous state. This hysteresis lets a user reverse before release without flicker. Tune the gap for the actual travel available. Ensure both thresholds are reachable. Snap only the state change and let direct tracking resume without a jump.

On release commit the shown state and remember the last usable width for explicit reopening. On cancellation restore the starting state within current constraints. Keep a reachable toggle and keyboard resizing, expose the real expanded state and move focus out before hiding focused content. Test jitter around each boundary, drag back without lifting, capture loss, container resize and reopening from the keyboard.

## Confirm an action

Choose [Slide to Confirm](slide-to-confirm.md) for deliberate directional travel or [Hold to Confirm](hold-to-confirm.md) for sustained contact. A regular [Press-slide Cancel](press-slide-cancel.md) activates on an ordinary valid release. Preserve an equivalent accessible confirmation path.

## Upload And Constrained Drag Feedback

An attachment tile can fill or assemble with known upload progress. Distinguish uploading, confirmed, failed, cancellation requested and removed. Drive the tile from those states. An aborted local request can require reconciliation before the attachment is safe to retry.

For a tethered object, define the pivot, maximum reach and whether release triggers an action. Return or detach from the current visible position and expose the result through a reachable control.

## Gesture Support

Use [Gesture Axis Lock](gesture-axis-lock.md) for competing scroll/drag directions, [Press-slide Cancel](press-slide-cancel.md) for a press with release/cancel semantics, [Velocity-based Slider Snap](velocity-based-slider-snap.md) and [Predicted Snap Preview](predicted-snap-preview.md) for a shared preview/commit target. [Interruptible Motion](../../motion/behavior/interruptible-motion.md) starts takeover from the visible state; [Rubber-band Overscroll](../../motion/physics/rubber-band-overscroll.md) is constrained visual resistance, not unbounded document movement.

Handle pointer cancellation, capture loss, outside release, extra pointers and view removal. Release locks/listeners and let a later gesture work normally. Preserve page scrolling outside the gesture's necessary region. Commit persistent data at the operation boundary, not every display frame. For continuous edits use [Undo Grouping](../editing/undo-grouping.md); node workspaces additionally need the [canvas coordinate contract](../canvas/README.md).
