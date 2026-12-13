# Scroll And Navigation Interaction Selection

When selecting a tab or chip moves its strip, see [Auto-Center Selected Item](auto-center-selected-item.md). For scroll-linked navigation, choose from the content relationship and the user's reading task. Scrolling drives progress and visual motion explains structure.

| User task | Prefer | Key boundary |
| --- | --- | --- |
| Notice a section as it enters the viewport | [Scroll Reveal](../../motion/attention/scroll-reveal.md) | Entry starts a finite animation that can finish while scrolling is paused. |
| Introduce one focal product by progressively opening or assembling it | [Scroll-driven Opening](scroll-driven-opening.md) | One reversible reveal should lead into readable content. |
| Inspect a finite sequence horizontally while continuing vertical page progress | [Scroll-driven Horizontal Section](scroll-driven-horizontal-section.md) | The section must release at the real end and retain a non-scrubbed fallback. |
| Explain the internal structure of one product or system | [Scroll-driven Exploded View](scroll-driven-exploded-view.md) | Separate parts in a deliberate order without implying a false physical model. |
| Preserve recent cards as later cards overlap them | [Stacked Card Scroll](stacked-card-scroll.md) | Each card must remain identifiable and reachable. |
| Make a navigation transition follow a direct gesture | [Gesture-driven Transition](gesture-driven-transition.md) | Completion and cancellation follow distance, velocity, and platform gesture arbitration. |

Use one primary scroll-linked narrative per section. Keep text and semantic reading order independent of visual pinning, derive progress from measured section bounds, and make reverse scrolling reconstruct the same states in reverse.

Choose [navigation controls](../../components/navigation/README.md) for destinations and panels before selecting a presentation. Use [continuous layouts](continuous-layouts.md) for sticky summaries, linked titles, nonmodal inspectors, calendar entry, primary actions and cover-only paging. Read [cinematic and room navigation](experiential-navigation.md) only for an explicitly exploratory surface; it keeps real links and source/return context independent of scene effects.

## Current chapter indicators

Derive the current chapter from the reading position and use ordinary anchors for direct navigation. A marker can move along a decorative path while the text label and active state track the same chapter. Define ties when two sections intersect the viewport. Resize, reversed scroll and interrupted smooth jumps should settle on the correct chapter.
