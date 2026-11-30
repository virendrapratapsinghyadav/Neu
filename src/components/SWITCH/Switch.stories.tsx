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
    render: ()=>(
        <div className="flex items-center justify-center gap-3">
            <NeuSwitch aria-label="Default Switch"/>
            <span className="text-sm font-semibold">Airplane Mode</span>
        </div>
    )
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center justify-center gap-8">
      {(["small", "medium", "large"] as const).map((item) => (
        <div
          key={item}
          className="flex flex-col items-center justify-center gap-3"
        >
          <NeuSwitch aria-label={`${item} switch`} size={item} />
          <p className="text-sm font-semibold capitalize">{item}</p>
        </div>
      ))}
    </div>
  ),
};


export const Disabled: Story = {
    render: ()=>(
        <div className="flex items-center justify-center gap-3">
            <NeuSwitch disabled aria-label="Disabled Switch"/>
            <span className="text-sm font-semibold">Disabled</span>
        </div>
    )
};
