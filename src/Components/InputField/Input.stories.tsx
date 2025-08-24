import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { InputField } from "../InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  argTypes: {
    variant: { control: "inline-radio", options: ["filled", "outlined", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    type: { control: "inline-radio", options: ["text", "password"] },
  },
  parameters: { layout: "centered" },
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const Playground: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
    helperText: "You can change this later",
    variant: "outlined",
    size: "md",
    
  },
  render: (args) => {
    const [val, setVal] = useState("");
    return <div className="w-80"><InputField {...args} value={val} onChange={(e) => setVal(e.target.value)} /></div>;
  },
};

export const Invalid: Story = {
  args: {
    label: "Email",
    placeholder: "name@company.com",
    invalid: true,
    errorMessage: "Please enter a valid email address",
    variant: "outlined",
  },
};

export const Disabled: Story = {
  args: {
    label: "Name",
    placeholder: "Disabled input",
    disabled: true,
    variant: "filled",
  },
};

export const Loading: Story = {
  args: {
    label: "Searching",
    placeholder: "Type to search…",
    loading: true,
    variant: "filled",
  },
};

export const PasswordWithToggle: Story = {
  args: {
    label: "Password",
    type: "password",
    placeholder: "••••••••",
    helperText: "Must be at least 8 characters",
    variant: "outlined",
  },
};

export const GhostSm: Story = {
  args: {
    label: "Search",
    placeholder: "Search…",
    variant: "ghost",
    size: "sm",
  },
};

