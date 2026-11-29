import { NeuCheckbox } from "./Checkbox";
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import { NeuCard, NeuCardContent, NeuCardHeader, NeuCardTitle, NeuCardDescription } from "../CARD";
import { NeuButton } from "../BUTTON";
import { useState } from "react";

const meta = {
    title: 'Components/Checkbox',
    component: NeuCheckbox,
    tags: ['autodocs'],
    args: {
        onClick: fn(),
    },
} satisfies Meta<typeof NeuCheckbox>;
export default meta;

type Story = StoryObj<typeof meta>;


export const Default: Story = {
    render: ()=> (
        <div className="flex items-center gap-2">
            <NeuCheckbox aria-label="Enable notifications"/>
            <span className="text-sm">
                Enable notifications
            </span>
        </div>
    ),
};


export const Indeterminate: Story = {
  args: {
    indeterminate: true,
    "aria-label": "Select all permissions",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    "aria-label": "Disabled option",
  },
};

// Disabled but already selected
export const DisabledChecked: Story = {
  args: {
    disabled: true,
    defaultChecked: true,
    "aria-label": "Locked option",
  },
};



export const WithDescription: Story = {
  render: () => (
    <div className="flex items-start gap-3">
      <NeuCheckbox
        className="mt-0.5"
        aria-labelledby="product-label"
        aria-describedby="product-description"
      />

      <div className="flex flex-col gap-1">
        <span
          id="product-label"
          className="text-sm font-medium"
        >
          Product updates
        </span>

        <p
          id="product-description"
          className="text-sm text-muted-foreground"
        >
          Receive announcements about new features
          and improvements.
        </p>
      </div>
    </div>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="flex max-w-sm items-start gap-3">
      <NeuCheckbox
        className="mt-0.5"
        aria-label="Agree to the extended terms and conditions"
      />

      <span className="text-sm leading-6">
        I have read and agree to the complete terms
        and conditions, including the privacy policy,
        data processing agreement, and additional
        service-specific requirements.
      </span>
    </div>
  ),
};

export const Required: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <NeuCheckbox
        required
        name="terms"
        value="accepted"
        aria-label="Accept terms and conditions"
      />

      <span className="text-sm">
        Accept terms and conditions
        <span className="text-red-800"> *</span>
      </span>
    </div>
  ),
};

export const Invalid: Story = {
  render: () => {

    return (
    <div className="flex items-start gap-3">
      <NeuCheckbox
        aria-invalid={true}
        aria-labelledby="terms-label"
        aria-describedby="terms-error"
      />

      <div className="flex flex-col gap-1">
        <span
          id="terms-label"
          className="text-sm font-medium"
        >
          Accept terms and conditions
        </span>

        <p
          id="terms-error"
          className="text-sm text-red-800"
        >
          You must accept the terms before continuing.
        </p>
      </div>
    </div>
  )
  }
};


export const MultipleCheckbox: Story = {
    render: () => {
        const [selectedItems, setSelectedItems] = useState([
            false, // Hard disks
            true,  // External disks
            false, // CDs, DVDs, and iPods
            false, // Connected servers
        ]);

        const items = [
            "Hard disks",
            "External disks",
            "CDs, DVDs, and iPods",
            "Connected servers",
        ];

        return (
            <NeuCard>
                <NeuCardContent>
                    <NeuCardHeader className="flex flex-col items-start">
                        <h1>Show these items on the desktop:</h1>
                        Select the items you want to show on the desktop.
                    </NeuCardHeader>

                    <NeuCardDescription className="flex flex-col gap-2">
                        {items.map((item, index) => (
                            <div key={item}  className="flex items-start gap-2">
                                <NeuCheckbox
                                    aria-label={item}
                                    checked={selectedItems[index]}
                                    onCheckedChange={(checked) => {
                                        setSelectedItems((prev) =>
                                            prev.map((value, i) =>
                                                i === index ? checked === true : value
                                            )
                                        );
                                    }}
                                />
                                <span>{item}</span>
                            </div>
                        ))}
                    </NeuCardDescription>
                </NeuCardContent>
            </NeuCard>
        );
    },
};

export const AgreementCheck: Story = {
  render: () => (
    <NeuCard className="w-96">
      <NeuCardHeader>
        <NeuCardTitle>
          Terms & Conditions
        </NeuCardTitle>

        <NeuCardDescription>
          Review and acknowledge the following.
        </NeuCardDescription>
      </NeuCardHeader>

      <NeuCardContent className="flex flex-col gap-4">
        <div>
            <div className="flex items-start gap-3">
          <NeuCheckbox
            aria-labelledby="agreement-terms"
          />

          <span id="agreement-terms" className="text-sm">
            I have read and agree to the Terms
            and Conditions.
          </span>
        </div>

        <div className="flex items-start gap-3">
          <NeuCheckbox
            aria-labelledby="agreement-privacy"
          />

          <span id="agreement-privacy" className="text-sm">
            I have read and understood the Privacy
            Policy.
          </span>
        </div>
        </div>
        <div className="flex gap-2 justify-end">
            <NeuButton variant={"primary"}>Save</NeuButton>
            <NeuButton variant={"warning"}>Cancel</NeuButton>
        </div>
      </NeuCardContent>
    </NeuCard>
  ),
};

export const FormSubmission: Story = {
  render: function FormSubmissionExample() {
    const [submitted, setSubmitted] = useState(false);

    return (
      <form
        className="flex w-80 flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();

          const formData = new FormData(event.currentTarget);

          setSubmitted(
            formData.get("terms") === "accepted"
          );
        }}
      >
        <div className="flex items-start gap-3">
          <NeuCheckbox
            required
            name="terms"
            value="accepted"
            aria-label="Accept terms and conditions"
          />

          <span className="text-sm">
            I accept the terms and conditions.
          </span>
        </div>

        <NeuButton
          type="submit"
          variant={"primary"}
        >
          Submit
        </NeuButton>

        {submitted && (
          <p className="text-sm text-green-600">
            Terms accepted successfully.
          </p>
        )}
      </form>
    );
  },
};