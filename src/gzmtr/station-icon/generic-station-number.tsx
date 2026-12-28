import clsx from 'clsx';
import { type ExoticComponent, forwardRef, type SVGProps, useContext, useEffect, useRef, useState } from 'react';
import SvgAssetsContext from '../../utils/context/svg-assets-context';

export const TEXT_MAX_WIDTH = 17;
const FONTS = ['Arial'];

interface StationIconProps extends SVGProps<SVGPathElement> {
    stroke: string;
    filled?: boolean;
    bolder?: boolean;
}

type StationNumberSelector = 'wrapper' | 'digits';

/** Props shared by the FMetro and GZMTR station-number components. */
export interface GenericStationNumberProps extends SVGProps<SVGGElement> {
    /** Internal station-shape component. Supplied by the public system-specific wrappers. */
    Icon: ExoticComponent<StationIconProps>;
    /** Optional line number shown on the left side of the badge. */
    lineNum?: string;
    /** Optional station number shown on the right side of the badge. */
    stnNum?: string;
    /** Station outline colour. Required even when rendering a filled badge. */
    strokeColour: string;
    /** Renders the badge as passed (greyed out). */
    passed?: boolean;
    /** Badge scale: `sm` is 0.7×, `md` (default) is 1×, and `lg` is 1.6×. */
    size?: 'sm' | 'md' | 'lg';
    /** Class names for the outer group and number text. */
    classNames?: Partial<Record<StationNumberSelector, SVGProps<SVGGElement>['className']>>;
    /** SVG text props applied to both line and station number elements. */
    textProps?: Omit<SVGProps<SVGTextElement>, 'className'>;
    /** Uses the thicker border style used by Rail Map Generator. */
    bolderBorder?: boolean;
    /** Keeps the station colour on the border when `passed` is true. */
    alwaysShowColouredBorder?: boolean;
    /** Matches the line-number scale to the station-number scale when both fit within two characters. */
    useSameScale?: boolean;
}

/** Renders a system-specific station badge with optional line and station numbers. Accepts SVG `<g>` props and a ref to the outer group. */
export default forwardRef<SVGGElement, GenericStationNumberProps>(function GenericStationNumber(props, ref) {
    const {
        Icon,
        lineNum,
        stnNum,
        strokeColour,
        passed,
        size,
        bolderBorder,
        alwaysShowColouredBorder,
        useSameScale,
        className,
        classNames,
        children,
        textProps,
        ...others
    } = props;

    const { updateId } = useContext(SvgAssetsContext);

    const lineNumEl = useRef<SVGTextElement | null>(null);
    const stnNumEl = useRef<SVGTextElement | null>(null);

    const [lineNumBBox, setLineNumBBox] = useState({ width: 0 } as DOMRect);
    const [stnNumBBox, setStnNumBBox] = useState({ width: 0 } as DOMRect);

    const updateBBox = () => {
        if (lineNumEl.current) setLineNumBBox(lineNumEl.current.getBBox());
        if (stnNumEl.current) setStnNumBBox(stnNumEl.current.getBBox());
    };

    useEffect(() => {
        const abortController = new AbortController();
        updateBBox();
        document.fonts
            .load(`12px ${FONTS.join(', ')}`, (lineNum ?? '') + (stnNum ?? ''))
            .then()
            .finally(() => {
                setTimeout(() => {
                    if (!abortController.signal.aborted) {
                        updateBBox();
                    }
                }, 100);
            });

        return () => {
            abortController.abort();
        };
    }, [lineNum, stnNum, updateId]);

    const isLineNumLengthGreaterThanTwo = lineNum && lineNum.length > 2;
    const isStationNumLengthGreaterThanTwo = stnNum && stnNum.length > 2;
    useEffect(() => {
        if (useSameScale && (isLineNumLengthGreaterThanTwo || isStationNumLengthGreaterThanTwo)) {
            console.warn(
                'GenericStationNumber(), useSameScale props does not work when lineNum has more than 2 characters'
            );
        }
    }, [useSameScale, isLineNumLengthGreaterThanTwo, isStationNumLengthGreaterThanTwo]);

    const lineNumScale = TEXT_MAX_WIDTH / Math.max(TEXT_MAX_WIDTH, lineNumBBox.width);
    const stnNumScale =
        useSameScale && !isLineNumLengthGreaterThanTwo && !isStationNumLengthGreaterThanTwo
            ? lineNumScale
            : TEXT_MAX_WIDTH / Math.max(TEXT_MAX_WIDTH, stnNumBBox.width);

    const scale = size === 'sm' ? '0.7' : size === 'lg' ? '1.6' : 1;

    return (
        <g ref={ref} className={clsx(classNames?.wrapper, className)} {...others}>
            <g transform={`scale(${scale})`}>
                <Icon
                    stroke={passed && !alwaysShowColouredBorder ? '#aaa' : strokeColour}
                    filled={!lineNum && !stnNum}
                    bolder={bolderBorder}
                />
                {(lineNum || stnNum) && (
                    <g textAnchor="middle" fontSize={13.5} fill={passed ? '#aaa' : '#000'}>
                        <g transform={`translate(-9.25,0)scale(${lineNumScale})`}>
                            <text
                                ref={lineNumEl}
                                dominantBaseline="central"
                                x={0.5}
                                className={classNames?.digits}
                                {...textProps}
                            >
                                {lineNum}
                            </text>
                        </g>
                        <g transform={`translate(9.25,0)scale(${stnNumScale})`}>
                            <text
                                ref={stnNumEl}
                                dominantBaseline="central"
                                className={classNames?.digits}
                                {...textProps}
                            >
                                {stnNum}
                            </text>
                        </g>
                    </g>
                )}
            </g>

            {children}
        </g>
    );
});
