import InterchangeStation2024Component, {
    type Coordinates,
    type InterchangeStation2024Handle,
    type InterchangeStation2024Props,
} from './interchange-station-2024';
import '../../index.css';
import type { StoryObj } from '@storybook/react-vite';
import { useContext, useEffect, useRef, useState } from 'react';
import SvgAssetsContext from '../../utils/context/svg-assets-context';
import SvgAssetsContextProvider from '../../utils/context/svg-assets-context-provider';
import { stationOptions } from './station-options';

const Demo = (props: InterchangeStation2024Props) => {
    const [coordinates, setCoordinates] = useState<Coordinates[]>([]);
    const [borderBox, setBorderBox] = useState<SVGRect>();

    const { update } = useContext(SvgAssetsContext);
    const ref = useRef<InterchangeStation2024Handle>(null);

    useEffect(() => {
        if (ref.current) {
            setCoordinates(ref.current.getCoordinates());
            setBorderBox(ref.current.getCorrectedBBox());
        }
    }, [ref.current, props.stations, props.columns, props.topHeavy, props.anchorAt, props.osiPosition]);

    useEffect(() => {
        const debugWindow = window as Window & {
            update?: typeof update;
            ref?: InterchangeStation2024Handle | null;
        };
        debugWindow.update = update;
        debugWindow.ref = ref.current;
    }, [update, ref.current]);

    return (
        <>
            <InterchangeStation2024Component {...props} ref={ref} />
            <g transform="translate(40,40)">
                <rect height={60} width={60} fill="white" />
                <text fontSize={10}>
                    {coordinates.map((coord, index) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: These stateless debug labels are identified by their list positions.
                        <tspan x={0} dy={10} key={index}>
                            ({coord.join(', ')})
                        </tspan>
                    ))}
                </text>
            </g>
            {borderBox && (
                <rect
                    x={borderBox.x}
                    y={borderBox.y}
                    width={borderBox.width}
                    height={borderBox.height}
                    className="shining-border"
                />
            )}
        </>
    );
};

const WrappedDemo = (props: InterchangeStation2024Props) => {
    return (
        <SvgAssetsContextProvider>
            <Demo {...props} />
        </SvgAssetsContextProvider>
    );
};

export default {
    title: 'GZMTR/Interchange Station 2024',
    component: WrappedDemo,
};

type Story = StoryObj<typeof InterchangeStation2024Component>;

export const InterchangeStation2024: Story = {
    args: {
        stations: [],
        classNames: { digits: 'rmg-name__en' },
    },
    argTypes: {
        stations: {
            options: Object.keys(stationOptions),
            mapping: stationOptions,
            control: {
                type: 'select',
            },
        },
        columns: {
            control: { type: 'range', min: 1, max: 5, step: 1 },
        },
        topHeavy: {
            options: [true, false],
            control: { type: 'radio' },
        },
        anchorAt: {
            control: { type: 'range', min: -1, max: 3, step: 1 },
        },
        osiPosition: {
            options: ['left', 'right'],
            control: { type: 'radio' },
        },
    },
};
