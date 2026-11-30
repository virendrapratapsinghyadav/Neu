
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';

import { NeuButton } from './Button';

const meta = {
  title: 'Components/Button',
  component: NeuButton,

  tags: ['autodocs'],

  args: {
    onClick: fn(),
  },

} satisfies Meta<typeof NeuButton>;

export default meta;

type Story = StoryObj<typeof meta>;


export const Default: Story = {
  args: {
    children: 'Default Button',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {(
        ["default", "primary", "destructive", "warning"] as const
      ).map((variant) => (
        <NeuButton key={variant} variant={variant}>
          {variant}
        </NeuButton>
      ))}
    </div>
  )
};

export const AllSizes: Story = {
    render: () => (
        <div className="flex flex-wrap items-center gap-4">
            {(["small", "default", "large", "icon"] as const).map((size) => (
                <NeuButton key={size} size={size}>
                    {size === "icon" ? "★" : size}
                </NeuButton>
            ))}
        </div>
    ),
};

export const AllShapes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {(
        ["default", "pill"] as const
      ).map((shape) => (
        <NeuButton key={shape} shape={shape}>
          {shape}
        </NeuButton>
      ))}
    </div>
  )
};




export const IconOnly: Story = {
  args: {
    children: '★',
    size: 'icon',
    variant: 'primary',
    shape: 'default',
  },
};

export const DestructiveIcon: Story = {
  args: {
    children: '🗑️',
    size: 'icon',
    variant: 'destructive',
    shape: 'pill',
  },
};



export const Disabled: Story = {
  args: {
    children: 'Disabled',
    variant: 'primary',
    disabled: true,
  },
};



export const ShortLabel: Story = {
  args: {
    children: 'OK',
  },
};

export const LongLabel: Story = {
  args: {
    children:
      'This is a very long button label used to test text wrapping, padding, margins and layout behavior.',
  },
};

export const SpecialCharacters: Story = {
  args: {
    children: 'Save & Continue →',
    variant: 'primary',
  },
};

export const EmojiContent: Story = {
  args: {
    children: '🚀 Launch',
    variant: 'primary',
  },
};


export const CustomClassName: Story = {
  args: {
    children: 'Custom Styled Button',
    className: 'bg-pink-500 text-black',
  },
};

export const CustomLongContent: Story = {
  args: {
    children: 'Long content with custom styling',
    className: 'whitespace-nowrap bg-green-600 text-white border border-pink-500',
  },
};



export const AsAnchor: Story = {
  args: {
    children: 'Visit Google',
    render: <a href="https://google.com" />,
    variant: 'primary',
  },
};


export const FormSubmit: Story = {
  render: () => (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        alert('Form submitted successfully!');
      }}
      className="flex items-center gap-4"
    >
      <input
        name="test"
        placeholder="Enter something"
        className="border p-2"
      />

      <NeuButton type="submit" variant="primary">
        Submit
      </NeuButton>
    </form>
  ),
};

export const FormReset: Story = {
  render: () => (
    <form
      onReset={() => {
        alert('Form reset!');
      }}
      className="flex items-center gap-4"
    >
      <input
        name="test"
        aria-label='Test-input'
        defaultValue=""
        className="border p-2"
      />

      <NeuButton type="reset" variant="warning">
        Reset
      </NeuButton>
    </form>
  ),
};
