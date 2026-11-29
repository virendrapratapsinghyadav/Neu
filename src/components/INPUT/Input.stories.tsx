import type { Meta, StoryObj } from "@storybook/react";
import { NeuInput } from "./Input";
import { fn } from 'storybook/test';
import { NeuButton } from "../BUTTON";


const meta = {
    title: 'Components/Input',
    component: NeuInput,
    tags: ['autodocs'],
    args: {
        onClick: fn(),
    },
} satisfies Meta<typeof NeuInput>;
export default meta;

type Story = StoryObj<typeof meta>



export const Default: Story = {
    args: {
        placeholder: "Enter text",
        "aria-label": "Default Input"
    }
};

export const ReadOnly: Story = {
    render: () => (
        <div className="flex flex-col justify-center gap-2">
            <p>Email</p>
            <NeuInput placeholder="virendra@example.com" readOnly aria-label="email" aria-readonly />
            <p className="text-sm mx-1">
                This field is read only.
            </p>
        </div>
    )
};

export const Disabled: Story = {
    args: {
        disabled: true,
        "aria-label": "Disabled Input"
    }
};


export const HiddenInput: Story = {
    render: () => (
        <div className="flex flex-col justify-center gap-2">
            <p>API Key</p>
            <NeuInput placeholder="Enter the key" type="password" aria-label="password" />
            <p className="text-sm mx-1">
                Your API key is encrypted and stored securely.
            </p>
        </div>
    )
};


export const Invalid: Story = {

    render: () => (
        <div className="flex flex-col justify-center gap-2">
            <p className="text-red-800">Invalid Input</p>
            <NeuInput className="focus:border-red-800 text-red-800" placeholder="Error" aria-invalid />
            <p className="text-sm mx-1">
                This field contains validation errors.
            </p>
        </div>
    )
}

export const File: Story = {

    render: () => (
        <div className="flex flex-col justify-center gap-2">
            <p>Picture</p>
            <NeuInput placeholder="Error" type="file" />
            <p className="text-sm mx-1">
                Select a picture to upload.
            </p>
        </div>
    )
};

export const Required: Story = {
    render: () => (
        <div className="flex flex-col justify-center gap-2">
            <div className="flex items-center gap-1">
                Required Field<span className="text-red-800">*</span>
            </div>
            <NeuInput placeholder="This field is required" required aria-required/>
            <p className="text-sm mx-1">
                This field must be filled out.
            </p>
        </div>
    )
}


export const GroupInput: Story = {
    render: () => (
        <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
                <div className="flex flex-col justify-center gap-1">
                    <p>Name</p>
                    <NeuInput placeholder="Jordan Lee" aria-label="name" />
                </div>
                <div className="flex flex-col justify-center gap-1">
                    <p>Email</p>
                    <NeuInput placeholder="name@example.com" type="email" aria-label="email" />
                    <p className="text-sm mx-1">
                        We'll send updates to this address.
                    </p>
                </div>
            </div>
            <div className="flex gap-2 items-start">
                <NeuButton>Submit</NeuButton>
                <NeuButton variant={"warning"}>Reset</NeuButton>
            </div>
        </div>
    )
} 
