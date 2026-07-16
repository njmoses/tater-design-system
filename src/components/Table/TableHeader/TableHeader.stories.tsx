import type { Meta, StoryObj } from '@storybook/react';
import { TableHeader } from './TableHeader';
import type { TableHeaderProps } from './TableHeader';

const meta: Meta<TableHeaderProps> = {
  title: 'Components/Table/TableHeader',
  component: TableHeader,
  decorators: [
    (Story) => (
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <Story />
      </table>
    ),
  ],
  argTypes: {
    selectable: {
      control: 'boolean',
    },
    allSelected: {
      control: 'boolean',
    },
    theme: {
      control: 'inline-radio',
      options: ['light', 'dark'],
    },
  },
};

export default meta;
type Story = StoryObj<TableHeaderProps>;

export const Default: Story = {
  args: {
    columns: [
      { label: 'Name' },
      { label: 'Email' },
      { label: 'Role' },
      { label: 'Status' },
    ],
    theme: 'light',
  },
};

export const WithSortableColumns: Story = {
  args: {
    columns: [
      { label: 'Name', sortable: true, sorted: 'asc' },
      { label: 'Email', sortable: true, sorted: null },
      { label: 'Role', sortable: true, sorted: 'desc' },
      { label: 'Status' },
    ],
    theme: 'light',
  },
};

export const WithSelectAll: Story = {
  args: {
    columns: [
      { label: 'Name' },
      { label: 'Email' },
      { label: 'Role' },
      { label: 'Status' },
    ],
    selectable: true,
    allSelected: false,
    theme: 'light',
  },
};
