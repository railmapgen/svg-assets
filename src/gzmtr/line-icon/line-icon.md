# LineIcon

`LineIcon` renders a GZMTR line badge. It selects a layout from `zhName` and `enName`; the implementation is split between `line-icon.tsx` (selection), the `line-icon-*.tsx` layout components, and `interchange-box.tsx` (the background rectangle).

## Layout selection

The selector tries these cases in order:

1. **Leading number (`LineIconNumber`)**: `zhName` matches a leading digit sequence followed by non-digits, for example `2号线`. `spanDigits={false}` uses the compact layout; `spanDigits` uses `LineIconSpan` to enlarge the number across the badge.
2. **Shared prefix (`LineIconSpan`)**: when `getCommonStarts` finds the same initial `\w+` sequence in the Chinese and English names, the spanning layout is used regardless of `spanDigits`.
3. **Fallback**: `zhName.length >= 5` selects `LineIconLong`, which widens its background to fit the measured text; shorter names use `LineIconText`.

The shared-prefix check uses JavaScript `\w`, and the long-name check uses JavaScript string `length`; these are implementation rules, not linguistic/grapheme-aware classification. Keep the selector and its examples in sync when changing name conventions.

## Measurement and positioning

SVG does not provide an HTML-like flow layout for arbitrary groups of text and shapes. Each element can use coordinates, anchors, baselines, and transforms, but this badge combines text with different font sizes and alignment rules, so its layouts position those pieces explicitly.

The layouts call `getBBox()` on rendered SVG text or groups to obtain text bounds in SVG user units. They use those bounds to scale text to fit the available width or to size the long-name background. The standard maximum text width is `MAX_TEXT_WIDTH` (42 units); the default background is 45 units wide. For example, the number layout uses the measured Chinese text `x` and width to centre the combined number/name group, while the span layout centres the measured group before scaling it. The text layout independently scales the Chinese and English lines. These calculations are intentionally layout-specific because the content and anchor points differ.

`text-anchor` (`start`, `middle`, or `end`) determines how text is placed around its `x` coordinate; it therefore affects the text's measured `x` and width. `dominant-baseline` and explicit `x`/`y` values control vertical placement. Do not assume that an anchor means the text's bounding box begins at that coordinate: use the measured bounds when positioning the resulting group. SVG groups also do not automatically distribute or align their children as an HTML flex/grid container would.

Measurements are stored in state and taken in an effect after the first render. Until then, the initial bounds have zero width, so the first render uses the unmeasured/default geometry and is corrected after the effect. The measurement effects currently depend on the names. If changing font-related `textProps` without changing names, note that the existing measurement may not be refreshed. Caller text props are applied after the layout's default text attributes, so they can override anchors, baselines, font settings, and other attributes; changes to these values can change measured geometry.

## Stroke and visible bounds

`getBBox()` reports geometric bounds, not necessarily the full painted extent. In particular, the default bounding-box calculation does not include a stroke. SVG strokes are generally centred on their path, extending by half the effective stroke width beyond each edge. When a component has a stroked outline and another component must align to its *visible* edge, expand the measured geometry bounds by the appropriate stroke allowance (often half the stroke width on each side), accounting for transforms and any non-scaling stroke behaviour. Do not add a stroke allowance to fill-only geometry: `InterchangeBox` is currently a fill-only rectangle.

Some station components expose corrected bounds that explicitly include their outline widths; see `../station-icon/interchange-station-2024.md` and `../station-icon/connecting-station-2026.md` for examples. Prefer documenting whether a returned bound describes geometry or painted extent, and keep that contract consistent.

## Guangdong Intercity badge

`GuangdongIntercityLineIcon` (`guangdong-intercity-line-icon.tsx`) is the fixed-content badge used for Guangdong Intercity interchanges: the `IntercityIcon` pictogram beside "城际 / Intercity" in the default 45×24 box, with no line-name input. Because the content never changes, it does not measure with `getBBox()`; the layout is fixed by calculation. The icon is scaled up from its fixed viewBox dimension (15.5×15.3) to fill the box height between 3.5-unit top and bottom edge gaps (17.222×17), keeping its aspect ratio, and the group is centred in the box starting one edge gap below the top. The text group is translated (19, 0) from the group origin, sharing the icon's top edge, with both rows start-anchored at the same x. The Chinese name is bold (inline style, so a caller class such as `rmg-name__zh` setting `font-weight: normal` cannot override it — in Safari/PingFang the attribute alone did not render bold) at font size 9.5 with 0.75 letter spacing at y=5.2; the English name is font size 4.5 with 0.4 letter spacing at y=14.5, bringing it to almost the same width as the Chinese name. If the caller overrides the text font through `classNames` or `textProps`, the rendered text width will differ from the fixed layout. The pictogram takes the badge foreground/background colours (inverted from its standalone black-on-white defaults, which are unchanged).

## API and inspection

`LineIconProps` accepts SVG `<g>` props and a group ref, plus the names, foreground/background colours, optional `passed` style, optional `spanDigits`, class names for the wrapper and text parts, and SVG text props. `children` are rendered after the badge content. The component's Storybook story is in `line-icon.stories.tsx` and includes representative names for each layout.

When changing the layout, inspect **GZMTR → Line Icon** in Storybook with short and long names, numbered and shared-prefix names, and both `spanDigits` settings. Tests that mock `getBBox()` verify the layout logic but do not validate actual browser font metrics; also inspect the rendered result with the intended fonts.
