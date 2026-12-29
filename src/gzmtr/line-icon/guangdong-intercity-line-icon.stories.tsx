import { MonoColour } from '@railmapgen/rmg-palette-resources';
import type { StoryObj } from '@storybook/react-vite';
import GuangdongIntercityLineIconComponent from './guangdong-intercity-line-icon';

export default {
    title: 'GZMTR/Guangdong Intercity Line Icon',
    component: GuangdongIntercityLineIconComponent,
    tags: ['autodocs'],
};

type Story = StoryObj<typeof GuangdongIntercityLineIconComponent>;

export const GuangdongIntercityLineIcon: Story = {
    args: {
        foregroundColour: MonoColour.white,
        backgroundColour: '#17186A',
        classNames: {
            zh: 'rmg-name__zh',
            en: 'rmg-name__en',
        },
    },
    argTypes: {
        foregroundColour: {
            options: [MonoColour.white, MonoColour.black],
            control: { type: 'inline-radio' },
        },
        backgroundColour: {
            control: { type: 'color' },
        },
        passed: {
            control: { type: 'boolean' },
        },
    },
};
