# Cinematic And Room Navigation

Use only when exploration is an explicit part of the user's goal. A dense operational interface or a large catalogue usually benefits from a direct layout. Titles, real links, readable detail and an ordinary route to every destination remain available independently of the scene.

## Choose The Representation

| Requirement | Representation | Boundary |
| --- | --- | --- |
| Fixed viewpoint, depth layers, a few selectable objects | 2.5D aligned assets and semantic hotspots | Not full 3D and not proof of unseen geometry |
| Orbiting camera, backs, occlusion or actual spatial traversal | Real geometry, camera and materials supported by the project | Establish lawful assets, loading, performance and capability before promising it |
| Many destinations, long reading, reduced motion or constrained device | Direct list/grid/navigation | Preserve the same content and destination identity |

## Cinematic Portfolio

Keep browse, select, approach/enter, read detail, leave/return and cancelled transition distinct. Store the source object plus camera/scroll context; opening and returning restore that context rather than restarting at the first project. Reverse or replace an unfinished transition from its visible state and prevent duplicate navigation. A page-level continuous camera story is different from a [scroll opening/exploded view](README.md) or a [spatial arrangement](../../motion/depth/README.md).

## Explorable Room

Map each meaningful object/hotspot to a real named destination. Keep hotspot geometry registered with the image/camera across sizes, account for overlap and pointer input, and retain a direct menu on touch or constrained layouts. Camera entry/exit restores the selected object and previous scene. Day/night changes keep background, lighting and highlights coherent; they do not silently change content or destination availability.

## Validate The Chosen Scene

Use the same content when comparing direct/2.5D/3D alternatives. Check entering a detail, switching projects, returning, cancellation, resize, failed assets, keyboard and non-hover access within the authorized environment. On scene failure the real links and readable content remain available. Distinguish a concept image, simulated camera animation, running page and measured runtime result; a scene demonstration is not proof of production integration.
