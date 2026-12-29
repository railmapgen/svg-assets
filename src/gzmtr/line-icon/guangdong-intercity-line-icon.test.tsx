import { MonoColour } from '@railmapgen/rmg-palette-resources';
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import GuangdongIntercityLineIcon from './guangdong-intercity-line-icon';

describe('GZMTR - GuangdongIntercityLineIcon', () => {
    it('Can render the fixed intercity badge as expected', () => {
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <GuangdongIntercityLineIcon foregroundColour={MonoColour.white} backgroundColour="#17186A" />
            </svg>
        );

        expect(screen.getByText('城际')).toBeInTheDocument();
        expect(screen.getByText('Intercity')).toBeInTheDocument();

        const rectEl = screen.getByTestId('intBox');
        expect(rectEl).toHaveAttribute('fill', '#17186A');
        expect(rectEl).toHaveAttribute('width', '45');
        expect(rectEl).toHaveAttribute('height', '24');

        // The icon is scaled up from its fixed viewBox dimension to fill the
        // box height between the 3.5-unit top/bottom gaps, and takes the
        // badge colours.
        const iconEl = container.querySelector('svg svg');
        expect(iconEl).toHaveAttribute('width', '17.222');
        expect(iconEl).toHaveAttribute('height', '17');
        const tileEl = iconEl?.querySelector('path');
        expect(tileEl).toHaveAttribute('fill', '#17186A');
        expect(tileEl).toHaveAttribute('stroke', MonoColour.white);
    });

    it('Centres the icon and text group in the box with calculated positions', () => {
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <GuangdongIntercityLineIcon foregroundColour={MonoColour.white} backgroundColour="#17186A" />
            </svg>
        );

        // The group is 45 - 2 * 3.5 = 38 wide, centred on the box centre
        // x=0, starting one edge gap below the box top.
        const groupEl = container.querySelector('g > g');
        expect(groupEl).toHaveAttribute('transform', 'translate(-19,3.5)');

        // Both text rows are start-anchored in the fixed text group right
        // of the icon, sharing its top edge.
        const textGroupEl = screen.getByText('城际').parentElement;
        expect(textGroupEl).toHaveAttribute('transform', 'translate(19,0)');
        expect(screen.getByText('Intercity').parentElement).toBe(textGroupEl);

        // Chinese row is bold (inline style, so a caller class setting
        // font-weight: normal cannot override it) and letter-spaced;
        // English is letter-spaced to almost the same width.
        const zhEl = screen.getByText('城际');
        expect(zhEl).toHaveAttribute('text-anchor', 'start');
        expect(zhEl).toHaveAttribute('font-size', '9.5');
        expect(zhEl).toHaveAttribute('letter-spacing', '0.75');
        expect(zhEl.getAttribute('style')).toContain('font-weight: bold');
        expect(zhEl).toHaveAttribute('y', '5.2');

        const enEl = screen.getByText('Intercity');
        expect(enEl).toHaveAttribute('text-anchor', 'start');
        expect(enEl).toHaveAttribute('font-size', '4.5');
        expect(enEl).toHaveAttribute('letter-spacing', '0.4');
        expect(enEl).toHaveAttribute('y', '14.5');
    });

    it('Can render the badge for a passed station as expected', () => {
        const { container } = render(
            <svg role="img" aria-label="Test SVG">
                <GuangdongIntercityLineIcon foregroundColour={MonoColour.black} backgroundColour="#17186A" passed />
            </svg>
        );

        const gEl = container.querySelector('g');
        expect(gEl).toHaveAttribute('fill', MonoColour.white);
        expect(screen.getByTestId('intBox')).toHaveAttribute('fill', '#aaa');

        const tileEl = container.querySelector('svg svg path');
        expect(tileEl).toHaveAttribute('fill', '#aaa');
        expect(tileEl).toHaveAttribute('stroke', MonoColour.white);
    });

    it('Can forward ref to internal g element', () => {
        const ref = createRef<SVGGElement>();
        render(
            <svg role="img" aria-label="Test SVG">
                <GuangdongIntercityLineIcon ref={ref} foregroundColour={MonoColour.white} backgroundColour="#17186A" />
            </svg>
        );
        expect(ref.current?.tagName).toBe('g');
    });

    it('Can apply class names and props on text elements', () => {
        render(
            <svg role="img" aria-label="Test SVG">
                <GuangdongIntercityLineIcon
                    foregroundColour={MonoColour.white}
                    backgroundColour="#17186A"
                    classNames={{ zh: 'rmg-name__zh', en: 'rmg-name__en' }}
                    textProps={{
                        zh: { fontFamily: 'Kaiti SC' },
                        en: { fontFamily: 'Times New Roman' },
                    }}
                />
            </svg>
        );

        expect(screen.getByText('城际')).toHaveClass('rmg-name__zh');
        expect(screen.getByText('城际')).toHaveAttribute('font-family', 'Kaiti SC');
        expect(screen.getByText('Intercity')).toHaveClass('rmg-name__en');
        expect(screen.getByText('Intercity')).toHaveAttribute('font-family', 'Times New Roman');
    });
});
