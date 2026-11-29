import type { Meta, StoryObj } from "@storybook/react";
import { NeuTabsRoot } from "./Tabs";
import { fn } from 'storybook/test';

const meta = {
    title: 'Components/Tabs',
    component: NeuTabsRoot,
    tags: ['autodocs'],
    args: {
        onClick: fn(),
    },
} satisfies Meta<typeof NeuTabsRoot>;
export default meta;

type Story = StoryObj<typeof meta>



export const Default: Story = {
    
};