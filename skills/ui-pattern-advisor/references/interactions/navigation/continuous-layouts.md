# Continuous Layout Relationships

Preserve the identity and reading context of related regions while only the relevant part changes.

| Pattern | State and behavior contract | Check |
| --- | --- | --- |
| Overlapping sticky summary | Derive bounds from real cover/header geometry; preserve layout space and actual record/progress data as the summary sticks | Slow/fast/reverse scrolling does not jump content or place the summary behind navigation |
| Linked title | Derive changed spans from the same selected value as the form/preview, retaining unchanged text and focus | Rapid choices, long CJK and failed data updates never leave duplicate/stale title fragments |
| Nonmodal bottom inspector | Use a [Bottom Sheet](../../components/overlays/bottom-sheet.md) whose background preview remains intentionally interactive; no modal trap | Adjust a slider without dismissing the panel, interact with the background, then close with sensible focus |
| Calendar in-place entry | Bind entry to a real date ID, locale/time-zone contract and existing storage; cancelling commits nothing | Cross month boundaries and empty calendar cells; failure cannot write the wrong date or discard the draft |
| Primary action in navigation | Keep the action distinct from destination selection and preserve each destination's history | Fixed-bar clearance, back and keyboard navigation remain correct in every destination |
| Cover-only paging | Change the header item while preserving useful body content, vertical scroll and item identity; isolate pending images | Cancel a slow drag, fling, reverse repeatedly, reach bounds and fail image loading without changing the wrong content |

Use [Partial Text Transition](../../motion/transitions/partial-text-transition.md) for actual changed text and [Gesture Axis Lock](../direct-manipulation/gesture-axis-lock.md) when cover paging competes with page scrolling. Continuous layout does not authorize a new information architecture or replacement of unrelated regions.
