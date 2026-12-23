import { MonoColour } from '@railmapgen/rmg-palette-resources';
import { render, screen, within } from '@testing-library/react';
import { createRef } from 'react';
import { expect, vi } from 'vitest';
import LineIcon from './line-icon';

const mockGetBBox = vi.fn();
Object.defineProperty(SVGElement.prototype, 'getBBox', { configurable: true, value: mockGetBBox });

describe('GZMTR - LineIcon', () => {
    beforeEach(() => {
        mockGetBBox.mockReturnValue(new DOMRect(0, 0, 0, 0));
    });

    it('Can render line icon for passed station as expected', () => {
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <LineIcon
                    zhName="18号线"
                    enName="Line 18"
                    foregroundColour={MonoColour.black}
                    backgroundColour="#000000"
                    passed
                />
            </svg>
        );

        const gEl = container.querySelector('g');
        expect(gEl).toBeInTheDocument();
        expect(gEl?.getAttribute('fill')).toBe(MonoColour.white);

        const rectEl = container.querySelector('rect');
        expect(rectEl).toBeInTheDocument();
        expect(rectEl?.getAttribute('fill')).toBe('#aaa');
    });

    it('Can render type 1 line icon as expected', () => {
        render(
            <svg role="img" aria-label="Test SVG">
                <LineIcon
                    zhName="18号线"
                    enName="Line 18"
                    foregroundColour={MonoColour.white}
                    backgroundColour="#000000"
                />
            </svg>
        );

        // text is separated in 3 elements
        const digitGroup = screen.getByText('18').parentElement;
        if (!digitGroup) throw new Error('Expected the digit text to have a parent group');
        expect(within(digitGroup).getByText('号线')).toBeInTheDocument();
        expect(screen.getByText('18').tagName).toBe('text');
        expect(screen.getByText('号线').tagName).toBe('text');
        expect(screen.getByText('Line 18').tagName).toBe('text');
    });

    it('Can render type 1 line icon with digits spanning as expected', () => {
        render(
            <svg role="img" aria-label="Test SVG">
                <LineIcon
                    zhName="18号线"
                    enName="Line 18"
                    foregroundColour={MonoColour.white}
                    backgroundColour="#000000"
                    spanDigits={true}
                />
            </svg>
        );

        // remaining part
        expect(screen.getByText('号线').tagName).toBe('text');
        expect(screen.getByText('Line 18').tagName).toBe('text');

        // digits part
        expect(screen.getByText('18').tagName).toBe('text');
    });

    it('Can render type 2 line icon as expected', () => {
        render(
            <svg role="img" aria-label="Test SVG">
                <LineIcon
                    zhName="APM线"
                    enName="APM Line"
                    foregroundColour={MonoColour.white}
                    backgroundColour="#000000"
                />
            </svg>
        );

        // remaining part
        expect(screen.getByText('线').tagName).toBe('text');
        expect(screen.getByText('Line').tagName).toBe('text');

        // common part
        expect(screen.getByText('APM').tagName).toBe('text');
    });

    it('Can render type 3 line icon as expected', () => {
        render(
            <svg role="img" aria-label="Test SVG">
                <LineIcon
                    zhName="佛山2号线"
                    enName="Foshan Line 2"
                    foregroundColour={MonoColour.white}
                    backgroundColour="#000000"
                />
            </svg>
        );

        expect(screen.getByText('佛山2号线').tagName).toBe('text');
        expect(screen.getByText('Foshan Line 2').tagName).toBe('text');
    });

    it('Can render type 3 line icon with extra long name as expected', () => {
        mockGetBBox.mockReturnValue(new DOMRect(0, 0, 50, 0));

        render(
            <svg role="img" aria-label="Test SVG">
                <LineIcon
                    zhName="海珠有轨1号线"
                    enName="THZ1"
                    foregroundColour={MonoColour.white}
                    backgroundColour="#000000"
                />
            </svg>
        );

        expect(screen.getByTestId('intBox')).toHaveAttribute('width', '54');
    });

    it('Can forward ref to internal g element', () => {
        const ref = createRef<SVGGElement>();
        render(
            <svg role="img" aria-label="Test SVG">
                <LineIcon
                    ref={ref}
                    zhName="18号线"
                    enName="Line 18"
                    foregroundColour={MonoColour.black}
                    backgroundColour="#000000"
                />
            </svg>
        );
        expect(ref.current?.tagName).toBe('g');
    });

    it('Can apply props on text elements', () => {
        render(
            <svg role="img" aria-label="Test SVG">
                <LineIcon
                    zhName="佛山2号线"
                    enName="Foshan Line 2"
                    foregroundColour={MonoColour.black}
                    backgroundColour="#000000"
                    textProps={{
                        zh: {
                            fontFamily: 'Kaiti SC',
                            fontWeight: 700,
                        },
                        en: {
                            fontFamily: 'Times New Roman',
                            fontStyle: 'italic',
                        },
                    }}
                />
            </svg>
        );

        const zh = screen.getByText('佛山2号线');
        expect(zh).toHaveAttribute('font-family', 'Kaiti SC');
        expect(zh).toHaveAttribute('font-weight', '700');

        const en = screen.getByText('Foshan Line 2');
        expect(en).toHaveAttribute('font-family', 'Times New Roman');
        expect(en).toHaveAttribute('font-style', 'italic');
    });
});
