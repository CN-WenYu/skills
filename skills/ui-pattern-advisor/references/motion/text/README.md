# Text Motion

Use for selected headings or changed text, not entire reading surfaces by default. Keep one semantic readable text and preserve grapheme clusters, ligatures and connected scripts. Decorative clones do not add repeated accessible text. Wait for real font/layout geometry; remeasure on wrapping or size changes. Under reduced motion, expose the final readable content immediately.

| Mode | Use and state contract | Check |
| --- | --- | --- |
| Split entrance | Animate valid word/line/grapheme units while preserving layout and connected shaping | Long headings, font load, CJK, emoji and reflow have no broken units or duplicate reading |
| Blur reveal / focus | Begin mildly obscured and settle promptly to crisp real text | No persistent blur, clipped glow or repeated entrance timers |
| Text scramble | A finite decorative decode reaches the exact real string; replace/cancel stale runs | Repeated starts and leaving the page never leave corrupted text |
| Typewriter | Reveal grapheme-safe content with a way to finish or skip; long reading content remains directly available | CJK, combined characters and emoji stay intact; no stacked timers |
| Gradient shimmer | A restrained finite lighting pass preserves base contrast in every theme | Failed effect/rendering leaves readable text rather than transparent glyphs |
| Text mask reveal | Reveal measured lines/words without scaling glyphs; account for descenders and punctuation | Multiple lines and resizing do not crop the true string |
| Stroke writing | Use legitimate outline geometry where available and retain semantic text | Missing paths/fonts preserve a readable fallback and a correct final shape |
| Scroll highlight | Derive emphasis from measured reading progress and reverse it with scroll | Stop midway without automatic completion; reverse without text displacement |
| Image-filled text | Clip the intended image within glyphs and retain fallback color/contrast | Image failure, narrow layout and every required theme remain readable |
| Shrinking header | Preserve heading identity, content space and navigation clearance while approaching the compact state | Reverse scroll restores it without a jump or covering links |

For an actual data change use [Partial Text Transition](../transitions/partial-text-transition.md): unchanged spans stay stable, the last real value wins, and decorative interpolation is not data. A scramble is not encryption and a typewriter is not proof of streamed server output.

## Numeric readouts

Count Up interpolates a number toward a known target. An odometer rolls digit glyphs to a formatted value. Use either sparingly for an occasional metric change. Preserve the actual value for copying and accessibility. Format signs, separators, decimals and units consistently. Reserve space for digit count changes. On interruption use the latest target, cancel older runs and show the exact formatted result.

During [chart inspection](../../interactions/data-visualization/chart-crosshair.md), update precise values immediately. Avoid counting through invented readings. With reduced motion show the final number directly. Check a sign change, a carry across digits and a rapid sequence of updates.

## Selection feedback

Decorative marks may grow around the actual text range while selection changes. Use rendered range geometry and preserve native selection and copying. Recompute after reflow and remove decorations when the selection clears. For a persistent highlight or comment, read [Text Selection Annotation](../../interactions/editing/text-selection-annotation.md).
