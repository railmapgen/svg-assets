import { type ColourHex, MonoColour } from '@railmapgen/rmg-palette-resources';
import clsx from 'clsx';
import { forwardRef, memo, type SVGProps } from 'react';
import IntercityIcon, { INTERCITY_ICON_HEIGHT, INTERCITY_ICON_WIDTH } from '../icons/intercity-icon';
import InterchangeBox from './interchange-box';
import { DEFAULT_LINE_ICON_BOX_HEIGHT, DEFAULT_LINE_ICON_BOX_WIDTH } from './utils';

type TextElementSelector = 'zh' | 'en';

export interface GuangdongIntercityLineIconProps extends SVGProps<SVGGElement> {
    /** Colour used for the icon strokes and line-name text. */
    foregroundColour: MonoColour;
    /** Badge background colour. */
    backgroundColour: ColourHex;
    /** Renders the badge in the passed/greyed-out style. */
    passed?: boolean;
    /** Class names for the outer group, Chinese name, and English name. */
    classNames?: Partial<Record<'wrapper' | TextElementSelector, SVGProps<SVGGElement>['className']>>;
    /** SVG text props for the Chinese and English names, respectively. */
    textProps?: Partial<Record<TextElementSelector, Omit<SVGProps<SVGTextElement>, 'className'>>>;
}

// Trim binary floating-point artefacts from the calculated values below.
const calculated = (value: number) => Number(value.toFixed(3));

// The icon is scaled up from its fixed viewBox dimension to fill the box
// height between the top and bottom edge gaps, keeping its aspect ratio.
const EDGE_GAP = 3.5;
const ICON_HEIGHT = DEFAULT_LINE_ICON_BOX_HEIGHT - 2 * EDGE_GAP;
const ICON_WIDTH = calculated((ICON_HEIGHT * INTERCITY_ICON_WIDTH) / INTERCITY_ICON_HEIGHT);

const GROUP_WIDTH = DEFAULT_LINE_ICON_BOX_WIDTH - 2 * EDGE_GAP;

// The box is centred on x=0 (see InterchangeBox), so centring the group in
// the box is half its width to the left of the origin; vertically the group
// starts one edge gap below the box top.
const GROUP_X = calculated(-GROUP_WIDTH / 2);
const GROUP_Y = EDGE_GAP;

// Fixed text layout: the text group sits right of the icon sharing its top
// edge, the Chinese name is bold, and letter spacing brings the English
// name to almost the same width as the Chinese name.
const TEXT_GROUP_X = 19;
const TEXT_GROUP_Y = 0;
const ZH_FONT_SIZE = 9.5;
const ZH_LETTER_SPACING = 0.75;
const ZH_Y = 5.2;
const EN_FONT_SIZE = 4.5;
const EN_LETTER_SPACING = 0.4;
const EN_Y = 14.5;

/**
 * Renders the Guangdong Intercity line badge: the intercity pictogram beside
 * fixed "城际 / Intercity" text, in the same box as a GZMTR LineIcon.
 * Accepts SVG `<g>` props and a group ref.
 */
export default memo(
    forwardRef<SVGGElement, GuangdongIntercityLineIconProps>(function GuangdongIntercityLineIcon(props, ref) {
        const { foregroundColour, backgroundColour, passed, className, classNames, children, textProps, ...others } =
            props;

        const foreground = passed ? MonoColour.white : foregroundColour;
        const background = passed ? '#aaa' : backgroundColour;

        return (
            <g ref={ref} fill={foreground} className={clsx(classNames?.wrapper, className)} {...others}>
                <InterchangeBox fill={background} />
                <g transform={`translate(${GROUP_X},${GROUP_Y})`}>
                    <IntercityIcon
                        width={ICON_WIDTH}
                        height={ICON_HEIGHT}
                        foregroundColour={foreground}
                        backgroundColour={background}
                        aria-hidden={true}
                    />
                    <g transform={`translate(${TEXT_GROUP_X},${TEXT_GROUP_Y})`}>
                        <text
                            fontSize={ZH_FONT_SIZE}
                            letterSpacing={ZH_LETTER_SPACING}
                            y={ZH_Y}
                            textAnchor="start"
                            dominantBaseline="central"
                            className={classNames?.zh}
                            {...textProps?.zh}
                            // Inline style so bold wins over a caller class
                            // (e.g. rmg-name__zh) setting font-weight: normal,
                            // which would override a fontWeight attribute.
                            style={{ fontWeight: 'bold', ...textProps?.zh?.style }}
                        >
                            城际
                        </text>
                        <text
                            fontSize={EN_FONT_SIZE}
                            letterSpacing={EN_LETTER_SPACING}
                            y={EN_Y}
                            textAnchor="start"
                            dominantBaseline="middle"
                            className={classNames?.en}
                            {...textProps?.en}
                        >
                            Intercity
                        </text>
                    </g>
                </g>

                {children}
            </g>
        );
    })
);
