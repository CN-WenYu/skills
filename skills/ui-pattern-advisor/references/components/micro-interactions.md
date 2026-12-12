# Component Micro-interactions

Each visual behavior serves the real control below it. Use established components and state ownership before decorating them.

| Pattern | Behavior contract | Check |
| --- | --- | --- |
| Hover lift | On hover-capable devices, raise the visual layer slightly within a stable target. Keep a distinct keyboard focus style and ordinary touch activation. | Crossing the original edge never causes an enter/exit loop. Restore on exit or disablement and use a static cue under reduced motion. |
| Icon morph | Keep one control and transition its glyph between states such as menu and close. Bind the accessible action and expanded state to the actual panel. | Reverse mid-transition without duplicating a focus target. Show a legible endpoint with motion disabled. |
| Single selection transfer | Move one indicator between measured option bounds or retract and reveal it in sequence. Keep one selected option throughout a committed change. | Reverse quickly and verify the visual destination, selected value and accessible state agree. |
| Multi-select chips | Store a set of stable option IDs, derive count from set size, and reflow real labels | Rapid deselection, long multiline labels and duplicate activation never duplicate IDs or mismatch count |
| Removable tags | Delete by ID, commit data independently of leaving animation, and animate only the surviving layout | Consecutive deletion/undo and last-item deletion preserve identity and move focus to a neighbor/input |
| Caret suggestions | Locate the actual text insertion range; bind suggestions to query plus caret/context identity, and respect IME composition | Insert in the middle of a paragraph, scroll, wrap and return a delayed search without replacing the wrong range |
| Font-size ruler | Convert track position to bounded size/step, preview continuously, and commit one [undo transaction](../interactions/editing/undo-grouping.md) | Min/max, fast release and reversal produce the displayed value; one undo restores the initial size |
| Touch-position tilt | Derive a bounded tilt from contact position while preserving click/drag distinction | Four corners, stationary contact and cancelled press settle; reduced motion keeps ordinary press feedback |
| Tactile press or elastic outline | Apply depth, compression or outline deformation inside a stable hit area. The actual pressed state drives feedback | Keyboard activation, pointer exit and cancel settle correctly |
| Recording bar morph | Track permission, actual recording, cancel intent, stopped data, preview and explicit send separately | Denied permission never looks like recording; cancel stops the microphone and neither uploads nor sends |

A button-group-to-recording-bar [Container Transform](../motion/transitions/container-transform.md) changes presentation, not microphone or sending truth. [Autocomplete](selection/autocomplete.md) and [Combobox](selection/combobox.md) retain their normal semantics when suggestions follow a caret. [Expanding Tag Selection](selection/expanding-tag-selection.md) shows selected context; it is not another selection data model.

## Press scale and tilt glare

For press scale, compress the visual face around a stable origin and optionally deepen an inner shadow. Release from the current scale, including on rapid re-press. Respect [press cancellation](../interactions/direct-manipulation/press-slide-cancel.md). A visible depth change and a platform haptic are separate decisions.

For a 3D tilt with glare, map one contact point in the untransformed card bounds to bounded pitch, yaw and a clipped radial highlight. Choose a stable pivot and avoid measuring the transformed layer on each move. On touch, yield to scrolling and restore both layers together on release or cancellation. On pointer hover see [Glare Hover](../motion/attention/glare-hover.md). Keep focus visible, remove tilt under reduced motion and test rapid reversal at every corner.

Use [expressive status feedback](feedback/loading/README.md#expressive-status-feedback) when a recording surface also responds to live amplitude.
