# Image Material Effects

Choose from actual source assets and the required physical claim. A flat image cannot supply an unknown back surface or arbitrary real object geometry.

| Effect | Contract | Check |
| --- | --- | --- |
| Approximate relighting | Use prepared depth/normal information or an explicitly described approximation to change illumination | Light follows pointer/slider predictably, readable content survives, and unknown geometry is not claimed as recovered |
| Same-image glass lens | Sample the same registered image with bounded local color/UV distortion; preserve its identity | Drag across edges, resize and cancel; no switch to an unrelated photo or exposed blank sample |
| Image ribbon / woven strip | Partition the same material with coherent UV sampling and reversible unfolding | Reverse drag to reconstruct the original registration without swapped textures or seams |

Distinguish idle, direct input, settling, cancelled, and failed resources. Stop obsolete animation and release render resources on target change/unmount. Keep a static image with meaningful alternative text and non-pointer controls; no key action depends on hover. Use a renderer already supported by the project, explain approximation limits, and establish a performance budget before adding complex materials. Compare with [ordinary image interactions](../../interactions/media/README.md) before selecting a heavier effect.

## Choose by what the effect samples

Use a local mask or lens when the effect follows a pointer over an existing surface. A glass, ASCII or frost treatment samples the same content coordinates, preserves interaction through the overlay, and restores the underlying view on exit. Bounds, scroll, resize and reduced motion must leave the original content readable and operable.

Use an independent image or geometry for a refractive card, character silhouette or fluid object. Keep the object identifiable while displaced and settle when input ends. An animated metal highlight, rim beam, gradient or fluted background can provide a surface accent. Keep labels and focus indication readable even in its most reflective frame. Pause decorative motion outside the view and keep a static material option.

A whole-view distortion can bridge a real state change. Bind visual progress to the current destination and provide interruption and a direct readable transition. In onboarding, the effect follows the actual step state.

## Surface lighting

| Cue | Choose and verify |
| --- | --- |
| Spotlight | A pointer-following radial light brightens existing pixels. Use local coordinates and reset on exit. If it uncovers a different layer, use [Mask Reveal](../../interactions/media/mask-reveal.md). For a moving reflection see [Glare Hover](glare-hover.md). |
| Border Beam | Clip a traveling highlight to the outline. Preserve the independent focus ring, selection and error indicators across the entire pass. |
| Conic Glow | Rotate a gradient around the rim and optionally diffuse it behind the card. Keep the center clear. Avoid implying pending work on an idle control. |

Keep light layers out of hit testing. Check simultaneous effects at real display sizes, especially animated blur. Limit repeated motion, stop offscreen and switch to a static edge or base surface when reduced motion, rendering cost or contrast calls for it.
