import type { Meta, StoryObj } from "@storybook/react";
import { NeuSlider } from "./Slider";
import { fn } from 'storybook/test';

const meta = {
    title: 'Components/Slider',
    component: NeuSlider,
    tags: ['autodocs'],
    args: {
        onClick: fn(),
    },
} satisfies Meta<typeof NeuSlider>;
export default meta;

type Story = StoryObj<typeof meta>



export const Default: Story = {
    
};