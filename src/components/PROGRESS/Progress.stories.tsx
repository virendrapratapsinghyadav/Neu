import type { Meta, StoryObj } from "@storybook/react";
import { NeuProgress } from "./Progress";
import { fn } from "storybook/test";

const meta = {
    title: "Components/Progress",
    component: NeuProgress,
    tags: ["autodocs"],
    args: {
        onClick: fn(),
    },
} satisfies Meta<typeof NeuProgress>;

export default meta;

type Story = StoryObj<typeof NeuProgress>;

export const Default: Story = {
};