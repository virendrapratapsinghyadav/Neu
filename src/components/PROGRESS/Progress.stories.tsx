import type { Meta, StoryObj } from "@storybook/react";
import { NeuProgress } from "./Progress";
import { fn } from "storybook/test";
import { useState } from "react";
import { NeuButton } from "../BUTTON";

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



// DEFAULT
export const Default: Story = {
    args: {
        "aria-label": "progress-bar",
        value: 60,
    },
};

// ORIENTATIONS
export const Orientations: Story = {
    render: () => (
        <div className="flex h-70 items-center justify-center gap-10">
            {(["horizontal", "vertical"] as const).map((item) => (
                <div
                    key={item}
                    className="flex h-50 flex-col items-center justify-center"
                >
                    <div
                        className={
                            item === "horizontal"
                                ? "h-5 w-40"
                                : "h-40 w-5"
                        }
                    >
                        <NeuProgress
                            aria-label={item}
                            value={60}
                            orientation={item}
                        />
                    </div>

                    <p className="mt-2 text-sm">{item}</p>
                </div>
            ))}
        </div>
    ),
};

// VARIANTS
export const Variants: Story = {
    render: () => (
        <div className="flex h-70 items-center justify-center gap-10">
            {(["default", "primary", "secondary"] as const).map((item) => (
                <div
                    key={item}
                    className="flex h-50 flex-col items-center justify-center"
                >
                    <NeuProgress
                        aria-label={item}
                        value={60}
                        orientation="vertical"
                        variant={item}
                    />

                    <p className="text-sm">{item}</p>
                </div>
            ))}
        </div>
    ),
};

//Controlled
export const Controlled: Story = {
    render: () => {
        const [count, setCount] = useState(10);
        const handleCountIncrement = () => {
            setCount(prev => Math.min(prev + 10, 100));
        }
        const handleCountDecrement = () => {
            setCount(prev => Math.max(prev - 10, 0));
        }
        
        return (
            <div className="flex flex-col justify-center gap-5">
                <NeuProgress aria-label="controlled progress" value={count} />
                <div className="flex justify-center gap-5">
                    <NeuButton disabled={count>=100} onClick={handleCountIncrement}>+10</NeuButton>
                    <NeuButton disabled={count<=0} onClick={handleCountDecrement}>-10</NeuButton>
                </div>
            </div>
        )
    }
}

export const Zero: Story = {
    args: {
        "aria-label": "Zero progress",
        value: 0,
    },
};

export const Complete: Story = {
    args: {
        "aria-label": "Complete progress",
        value: 100,
    },
};

export const CustomValues: Story = {
    render: () => (
        <div className="flex flex-col gap-6">
            {[25, 50, 75, 90].map((value) => (
                <div key={value} className="flex flex-col gap-2">
                    <p className="text-sm">{value}%</p>
                    <NeuProgress
                        aria-label={`${value}% progress`}
                        value={value}
                    />
                </div>
            ))}
        </div>
    ),
};