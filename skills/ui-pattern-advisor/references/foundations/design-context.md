# Design Context And Review Evidence

Read when an interaction decision depends on a whole-surface brief, a reference image, responsive behavior or review evidence.

## Whole-surface Context

Establish the user's main task, actual content, design tokens, typography, components, platform and important states. Keep a small shared set of design rules and semantic structure before selecting local interactions. Include loading, empty, failed, denied and successful states where real operations require them. Build coherent parts using actual content; finish assets, responsive behavior and accessibility in the same product world.

## Reference To Implementation

Inspect the accessible reference rather than inferring its contents from a URL. Separate layout, typography, color, material, assets and interaction from brand-specific details. A concept image suggests direction, not functional state. When alternatives are requested, make distinct comparable directions rather than one collage; preserve accepted content and direction during local revisions. Back-office work should reuse the component/theme system. Break images into legitimate assets and real semantic controls; do not use a full-page bitmap with transparent hotspots as the product.

## Responsive Diagnosis

Compare the same content/material at the affected and previously working widths. Find the actual overflowing, obscured or compressed element. Derive breakpoints from content failure and established tokens, not device labels alone.

| Observation | Inspect or change | Do not hide the defect with |
| --- | --- | --- |
| Narrow cards / crowded columns | Minimum readable card size, column count, gaps and content priority | Uniform page scaling or illegibly small type |
| Horizontal page overflow | Fixed/min widths, unbreakable content, margins and positional offsets | Root overflow clipping that removes content |
| Cropped image subject | Aspect ratio, intended crop and focal position | Distortion or silently substituting another image |
| Clipped heading/tags | Wrapping, height constraints and identifiers' break policy | A universal fixed line count |
| Side navigation dominates | Preserve core search/content/actions and select a usable compact navigation | Keeping a desktop sidebar at any cost |
| Essential action depends on hover | Provide a discoverable touch/key action and suitable targets | Requiring a guessed long press |

Local table/code/timeline scrolling may be valid; not all overflow should be forbidden. Preserve search/filter selection, route, focus and scroll through layout changes. Account for keyboard, safe areas, fixed bars and the actual modality of overlays. Check the affected breakpoint on both sides and the previously working layout. Add devices/orientations only when in scope and authorized.

## Review And Targeted Refinement

Report location/state, observed evidence, effect on the main task, smallest useful change and a way to recheck it. Separate functional/content defects from hierarchy recommendations and taste. Do not manufacture findings or equate an unfamiliar aesthetic with an error. Preserve accepted assets, copy, behavior and unrelated regions; compare the same content on the same entry/detail/return path after changes.

For visual refinement, capture the affected state at comparable widths, themes and content before and after. Record which action or information should be easier to find. Inspect competing accents, badges or repeated containers for the attention they consume. Keep expressive treatments where they support the content or brand. If the task path and visual priority already work, report that finding. For a requested restyle, compare key links, controls and form behavior as well as appearance.

Use [Visual Hierarchy and Grouping](visual-hierarchy-and-grouping.md) when diagnosing visual emphasis, message spacing, text rhythm or surface treatments.

Read-only advice remains read-only. Implementation and verification follow the current user/project authorization; available browser/device tools do not grant consent. Report static review, builds, local tests, browser interaction, synthesized input and physical-device/visual evidence separately. Screenshots show appearance, not a completed gesture; viewport simulation is not Safari or native-device evidence. Preserve recoverable changes and revert only the requested task's differences.
