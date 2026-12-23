import { render } from '@testing-library/react';
import { createRef } from 'react';
import { vi } from 'vitest';
import { ICON_FULL_HEIGHT, ICON_FULL_WIDTH } from '../constants';
import InterchangeStation2024, {
    getInteriorGaps,
    getTranslates,
    type InterchangeStation2024Handle,
} from './interchange-station-2024';

const mockGetBBox = vi.fn();
Object.defineProperty(SVGElement.prototype, 'getBBox', { configurable: true, value: mockGetBBox });

describe('InterchangeStation2024', () => {
    describe('getInteriorGaps', () => {
        it.each([
            { size: 2, columns: 1, expected: [] },
            { size: 3, columns: 1, expected: [] },
            { size: 3, columns: 3, expected: [] },
            { size: 4, columns: 2, expected: [[0, 0]] },
            {
                size: 8,
                columns: 4,
                expected: [
                    [-1, 0],
                    [0, 0],
                    [1, 0],
                ],
            },
            {
                size: 9,
                columns: 3,
                expected: [
                    [-0.5, -0.5],
                    [0.5, -0.5],
                    [-0.5, 0.5],
                    [0.5, 0.5],
                ],
            },
            {
                size: 6,
                columns: 4,
                expected: [[0, 0]],
            },
            {
                size: 5,
                columns: 3,
                expected: [
                    [-0.5, 0],
                    [0, 0],
                    [0.5, 0],
                ],
            },
            {
                size: 8,
                columns: 5,
                expected: [
                    [-0.5, 0],
                    [0.5, 0],
                ],
            },
        ])(
            'calculates normalized hole centers for $size stations in $columns columns',
            ({ size, columns, expected }) => {
                expect(getInteriorGaps(size, columns)).toEqual(expected);
            }
        );

        it('keeps normalized hole centers when a short row is top-heavy', () => {
            expect(getInteriorGaps(5, 3, true)).toEqual([
                [-0.5, 0],
                [0, 0],
                [0.5, 0],
            ]);
        });
    });

    describe('InterchangeStation2024 - translate', () => {
        const normaliser = ([x, y]: [number, number]): [number, number] => [x / ICON_FULL_WIDTH, y / ICON_FULL_HEIGHT];

        it.each([
            { size: 0, columns: 1, expected: [] },
            { size: 1, columns: 1, expected: [[0, 0]] },
            { size: 1, columns: 10, expected: [[0, 0]] },
            {
                size: 2,
                columns: 1,
                expected: [
                    [0, -0.5],
                    [0, 0.5],
                ],
            },
            {
                size: 2,
                columns: 2,
                expected: [
                    [-0.5, 0],
                    [0.5, 0],
                ],
            },
            {
                size: 2,
                columns: 10,
                expected: [
                    [-0.5, 0],
                    [0.5, 0],
                ],
            },
            {
                size: 3,
                columns: 1,
                expected: [
                    [0, -1],
                    [0, 0],
                    [0, 1],
                ],
            },
            {
                size: 3,
                columns: 2,
                expected: [
                    [0, -0.5],
                    [-0.5, 0.5],
                    [0.5, 0.5],
                ],
            },
            {
                size: 3,
                columns: 2,
                topHeavy: true,
                expected: [
                    [-0.5, -0.5],
                    [0.5, -0.5],
                    [0, 0.5],
                ],
            },
            {
                size: 4,
                columns: 2,
                expected: [
                    [-0.5, -0.5],
                    [0.5, -0.5],
                    [-0.5, 0.5],
                    [0.5, 0.5],
                ],
            },
            {
                size: 5,
                columns: 2,
                expected: [
                    [0, -1],
                    [-0.5, 0],
                    [0.5, 0],
                    [-0.5, 1],
                    [0.5, 1],
                ],
            },
            {
                size: 5,
                columns: 2,
                topHeavy: true,
                expected: [
                    [-0.5, -1],
                    [0.5, -1],
                    [-0.5, 0],
                    [0.5, 0],
                    [0, 1],
                ],
            },
            {
                size: 5,
                columns: 3,
                expected: [
                    [-0.5, -0.5],
                    [0.5, -0.5],
                    [-1, 0.5],
                    [0, 0.5],
                    [1, 0.5],
                ],
            },
            {
                size: 5,
                columns: 10,
                expected: [
                    [-2, 0],
                    [-1, 0],
                    [0, 0],
                    [1, 0],
                    [2, 0],
                ],
            },
        ])(
            'Can calculate translate parameters for size $size, columns $columns, topHeavy = $topHeavy',
            ({ size, columns, topHeavy, expected }) => {
                expect(getTranslates(size, columns, topHeavy).map(normaliser)).toEqual(expected);
            }
        );
    });

    describe('InterchangeStation2024 - handle', () => {
        it('Can forward ref and get imperative handle', () => {
            mockGetBBox.mockReturnValue(new DOMRect(0, 0, 14, 0));

            const ref = createRef<InterchangeStation2024Handle>();
            render(
                <svg role="img" aria-label="Test SVG">
                    <InterchangeStation2024
                        ref={ref}
                        stations={[
                            {
                                strokeColour: '#008C95',
                                lineNum: '8',
                                stnNum: '27',
                            },
                            {
                                strokeColour: '#ffb00a',
                                lineNum: '11',
                                stnNum: '02',
                            },
                        ]}
                    />
                </svg>
            );

            expect(ref.current?.getCoordinates()).toHaveLength(2);
            expect(ref.current?.getCorrectedBBox()).toMatchObject({
                x: expect.any(Number),
                y: expect.any(Number),
                width: expect.any(Number),
                height: expect.any(Number),
            });
            expect(ref.current?.getTranslate()).toEqual([0, 0]);
            expect(ref.current?.target?.querySelectorAll('path').length).toBeGreaterThan(0);
        });

        it('includes the anchor translation in the corrected bounding box', () => {
            mockGetBBox.mockReturnValue(new DOMRect(0, 0, ICON_FULL_WIDTH, ICON_FULL_HEIGHT));

            const ref = createRef<InterchangeStation2024Handle>();
            const stations = [{ strokeColour: '#008C95' }, { strokeColour: '#ffb00a' }];
            const { rerender } = render(
                <svg role="img" aria-label="Test SVG">
                    <InterchangeStation2024 ref={ref} stations={stations} columns={2} anchorAt={0} />
                </svg>
            );
            const firstBox = ref.current?.getCorrectedBBox();

            rerender(
                <svg role="img" aria-label="Test SVG">
                    <InterchangeStation2024 ref={ref} stations={stations} columns={2} anchorAt={1} />
                </svg>
            );
            const secondBox = ref.current?.getCorrectedBBox();

            expect(firstBox).toBeDefined();
            expect(secondBox).toBeDefined();
            expect(secondBox?.x).toBeCloseTo((firstBox?.x ?? 0) - ICON_FULL_WIDTH);
            expect(secondBox?.y).toBe(firstBox?.y);
        });
    });

    it('fills only the three interior holes in a four-by-two layout', () => {
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <InterchangeStation2024
                    stations={Array.from({ length: 8 }, (_, i) => ({
                        strokeColour: '#008C95',
                        lineNum: String(i + 1),
                    }))}
                    columns={4}
                />
            </svg>
        );

        const whiteHoleCircles = container.querySelectorAll('circle[fill="white"]');
        expect(whiteHoleCircles).toHaveLength(3);
        Array.from(whiteHoleCircles).forEach(circle => {
            expect(Number(circle.getAttribute('r'))).toBeCloseTo(ICON_FULL_HEIGHT / 2);
        });
    });

    it('fills all four interior holes in a three-by-three layout', () => {
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <InterchangeStation2024
                    stations={Array.from({ length: 9 }, () => ({ strokeColour: '#008C95' }))}
                    columns={3}
                />
            </svg>
        );

        const whiteHoleCircles = container.querySelectorAll('circle[fill="white"]');
        expect(whiteHoleCircles).toHaveLength(4);
        Array.from(whiteHoleCircles).forEach(circle => {
            expect(Number(circle.getAttribute('r'))).toBeCloseTo(ICON_FULL_HEIGHT / 2);
        });
    });

    it('does not extend row gaps over the outlines of a shorter row', () => {
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <InterchangeStation2024
                    stations={Array.from({ length: 8 }, () => ({ strokeColour: '#008C95' }))}
                    columns={5}
                />
            </svg>
        );

        const whiteHoleCircles = container.querySelectorAll('circle[fill="white"]');
        expect(whiteHoleCircles).toHaveLength(2);
        Array.from(whiteHoleCircles).forEach(circle => {
            expect(Number(circle.getAttribute('r'))).toBeCloseTo(ICON_FULL_HEIGHT / 2);
        });
    });

    it('finds staggered triangular holes in a two-plus-three layout', () => {
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <InterchangeStation2024
                    stations={Array.from({ length: 5 }, () => ({ strokeColour: '#008C95' }))}
                    columns={3}
                />
            </svg>
        );

        const whiteHoleCircles = container.querySelectorAll('circle[fill="white"]');
        expect(whiteHoleCircles).toHaveLength(3);
        expect(
            Array.from(whiteHoleCircles)
                .map(circle => Number(circle.getAttribute('cx')))
                .sort((a, b) => a - b)
        ).toEqual([expect.closeTo(-ICON_FULL_WIDTH / 2), 0, expect.closeTo(ICON_FULL_WIDTH / 2)]);
        Array.from(whiteHoleCircles).forEach(circle => {
            expect(Number(circle.getAttribute('r'))).toBeCloseTo(ICON_FULL_HEIGHT / 2);
        });
    });
});
