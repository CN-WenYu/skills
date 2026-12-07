# Component Micro-interactions

Each visual behavior serves the real control below it. Use established components and state ownership before decorating them.

| Pattern | Behavior contract | Check |
| --- | --- | --- |
| Multi-select chips | Store a set of stable option IDs, derive count from set size, and reflow real labels | Rapid deselection, long multiline labels and duplicate activation never duplicate IDs or mismatch count |
| Removable tags | Delete by ID, commit data independently of leaving animation, and animate only the surviving layout | Consecutive deletion/undo and last-item deletion preserve identity and move focus to a neighbor/input |
| Caret suggestions | Locate the actual text insertion range; bind suggestions to query plus caret/context identity, and respect IME composition | Insert in the middle of a paragraph, scroll, wrap and return a delayed search without replacing the wrong range |
| Font-size ruler | Convert track position to bounded size/step, preview continuously, and commit one [undo transaction](../interactions/editing/undo-grouping.md) | Min/max, fast release and reversal produce the displayed value; one undo restores the initial size |
| Touch-position tilt | Derive a bounded tilt from contact position while preserving click/drag distinction | Four corners, stationary contact and cancelled press settle; reduced motion keeps ordinary press feedback |
| Tactile press or elastic outline | Apply depth, compression or outline deformation inside a stable hit area. The actual pressed state drives feedback | Keyboard activation, pointer exit and cancel settle correctly |
| Recording bar morph | Track permission, actual recording, cancel intent, stopped data, preview and explicit send separately | Denied permission never looks like recording; cancel stops the microphone and neither uploads nor sends |

A button-group-to-recording-bar [Container Transform](../motion/transitions/container-transform.md) changes presentation, not microphone or sending truth. [Autocomplete](selection/autocomplete.md) and [Combobox](selection/combobox.md) retain their normal semantics when suggestions follow a caret. [Expanding Tag Selection](selection/expanding-tag-selection.md) shows selected context; it is not another selection data model.

Use [expressive status feedback](feedback/loading/README.md#expressive-status-feedback) when a recording surface also responds to live amplitude.
