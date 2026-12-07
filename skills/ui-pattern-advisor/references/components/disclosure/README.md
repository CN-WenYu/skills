# Disclosure And Shape Continuity

Choose availability semantics before motion: [Disclosure](disclosure.md) owns one region, [Accordion](accordion.md) coordinates headings/panels, [Tree View](tree-view.md) owns hierarchy, and [Container Transform](../../motion/transitions/container-transform.md) explains geometry between related states.

| Need or variant | Contract | Check |
| --- | --- | --- |
| Dropdown expansion | Use [Menu or selection semantics](../selection/README.md), anchor to the real trigger, flip or scroll when constrained | Internal clicks, edges and reverse opening do not misfire |
| Card expansion | Preserve object ID; distinguish in-place reflow from an overlay/detail destination; use real readable content | Return reaches the same object even after scrolling or source removal |
| File group preview | Separate preview and persistent expansion. Bind file actions to real file IDs and display additions from actual state | Hover, focus and touch expose the same files. Closing preserves selection and keeps focus reachable |
| Sidebar expansion | Choose either covering or pushing content, keep icon targets stable, reveal labels when there is space | Repeated changes do not accumulate offset or squeeze text into unreadable strips |
| Radial menu | Lay out named actions within available angles/radius; distinguish click from drag selection and offer a linear alternative | Opening near every edge remains reachable; cancelling executes nothing |
| Circle to pill / pill to card | Keep the action/object identity; measure destination bounds and reveal text at its actual size | Long labels and reversing mid-expansion preserve the final intended state |
| Compact to expanded | Change presentation without restarting the underlying task or duplicating handlers | Repeated toggles do not duplicate requests or active playback |
| Corner-radius morph | Keep background, border, mask and shadow on coherent geometry | No exposed corners or duplicate outlines at intermediate progress |
| Size change / content reflow | Measure real content, animate geometry without deforming glyphs, then release temporary size constraints | Async text, font loading and wrapping do not crop content or invert semantic order |
| [Stacked metadata disclosure](stacked-metadata-disclosure.md) | Give the row title priority and expose secondary chips through a dedicated disclosure | Keyboard and touch can show and dismiss the details while title and primary action remain reachable |
| Reverse collapse | Resume from the current visible state and manage focus before hiding the active region | Close then reopen halfway without a jump or hidden focus |

Do not add a second controller to a property already owned by layout or a gesture. Reduced motion changes the transition, not which content or action is available.
