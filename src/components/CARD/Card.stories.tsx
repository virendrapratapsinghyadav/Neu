
import type { Meta, StoryObj } from "@storybook/react";

import {
    NeuCard,
    NeuCardHeader,
    NeuCardTitle,
    NeuCardContent,
    NeuCardFooter,
} from "./Card";

import { NeuButton } from "../BUTTON/Button"
import { EllipsisVertical, Heart, ShoppingCart, User, Bell } from "lucide-react";

const meta = {
    title: "Components/Card",
    component: NeuCard,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
} satisfies Meta<typeof NeuCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const description =
    "Crafted with care and attention to detail. Built on top of Base UI with TailwindCSS. Accessible, customizable and ready to use in your projects.";


export const Default: Story = {
    render: () => (
        <NeuCard className="w-80">
            <NeuCardHeader>
                <NeuCardTitle>Profile</NeuCardTitle>
            </NeuCardHeader>

            <NeuCardContent>
                {description}
            </NeuCardContent>

            <NeuCardFooter>
                Card Footer
            </NeuCardFooter>
        </NeuCard>
    ),
};

export const WithTitle: Story = {
    render: () => (
        <NeuCard className="w-80">
            <NeuCardHeader>
                <NeuCardTitle>Welcome Back</NeuCardTitle>
            </NeuCardHeader>
        </NeuCard>
    ),
};

export const WithDescription: Story = {
    render: () => (
        <NeuCard className="w-80">
            <NeuCardContent>
                {description}
            </NeuCardContent>
        </NeuCard>
    ),
};

export const WithFooter: Story = {
    render: () => (
        <NeuCard className="w-80">
            <NeuCardFooter>
                Footer Content
            </NeuCardFooter>
        </NeuCard>
    ),
};


export const AllVariants: Story = {
    render: () => (
        <div className="grid gap-4 sm:grid-cols-2">
            {(
                ["default", "primary", "warning", "destructive"] as const
            ).map((variant) => (
                <NeuCard key={variant} variant={variant}>
                    <NeuCardHeader>
                        <NeuCardTitle className="capitalize">
                            {variant}
                        </NeuCardTitle>
                    </NeuCardHeader>

                    <NeuCardContent>
                        Example card content.
                    </NeuCardContent>
                </NeuCard>
            ))}
        </div>
    ),
};


export const ShapeVariants: Story = {
    render: () => (
        <div className="grid gap-4 sm:grid-cols-2">
            {(["default", "rounded", "square"] as const).map((shape) => (
                <NeuCard key={shape} shape={shape}>
                    <NeuCardHeader>
                        <NeuCardTitle className="capitalize">
                            {shape}
                        </NeuCardTitle>
                    </NeuCardHeader>

                    <NeuCardContent>
                        Example card content.
                    </NeuCardContent>
                </NeuCard>
            ))}
        </div>
    ),
};


export const Small: Story = {
    args: {
        size: "sm",
    },
    render: (args) => (
        <NeuCard {...args} className="w-72">
            <NeuCardHeader>
                <NeuCardTitle>Small Card</NeuCardTitle>
            </NeuCardHeader>

            <NeuCardContent>
                Compact card content.
            </NeuCardContent>
        </NeuCard>
    ),
};

export const Large: Story = {
    args: {
        size: "lg",
    },
    render: (args) => (
        <NeuCard {...args} className="w-96">
            <NeuCardHeader>
                <NeuCardTitle>Large Card</NeuCardTitle>
            </NeuCardHeader>

            <NeuCardContent>
                Spacious card content with additional room for information.
            </NeuCardContent>
        </NeuCard>
    ),
};


export const WithButtons: Story = {
    render: () => (
        <NeuCard className="w-96">
            <NeuCardHeader>
                <NeuCardTitle>Delete Account</NeuCardTitle>
            </NeuCardHeader>

            <NeuCardContent>
                Are you sure you want to delete your account?
                This action cannot be undone.
            </NeuCardContent>

            <NeuCardFooter className="flex justify-end gap-2">
                <NeuButton variant="default">
                    Cancel
                </NeuButton>

                <NeuButton variant="destructive">
                    Delete
                </NeuButton>
            </NeuCardFooter>
        </NeuCard>
    ),
};

export const WithIcon: Story = {
    render: () => (
        <NeuCard className="w-80">
            <NeuCardHeader>
                <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-gray-100 p-2">
                        <User size={20} />
                    </div>

                    <NeuCardTitle>User Profile</NeuCardTitle>
                </div>
            </NeuCardHeader>

            <NeuCardContent>
                Manage your personal information and account settings.
            </NeuCardContent>
        </NeuCard>
    ),
};

export const WithImage: Story = {
    render: () => (
        <NeuCard className="w-80 overflow-hidden">
            <img
                src="/gorillaz.png"
                alt="Artwork cover"
                className="h-48 w-full object-cover"
            />

            <NeuCardHeader>
                <NeuCardTitle>Beautiful Artwork</NeuCardTitle>
            </NeuCardHeader>

            <NeuCardContent>
                An example of a card containing an image and description.
            </NeuCardContent>

            <NeuCardFooter>
                <NeuButton variant="primary" className="w-full">
                    View Details
                </NeuButton>
            </NeuCardFooter>
        </NeuCard>
    ),
};



export const ProfileCard: Story = {
    render: () => (
        <NeuCard className="w-80">
            <NeuCardHeader>
                <div className="flex items-center gap-3">
                    <img
                        src="/gorillaz.png"
                        alt="Profile"
                        className="size-12 rounded-full object-cover"
                    />

                    <div>
                        <NeuCardTitle>Alex Morgan</NeuCardTitle>
                        <p className="text-sm text-gray-500">
                            UI Designer
                        </p>
                    </div>

                    <EllipsisVertical className="ml-auto" />
                </div>
            </NeuCardHeader>

            <NeuCardContent>
                Creating beautiful and accessible user interfaces.
            </NeuCardContent>

            <NeuCardFooter className="flex gap-2">
                <NeuButton className="flex-1">
                    Follow
                </NeuButton>

                <NeuButton variant="default" className="flex-1">
                    Message
                </NeuButton>
            </NeuCardFooter>
        </NeuCard>
    ),
};

export const ProductCard: Story = {
    render: () => (
        <NeuCard className="w-72 overflow-hidden">
            <img
                src="/gorillaz2.png"
                alt="Product"
                className="h-44 w-full object-cover"
            />

            <NeuCardHeader>
                <NeuCardTitle>Creative Collection</NeuCardTitle>
                <p className="text-sm text-gray-500">
                    Premium edition
                </p>
            </NeuCardHeader>

            <NeuCardContent>
                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold">
                        $49.99
                    </span>

                    <Heart size={20} />
                </div>
            </NeuCardContent>

            <NeuCardFooter>
                <NeuButton className="w-full">
                    <ShoppingCart size={16} />
                    Add to Cart
                </NeuButton>
            </NeuCardFooter>
        </NeuCard>
    ),
};

export const DashboardCard: Story = {
    render: () => (
        <NeuCard className="w-72">
            <NeuCardHeader>
                <NeuCardTitle>Total Revenue</NeuCardTitle>
            </NeuCardHeader>

            <NeuCardContent>
                <div className="text-3xl font-bold">
                    $24,500
                </div>

                <p className="mt-2 text-sm text-green-600">
                    +12.5% from last month
                </p>
            </NeuCardContent>
        </NeuCard>
    ),
};

export const NotificationCard: Story = {
    render: () => (
        <NeuCard className="w-80">
            <NeuCardHeader>
                <div className="flex items-center gap-3">
                    <Bell size={20} />

                    <NeuCardTitle>New Notification</NeuCardTitle>
                </div>
            </NeuCardHeader>

            <NeuCardContent>
                Your profile has been successfully updated.
            </NeuCardContent>

            <NeuCardFooter>
                <span className="text-sm text-gray-500">
                    Just now
                </span>
            </NeuCardFooter>
        </NeuCard>
    ),
};



export const Clickable: Story = {
    render: () => (
        <NeuCard
            className="w-80 cursor-pointer transition hover:scale-[1.01]"
            onClick={() => alert("Card clicked!")}
        >
            <NeuCardContent>
                Click anywhere on this card.
            </NeuCardContent>
        </NeuCard>
    ),
};



export const Empty: Story = {
    render: () => (
        <NeuCard className="w-80">
            <NeuCardContent />
        </NeuCard>
    ),
};

export const OverflowText: Story = {
    render: () => (
        <NeuCard className="w-64">
            <NeuCardHeader>
                <NeuCardTitle>Long Content</NeuCardTitle>
            </NeuCardHeader>

            <NeuCardContent>
                This is a very long text that tests wrapping behavior,
                overflow handling and layout consistency inside the
                card component.
            </NeuCardContent>
        </NeuCard>
    ),
};

export const CustomStyling: Story = {
    render: () => (
        <NeuCard className="w-80 border-2 border-red-500 bg-purple-500">
            <NeuCardHeader>
                <NeuCardTitle>Custom Card</NeuCardTitle>
            </NeuCardHeader>

            <NeuCardContent>
                Card with custom background, border and styling.
            </NeuCardContent>
        </NeuCard>
    ),
};




export const Loading: Story = {
    render: () => (
        <NeuCard className="w-80">
            <NeuCardHeader>
                <div className="h-5 w-32 animate-pulse rounded bg-gray-300" />
            </NeuCardHeader>

            <NeuCardContent>
                <div className="h-24 animate-pulse rounded bg-gray-300" />

                <div className="mt-3 h-4 w-full animate-pulse rounded bg-gray-300" />

                <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-gray-300" />
            </NeuCardContent>

            <NeuCardFooter>
                <div className="h-8 w-24 animate-pulse rounded bg-gray-300" />
            </NeuCardFooter>
        </NeuCard>
    ),
};

export const Disabled: Story = {
    render: () => (
        <NeuCard
            className="w-80 opacity-50"
            aria-disabled="true"
        >
            <NeuCardHeader>
                <NeuCardTitle>Disabled Card</NeuCardTitle>
            </NeuCardHeader>

            <NeuCardContent>
                This card is displayed in a disabled visual state.
            </NeuCardContent>
        </NeuCard>
    ),
};
