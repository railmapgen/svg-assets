import type { StoryObj } from '@storybook/react-vite';
import '../../index.css';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import SvgAssetsContext from '../../utils/context/svg-assets-context';
import SvgAssetsContextProvider from '../../utils/context/svg-assets-context-provider';
import { ICON_FULL_HEIGHT } from '../constants';
import ConnectingStation2026Component, {
    type ConnectingStation2026Handle,
    type ConnectingStation2026Props,
} from './connecting-station-2026';
import { stationOptions } from './station-options';

const DEFAULT_DISTANCE = 1.3 * ICON_FULL_HEIGHT;

const extendedStationOptions: Record<string, ConnectingStation2026Props['stations'][number]> = {
    Taojin: [{ strokeColour: '#C5003E', lineNum: '5', stnNum: '08' }],
    'Jianshe 6th Road': [
        { strokeColour: '#59621D', lineNum: '12', stnNum: '14' },
        { strokeColour: '#8E8C13', lineNum: '13', stnNum: '12' },
    ],
    ...stationOptions,
};

type StationOptionName = keyof typeof extendedStationOptions;
type ConnectingStation2026StoryArgs = Omit<ConnectingStation2026Props, 'stations' | 'columns'> & {
    firstStationSet: StationOptionName;
    secondStationSet: StationOptionName;
    firstColumns: number;
    secondColumns: number;
};

const Demo = ({
    firstStationSet,
    secondStationSet,
    firstColumns,
    secondColumns,
    ...props
}: ConnectingStation2026StoryArgs) => {
    const ref = useRef<ConnectingStation2026Handle>(null);
    const [boundingBoxes, setBoundingBoxes] = useState<[SVGRect, SVGRect]>();
    const { update, updateId } = useContext(SvgAssetsContext);
    const stations = useMemo<ConnectingStation2026Props['stations']>(
        () => [extendedStationOptions[firstStationSet], extendedStationOptions[secondStationSet]],
        [firstStationSet, secondStationSet]
    );
    const columns = useMemo<[number, number]>(() => [firstColumns, secondColumns], [firstColumns, secondColumns]);

    useEffect(() => {
        const debugWindow = window as Window & {
            update?: typeof update;
            ref?: ConnectingStation2026Handle | null;
        };
        debugWindow.update = update;
        debugWindow.ref = ref.current;
    }, [update]);

    useEffect(() => {
        let timer: number | undefined;
        let frame: number | undefined;
        let cancelled = false;

        document.fonts.ready.then(() => {
            if (cancelled) {
                return;
            }

            timer = window.setTimeout(() => {
                frame = requestAnimationFrame(() => {
                    if (ref.current) {
                        setBoundingBoxes(ref.current.getCorrectedBBox());
                    }
                });
            }, 120);
        });

        return () => {
            cancelled = true;
            if (timer !== undefined) {
                window.clearTimeout(timer);
            }
            if (frame !== undefined) {
                cancelAnimationFrame(frame);
            }
        };
    }, [stations, columns, props.anchorAt, props.connection, props.distance, props.topHeavy, updateId]);

    return (
        <>
            <ConnectingStation2026Component {...props} ref={ref} stations={stations} columns={columns} />
            {boundingBoxes && (
                <>
                    <rect
                        x={boundingBoxes[0].x}
                        y={boundingBoxes[0].y}
                        width={boundingBoxes[0].width}
                        height={boundingBoxes[0].height}
                        className="shining-border"
                    />
                    <rect
                        x={boundingBoxes[1].x}
                        y={boundingBoxes[1].y}
                        width={boundingBoxes[1].width}
                        height={boundingBoxes[1].height}
                        className="shining-border"
                    />
                </>
            )}
        </>
    );
};

const WrappedDemo = (props: ConnectingStation2026StoryArgs) => (
    <SvgAssetsContextProvider>
        <Demo {...props} />
    </SvgAssetsContextProvider>
);

export default {
    title: 'GZMTR/Connecting Station 2026',
    component: WrappedDemo,
};

type Story = StoryObj<typeof WrappedDemo>;

export const ConnectingStation2026: Story = {
    args: {
        firstStationSet: 'Taojin',
        secondStationSet: 'Jianshe 6th Road',
        firstColumns: 1,
        secondColumns: 1,
        connection: ['left', 'below'],
        distance: DEFAULT_DISTANCE,
        classNames: { digits: 'rmg-name__en' },
    },
    argTypes: {
        firstStationSet: {
            options: Object.keys(extendedStationOptions),
            control: { type: 'select' },
        },
        secondStationSet: {
            options: Object.keys(extendedStationOptions),
            control: { type: 'select' },
        },
        firstColumns: {
            control: { type: 'range', min: 1, max: 5, step: 1 },
        },
        secondColumns: {
            control: { type: 'range', min: 1, max: 5, step: 1 },
        },
        connection: {
            control: 'inline-radio',
            options: [
                ['left', 'above'],
                ['left', 'below'],
                ['right', 'above'],
                ['right', 'below'],
            ],
        },
        anchorAt: {
            control: 'number',
        },
        distance: {
            control: { type: 'range', min: 0, max: 50, step: 0.1 },
        },
    },
};
