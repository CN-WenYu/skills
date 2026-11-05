# Image Material Effects

Choose from actual source assets and the required physical claim. A flat image cannot supply an unknown back surface or arbitrary real object geometry.

| Effect | Contract | Check |
| --- | --- | --- |
| Approximate relighting | Use prepared depth/normal information or an explicitly described approximation to change illumination | Light follows pointer/slider predictably, readable content survives, and unknown geometry is not claimed as recovered |
| Same-image glass lens | Sample the same registered image with bounded local color/UV distortion; preserve its identity | Drag across edges, resize and cancel; no switch to an unrelated photo or exposed blank sample |
| Image ribbon / woven strip | Partition the same material with coherent UV sampling and reversible unfolding | Reverse drag to reconstruct the original registration without swapped textures or seams |

Distinguish idle, direct input, settling, cancelled, and failed resources. Stop obsolete animation and release render resources on target change/unmount. Keep a static image with meaningful alternative text and non-pointer controls; no key action depends on hover. Use a renderer already supported by the project, explain approximation limits, and establish a performance budget before adding complex materials. Compare with [ordinary image interactions](../../interactions/media/README.md) before selecting a heavier effect.
