# Navigation And Destination Selection

| Task | Read | Deciding evidence |
| --- | --- | --- |
| Peer content panels | [Tabs](tabs.md) | Associated panel semantics, focus versus activation, switch latency |
| Small mutually exclusive scope or setting | [Segmented Control](../selection/segmented-control.md) | A value selector may need radio semantics rather than tabs |
| Hierarchical location | [Breadcrumb](breadcrumb.md) | Real ancestors, not visited-page history |
| Many grouped destinations | [Sidebar Navigation](sidebar-navigation.md) | Route-derived current item and readable main content |
| A small set of primary mobile destinations | [Bottom Navigation](bottom-navigation.md) | Stable destinations, safe area and preserved context |
| Ordered multi-step task | [Stepper Navigation](stepper.md) | Actual validation and dependent-step state |
| Bounded result pages | [Pagination](pagination.md) | Query identity, totals and back navigation |
| Find content and perform commands | [Command Palette](../commands/command-palette.md) | Real actions, permissions, parameters and IME-safe execution |

## Presentation Variants

These are descriptive visual arrangements, not new navigation semantics. Retain the canonical control's behavior.

| Variant | Use and behavior | Check |
| --- | --- | --- |
| Card navigation / bubble menu | Reveal real links from a recognizable trigger; measure longest label and available space; hidden links leave focus order | Open/close mid-transition and activate the intended destination on a narrow layout |
| Staggered menu | Stage visual entrance while one owner controls availability, dismissal and scroll locking | Reverse halfway without leftover overlay, scroll lock or inaccessible focus |
| Dock / floating dock | Derive neighbor scaling from distance to the pointer, keep layout/hit geometry stable, and provide ordinary touch links | Traverse slowly, stop, leave, then select; enlarged items must not cause feedback jitter |
| Hover preview | Associate preview assets with stable destination IDs and reject late asset callbacks | Cross several links quickly; displayed preview and activated destination stay matched |
| Moving active background | Derive one indicator from the real selected route/control and measured bounds | Deep link, back, long labels and rapid changes show one correct active state |
| Inline submenu | Keep group expansion separate from selected route; make active descendants discoverable | Collapse removes hidden links from traversal without changing the route |
| Top dropdown / mega panel | Group real destinations in a reachable anchored surface; use an appropriate smaller-screen disclosure | Pointer movement from trigger to panel does not dismiss it; keyboard and touch reach every link |
| Status badge | Derive count/unread state from actual data, including zero and failed refresh | No invented count growth or color-only unread state |

A create button embedded in navigation is an action, not a selected destination. Keep destination histories and reading positions intact; reserve space for fixed navigation so the final content remains reachable.
