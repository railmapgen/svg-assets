# InterchangeStation2024

`InterchangeStation2024` lays out multiple station numbers as a single interchange badge. The Storybook story is a useful visual reference: it shows the calculated station coordinates and overlays the corrected outer bounding box.

## 🎨 Appearance and layer order

The badge is assembled from station-shaped SVG paths, not from one combined outline:

1. **Grey outline:** each station silhouette is drawn filled grey with a thick `BORDER_WIDTH` stroke.
2. **White padding:** the same silhouettes are drawn filled white with a thinner white stroke.
3. **OSI decoration (when enabled):** its grey border is drawn with the outer layer; its dashed line is drawn over the white padding.
4. **Interior-hole fills:** one white circle is drawn at each calculated hole center, with radius `ICON_FULL_HEIGHT / 2`.
5. **Station icons and numbers:** the normal colored station numbers are drawn over the padding and hole fills.
6. **Children:** caller-provided SVG children are rendered last.

The hole circles must stay above the white station-shaped layer and below the normal station numbers. They fill the rounded diamond-like spaces between silhouettes without using a long bridge that can paint over the outside edge.

## 📐 Station layout

`columns` sets the maximum number of stations per row. Stations are consumed in row order; each row is centered independently around `x = 0`, and all rows are centered vertically around `y = 0`.

- A full row has `min(stations.length, columns)` stations.
- If the final row is incomplete, that short row is placed first by default (`topHeavy={false}`), or last with `topHeavy`.
- Horizontal station spacing is `ICON_FULL_WIDTH`; vertical row spacing is `ICON_FULL_HEIGHT`.
- Within a row of `n` stations, normalized x positions are `-(n - 1) / 2 ... +(n - 1) / 2`.
- For `r` rows, normalized y positions are `-(r - 1) / 2 ... +(r - 1) / 2`.
- Multiply normalized x/y by `ICON_FULL_WIDTH`/`ICON_FULL_HEIGHT` to get the SVG coordinates returned by `getTranslates`.

Here, `2×1` means two rows with one station each; `2+3` means a top row of two followed by a row of three. `●` is a station, `○` is an interior-hole center.

| Pattern | Story setup (`stations`, `columns`) | Station positions, normalized | Hole centers, normalized |
|---|---:|---|---|
| `2×1` | `2`, `1` | `[0] / [0]` | none |
| `3×1` | `3`, `1` | `[0] / [0] / [0]` | none |
| `1×3` | `3`, `3` | `[-1, 0, 1]` | none |
| `2×2` | `4`, `2` | `[-0.5, 0.5] / [-0.5, 0.5]` | `[(0, 0)]` |
| `3×3` | `9`, `3` | `[-1, 0, 1]` on each row | `[(-0.5, -0.5), (0.5, -0.5), (-0.5, 0.5), (0.5, 0.5)]` |
| `2+3` | `5`, `3` | `[-0.5, 0.5] / [-1, 0, 1]` | `[(-0.5, 0), (0, 0), (0.5, 0)]` |
| `2+4` | `6`, `4` | `[-0.5, 0.5] / [-1.5, -0.5, 0.5, 1.5]` | `[(0, 0)]` |

The uneven examples use the default short-row-first layout. `topHeavy` reverses the row order; it changes the vertical locations of holes, not their count or normalized x positions.

### Example layouts

```text
2×2                 2+3                 3×3
●       ●           ●       ●           ●   ●   ●
    ○               ○   ○   ○             ○   ○
●       ●         ●   ●   ●             ●   ●   ●
                                          ○   ○
                                        ●   ●   ●
```

In the `2+3` pattern, the short row's two stations sit over the outer gaps of the three-station row; the middle station sits between them. The three resulting hole centers are therefore at normalized x `-0.5`, `0`, and `0.5`.

## 🕳️ Interior-hole calculation

`getInteriorGaps(size, columns, topHeavy)` works in normalized station-spacing units; it does not inspect SVG paths or icon dimensions.

For each pair of neighboring rows:

1. Center each row's x positions using only that row's station count.
2. For each adjacent station pair in either row, find its midpoint.
3. The midpoint is an interior hole if the other row has stations at **both pair endpoints** (aligned enclosure), or has a station **at the midpoint** (staggered enclosure).
4. Deduplicate centers in that row gap. The hole's y coordinate is halfway between the two row centers.
5. At render time, scale the normalized center by the icon width/height and draw one white circle there.

This makes hole count a result of how adjacent rows align, not simply `(columns - 1) × (rows - 1)`. For example, `3×3` has four holes, `2+3` has three, and `2+4` has one under this enclosure rule.

## 🔎 Storybook checks

In **GZMTR → Interchange Station 2024**, set the station count and `columns` to match a row pattern above. The story's coordinate list comes from `ref.getCoordinates()`; the outlined `shining-border` uses `ref.getCorrectedBBox()`. The `test` station preset contains nine stations and is convenient for trying `3×3`; use `GZ South` with `columns=2` for `2×2`. Adjust `topHeavy` to inspect the reversed uneven layout.
