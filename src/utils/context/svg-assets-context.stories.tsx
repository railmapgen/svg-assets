import type { StoryObj } from '@storybook/react-vite';
import type { KeyboardEvent, ReactNode } from 'react';
import { useContext, useState } from 'react';
import { StationNumber } from '../../gzmtr';
import { SvgAssetsContext } from '../index';
import SvgAssetsContextProvider from './svg-assets-context-provider';

const handleControlKeyDown = (event: KeyboardEvent<SVGTextElement>, action: () => void) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        action();
    }
};

type SvgTextButtonProps = {
    children: ReactNode;
    onActivate: () => void;
    x?: number;
};

const SvgTextButton = ({ children, onActivate, x }: SvgTextButtonProps) => (
    // biome-ignore lint/a11y/useSemanticElements: SVG-only story control; a native button would require foreignObject.
    <text
        x={x}
        role="button"
        tabIndex={0}
        onClick={onActivate}
        onKeyDown={event => handleControlKeyDown(event, onActivate)}
    >
        {children}
    </text>
);

const Demo = () => {
    const { update } = useContext(SvgAssetsContext);

    const [textClassName, setTextClassName] = useState('rmg-name__en');

    return (
        <g>
            <g>
                <StationNumber
                    transform="translate(0,-20)"
                    lineNum="GF"
                    stnNum="22"
                    strokeColour="red"
                    classNames={{ digits: textClassName }}
                />
                <StationNumber
                    transform="translate(0,20)"
                    lineNum="IJ"
                    stnNum="11"
                    strokeColour="red"
                    classNames={{ digits: textClassName }}
                />
            </g>

            <g fontSize={10} transform="translate(-80,80)">
                <rect y={-10} height={15} width={150} fill="white" />
                <SvgTextButton onActivate={() => setTextClassName('rmg-name__en')}>Sans-serif</SvgTextButton>
                <SvgTextButton x={50} onActivate={() => setTextClassName('rmg-name__serif')}>
                    Serif
                </SvgTextButton>
                <SvgTextButton x={80} onActivate={() => setTextClassName('rmg-name__mono')}>
                    Mono
                </SvgTextButton>
                <SvgTextButton x={115} onActivate={update}>
                    Update size
                </SvgTextButton>
            </g>
        </g>
    );
};

const WrappedDemo = () => {
    return (
        <SvgAssetsContextProvider>
            <Demo />
        </SvgAssetsContextProvider>
    );
};

export default {
    title: 'Utils/SVG Assets Context',
    component: WrappedDemo,
};

type Story = StoryObj<typeof WrappedDemo>;

export const SVGAssetContextDemo: Story = {};
