import type { Meta, StoryObj } from "@storybook/react";
import { NeuSlider } from "./Slider";
import { useState } from "react";
import { NeuButton } from "../BUTTON";

const meta = {
    title: "Components/Slider",
    component: NeuSlider,
    tags: ["autodocs"],
    args: {
        "aria-label": "Volume control",
        defaultValue: 50,
    },
} satisfies Meta<typeof NeuSlider>;

export default meta;

type Story = StoryObj<typeof meta>;

// DEFAULT
export const Default: Story = {};

// VARIANTS
export const Variants: Story = {
    render: () => (
        <div className="flex flex-col gap-6">
            <NeuSlider
                aria-label="Primary slider"
                variant="primary"
                defaultValue={50}
            />

            <NeuSlider
                aria-label="Secondary slider"
                variant="secondary"
                defaultValue={50}
            />
        </div>
    ),
};

export const CustomMinMax: Story = {
    args: {
        "aria-label": "Price range",
        min: -20,
        max: 500,
        defaultValue: 250,
    },
};

export const Step: Story = {
    args: {
        "aria-label": "Volume control",
        min: 0,
        max: 100,
        step: 10,
        defaultValue: 50,
    },
};

export const Disabled: Story = {
    args: {
        "aria-label": "Disabled slider",
        defaultValue: 50,
        disabled: true,
    },
};

export const Controlled: Story = {
    render: () => {
        const [value, setValue] = useState(50);

        return (
            <div className="flex flex-col gap-5">
                <NeuSlider
                    aria-label="Controlled slider"
                    value={value}
                    onValueChange={(newValue) => {
                        if (typeof newValue === "number") {
                            setValue(newValue);
                        }
                    }}
                />

                <div className="flex items-center justify-between">
                    <span>Value: {value}</span>

                    <NeuButton onClick={() => setValue(50)}>
                        Reset
                    </NeuButton>
                </div>
            </div>
        );
    },
};