# Visual Hierarchy And Grouping

Read when a screen is hard to scan, related content appears disconnected, or a visual treatment interferes with reading or interaction.

## Check What Draws Attention

1. Name the primary user task in the affected state and identify the information and action that should stand out.
2. Use a squint test or slightly blurred screenshot to spot the strongest blocks of size, contrast and density. Check those against the intended order. Check labels, reading order and action discoverability at normal size.
3. If task priority is still uncertain, use a short first-look check with a representative user. Ask what the screen is for and what they would do next. Treat each response as qualitative evidence and look for repeated confusion before drawing broader conclusions.
4. Compare using realistic copy, including actual localized text. If users miss an action because of its name, placement in navigation, or color contrast, address that cause.

## Group Conversations And Repeated Content

Use smaller gaps within a group and larger gaps between independent groups. For a conversation, tie attachments, status, artifacts and actions to their owning message or turn. Base spacing on the project's tokens, text line height and density. Check short and multiline messages, narrow screens, large text and right-to-left layout where supported.

Optically align icons with text while keeping the full action targets. When compensating for a control's internal padding, inspect its actual hit rectangle, adjacent controls, focus rings and clipping. Check that two neighboring controls remain independently operable.

## Choose Detail Treatments By Symptom

| Symptom | Try | Recheck |
| --- | --- | --- |
| A pill or capsule looks uneven despite equal padding | For a single-line pill with semicircular ends, try centering an end icon on the cap center, half the inner height from the logical edge. Account for empty space in the artwork. Tune the label gap against visible ink. | Check the rendered outline, stroke, asymmetric icons, long translations, text scaling and RTL. When text wraps or corners differ, reassess the shape. Area-based inset estimates cannot determine the final optical padding. |
| A counter or comparable numeric column shifts as digits change | Use tabular figures in the metric or numeric column and confirm that the active font supports them | Try different digits, digit counts, decimals, and localized signs or separators at the actual font size |
| A short heading leaves an awkward last line | Consider balanced wrapping when it improves the heading's reading rhythm | Compare real translation and zoom states with the ordinary wrap |
| Nested rounded surfaces look uneven | Where circular corners should be concentric and inset evenly, derive the inner radius from the outer radius minus the inset, floored at zero | Check border, padding and rendering together. Use the established shape tokens where geometry differs |
| An interface calls for continuous corners | Use the target design system's supported corner style. A squircle approximation and a platform's continuous corner can produce different silhouettes | Check the actual rendered shape, clipping and fallback at component sizes |
| Text on a translucent surface becomes difficult to read | Use a platform material or stable backing color with sufficient contrast. Use highlights and shadows where they clarify layer boundaries | Evaluate the lightest and darkest realistic backgrounds, disabled and focused controls, and an opaque treatment for reduced transparency or missing support |

For shadows and subtle boundaries, check whether users can still see control edges, focus, and state in high-contrast modes. Measure animated blur or other expensive effects in the intended environment when they appear to affect interaction. See [Design Context](design-context.md) for comparable review evidence.

## Image-led card collections

Align the primary image, name or mark and supporting description across cards. Keep important titles on a layer that stays legible under crop, parallax or slow zoom, and use a stable backing or static treatment where contrast varies. Check narrow layouts and long text. Preserve selection, link targets and readable labels when the art changes.
