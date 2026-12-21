# 🚆 SVG Assets

Reusable React components for drawing railway route maps with SVG. The library includes numbered station icons, line badges, interchange layouts, midpoint stations, and transport-related pictograms.

## 📦 Install

```sh
npm install @railmapgen/svg-assets
```

React 18 or later is a peer dependency.

## 🚀 Quick start

Components render SVG elements. Use the `GZMTR`, `FMetro`, and `MTR` namespaces from the package root, or import from a system-specific subpath:

```tsx
import { GZMTR, MTR } from '@railmapgen/svg-assets';

export function RouteMapAssets() {
    return (
        <svg viewBox="-60 -30 120 60" width="480" role="img" aria-label="Railway route map">
            <GZMTR.StationNumber lineNum="2" stnNum="01" strokeColour="#00629B" />
            <GZMTR.LineIcon
                transform="translate(30 0)"
                zhName="2号线"
                enName="Line 2"
                foregroundColour="#fff"
                backgroundColour="#00629B"
            />
            <MTR.AirportIcon x={-25} y={-25} width={16} height={16} />
        </svg>
    );
}
```

The station and line components are designed to be positioned in SVG coordinates; use SVG transforms or `x`/`y` props to compose them into your map.

## 🧭 Public exports

### Package entry points

| Import path | Exports |
|---|---|
| `@railmapgen/svg-assets` | `FMetro`, `GZMTR`, `MTR`, `utils` namespaces |
| `@railmapgen/svg-assets/fmetro` | `StationNumber` |
| `@railmapgen/svg-assets/gzmtr` | GZMTR components, layout types, and icon dimensions |
| `@railmapgen/svg-assets/mtr` | MTR pictogram components |

### GZMTR

Import from `@railmapgen/svg-assets/gzmtr` or use the `GZMTR` namespace from the root package.

| Export | Purpose | Key props |
|---|---|---|
| `StationNumber` | GZMTR station shape with optional line and station numbers | `strokeColour`, `lineNum`, `stnNum`, `passed`, `size` (`sm`, `md`, `lg`), `classNames`, `textProps` |
| `InterchangeStation2024` | Arranges multiple station numbers into an interchange badge | `stations`, `columns`, `topHeavy`, `anchorAt`, `osiPosition` |
| `ConnectingStation2026` | Compounds two interchange station sets with a connector | `stations` (pair of sets), `connection`, `distance`, `columns`, `topHeavy`, `anchorAt` |
| `LineIcon` | GZMTR line badge, choosing a layout based on the line names | `zhName`, `enName`, `foregroundColour`, `backgroundColour`, `passed`, `spanDigits`, `classNames`, `textProps` |
| `MidpointStation` | Midpoint-station icon and label | `clockwise`, `anchorAt` (`text` or `circle`) |
| `AirportIcon` | Airport pictogram | SVG `<svg>` props |
| `IntercityIcon` | Intercity rail pictogram | SVG `<svg>` props |
| `RailwayIcon` | Railway pictogram | SVG `<svg>` props |
| `ICON_FULL_HEIGHT` | Full station-icon height, including stroke | Number |
| `ICON_FULL_WIDTH` | Full station-icon width, including stroke | Number |

`StationNumber` also accepts `bolderBorder`, `alwaysShowColouredBorder`, and `useSameScale` for border and number rendering options. Components that render SVG groups accept standard SVG group props.

`InterchangeStation2024` takes station data in this shape:

```tsx
const stations = [
    { lineNum: '2', stnNum: '01', strokeColour: '#00629B' },
    { lineNum: '11', stnNum: '02', strokeColour: '#FFB00A' },
];

<GZMTR.InterchangeStation2024 stations={stations} columns={2} />;
```

The `stations` entries support `style: 'gzmtr' | 'fmetro'` to select the station-number design. `columns` controls the maximum stations per row; `osiPosition="left"` or `"right"` enables the OSI link for a two-station, one-column layout.

`ConnectingStation2026` accepts two station sets. `connection` is `[horizontalPosition, verticalPosition]`, where horizontal is `'left' | 'right'` and vertical is `'above' | 'below'`. `columns` and `topHeavy` each accept one value per set. Its optional `anchorAt` indexes a station in the first set; that station becomes the origin for the compound layout while the relative placement of the second set stays unchanged.

### Imperative handles

Both compound station components accept a React ref:

- `InterchangeStation2024Handle` exposes `target` and station-number `children` elements, `getCoordinates()` for the set's station-center layout coordinates, `getTranslate()` for the set's group offset, and `getCorrectedBBox()` for its corrected bounding box.
- `ConnectingStation2026Handle` exposes `getCoordinates()` and `getCorrectedBBox()`. Each returns a pair in first-set/second-set order; coordinates and boxes reflect the sets' placed positions in the compound component.

```tsx
import { useEffect, useRef } from 'react';
import { GZMTR } from '@railmapgen/svg-assets';
import type {
    ConnectingStation2026Handle,
    InterchangeStation2024Handle,
} from '@railmapgen/svg-assets/gzmtr';

function StationBadgeHandles() {
    const interchangeRef = useRef<InterchangeStation2024Handle>(null);
    const connectingRef = useRef<ConnectingStation2026Handle>(null);
    const station = { lineNum: '2', stnNum: '01', strokeColour: '#00629B' };

    useEffect(() => {
        const interchange = interchangeRef.current;
        if (interchange) {
            const box = interchange.getCorrectedBBox();
            const coordinates = interchange.getCoordinates();
            const offset = interchange.getTranslate();
            // Use the single-set measurements as needed.
        }

        const connecting = connectingRef.current;
        if (connecting) {
            const [firstBox, secondBox] = connecting.getCorrectedBBox();
            const [firstCoordinates, secondCoordinates] = connecting.getCoordinates();
            // Each pair is ordered first set, second set.
        }
    }, []);

    return (
        <svg>
            <GZMTR.InterchangeStation2024 ref={interchangeRef} stations={[station]} />
            <GZMTR.ConnectingStation2026
                ref={connectingRef}
                stations={[[station], [station]]}
                connection={['right', 'below']}
            />
        </svg>
    );
}
```

GZMTR also exports the TypeScript types `Coordinates`, `InterchangeStation2024Handle`, `ConnectingStation2026Handle`, and `ConnectingStation2026Props` from its subpath.

### FMetro

Import from `@railmapgen/svg-assets/fmetro` or use the `FMetro` namespace from the root package.

| Export | Purpose |
|---|---|
| `StationNumber` | FMetro station shape with optional line and station numbers |

It accepts the same station-number props described above, with the FMetro station design.

### MTR

Import from `@railmapgen/svg-assets/mtr` or use the `MTR` namespace from the root package. Each export is an SVG pictogram component and accepts standard SVG `<svg>` props.

| Export | Pictogram |
|---|---|
| `AirportIcon` | Airport |
| `DisneyIcon` | Disney |
| `HsrIcon` | High-speed rail |
| `Np360Icon` | Ngong Ping 360 |

### Utilities

The root `utils` namespace exports:

| Export | Purpose |
|---|---|
| `SvgAssetsContext` | Context used by station-number components when refreshing measured text bounds |
| `SvgAssetsContextProvider` | Provider that supplies and can refresh the SVG asset context |

Most applications do not need to use the context directly. Use the provider if an application needs to trigger a re-measurement of station-number text after fonts or related layout inputs change:

```tsx
import { utils } from '@railmapgen/svg-assets';

<utils.SvgAssetsContextProvider>
    <RouteMapAssets />
</utils.SvgAssetsContextProvider>;
```

## 🧩 More examples

The repository's Storybook stories demonstrate the available component variants, props, and layout options. See the [Storybook site](https://railmapgen.github.io/svg-assets) for visual examples.
