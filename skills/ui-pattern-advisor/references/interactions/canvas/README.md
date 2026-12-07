# Editable Canvas

Use for spatial editing, not merely a perspective card showcase. Keep document objects, camera, selection, temporary drag state and history distinct. Identity belongs to model objects; viewport coordinates are only a projection. Inspect existing storage and graph rules before adding behavior.

## Pan And Zoom

Store a world-to-view transform and its inverse. Convert all hit tests through that inverse, including container offset and page scroll. To zoom around the pointer, preserve the world point under that pointer and adjust camera translation accordingly. Clamp supported zoom; separate panning from object drag and browser scrolling. Provide non-gesture zoom/reset/navigation controls.

Check repeated zoom in/out around one object, an offset/scrolled container, and drag after zoom: the hit object and pointer anchor must not drift.

## Marquee Selection And Grouping

Define rectangle intersection or containment, modifier/additive rules, and grouping identity. Convert both corners into world space before testing. Selection is not a permanent group: grouping must preserve members' world geometry, and ungrouping must not lose objects. Respect locked/hidden objects and the existing history model.

Check all four drag directions, different zooms, adding to selection, moving a group and ungrouping without data loss.

## Connector Binding

Bind edges to stable node IDs and meaningful ports/anchors, not copied screen pixels. Recompute endpoints after node movement/resizing. Pending connection, valid target, committed edge, invalid target and cancellation are distinct states. Validate edge type/direction and cycles only according to the actual graph contract; node deletion follows explicit dependent-edge rules.

Check move/resize/zoom, rejected connections, cancellation and node removal. Cancel never creates an edge.

## Automatic Layout

Lay out the requested scope using actual node dimensions, graph dependencies and locked nodes. Preserve IDs and semantic order, include isolated nodes, and avoid moving unrelated objects during local organization. Keep the document mutation separate from any visual interpolation; one organization action follows existing undo grouping.

Check unequal node sizes, isolated nodes, a scoped subset and exact undo restoration. A visual rearrangement must not silently rewrite connections.

## Minimap Navigation

Project world bounds and the current viewport through one shared transform. Handle empty content, negative coordinates and changing extents. Clicking/dragging the minimap moves the camera, not document nodes; a viewport rectangle represents the actual visible region.

Check synchronization after pan/zoom/add/delete and repeated minimap navigation without accumulated drift. Provide named directional or reset alternatives.

## Recovery

Cancel temporary manipulation without committing partial document changes. Use [Undo Grouping](../editing/undo-grouping.md) for transactions and [State Snapshot](../editing/state-snapshot.md) for recoverable alternatives. Retain stable selection/focus through virtualization and show missing assets or load/save failures instead of pretending recovery succeeded.

## Resize Handles

Apply the same size constraints and opposite anchor in drag, keyboard steps and direct numeric input. Derive size labels, handles and guides from the current geometry. Record the committed dimensions at the start of the resize. Validate both axes before a single commit. On cancellation, restore the starting dimensions within the current constraints and clear temporary guides. Offer two dimensions as named inputs when pointer precision is insufficient.
