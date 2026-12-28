import { forwardRef, type SVGProps, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { ICON_FULL_HEIGHT, ICON_FULL_WIDTH, ICON_HEIGHT, ICON_STROKE_WIDTH, type Position } from '../constants';
import {
    BORDER_WIDTH,
    type Coordinates,
    EFFECTIVE_BORDER_WIDTH,
    InterchangeStation2024Composition,
    type InterchangeStation2024CoordinatesHandle,
    type InterchangeStation2024Props,
    WHITE_BORDER_WIDTH,
} from './interchange-station-2024';

const BRIDGE_DX = EFFECTIVE_BORDER_WIDTH + WHITE_BORDER_WIDTH / 2;

type StationSet = InterchangeStation2024Props['stations'];
type Connection = [Position, 'above' | 'below'];

export interface ConnectingStation2026Props extends Omit<SVGProps<SVGGElement>, 'ref'> {
    /** The two station groups to connect, in first-set/second-set order. */
    stations: [StationSet, StationSet];
    /** Connector placement: horizontal side (`left` or `right`), then second-set position (`above` or `below`). */
    connection: Connection;
    /** Extra gap between the connected station-group outlines. Defaults to the full station-icon height. */
    distance?: number;
    /** Maximum number of columns in each set. Defaults to `[2, 2]`. */
    columns?: [number, number];
    /** Whether each set's shorter row is at the top. Defaults to `[false, false]`. */
    topHeavy?: [boolean, boolean];
    /** Index of the anchor station in the first set; positions that station at the origin. Defaults to no anchoring. */
    anchorAt?: number;
    /** Shared CSS class names for the nested station-number badges. */
    classNames?: InterchangeStation2024Props['classNames'];
    /** Shared SVG text props for the nested station-number labels. */
    textProps?: InterchangeStation2024Props['textProps'];
}

interface Layout {
    anchorX: number;
    anchorY: number;
    secondX: number;
    secondY: number;
    linkX: number;
    linkStartY: number;
    linkEndY: number;
}

export interface ConnectingStation2026Handle {
    /** Returns station-centre coordinates for each set, after the compound layout is applied. */
    getCoordinates: () => [Coordinates[], Coordinates[]];
    /** Returns the corrected bounding box for each set, including its outline. */
    getCorrectedBBox: () => [SVGRect, SVGRect];
}

const getCornerStation = (coordinates: Coordinates[], side: Position, edge: 'top' | 'bottom') => {
    return coordinates.reduce<Coordinates | undefined>((selected, coordinate) => {
        if (!selected) {
            return coordinate;
        }

        const closerToEdge = edge === 'bottom' ? coordinate[1] > selected[1] : coordinate[1] < selected[1];
        const sameRow = coordinate[1] === selected[1];
        const closerToSide = side === 'right' ? coordinate[0] > selected[0] : coordinate[0] < selected[0];

        return closerToEdge || (sameRow && closerToSide) ? coordinate : selected;
    }, undefined);
};

const getLinkX = (centerX: number, side: Position, halfWidth: number, inset: number) =>
    centerX + (side === 'right' ? halfWidth : -halfWidth) + (side === 'right' ? -inset : +inset);

const getEnclosingLinkPath = (
    x: number,
    startY: number,
    endY: number,
    horizontalPosition: Position,
    secondSetPosition: 'above' | 'below'
) => {
    const insetX = ICON_FULL_WIDTH / 2;
    const insetY = (ICON_HEIGHT + BORDER_WIDTH - EFFECTIVE_BORDER_WIDTH) / 2;
    const horizontalDirection = horizontalPosition === 'left' ? 1 : -1;
    const verticalDirection = secondSetPosition === 'above' ? -1 : 1;
    const radius = EFFECTIVE_BORDER_WIDTH * 1.1;
    const sweepFlag = horizontalDirection * verticalDirection < 0 ? 1 : 0;
    const arcRotation = sweepFlag ? 90 : 270;

    return `M${x},${startY} h${horizontalDirection * insetX} v${verticalDirection * insetY} h${horizontalDirection * (BRIDGE_DX - insetX + radius)} a${radius},${radius} ${arcRotation} 0 ${sweepFlag} ${-horizontalDirection * radius},${verticalDirection * radius} V${endY} h${-horizontalDirection * insetX} v${-verticalDirection * insetY} h${-horizontalDirection * (BRIDGE_DX - insetX + radius)} a${radius},${radius} ${arcRotation} 0 ${sweepFlag} ${horizontalDirection * radius},${-verticalDirection * radius}Z`;
};

/** Connects two interchange-station layouts with an enclosing link. The ref exposes coordinates and corrected bounds for both sets. */
const ConnectingStation2026 = forwardRef<ConnectingStation2026Handle, ConnectingStation2026Props>(
    function ConnectingStation2026(
        {
            stations,
            connection,
            distance = ICON_FULL_HEIGHT,
            columns = [2, 2],
            topHeavy = [false, false],
            anchorAt,
            classNames,
            textProps,
            ...others
        },
        ref
    ) {
        const firstRef = useRef<InterchangeStation2024CoordinatesHandle>(null);
        const secondRef = useRef<InterchangeStation2024CoordinatesHandle>(null);
        const firstBorderRef = useRef<SVGGElement>(null);
        const firstContentRef = useRef<SVGGElement>(null);
        const secondBorderRef = useRef<SVGGElement>(null);
        const secondContentRef = useRef<SVGGElement>(null);
        const [layout, setLayout] = useState<Layout>();
        const [horizontalPosition, secondSetPosition] = connection;
        const toSide = horizontalPosition === 'right' ? 'left' : 'right';

        useLayoutEffect(() => {
            const firstCoordinates = firstRef.current?.getCoordinates();
            const secondCoordinates = secondRef.current?.getCoordinates();
            if (!firstCoordinates?.length || !secondCoordinates?.length) {
                setLayout(undefined);
                return;
            }

            let anchorX = 0;
            let anchorY = 0;
            if (anchorAt !== undefined) {
                if (anchorAt < 0 || anchorAt >= firstCoordinates.length) {
                    console.warn(`<ConnectingStation2026/>, anchor index ${anchorAt} is out of bound`);
                } else {
                    [anchorX, anchorY] = [-firstCoordinates[anchorAt][0], -firstCoordinates[anchorAt][1]];
                }
            }

            const firstEdge = secondSetPosition === 'below' ? 'bottom' : 'top';
            const secondEdge = secondSetPosition === 'below' ? 'top' : 'bottom';
            const firstCornerStation = getCornerStation(firstCoordinates, horizontalPosition, firstEdge);
            const secondCornerStation = getCornerStation(secondCoordinates, toSide, secondEdge);
            if (!firstCornerStation || !secondCornerStation) {
                setLayout(undefined);
                return;
            }

            const halfWidth = (ICON_FULL_WIDTH - ICON_STROKE_WIDTH + BORDER_WIDTH) / 2;
            const halfHeight = (ICON_FULL_HEIGHT - ICON_STROKE_WIDTH + BORDER_WIDTH) / 2;
            const linkFromXOffset = EFFECTIVE_BORDER_WIDTH / 2;
            const linkToXOffset = BRIDGE_DX + EFFECTIVE_BORDER_WIDTH / 2;
            const fromX = getLinkX(firstCornerStation[0], horizontalPosition, halfWidth, linkFromXOffset);
            const toX = getLinkX(secondCornerStation[0], toSide, halfWidth, linkToXOffset);
            const fromY = firstCornerStation[1];
            const toY = secondCornerStation[1];
            const secondX = fromX - toX;
            const verticalDirection = secondSetPosition === 'below' ? 1 : -1;
            const secondY = fromY + verticalDirection * (2 * halfHeight + distance) - toY;

            setLayout({
                anchorX,
                anchorY,
                secondX,
                secondY,
                linkX: fromX,
                linkStartY: fromY,
                linkEndY: secondY + toY,
            });
        }, [
            stations,
            horizontalPosition,
            toSide,
            secondSetPosition,
            distance,
            anchorAt,
            columns[0],
            columns[1],
            topHeavy[0],
            topHeavy[1],
        ]);

        useImperativeHandle(ref, () => {
            const firstTranslate: Coordinates = [layout?.anchorX ?? 0, layout?.anchorY ?? 0];
            const secondTranslate: Coordinates = [
                firstTranslate[0] + (layout?.secondX ?? 0),
                firstTranslate[1] + (layout?.secondY ?? 0),
            ];
            const translateCoordinates = (coordinates: Coordinates[], [x, y]: Coordinates) =>
                coordinates.map(([coordinateX, coordinateY]) => [coordinateX + x, coordinateY + y] as Coordinates);
            const getBox = (groups: (SVGGElement | null)[], [x, y]: Coordinates): SVGRect => {
                const boxes = groups.flatMap(group => {
                    if (!group) {
                        return [];
                    }
                    const box = group.getBBox();
                    return [box];
                });
                const left = boxes.length ? Math.min(...boxes.map(box => box.x)) : 0;
                const top = boxes.length ? Math.min(...boxes.map(box => box.y)) : 0;
                const right = boxes.length ? Math.max(...boxes.map(box => box.x + box.width)) : 0;
                const bottom = boxes.length ? Math.max(...boxes.map(box => box.y + box.height)) : 0;
                return {
                    x: left + x - BORDER_WIDTH / 2,
                    y: top + y - BORDER_WIDTH / 2,
                    width: right - left + BORDER_WIDTH,
                    height: bottom - top + BORDER_WIDTH,
                } as SVGRect;
            };

            return {
                getCoordinates: () => [
                    translateCoordinates(firstRef.current?.getCoordinates() ?? [], firstTranslate),
                    translateCoordinates(secondRef.current?.getCoordinates() ?? [], secondTranslate),
                ],
                getCorrectedBBox: () => [
                    getBox([firstBorderRef.current, firstContentRef.current], firstTranslate),
                    getBox([secondBorderRef.current, secondContentRef.current], secondTranslate),
                ],
            };
        }, [layout]);

        return (
            <InterchangeStation2024Composition
                ref={firstRef}
                stations={stations[0]}
                columns={columns[0]}
                topHeavy={topHeavy[0]}
                classNames={classNames}
                textProps={textProps}
                transform="translate(0,0)"
            >
                {firstLayers => (
                    <InterchangeStation2024Composition
                        ref={secondRef}
                        stations={stations[1]}
                        columns={columns[1]}
                        topHeavy={topHeavy[1]}
                        classNames={classNames}
                        textProps={textProps}
                        transform={`translate(${layout?.secondX ?? 0},${layout?.secondY ?? 0})`}
                    >
                        {secondLayers => (
                            <g {...others}>
                                <g
                                    ref={firstBorderRef}
                                    transform={`translate(${layout?.anchorX ?? 0},${layout?.anchorY ?? 0})`}
                                >
                                    {firstLayers.border}
                                </g>
                                <g
                                    ref={secondBorderRef}
                                    transform={`translate(${(layout?.anchorX ?? 0) + (layout?.secondX ?? 0)},${(layout?.anchorY ?? 0) + (layout?.secondY ?? 0)})`}
                                >
                                    {secondLayers.border}
                                </g>
                                {layout && (
                                    <path
                                        data-connecting-link="enclosing"
                                        d={getEnclosingLinkPath(
                                            layout.linkX + layout.anchorX,
                                            layout.linkStartY + layout.anchorY,
                                            layout.linkEndY + layout.anchorY,
                                            horizontalPosition,
                                            secondSetPosition
                                        )}
                                        fill="white"
                                        stroke="#aaa"
                                        strokeWidth={EFFECTIVE_BORDER_WIDTH}
                                        strokeLinejoin="round"
                                    />
                                )}
                                <g
                                    ref={firstContentRef}
                                    transform={`translate(${layout?.anchorX ?? 0},${layout?.anchorY ?? 0})`}
                                >
                                    {firstLayers.content}
                                </g>
                                <g
                                    ref={secondContentRef}
                                    transform={`translate(${(layout?.anchorX ?? 0) + (layout?.secondX ?? 0)},${(layout?.anchorY ?? 0) + (layout?.secondY ?? 0)})`}
                                >
                                    {secondLayers.content}
                                </g>
                            </g>
                        )}
                    </InterchangeStation2024Composition>
                )}
            </InterchangeStation2024Composition>
        );
    }
);

export default ConnectingStation2026;
