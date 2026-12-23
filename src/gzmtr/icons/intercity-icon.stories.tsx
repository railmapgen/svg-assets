import type { StoryObj } from '@storybook/react-vite';
import IntercityIconComponent from './intercity-icon';
import '../../index.css';

export default {
    title: 'GZMTR/Intercity Icon',
    component: IntercityIconComponent,
};

type Story = StoryObj<typeof IntercityIconComponent>;

export const IntercityIcon: Story = {
    args: {},
};
