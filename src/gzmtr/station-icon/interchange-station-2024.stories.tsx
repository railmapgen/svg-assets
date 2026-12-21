import InterchangeStation2024Component, {
    Coordinates,
    InterchangeStation2024Handle,
    InterchangeStation2024Props,
} from './interchange-station-2024';
import '../../index.css';
import { StoryObj } from '@storybook/react-vite';
import { useContext, useEffect, useRef, useState } from 'react';
import SvgAssetsContextProvider from '../../utils/context/svg-assets-context-provider';
import SvgAssetsContext from '../../utils/context/svg-assets-context';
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
    }, [ref.current, props.stations, props.columns, props.topHeavy, props.osiPosition]);

    useEffect(() => {
        (window as any).update = update;
        (window as any).ref = ref.current;
    }, [update, ref.current]);

    return (
        <>
            <InterchangeStation2024Component {...props} ref={ref} />
            <g transform="translate(40,40)">
                <rect height={60} width={60} fill="white" />
                <text fontSize={10}>
                    {coordinates.map((coord, i) => (
                        <tspan x={0} dy={10} key={i}>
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
