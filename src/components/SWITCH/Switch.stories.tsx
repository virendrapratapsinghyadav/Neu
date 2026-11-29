import type { Meta, StoryObj } from "@storybook/react";
import { NeuSwitch } from "./Switch";
import { fn } from 'storybook/test';

const meta = {
    title: 'Components/Switch',
    component: NeuSwitch,
    tags: ['autodocs'],
    args: {
        onClick: fn(),
    },
} satisfies Meta<typeof NeuSwitch>;
export default meta;

type Story = StoryObj<typeof meta>



export const Default: Story = {
    
};