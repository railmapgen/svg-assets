# ConnectingStation2026

`ConnectingStation2026` combines two independently configured `InterchangeStation2024` station sets with a vertical connector. By default, the first set stays at the origin; the second is positioned from the `connection` and `distance` props.

## ↔️ Relative position

`connection` is a two-element tuple: `[horizontalPosition, verticalPosition]`. The values describe where the **second** station set sits relative to the first. SVG coordinates increase downward, so `above` moves toward negative y.

| `connection` | Second set | Facing stations connected |
|---|---|---|
| `['left', 'above']` | Above and left | First set's upper-left station to second set's lower-right station |
| `['left', 'below']` | Below and left | First set's lower-left station to second set's upper-right station |
| `['right', 'above']` | Above and right | First set's upper-right station to second set's lower-left station |
| `['right', 'below']` | Below and right | First set's lower-right station to second set's upper-left station |

For each set, the connector selects the station on the edge facing the other set and furthest toward the relevant left or right side. This uses the station centers returned by `InterchangeStation2024`'s `getCoordinates()`, so the connector follows the actual station arrangement when the sets have different counts, column settings, or row ordering.

## 📏 Distance and connector geometry

`distance` is the clear vertical gap between the outer edges of the two facing station shapes, rather than the distance between their centers. The center-to-center offset also accounts for each station's half-height and border. The second set is translated horizontally so the connector aligns with the selected station sides.

- The component default is `ICON_FULL_HEIGHT`.
- `anchorAt` optionally selects a station in the first set as the origin. Both station sets and the connector shift together, so the second set's relative position is unchanged; the second set has no independent anchor.
- A ref exposes `getCoordinates()` and `getCorrectedBBox()`, each returning a pair for the first and second set in the compound component's coordinates.
- The Storybook story starts at `2 * EFFECTIVE_BORDER_WIDTH + WHITE_BORDER_WIDTH / 2` and provides a slider from `0` to `50` in `0.1` increments.
- `columns` and `topHeavy` each accept a pair, one value per station set. `columns` defaults to `[2, 2]`; `topHeavy` defaults to `[false, false]`. Station layout follows `InterchangeStation2024`.

The connector is rendered as one closed, white-filled path with a grey (`#aaa`) outline of `EFFECTIVE_BORDER_WIDTH`. Its central connection is vertical and straight; the enclosing contour uses horizontal and vertical segments, with directions flipped for the four relative positions. Quarter-circle arcs round the two turns immediately before the vertical end segment and path closure. Their SVG x-axis rotation is `90` or `270` according to the turn direction, and their function-scoped radius currently starts at `1.1 * EFFECTIVE_BORDER_WIDTH` for convenient tuning. The former two-path construction is not used.

The connector's horizontal offsets are derived from station dimensions and the border widths. `BRIDGE_DX` is `EFFECTIVE_BORDER_WIDTH + WHITE_BORDER_WIDTH / 2`; the connector is positioned so its outer grey stroke meets the station border.

## 🎨 Layer order

The compounded badge is painted in this order:

1. Both station sets' grey outlines, including the grey OSI outline when present.
2. The enclosing connector path.
3. Both station sets' remaining content: white padding, dashed OSI line, interior-hole fills, and station icons/numbers.

This puts the connector above the grey station borders while keeping all station content above the connector. The border/content split is internal; `InterchangeStation2024` does not expose a layer-selection prop. Each set is composed once, and its layout calculations are not duplicated to achieve the split.

## 🔎 Storybook checks

In **GZMTR → Connecting Station 2026**, choose each station set independently and adjust its own `columns` slider to inspect how different station counts and layouts affect the connection. Use `connection` to cycle through all four relative positions and `distance` to adjust the vertical gap. The line's selected stations change with the row and side containing each set's outer corner.
