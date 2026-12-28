import type { ColourHex, MonoColour } from '@railmapgen/rmg-palette-resources';
import { forwardRef, memo, type SVGProps } from 'react';
import LineIconLong from './line-icon-long';
import LineIconNumber from './line-icon-number';
import LineIconSpan from './line-icon-span';
import LineIconText from './line-icon-text';
import { getCommonStarts, getLeadingDigits } from './utils';

type TextElementSelector = 'digits' | 'zh' | 'en';
type LineIconSelector = 'wrapper' | TextElementSelector;

export interface LineIconProps extends SVGProps<SVGGElement> {
    /** Chinese line name; used to select the badge layout. */
    zhName: string;
    /** English line name shown beneath the Chinese name. */
    enName: string;
    /** Colour used for the line-name text. */
    foregroundColour: MonoColour;
    /** Badge background colour. */
    backgroundColour: ColourHex;
    /** Renders the badge text in the passed/greyed-out style. */
    passed?: boolean;
    /** Spans the leading digits across the badge for supported line-name layouts. */
    spanDigits?: boolean;
    /** Class names for the outer group, digits, Chinese name, and English name. */
    classNames?: Partial<Record<LineIconSelector, SVGProps<SVGGElement>['className']>>;
    /** SVG text props for the digits, Chinese name, and English name, respectively. */
    textProps?: Partial<Record<TextElementSelector, Omit<SVGProps<SVGTextElement>, 'className'>>>;
}

/** Renders a GZMTR line badge, selecting a number, span, or text layout from the supplied names. Accepts SVG `<g>` props and a group ref. */
export default memo(
    forwardRef<SVGGElement, LineIconProps>(function LineIcon(props, ref) {
        const { zhName, enName, spanDigits } = props;

        const type = getType(zhName, enName);

        switch (type) {
            case 1:
                return spanDigits ? <LineIconSpan ref={ref} {...props} /> : <LineIconNumber ref={ref} {...props} />;
            case 2:
                return <LineIconSpan ref={ref} {...props} />;
            default:
                return zhName.length >= 5 ? (
                    <LineIconLong ref={ref} {...props} />
                ) : (
                    <LineIconText ref={ref} {...props} />
                );
        }
    })
);

/**
 * type 1: 2号线
 * type 2: APM线
 * type 3: 佛山2号线
 */
const getType = (zhName: string, enName: string): number => {
    const leadingDigits = getLeadingDigits(zhName);
    if (leadingDigits !== undefined) return 1;

    const commonStarts = getCommonStarts(zhName, enName);
    if (commonStarts !== undefined) {
        return 2;
    }

    return 3;
};
