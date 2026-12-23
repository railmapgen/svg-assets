import type { StoryObj } from '@storybook/react-vite';
import RailwayIconComponent from './railway-icon';
import '../../index.css';

export default {
    title: 'GZMTR/Railway Icon',
    component: RailwayIconComponent,
};

type Story = StoryObj<typeof RailwayIconComponent>;

export const RailwayIcon: Story = {
    args: {},
};
