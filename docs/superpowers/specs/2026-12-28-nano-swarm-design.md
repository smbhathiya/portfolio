# Nano swarm background, liquid glass and motion

**Intent:** a futuristic site that feels alive as you scroll, without competing with the content.

## Approaches

1. Fluid dot mesh and 2. liquid ink: both built and rejected on sight.
3. **Nano swarm (picked):** 3D particles that travel and rebuild themselves on scroll.

## Design

- **Swarm:** a carbon-60 molecule behind the hero photo. Scrolling flies it from place to place as a nanotube, DNA helix, graphene sheet and energy coil, then loops. The pointer parts it; a click sends a ripple. Season colours, light and dark.
- **Glass:** one liquid glass style for every translucent surface, with a light that follows the pointer. The nav is a floating glass capsule.
- **Motion:** sections come into focus as they scroll into view; page changes do the same.
- **Floating buttons:** WhatsApp and back-to-top live in the root layout, never inside a glass surface, because `backdrop-filter` captures fixed children.
- **Limits:** no new libraries, idle in hidden tabs, still for reduced motion, page works without WebGL.
