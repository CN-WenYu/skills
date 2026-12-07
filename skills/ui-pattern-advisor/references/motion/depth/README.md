# Spatial Card Arrangements

These descriptive arrangements share a browsing contract. Keep stable card IDs and order, separate browse/drag/select/enter-detail/return, distinguish click from drag, and restore selection and camera/scroll position on return. Hide or simplify motion when reduced motion is requested without hiding destinations. Prefer a direct list/grid for dense work, many objects or constrained devices.

| Arrangement | Use and geometry boundary | Check |
| --- | --- | --- |
| Fan spread | A small ordered set fans around a meaningful pivot; overlapping cards retain reachable targets | Both ends remain selectable and repeated opening does not reorder data |
| Depth stack | Separate a small set in depth, with explicit visibility/hit handling for rear cards | Selecting a rear card opens that object; detail text does not inherit perspective distortion |
| Cylinder | A cyclic collection wraps continuously; retain a direct selection route and stable ID-to-angle mapping | Complete one revolution, reverse, and distinguish release-to-select from drag |
| Sphere | An exploratory collection supports spatial browsing and a stable selected item | Vertical/horizontal exploration remains reachable; background rotation does not drag reading content |
| Helix | Ordered content follows a spiral with clear bounds and restorable progress | Reach first/last items and return from detail halfway through without reset |
| Wave grid | Related cards respond with a propagated phase while their reading state can settle | Column or item-count changes preserve identity; stopping input leaves readable still content |

[Layered Parallax](layered-parallax.md) adds relative depth movement, not new navigation semantics. A transform-based 2.5D layout cannot reveal unknown back surfaces; true geometry/camera/material needs must be established before claiming full 3D. Content remains accessible independently of perspective.

## Browsing and detail variants

A ring, curved deck, hanging row, tunnel or shelf can expose one focused item through turn, lift, pull or flip. Preserve a direct list or grid for navigation, including recovery destinations on an error page. Keep the active card identifiable when peers blur or turn away. Make labels and detail actions available through focus and touch, and retain selection across ring-to-grid changes. In media browsing, a pulled cover previews an item and an explicit player owns actual playback.
