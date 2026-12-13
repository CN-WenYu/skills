# Selection Controls

Choose by semantics, not by the fact that an overlay appears below a trigger. "Dropdown" is an ambiguous visual description rather than one canonical control.

| User need | Pattern | Key distinction |
| --- | --- | --- |
| Choose one value from a bounded list | [Select](select.md) | The chosen value persists as form or setting state |
| Invoke an action from a compact list | [Menu](menu.md) | Items are commands, not a stored value |
| Choose or enter a value through one field | [Combobox](combobox.md) | Input and popup form one composite control |
| Receive suggestions while typing | [Autocomplete](autocomplete.md) | Suggestions assist text entry and may not constrain the final value |

Use [Expanding Tag Selection](expanding-tag-selection.md) only when selection exposes attached context. [Ripple Feedback for Related Switches](ripple-feedback-for-related-switches.md) explains dependency between nearby switches; it is not a replacement for normal switch feedback.

## Selection Variants

| Need | Contract | Check |
| --- | --- | --- |
| Grouped options | Retain one selection model and stable option IDs; group headings are not selectable values | Same-name options in different groups and disabled options remain distinct |
| Status picker or animated selected chip | Persist the actual selected value. Moving an indicator or a chosen chip follows that value | Verify keyboard selection, dismissal and failed persistence |
| Overflowing category chips | [Auto-Center Selected Item](../../interactions/navigation/auto-center-selected-item.md) can reposition the row on selection | Browsing the row preserves the active filter |
| Searchable symbol grid | Preserve option identities, labels and keyboard order. A folded edge can frame scrolling | Check clipped edge items, empty results and touch selection |
| Illustrative two-state switch | Keep a named on/off control and derive the decorative scene from the committed state | Keyboard, touch and reduced motion reach the same state |
| Search selection / typeahead | Choose Combobox versus Autocomplete from value constraints, respect IME composition, and isolate old search responses | Fast input, empty/error results and candidate confirmation do not commit an old option |
| Split action button | Give the primary action and menu trigger separate names and activation boundaries | The arrow opens choices without submitting; the primary part does not accidentally open the menu |
| Date range | Define locale/calendar, time-zone and inclusive/exclusive endpoints; validate disabled dates and partial input | Leap day, year boundary, cancellation and draft ranges do not commit unintended dates |
| Cascade | Bind children to stable parent identity; invalidate dependent selections when the parent changes, and expose loading/empty/error | Switching parent rejects old child results and leaves a recoverable valid path |
| Multi-tag picker | Store unique selected IDs, reflow labels and retain keyboard removal/focus | Duplicate selection, long tags and removing the last item preserve the correct value |
| Mega menu | Use grouped destination/action semantics and an anchored [overlay](../overlays/README.md), with touch/key access. Consider [Menu Aim](../../interactions/navigation/menu-aim.md) if pointer travel crosses sibling triggers | Moving into the panel does not dismiss it; narrow layouts keep real destinations reachable |

A [Segmented Control](segmented-control.md) is suitable for a small visible set of mutually exclusive values or views. [Command Palette](../commands/command-palette.md) adds searchable real commands and parameter collection. Neither is a reason to redefine every dropdown as a new canonical component.

Read [Coordinated Filters](coordinated-filters.md) when several controls update the same results.
