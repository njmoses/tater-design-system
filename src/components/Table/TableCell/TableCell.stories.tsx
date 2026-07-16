import type { Meta, StoryObj } from '@storybook/react';
import { Heart01 } from 'react-coolicons';
import { TableCell } from './TableCell';
import type { TableCellProps } from './TableCell';

const meta: Meta<TableCellProps> = {
  title: 'Components/Table/TableCell',
  component: TableCell,
  argTypes: {
    theme: {
      control: 'inline-radio',
      options: ['light', 'dark'],
    },
  },
};

export default meta;
type Story = StoryObj<TableCellProps>;

export const TextCell: Story = {
  args: {
    content: { type: 'text', value: 'Copy' },
    theme: 'light',
  },
};

export const IconCell: Story = {
  args: {
    content: { type: 'icon', icon: Heart01 },
    theme: 'light',
  },
};

export const CheckboxCell: Story = {
  args: {
    content: { type: 'checkbox', checked: false },
    theme: 'light',
  },
};

export const ToggleCell: Story = {
  args: {
    content: { type: 'toggle', active: false },
    theme: 'light',
  },
};

export const LinkCell: Story = {
  args: {
    content: { type: 'link', label: 'Link', href: '#' },
    theme: 'light',
  },
};

export const ButtonCell: Story = {
  args: {
    content: { type: 'button', label: 'Action', variant: 'secondary' },
    theme: 'light',
  },
};

export const BadgeCell: Story = {
  args: {
    content: { type: 'badge', label: 'Active', status: 'success' },
    theme: 'light',
  },
};
