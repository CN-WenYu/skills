# Adaptive Bottom Sheet Detents

Use this [Bottom Sheet](bottom-sheet.md) variant for a surface with useful resting heights, such as a compact place summary above a map and an expanded scrolling detail view. Prefer the project's native sheet, measured detents and nested scrolling. Apply the decisions below only where the product controls them. A short confirmation may need just one fitted height.

## Derive the available heights

1. Measure the usable vertical span at the final width. Account once for safe areas, keyboard occlusion and required clearance, including insets already consumed by the host.
2. Measure the header, handle, actions, padding and natural body height. Cap their total at the usable span. Give overflow to a scrollable body. For virtualized or unbounded content, use a bounded viewport without measuring every row. Avoid feeding the animated frame back into the measurement.
3. Offer a compact stop only if it exposes a useful summary and a way to expand. Add intermediate stops for distinct tasks. Clamp stops to usable heights, sort them and merge indistinguishable stops. If essential controls cannot fit, allow them to scroll into reach or choose a larger surface.
4. Keep stable stop identities such as summary and detail. Recompute on async content, font, width, rotation or keyboard changes. Preserve the chosen stop when valid, otherwise choose a reachable replacement that keeps focused content accessible. Rebase an active drag at the current contact and visible height.
5. During settling, compare both the target identity and its measured height after each recomputation. If the target disappears or its height changes, invalidate the old completion and retarget from the current visible height to the newly resolved height.

## Assign the drag

Track height and velocity in the same coordinate system, positive toward expansion. Keep the grab offset. A handle drag controls the sheet. For a body drag, follow platform conventions. In an expand-first design, upward travel expands the sheet and remaining travel scrolls the body. Downward travel first returns the body to its top, then moves the sheet. Transfer only unused travel and track velocity for the active owner. A list fling alone must never dismiss the sheet. Respect nested sliders, text selection and [axis arbitration](../../interactions/direct-manipulation/gesture-axis-lock.md).

Track travel directly between stops. Beyond a hard limit, clamp the logical height and optionally apply diminishing, bounded [resistance](../../motion/physics/rubber-band-overscroll.md) to the presentation. Handle an allowed dismiss gesture as a separate action with its own threshold and protection for unsaved changes.

## Choose a target and settle

| Event | Decision |
| --- | --- |
| Slow release or pause before release | Choose the nearest valid height. Prefer the current stop on a tie and stabilize any preview near a midpoint. |
| Deliberate flick | Use recent signed release velocity. A one-stop policy picks the next height in that direction from the release position. Stay at the limit when no further stop exists and dismissal is unavailable. |
| Reversal before release | Update direction from the last motion. Drop stale peak velocity. Apply the slow rule if motion has stopped. |
| Outward pull beyond a bound | Return to that bound unless a permitted dismissal qualifies. Visual stretch contributes no extra distance to the decision. |
| Active drag cancelled or capture lost before release | Clear preview and tracking. Restore the starting stop within the current set. |

On the web, handle terminal events only for the active pointer. On `pointerup`, choose the target and end tracking before releasing capture. Ignore the ensuing `lostpointercapture` so the sheet settles at the chosen stop. A `pointercancel` or unexpected `lostpointercapture` during the drag cancels it once.

When skipping stops is intentional, prefer the platform's projected endpoint. A simple custom estimate is `height + velocity × horizon`, using height units per second and a bounded horizon in seconds. Clamp the projection to the available range and choose the nearest eligible stop in the flick direction. Keep dismissal outside this calculation. Tune the horizon and flick threshold against actual gestures.

For example, with measured heights of 260 and 520 points, releasing at 350 after a pause selects 260. An upward flick from 350 selects 520. If content shrinks to one fitted height, both gestures return to that height.

Use the same decision for [preview](../../interactions/direct-manipulation/predicted-snap-preview.md) and release. Start damping from the displayed position with compatible release velocity. On a new grab, take over at the visible height, invalidate the old completion and settle only once. Provide named expand, collapse and permitted close actions. Under reduced motion skip stretch and spring travel while keeping the same destinations.

Check short and overflowing content, crossed and removed stops, both scroll boundaries, keyboard appearance mid-drag, interruption during return, a cancelled dismissal and focus restoration after a real close.
