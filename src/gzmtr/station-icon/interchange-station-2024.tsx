import { forwardRef, type ReactNode, type SVGProps, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import FMetroStationIcon from '../../fmetro/station-icon/station-icon';
import FMetroStationNumber from '../../fmetro/station-icon/station-number';
import { ICON_FULL_HEIGHT, ICON_FULL_WIDTH, ICON_STROKE_WIDTH, type Position } from '../constants';
import type { GenericStationNumberProps } from './generic-station-number';
import OSILink from './osi-link';
import StationIcon from './station-icon';
import StationNumber from './station-number';

export type Coordinates = [number, number];

// An arithmetic sequence where elements are located symmetrically around zero.
const getArithmeticSeq = (size: number, multiplier: number) => {
    return Array.from(Array(size).keys()).map(x => (x - (size - 1) / 2) * multiplier);
};

export const getTranslates = (size: number, columns: number, topHeavy?: boolean): Coordinates[] => {
    if (size <= 0) {
        return [];
    }
    if (size === 1) {
        return [[0, 0]];
    }

    // columns cannot greater than size
    const actualColumns = Math.min(columns, size);

    const xMultiplier = ICON_FULL_WIDTH;
    const yMultiplier = ICON_FULL_HEIGHT;

    const xs = getArithmeticSeq(actualColumns, xMultiplier);
    const rows = Math.ceil(size / actualColumns);
    const ys = getArithmeticSeq(rows, yMultiplier);

    const remainder = size % actualColumns;
    const results: Coordinates[] = [];
    for (let r = 0; r < rows; r++) {
        const shortRowIndex = topHeavy ? rows - 1 : 0;
        if (remainder === 0 || r !== shortRowIndex) {
            for (let c = 0; c < actualColumns; c++) {
                results.push([xs[c], ys[r]]);
            }
        } else {
            const remainderXs = getArithmeticSeq(remainder, xMultiplier);
            for (let c = 0; c < remainder; c++) {
                results.push([remainderXs[c], ys[r]]);
            }
        }
    }

    return results;
};

interface StationProps {
    /** Badge design to render; defaults to the GZMTR design. */
    style?: 'gzmtr' | 'fmetro';
    /** Optional line number shown on the left side of this badge. */
    lineNum?: string;
    /** Optional station number shown on the right side of this badge. */
    stnNum?: string;
    /** Outline colour for this station badge. */
    strokeColour: string;
}

/** Ref methods and rendered elements exposed by {@link InterchangeStation2024}. */
export type InterchangeStation2024Handle = {
    /** The outer SVG group element, if mounted. */
    target: SVGGElement | null;
    /** SVG group elements for the individual station-number badges. */
    children: (SVGGElement | null)[];
    /** Station-centre coordinates in the interchange's unanchored layout. */
    getCoordinates: () => Coordinates[];
    /** Bounding box adjusted to include the outer border and optional OSI link. */
    getCorrectedBBox: () => SVGRect;
    /** Translation applied to the group to position the selected anchor station at the origin. */
    getTranslate: () => Coordinates;
};

/** Props for arranging station badges in a grid, with optional anchoring and OSI link. */
export interface InterchangeStation2024Props extends SVGProps<SVGGElement> {
    /** Station badges, rendered in array order. Each entry requires a `strokeColour`. */
    stations: StationProps[];
    /** Class names shared by the individual station-number badges. */
    classNames?: GenericStationNumberProps['classNames'];
    /** SVG text props shared by the line and station numbers. */
    textProps?: GenericStationNumberProps['textProps'];
    /** Maximum number of columns; defaults to `2` and is capped at the station count. */
    columns?: number;
    /** For an incomplete final row, places the shorter row at the bottom when true and at the top otherwise. */
    topHeavy?: boolean;
    /** Zero-based station index to place at the origin. An out-of-range index is ignored. */
    anchorAt?: number;
    /** Adds an OSI link on this side; only applies to exactly two stations with `columns={1}`. */
    osiPosition?: Position;
}

const getIconComponent = (style?: 'gzmtr' | 'fmetro') => {
    return style === 'fmetro' ? FMetroStationIcon : StationIcon;
};

export const getInteriorGaps = (size: number, columns: number, topHeavy?: boolean): Coordinates[] => {
    if (size <= 0 || columns <= 0) {
        return [];
    }

    const actualColumns = Math.min(size, columns);
    const rowCount = Math.ceil(size / actualColumns);
    const remainder = size % actualColumns;
    const shortRowIndex = topHeavy ? rowCount - 1 : 0;
    const rowSizes = Array.from({ length: rowCount }, (_, row) =>
        remainder && row === shortRowIndex ? remainder : actualColumns
    );
    const rows = rowSizes.map((count, row) => ({
        y: row - (rowCount - 1) / 2,
        xs: getArithmeticSeq(count, 1),
    }));
    const gaps: Coordinates[] = [];

    for (let row = 1; row < rows.length; row++) {
        const upper = rows[row - 1];
        const lower = rows[row];
        const rowGapXs = new Set<number>();
        const findGaps = (xs: number[], otherXs: number[]) => {
            const otherSet = new Set(otherXs);
            for (let i = 1; i < xs.length; i++) {
                const left = xs[i - 1];
                const right = xs[i];
                const midpoint = (left + right) / 2;
                if ((otherSet.has(left) && otherSet.has(right)) || otherSet.has(midpoint)) {
                    rowGapXs.add(midpoint);
                }
            }
        };

        findGaps(upper.xs, lower.xs);
        findGaps(lower.xs, upper.xs);
        Array.from(rowGapXs)
            .sort((a, b) => a - b)
            .forEach(x => {
                gaps.push([x, (upper.y + lower.y) / 2]);
            });
    }

    return gaps;
};

export const BORDER_WIDTH = ICON_STROKE_WIDTH * 7;
export const WHITE_BORDER_WIDTH = ICON_STROKE_WIDTH * 2.6;
export const EFFECTIVE_BORDER_WIDTH = (BORDER_WIDTH - WHITE_BORDER_WIDTH) / 2;

type InterchangeStation2024LayoutProps = Pick<
    InterchangeStation2024Props,
    'stations' | 'classNames' | 'textProps' | 'columns' | 'topHeavy' | 'anchorAt' | 'osiPosition'
>;

interface InterchangeStation2024Layers {
    border: ReactNode;
    content: ReactNode;
    transform: string;
}

export type InterchangeStation2024CoordinatesHandle = Pick<InterchangeStation2024Handle, 'getCoordinates'>;

interface InterchangeStation2024CompositionProps extends InterchangeStation2024LayoutProps {
    transform?: string;
    children: (layers: InterchangeStation2024Layers) => ReactNode;
}

const useInterchangeStation2024Layers = ({
    stations,
    classNames,
    textProps,
    columns = 2,
    topHeavy,
    anchorAt,
    osiPosition,
}: InterchangeStation2024LayoutProps) => {
    const translates = useMemo(
        () => getTranslates(stations.length, columns, topHeavy),
        [stations.length, columns, topHeavy]
    );

    const [groupX, groupY] = useMemo<Coordinates>(() => {
        if (anchorAt === undefined) {
            return [0, 0];
        } else if (anchorAt < 0 || anchorAt >= translates.length) {
            console.warn(`<InterchangeStation2024/>, anchor index ${anchorAt} is out of bound`);
            return [0, 0];
        } else {
            const [x, y] = translates[anchorAt];
            return [-x, -y];
        }
    }, [translates, anchorAt]);

    const stationNumberRefs = useRef<(SVGGElement | null)[]>([]);

    useEffect(() => {
        stationNumberRefs.current = stationNumberRefs.current.slice(0, stations.length);
    }, [stations.length]);

    const showOSILink = stations.length === 2 && columns === 1 && !!osiPosition;
    const border = (
        <>
            {stations.map(({ style }, i) => {
                const IconComponent = getIconComponent(style);
                return (
                    <IconComponent
                        key={
                            // biome-ignore lint/suspicious/noArrayIndexKey: Station order defines fixed layout slots.
                            i
                        }
                        stroke="#aaa"
                        filled
                        strokeWidth={BORDER_WIDTH}
                        transform={`translate(${translates[i][0]},${translates[i][1]})`}
                    />
                );
            })}
            {showOSILink && (
                <OSILink
                    position={osiPosition}
                    r={ICON_FULL_WIDTH / 2.9}
                    strokeWidth={EFFECTIVE_BORDER_WIDTH}
                    strokeDasharray={undefined}
                />
            )}
        </>
    );
    const content = (
        <>
            {stations.map(({ style }, i) => {
                const IconComponent = getIconComponent(style);
                return (
                    <IconComponent
                        key={
                            // biome-ignore lint/suspicious/noArrayIndexKey: Station order defines fixed layout slots.
                            i
                        }
                        stroke="white"
                        filled
                        strokeWidth={WHITE_BORDER_WIDTH}
                        transform={`translate(${translates[i][0]},${translates[i][1]})`}
                    />
                );
            })}

            {showOSILink && <OSILink position={osiPosition} />}

            {getInteriorGaps(stations.length, columns, topHeavy).map(([x, y]) => (
                <circle
                    key={`${x}-${y}`}
                    fill="white"
                    cx={x * ICON_FULL_WIDTH}
                    cy={y * ICON_FULL_HEIGHT}
                    r={ICON_FULL_HEIGHT / 2}
                />
            ))}

            {stations.map(({ style, ...otherStationProps }, i) => {
                const StationNumberComponent = style === 'fmetro' ? FMetroStationNumber : StationNumber;
                return (
                    <StationNumberComponent
                        key={
                            // biome-ignore lint/suspicious/noArrayIndexKey: Station order defines fixed layout and ref slots.
                            i
                        }
                        ref={el => {
                            stationNumberRefs.current[i] = el;
                        }}
                        transform={`translate(${translates[i][0]},${translates[i][1]})`}
                        classNames={classNames}
                        textProps={textProps}
                        {...otherStationProps}
                    />
                );
            })}
        </>
    );

    return { translates, groupX, groupY, showOSILink, stationNumberRefs, border, content };
};

export const InterchangeStation2024Composition = forwardRef<
    InterchangeStation2024CoordinatesHandle,
    InterchangeStation2024CompositionProps
>(function InterchangeStation2024Composition({ children, transform, ...props }, ref) {
    const { translates, groupX, groupY, border, content } = useInterchangeStation2024Layers(props);

    useImperativeHandle(ref, () => ({ getCoordinates: () => translates }), [translates]);

    return children({
        border,
        content,
        transform: transform ?? `translate(${groupX},${groupY})`,
    });
});

/** Arranges GZMTR and/or FMetro station badges into a bordered interchange layout. */
export default forwardRef<InterchangeStation2024Handle, InterchangeStation2024Props>(function InterchangeStation2024(
    { stations, classNames, textProps, columns = 2, topHeavy, anchorAt, osiPosition, children, ...others },
    ref
) {
    const { translates, groupX, groupY, showOSILink, stationNumberRefs, border, content } =
        useInterchangeStation2024Layers({ stations, classNames, textProps, columns, topHeavy, anchorAt, osiPosition });
    const gEl = useRef<SVGGElement>(null);

    useImperativeHandle(
        ref,
        () => ({
            target: gEl.current,
            children: stationNumberRefs.current,
            getCoordinates: () => translates,
            getCorrectedBBox: () => {
                const bBox = gEl.current?.getBBox() ?? ({ x: 0, y: 0, width: 0, height: 0 } as SVGRect);
                let x = bBox.x + groupX;
                let width = bBox.width;
                if (showOSILink) {
                    if (osiPosition === 'left') {
                        x -= EFFECTIVE_BORDER_WIDTH / 2;
                    } else {
                        x -= BORDER_WIDTH / 2;
                    }
                    width += EFFECTIVE_BORDER_WIDTH / 2 + BORDER_WIDTH / 2;
                } else {
                    x -= BORDER_WIDTH / 2;
                    width += BORDER_WIDTH;
                }
                return {
                    x,
                    y: bBox.y - BORDER_WIDTH / 2 + groupY,
                    width,
                    height: bBox.height + BORDER_WIDTH,
                } as SVGRect;
            },
            getTranslate: () => [groupX, groupY],
        }),
        [translates, groupX, groupY, stationNumberRefs.current, osiPosition, showOSILink]
    );

    return (
        <g ref={gEl} transform={`translate(${groupX},${groupY})`} {...others}>
            {border}
            {content}
            {children}
        </g>
    );
});
