# Agent guide

## Purpose and design principles

This repository provides reusable SVG components for railway route maps: station shapes and numbered stations, line badges, interchange and midpoint layouts, and pictorial icons such as airport, railway, intercity, Disney, and high-speed-rail icons. Components are React + TypeScript and render SVG; preserve that model rather than introducing raster assets or unrelated rendering systems.

Treat ordinary map elements as **analytic-geometry problems**, not as visual-alignment problems. The pictorial icons are the exception: their artwork may be designed as visual illustrations, but their placement within map layouts still follows the geometry rules below.

When changing or adding a component, keep geometry and appearance separate:

1. Define the geometry and solve it in normalized coordinates (for example, station-spacing units or a unit circle).
2. Derive positions, line lengths, arc radii, and intersections mathematically. SVG paths should use intentional line and arc segments with calculated lengths/radii, not approximate hand-tuned coordinates.
3. Add a visual multiplier only after the normalized solution is correct. Apply dimensions, stroke widths, padding, and other visual scaling consistently.
4. Keep styling choices (colors, stroke/fill, typography, layering) separate from the geometry calculations wherever practical.

When arranging multiple components, calculate their positions from dimensions and layout rules; do not align them by eye. Prefer pure, testable geometry helpers and test normalized results independently from their SVG scaling.

## Repository map

- `src/index.ts` is the package root and exports the public namespaces `FMetro`, `GZMTR`, `MTR`, and `utils`.
- `src/fmetro/`, `src/gzmtr/`, and `src/mtr/` contain system-specific component entry points and implementations.
- Within those folders, `station-icon/`, `line-icon/`, `midpoint/`, and `icons/` group related components. Stories live beside components as `*.stories.tsx`; tests live beside relevant code as `*.test.tsx`.
- `src/utils/` contains shared React context and other cross-system utilities.
- `src/*/index.ts` files define system-level public exports. Add a component to the appropriate entry point as well as implementing it; package build entries are configured in `tsdown.config.mts`.
- `.storybook/` configures the Storybook catalog and an SVG wrapper with a centered coordinate grid for inspecting component geometry.

Existing examples of the analytic-geometry-first approach include `src/gzmtr/constants.ts` (icon dimensions derived from base dimensions and stroke width) and the normalized layout helpers in `src/gzmtr/station-icon/interchange-station-2024.tsx`. Keep normalized coordinates distinct from final SVG coordinates, and scale by the relevant width/height constants at the rendering boundary.

## Implementation conventions

- Use React components that emit SVG elements (`path`, `circle`, `g`, `text`, etc.) and type SVG props with the appropriate `SVGProps` element type.
- Follow nearby component patterns for `memo`, `forwardRef`, public prop types, and refs/imperative handles. Preserve caller-provided SVG props and children where the component API supports them.
- When a list-key lint rule flags an array index, first determine whether items have stable identities or represent fixed ordered slots. Prefer stable item IDs when items can be reordered; for positional arrays where the index defines layout/ref slots, keep the index key and add a focused suppression explaining that invariant. Avoid keys derived from mutable geometry or content, since they change as items update and force remounts.
- Hook dependencies should include reactive values that invalidate an effect, not only values read directly in its callback. For example, an effect measuring an SVG element through a ref should depend on the props or state that change its rendered contents, even if the callback only reads `ref.current`. Do not remove such dependencies just to satisfy exhaustive-dependency linting; configure or suppress the rule with an explanation when its analysis cannot infer the DOM relationship.
- Put shared dimensions and system-specific constants in the relevant `constants.ts`; avoid repeating magic dimensions across layout and rendering code.
- Reuse existing palette resources and component patterns for colors and typography. Keep system-specific designs and public exports in their respective system folders.
- Preserve SVG layer order when changing compound shapes: borders, interior fills, icons/text, and caller children may intentionally overlap.
- Add or update a colocated Storybook story for interactive/visual inspection and focused tests for geometry, boundary cases, and rendered SVG structure when changing behavior.

## Useful commands

- `npx vitest run src/path/to/component.test.tsx` runs a focused Vitest test. A plain `npm test` runs the full test suite with coverage.
- `npm run lint` checks `src/` with ESLint.
- `npm run build:package` runs TypeScript checks and builds the library bundles.
- `npm run storybook` starts Storybook locally; `npm run build:storybook` builds it.
- `npm run build` builds both the package and Storybook.

Use the smallest relevant test/build command for the change. Geometry behavior should be asserted numerically (prefer normalized expected coordinates and explicit dimension scaling) rather than relying only on screenshots or visual review.
