import { render } from '@testing-library/react';
import { createRef } from 'react';
import SvgAssetsContextProvider from '../../utils/context/svg-assets-context-provider';
import { ICON_FULL_HEIGHT, ICON_FULL_WIDTH, ICON_HEIGHT, ICON_STROKE_WIDTH } from '../constants';
import ConnectingStation2026, {
    type ConnectingStation2026Handle,
    type ConnectingStation2026Props,
} from './connecting-station-2026';
import { BORDER_WIDTH, EFFECTIVE_BORDER_WIDTH, WHITE_BORDER_WIDTH } from './interchange-station-2024';

Object.defineProperty(SVGElement.prototype, 'getBBox', {
    configurable: true,
    value: () => ({ x: 0, y: 0, width: 0, height: 0 }),
});

const expectedEnclosingPath = (
    x: number,
    startY: number,
    endY: number,
    horizontalPosition: 'left' | 'right',
    secondSetPosition: 'above' | 'below'
) => {
    const insetX = ICON_FULL_WIDTH / 2;
    const insetY = (ICON_HEIGHT + BORDER_WIDTH - EFFECTIVE_BORDER_WIDTH) / 2;
    const bridgeDx = EFFECTIVE_BORDER_WIDTH + WHITE_BORDER_WIDTH / 2;
    const radius = EFFECTIVE_BORDER_WIDTH * 1.1;
    const horizontalDirection = horizontalPosition === 'left' ? 1 : -1;
    const verticalDirection = secondSetPosition === 'above' ? -1 : 1;
    const sweepFlag = horizontalDirection * verticalDirection < 0 ? 1 : 0;
    const arcRotation = sweepFlag ? 90 : 270;

    return `M${x},${startY} h${horizontalDirection * insetX} v${verticalDirection * insetY} h${horizontalDirection * (bridgeDx - insetX + radius)} a${radius},${radius} ${arcRotation} 0 ${sweepFlag} ${-horizontalDirection * radius},${verticalDirection * radius} V${endY} h${-horizontalDirection * insetX} v${-verticalDirection * insetY} h${-horizontalDirection * (bridgeDx - insetX + radius)} a${radius},${radius} ${arcRotation} 0 ${sweepFlag} ${horizontalDirection * radius},${-verticalDirection * radius}Z`;
};

describe('ConnectingStation2026', () => {
    it.each([
        ['left', 'above'],
        ['left', 'below'],
        ['right', 'above'],
        ['right', 'below'],
    ] as const)('places the second set %s and %s', (horizontalPosition, secondSetPosition) => {
        const stations: ConnectingStation2026Props['stations'] = [
            [{ strokeColour: '#00A0E9', lineNum: '1', stnNum: '01' }],
            [{ strokeColour: '#00A0E9', lineNum: '2', stnNum: '02' }],
        ];
        const connection: ConnectingStation2026Props['connection'] = [horizontalPosition, secondSetPosition];
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <SvgAssetsContextProvider>
                    <ConnectingStation2026 stations={stations} connection={connection} />
                </SvgAssetsContextProvider>
            </svg>
        );
        const link = container.querySelector('[data-connecting-link="enclosing"]');
        const halfWidth = (ICON_FULL_WIDTH - ICON_STROKE_WIDTH + BORDER_WIDTH) / 2;
        const halfHeight = (ICON_FULL_HEIGHT - ICON_STROKE_WIDTH + BORDER_WIDTH) / 2;
        const bridgeDx = EFFECTIVE_BORDER_WIDTH + WHITE_BORDER_WIDTH / 2;
        const linkFromXOffset = EFFECTIVE_BORDER_WIDTH / 2;
        const linkToXOffset = bridgeDx + EFFECTIVE_BORDER_WIDTH / 2;
        const direction = horizontalPosition === 'right' ? 1 : -1;
        const toSide = horizontalPosition === 'right' ? 'left' : 'right';
        const fromX = direction * halfWidth + (horizontalPosition === 'right' ? -linkFromXOffset : linkFromXOffset);
        const toLocalX =
            (toSide === 'right' ? 1 : -1) * halfWidth + (toSide === 'right' ? -linkToXOffset : linkToXOffset);
        const secondX = fromX - toLocalX;
        const verticalDirection = secondSetPosition === 'below' ? 1 : -1;
        const secondY = verticalDirection * (2 * halfHeight + ICON_FULL_HEIGHT);
        const toX = secondX + toLocalX;
        const expectedPath = expectedEnclosingPath(fromX, 0, secondY, horizontalPosition, secondSetPosition);
        const interchangeGroups = container.querySelectorAll('svg > g > g');

        expect(container.querySelectorAll('[data-connecting-link]')).toHaveLength(1);
        expect(link).toHaveAttribute('fill', 'white');
        expect(link).toHaveAttribute('stroke', '#aaa');
        expect(link).toHaveAttribute('d', expectedPath);
        expect(interchangeGroups).toHaveLength(4);
        expect(interchangeGroups[1]).toHaveAttribute('transform', `translate(${secondX},${secondY})`);
        expect(toX).toBeCloseTo(fromX);
    });

    it('layers both interchange borders below the connecting link and their content above it', () => {
        const stations: ConnectingStation2026Props['stations'] = [
            [{ strokeColour: '#00A0E9', lineNum: '1', stnNum: '01' }],
            [{ strokeColour: '#00A0E9', lineNum: '2', stnNum: '02' }],
        ];
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <SvgAssetsContextProvider>
                    <ConnectingStation2026 stations={stations} connection={['right', 'below']} />
                </SvgAssetsContextProvider>
            </svg>
        );
        const root = container.querySelector('svg > g');
        const layers = Array.from(root?.children ?? []);

        expect(layers.map(layer => layer.localName)).toEqual(['g', 'g', 'path', 'g', 'g']);
        expect(layers[2]).toBe(container.querySelector('[data-connecting-link="enclosing"]'));
    });

    it('uses the facing outer station centers from each set', () => {
        const station = { strokeColour: '#00A0E9', lineNum: '1', stnNum: '01' };
        const stations: ConnectingStation2026Props['stations'] = [
            [station, station, station],
            [station, station, station],
        ];
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <SvgAssetsContextProvider>
                    <ConnectingStation2026 stations={stations} connection={['right', 'below']} />
                </SvgAssetsContextProvider>
            </svg>
        );
        const halfWidth = (ICON_FULL_WIDTH - ICON_STROKE_WIDTH + BORDER_WIDTH) / 2;
        const halfHeight = (ICON_FULL_HEIGHT - ICON_STROKE_WIDTH + BORDER_WIDTH) / 2;
        const rowOffsetX = ICON_FULL_WIDTH / 2;
        const linkFromXOffset = EFFECTIVE_BORDER_WIDTH / 2;
        const bridgeDx = EFFECTIVE_BORDER_WIDTH + WHITE_BORDER_WIDTH / 2;
        const linkToXOffset = bridgeDx + EFFECTIVE_BORDER_WIDTH / 2;
        const fromX = rowOffsetX + halfWidth - linkFromXOffset;
        const toX = -halfWidth + linkToXOffset;
        const expectedX = fromX - toX;
        const expectedY = 2 * ICON_FULL_HEIGHT + 2 * halfHeight;

        expect(container.querySelectorAll('[data-connecting-link]')).toHaveLength(1);
        const translation = container
            .querySelectorAll('svg > g > g')[1]
            .getAttribute('transform')
            ?.match(/-?\d+(?:\.\d+)?/g)
            ?.map(Number);
        expect(translation?.[0]).toBeCloseTo(expectedX);
        expect(translation?.[1]).toBeCloseTo(expectedY);
    });

    it('uses the requested distance between the station sets', () => {
        const stations: ConnectingStation2026Props['stations'] = [
            [{ strokeColour: '#00A0E9', lineNum: '1', stnNum: '01' }],
            [{ strokeColour: '#00A0E9', lineNum: '2', stnNum: '02' }],
        ];
        const distance = 24;
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <SvgAssetsContextProvider>
                    <ConnectingStation2026 stations={stations} connection={['right', 'below']} distance={distance} />
                </SvgAssetsContextProvider>
            </svg>
        );
        const halfHeight = (ICON_FULL_HEIGHT - ICON_STROKE_WIDTH + BORDER_WIDTH) / 2;
        const translation = container
            .querySelectorAll('svg > g > g')[1]
            .getAttribute('transform')
            ?.match(/-?\d+(?:\.\d+)?/g)
            ?.map(Number);

        expect(translation?.[1]).toBeCloseTo(2 * halfHeight + distance);
    });

    it('anchors both sets and the connector at the first set station without changing their relative positions', () => {
        const stations: ConnectingStation2026Props['stations'] = [
            [
                { strokeColour: '#00A0E9', lineNum: '1', stnNum: '01' },
                { strokeColour: '#00A0E9', lineNum: '1', stnNum: '02' },
            ],
            [{ strokeColour: '#00A0E9', lineNum: '2', stnNum: '03' }],
        ];
        const unanchoredRef = createRef<ConnectingStation2026Handle>();
        const anchoredRef = createRef<ConnectingStation2026Handle>();
        const { container, rerender } = render(
            <svg role="img" aria-label="Test SVG">
                <SvgAssetsContextProvider>
                    <ConnectingStation2026
                        ref={unanchoredRef}
                        stations={stations}
                        connection={['right', 'below']}
                        columns={[2, 1]}
                    />
                </SvgAssetsContextProvider>
            </svg>
        );
        const unanchoredCoordinates = unanchoredRef.current?.getCoordinates();

        rerender(
            <svg role="img" aria-label="Test SVG">
                <SvgAssetsContextProvider>
                    <ConnectingStation2026
                        ref={anchoredRef}
                        stations={stations}
                        connection={['right', 'below']}
                        columns={[2, 1]}
                        anchorAt={1}
                    />
                </SvgAssetsContextProvider>
            </svg>
        );

        const coordinates = anchoredRef.current?.getCoordinates();
        const bboxes = anchoredRef.current?.getCorrectedBBox();
        const anchorX = ICON_FULL_WIDTH / 2;
        const priorSecondCoordinates = unanchoredCoordinates?.[1][0];
        const anchoredSecondCoordinates = coordinates?.[1][0];

        expect(coordinates?.[0][1]).toEqual([0, 0]);
        expect(anchoredSecondCoordinates?.[0]).toBeCloseTo((priorSecondCoordinates?.[0] ?? 0) - anchorX);
        expect(anchoredSecondCoordinates?.[1]).toBeCloseTo(priorSecondCoordinates?.[1] ?? 0);
        expect(bboxes).toHaveLength(2);
        const linkStartX = Number(
            container
                .querySelector('[data-connecting-link="enclosing"]')
                ?.getAttribute('d')
                ?.match(/^M(-?[\d.]+)/)?.[1]
        );
        expect(linkStartX).toBeCloseTo(
            (ICON_FULL_WIDTH - ICON_STROKE_WIDTH + BORDER_WIDTH) / 2 - EFFECTIVE_BORDER_WIDTH / 2
        );
    });

    it('renders the enclosing link as one white-filled outlined path', () => {
        const stations: ConnectingStation2026Props['stations'] = [
            [{ strokeColour: '#00A0E9', lineNum: '1', stnNum: '01' }],
            [{ strokeColour: '#00A0E9', lineNum: '2', stnNum: '02' }],
        ];
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <SvgAssetsContextProvider>
                    <ConnectingStation2026 stations={stations} connection={['left', 'above']} />
                </SvgAssetsContextProvider>
            </svg>
        );
        const link = container.querySelector('[data-connecting-link="enclosing"]');
        const halfWidth = (ICON_FULL_WIDTH - ICON_STROKE_WIDTH + BORDER_WIDTH) / 2;
        const linkX = -halfWidth + EFFECTIVE_BORDER_WIDTH / 2;
        const halfHeight = (ICON_FULL_HEIGHT - ICON_STROKE_WIDTH + BORDER_WIDTH) / 2;
        const linkEndY = -(2 * halfHeight + ICON_FULL_HEIGHT);

        expect(container.querySelectorAll('[data-connecting-link]')).toHaveLength(1);
        expect(link).toHaveAttribute('fill', 'white');
        expect(link).toHaveAttribute('stroke', '#aaa');
        expect(link).toHaveAttribute('stroke-width', `${EFFECTIVE_BORDER_WIDTH}`);
        expect(link).toHaveAttribute('d', expectedEnclosingPath(linkX, 0, linkEndY, 'left', 'above'));
    });
});
