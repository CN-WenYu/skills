# List Entrance And Reflow

Start with a stable item ID, a committed collection and the current viewport. Classify each visible change as entering, leaving, persisting or moving. Preserve focus and the reading anchor across updates. Use the platform's existing diff and layout mechanisms.

| Change | Behavior | Check |
| --- | --- | --- |
| First batch | Use staggered entrance only when order matters. Start the first item immediately. Bound the last delay with a group budget and shorten or remove the stagger for large batches. | The last action is usable immediately even if the entrance would take longer. |
| Scrolling and reuse | Track seen IDs for the intended visit or query. Cancel the previous binding on recycled views. Give already seen items their final appearance. | Scroll away and back, then reorder. A reused row never inherits the previous occupant's opacity, timer or transform. |
| Insert or delete | Allocate the new slot or close the old gap in the destination layout. Move surviving rows to measured positions. An optional leaving snapshot is inert and cannot remove an item on completion. | Undo during exit, adjacent deletes, removal of the focused row and the last row leave the correct data and reachable focus. |
| Filter or switch layouts | Match persistent items across both layouts, preserve the visible anchor and animate only affected neighbors. Distinguish a filtered-out item from a deleted record. | Rapid changes and late data settle on the latest valid collection. |
| Bulk update | Limit work to useful visible changes. Prefer direct updates when motion impairs scanning. | Measure input latency and frame pacing with real row content and the largest expected batch. |

Keep action availability tied to data. If an item receives focus before appearing, reveal it immediately. Retarget from rendered geometry on interruption. For reduced motion, show the final layout directly and expose the change in text when needed.

Use [Container Transform](container-transform.md) for geometry, [Scroll Reveal](../attention/scroll-reveal.md) for visibility triggers, [Staggered Bulk Selection](../../interactions/selection/staggered-bulk-selection.md) for selection feedback and [Optimistic Update](../../interactions/tasks/optimistic-update.md) for recoverable pending writes.
