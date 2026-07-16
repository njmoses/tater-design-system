import type { Meta, StoryObj } from '@storybook/react';
import { Heart01 } from 'react-coolicons';
import { TableRow } from './TableRow';
import type { TableRowProps } from './TableRow';

const meta: Meta<TableRowProps> = {
  title: 'Components/Table/TableRow',
  component: TableRow,
  decorators: [
    (Story) => (
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <tbody>
          <Story />
        </tbody>
      </table>
    ),
  ],
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'hover', 'selected'],
    },
    selectable: {
      control: 'boolean',
    },
    theme: {
      control: 'inline-radio',
      options: ['light', 'dark'],
    },
  },
};

export default meta;
type Story = StoryObj<TableRowProps>;

const textCells = [
  { type: 'text' as const, value: 'Name' },
  { type: 'text' as const, value: 'Email' },
  { type: 'text' as const, value: 'Role' },
  { type: 'text' as const, value: 'Status' },
];

export const DefaultRow: Story = {
  args: {
    cells: textCells,
    state: 'default',
    theme: 'light',
  },
};

export const HoverRow: Story = {
  args: {
    cells: textCells,
    state: 'hover',
    theme: 'light',
  },
};

export const SelectedRow: Story = {
  args: {
    cells: [
      { type: 'checkbox', checked: true },
      ...textCells,
    ],
    state: 'selected',
    selectable: true,
    theme: 'light',
  },
};

export const SelectableRow: Story = {
  args: {
    cells: [
      { type: 'checkbox', checked: false },
      ...textCells,
    ],
    state: 'default',
    selectable: true,
    theme: 'light',
  },
};

export const RowWithMixedContent: Story = {
  args: {
    cells: [
      { type: 'text', value: 'Ada Lovelace' },
      { type: 'icon', icon: Heart01 },
      { type: 'badge', label: 'Active', status: 'success' },
      { type: 'link', label: 'View', href: '#' },
      { type: 'button', label: 'Edit', variant: 'tertiary' },
    ],
    state: 'default',
    theme: 'light',
  },
};
