import type { Meta, StoryObj } from "@storybook/react";
import { NeuTabsList, NeuTabsPanel, NeuTabsRoot, NeuTabsTab } from "./Tabs";
import { fn } from 'storybook/test';
import { NeuCard, NeuCardContent, NeuCardDescription, NeuCardTitle } from "../CARD";
import { PersonStanding, Trophy } from "lucide-react";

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
    render: () => (
        <NeuTabsRoot>
            <NeuTabsList>
                <NeuTabsTab value={"overview"}>Overview</NeuTabsTab>
                <NeuTabsTab value={"analytics"}>Analytics</NeuTabsTab>
                <NeuTabsTab value={"reports"}>Reports</NeuTabsTab>
                <NeuTabsTab value={"settings"}>Settings</NeuTabsTab>
            </NeuTabsList>
            <NeuTabsPanel value={"overview"}>
                <NeuCard>
                    <NeuCardContent>
                        <NeuCardTitle>Overview</NeuCardTitle>
                        <NeuCardDescription>
                            View your key metrics and recent project activity. Track progress across all your active projects.
                            <br/>
                            You have 12 active projects and 3 pending tasks.
                        </NeuCardDescription>
                    </NeuCardContent>
                </NeuCard>
            </NeuTabsPanel>
            <NeuTabsPanel value={"analytics"}>
                <NeuCard>
                    <NeuCardContent>
                        <NeuCardTitle>Analytics</NeuCardTitle>
                        <NeuCardDescription>
                            Track performance and user engagement metrics. Monitor trends and identify growth opportunities.
                            Page views are up 25% compared to last month.
                        </NeuCardDescription>
                    </NeuCardContent>
                </NeuCard>
            </NeuTabsPanel>
            <NeuTabsPanel value={"reports"}>
                <NeuCard>
                    <NeuCardContent>
                        <NeuCardTitle>Reports</NeuCardTitle>
                        <NeuCardDescription>
                            Generate and download your detailed reports. Export data in multiple formats for analysis.
                            You have 5 reports ready and available to export.
                        </NeuCardDescription>
                    </NeuCardContent>
                </NeuCard>
            </NeuTabsPanel>
            <NeuTabsPanel value={"settings"}>
                <NeuCard>
                    <NeuCardContent>
                        <NeuCardTitle>Settings</NeuCardTitle>
                        <NeuCardDescription>
                            Manage your account preferences and options. Customize your experience to fit your needs.
                            Configure notifications, security, and themes.
                        </NeuCardDescription>
                    </NeuCardContent>
                </NeuCard>
            </NeuTabsPanel>
        </NeuTabsRoot>
    )
};


export const Disabled: Story = {
    render: () => (
        <NeuTabsRoot>
            <NeuTabsList>
                <NeuTabsTab value={"overview"}>Overview</NeuTabsTab>
                <NeuTabsTab disabled value={"disabled"}>Disabled</NeuTabsTab>
            </NeuTabsList>
            <NeuTabsPanel value={"overview"}>
                <NeuCard>
                    <NeuCardContent>
                        <NeuCardTitle>Overview</NeuCardTitle>
                        <NeuCardDescription>
                            View your key metrics and recent project activity. Track progress across all your active projects.
                            <br/>
                            You have 12 active projects and 3 pending tasks.
                        </NeuCardDescription>
                    </NeuCardContent>
                </NeuCard>
            </NeuTabsPanel>
            <NeuTabsPanel value={"disabled"}>
                <NeuCard>
                    <NeuCardContent>
                        <NeuCardTitle>Disabled</NeuCardTitle>
                        <NeuCardDescription>
                            Track performance and user engagement metrics. Monitor trends and identify growth opportunities.
                            Page views are up 25% compared to last month.
                        </NeuCardDescription>
                    </NeuCardContent>
                </NeuCard>
            </NeuTabsPanel>
        </NeuTabsRoot>
    )
};


export const WithIcon: Story = {
    render: () => (
        <NeuTabsRoot>
            <NeuTabsList>
                <NeuTabsTab className="flex justify-center items-center gap-1" value={"overview"}><span><PersonStanding/> </span>Overview</NeuTabsTab>
                <NeuTabsTab className="flex justify-center items-center gap-1" value={"report"}><span><Trophy size={20}/> </span>Report</NeuTabsTab>
            </NeuTabsList>
            <NeuTabsPanel value={"overview"}>
                <NeuCard>
                    <NeuCardContent>
                        <NeuCardTitle>Overview</NeuCardTitle>
                        <NeuCardDescription>
                            View your key metrics and recent project activity. Track progress across all your active projects.
                            <br/>
                            You have 12 active projects and 3 pending tasks.
                        </NeuCardDescription>
                    </NeuCardContent>
                </NeuCard>
            </NeuTabsPanel>
            <NeuTabsPanel value={"report"}>
                <NeuCard>
                    <NeuCardContent>
                        <NeuCardTitle>Report</NeuCardTitle>
                        <NeuCardDescription>
                            Track performance and user engagement metrics. Monitor trends and identify growth opportunities.
                            Page views are up 25% compared to last month.
                        </NeuCardDescription>
                    </NeuCardContent>
                </NeuCard>
            </NeuTabsPanel>
        </NeuTabsRoot>
    )
};

