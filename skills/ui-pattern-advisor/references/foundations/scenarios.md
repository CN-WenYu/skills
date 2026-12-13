# Find A Pattern From The Problem

Use this router when the task is described in ordinary language. Read one matching family guide, then the relevant canonical cards. For a known term, use the generated [catalog](../catalog.md).

| Task or symptom | Read first | Main decision |
| --- | --- | --- |
| A bottom drawer fits its contents, stretches and snaps higher or lower on release | [Adaptive sheet detents](../components/overlays/sheet-detents.md) | Content determines the available heights. Position and release velocity choose a stop after scroll handoff. |
| A sidebar should close past minimum width and reopen when dragged back | [Drag to collapse](../interactions/direct-manipulation/README.md#drag-to-collapse-and-reopen) | Different collapse and reopen thresholds, cancellation and reachable controls |
| The return key should say Next, Search or Send, or selecting a candidate sends a message | [Keyboard and field actions](../components/input/README.md) | Field purpose, IME ownership, focus and actual submission |
| A panel feels heavy or a title and background drift apart | [Motion specification](motion-principles.md) | Origin, input mapping, shared progress, phases and interruption |
| A favorite updates immediately and an earlier save fails | [Optimistic Update](../interactions/tasks/optimistic-update.md) | Which pending changes can be reconciled safely |
| Require a deliberate slide or a sustained hold to confirm | [Confirmation gestures](../interactions/direct-manipulation/README.md#confirm-an-action) | Travel or time, cancellation and the precise commit boundary |
| Rows replay on scroll, stagger too long or jump on deletion | [List entrance and reflow](../motion/transitions/list-motion.md) | Item identity, batch delay, visible layout and undo |
| A section fades in on entry | [Scroll Reveal](../motion/attention/scroll-reveal.md) | Finite entrance that finishes when scrolling stops |
| A logo strip loops by itself | [Marquee](../motion/attention/marquee.md) | Continuous travel, a seamless wrap and a way to stop |
| A pill looks uneven with equal padding, or grows into a panel | [Optical alignment](visual-hierarchy-and-grouping.md#choose-detail-treatments-by-symptom) or [Container Transform](../motion/transitions/container-transform.md) | End-cap geometry versus continuity of a changing surface |
| A card should feel pressed, lift on hover or tilt with a moving reflection | [Component micro-interactions](../components/micro-interactions.md) | Contact point, stable hit bounds, scroll and reset |
| A spotlight follows the pointer or a glow travels around a border | [Surface lighting](../motion/attention/image-materials.md#surface-lighting) | Local illumination, border beam or conic glow |
| A chart cursor snaps but the rolling value lags behind | [Chart Crosshair](../interactions/data-visualization/chart-crosshair.md) | Sample identity and immediate precise values |
| An amount should count up or roll like an odometer | [Numeric readouts](../motion/text/README.md#numeric-readouts) | Number interpolation, digit replacement and exact formatting |
| Waiting, no reliable percentage, a submit button spins | [Loading feedback](../components/feedback/loading/README.md) | Existing usable content, measurable progress and local versus page-wide scope |
| Long task, partial results, late responses or failed items | [Task feedback](../interactions/tasks/README.md) | Real stages, usable results, task identity, cancellation confirmation and bounded recovery |
| Paste a short sign-in code, handle a rejected code or request another | [One-Time Code Input](../components/input/one-time-code-input.md) | One editable code, challenge identity, verified result and resend recovery |
| Compose an AI message with attachments, model settings or tool access | [AI Composer](../components/input/ai-composer.md) | Inputs and settings for the next message, active request state and draft recovery |
| Invite recipients, select their role or copy a resource link | [Share Invitation](../interactions/sharing/share-invitation.md) | Resource and scope, distinct invite/copy outcomes and per-recipient recovery |
| Select text, then save a highlight or comment on that range | [Text Selection Annotation](../interactions/editing/text-selection-annotation.md) | Logical range, toolbar placement, committed annotation and undo |
| Explain an icon, report a result, warn or ask for confirmation | [Overlays and notifications](../components/overlays/README.md) | Description/status/alert/decision, anchor and modality |
| Peer views, grouped pages, steps or page numbers | [Navigation selection](../components/navigation/README.md) | Panel, value, route, hierarchy, sequence or bounded query |
| Tapping a category near the edge should slide it to the middle, or a preselected tab flashes at the start | [Auto-Center Selected Item](../interactions/navigation/auto-center-selected-item.md) | Center within bounds, preserve position across redraws and place direct entries immediately |
| Menu feels vague, search options or choose dates/tags | [Selection controls](../components/selection/README.md) | Commands versus stored values, query identity and dependencies |
| Hovering toward a submenu switches to a sibling before the pointer arrives | [Menu Aim](../interactions/navigation/menu-aim.md) | Panel placement, bounded pointer intent and independent keyboard/touch activation |
| Changing one filter blocks other changes, or chart selections and results disagree | [Coordinated filters](../components/selection/coordinated-filters.md) | Draft versus applied values, request identity and query scope |
| A menu or dialog appears from the wrong place, jumps on reversal or feels slow | [Overlay motion](../components/overlays/motion.md) | Anchor, timing, cancellation, focus and reduced motion |
| Unclear visual priority, crowded conversation, jumping counters, inconsistent corners or unreadable translucency | [Visual hierarchy and grouping](visual-hierarchy-and-grouping.md) | Intended reading order, perceptual grouping, typography and legibility |
| Expand details, a tree, sidebar, card or morphing container | [Disclosure and continuity](../components/disclosure/README.md) | Availability and focus before geometry or visual variants |
| A selected card changes size, or the same cards switch between list, grid and stack | [Container Transform](../motion/transitions/container-transform.md) | Stable item identity and visual anchors, with affected neighbors included in the layout transition |
| One photo grows while neighboring photos give it space in the same row | [Container Transform](../motion/transitions/container-transform.md) | Width is redistributed across distinct photos, with each item still reachable |
| Dates, assignees or priority chips crowd a list row title | [Stacked Metadata Disclosure](../components/disclosure/stacked-metadata-disclosure.md) | Title priority, information needed at a glance, and keyboard/touch disclosure |
| Drag, reorder, resize, adjust a slider or drop files | [Direct manipulation](../interactions/direct-manipulation/README.md) | Coordinate space, valid commit, cancellation and scroll arbitration |
| A split pane or sidebar stretches when its resize handle reaches a limit | [Elastic resize feedback](../interactions/direct-manipulation/README.md#elastic-resize-feedback) | Legal layout bounds, temporary visual resistance, and release or cancellation |
| Drag selects a region or edits nodes/connections | [Editable canvas](../interactions/canvas/README.md) | World/view transforms, stable objects, group/edge state and recoverable layout |
| Inspect chart ranges, points, series or details | [Data visualization](../interactions/data-visualization/README.md) | Selection scope, readable data, domain and navigation context |
| Drag a divider to compare aligned before-and-after images | [Image Comparison Slider](../components/media/image-comparison-slider.md) | Preserve intermediate positions for inspection and keep the divider aligned with the reveal |
| Theme reveal, bulk selection, deletion or linked switch feedback | [Catalog](../catalog.md) | Use the matching existing transition/selection/action card; visual completion is not business success |
| Magnetic, liquid, spring, collision or overscroll feedback | [Physical feedback](../motion/physics/README.md) | Input mapping, bounded response and stable settling |
| Compare images, reveal a layer, pixel/ripple effect or pointer trail | [Image interactions](../interactions/media/README.md) | Image relationship, useful outcome and actual input methods |
| Title entrance, scramble, writing, highlight or shrinking header | [Text motion](../motion/text/README.md) | Readability, shaping, semantic text and finite/reversible progress |
| Product opening, horizontal chapter, exploded view or stacked cards | [Scroll/navigation interactions](../interactions/navigation/README.md) | A finite measured story, reverse progress and an ordinary reading route |
| Cursors or guides assemble a readable page as the user scrolls | [Scroll-driven Opening](../interactions/navigation/scroll-driven-opening.md) | Partial progress can reverse, and content stays readable with the scene paused or static |
| Fan, depth stack, cylinder, sphere, helix or wave cards | [Spatial arrangements](../motion/depth/README.md) | Exploration value, stable identity, reachability and direct-layout alternative |
| Chips, removed tags, caret suggestions, size ruler, tilt or recording bar | [Component micro-interactions](../components/micro-interactions.md) | Real selection/edit/recording state and local feedback |
| Card/bubble/staggered menu, dock, hover preview or badges | [Navigation variants](../components/navigation/README.md) | Retain destination/action semantics and real route/data truth |
| Tune effects, undo one gesture or compare saved alternatives | [Reversible editing](../interactions/editing/README.md) | Original, temporary edit, history transaction, preview and apply |
| Search real commands, collect parameters and execute | [Command Palette](../components/commands/command-palette.md) | IME-safe confirmation, permissions/context recheck and no duplicate action |
| Sticky summary, linked title, calendar entry or header-only paging | [Continuous layouts](../interactions/navigation/continuous-layouts.md) | Preserve the affected object's identity, background work and reading position |
| Peel or place a sticker, open a letter or print a result receipt | [Paper selection](../interactions/media/paper-interactions.md) | Reveal versus placement, occlusion, real result and persistence/export |
| Cinematic portfolio or navigable room | [Experiential navigation](../interactions/navigation/experiential-navigation.md) | Direct/2.5D/3D evidence, meaningful links and return context |
| Responsive particles, same-point morph or audio-reactive cover | [Particles](../motion/physics/particles.md) | Stable point IDs, prepared targets, actual audio and bounded rendering |
| Relight an image, add a lens or unfold an image ribbon | [Image material effects](../motion/attention/image-materials.md) | Same-source registration, available asset information and honest approximation |
| Bend, refract or recolor a surface, view or object without changing its purpose | [Image material effects](../motion/attention/image-materials.md) | Identify what the effect samples and preserve readability and the underlying controls |
| Whole-surface design, reference-to-code, mobile overflow or targeted review | [Design context and review evidence](design-context.md) | Actual content, isolated defect, preserved accepted scope and comparable evidence |

## Select The Smallest Useful Combination

First establish user task and actual state. Choose the underlying semantic control or interaction, then an optional motion treatment. One controller owns each visual property. Do not add multiple feedback systems for the same change or force animation into frequent operational work. If no pattern improves the task or requested expression, keep the current behavior.
