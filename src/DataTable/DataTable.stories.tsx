import type { Meta, StoryObj } from "@storybook/react-vite";
import { DataTable } from "./DataTable";
import type { Column } from "./DataTable";

type User = { name: string; age: number; email: string };

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
];

const data: User[] = [
  { name: "Aisha", age: 24, email: "aisha@example.com" },
  { name: "Vikram", age: 29, email: "vikram@example.com" },
  { name: "Neha", age: 24, email: "neha@example.com" },
  { name: "Rahul", age: 31, email: "rahul@example.com" },
];

const meta: Meta<typeof DataTable<User>> = {
  title: "Components/DataTable",
  component: DataTable<User>,
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof DataTable<User>>;

export const Default: Story = {
  args: { columns, data },
};

export const SortableSelectable: Story = {
  args: {
    columns,
    data,
    selectable: true,
  },
};

export const Loading: Story = {
  args: {
    columns,
    data: [],
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    columns,
    data: [],
    emptyMessage: "No users available",
  },
};

